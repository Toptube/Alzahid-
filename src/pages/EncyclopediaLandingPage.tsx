import React, { useEffect, useMemo, useState } from 'react';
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
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useCms } from '../context/CmsContext';
import { useContent } from '../context/ContentContext';
import { ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import { NEW_FEATURES_LOCALES } from '../i18n/newFeaturesLocales';
import { scoreDocumentAgainstQuery } from '../lib/arabicSearch';
import type { HadithGrade } from '../types/zahed';
import { EncyclopediaIcon } from '../components/EncyclopediaIcon';
import { CmsBlocksRenderer } from '../components/CmsBlocksRenderer';
import { LiveQuranReader } from '../components/readers/LiveQuranReader';
import { LiveHadithReader } from '../components/readers/LiveHadithReader';
import { LiveAdhkarReader } from '../components/readers/LiveAdhkarReader';
import { AlZahidStudioWorkspace } from '../components/studio/AlZahidStudioWorkspace';
import { AlZahidCommunityWorkspace } from '../components/community/AlZahidCommunityWorkspace';
import { QuranKhatmahPlanner } from '../components/quran/QuranKhatmahPlanner';
import { QuranSurahIndexPanel } from '../components/quran/QuranSurahIndexPanel';
import { QuranThematicTree } from '../components/quran/QuranThematicTree';
import { IbtihalatTawashihStudio } from '../components/audio/IbtihalatTawashihStudio';
import { RareConcertsWorkspace } from '../components/audio/RareConcertsWorkspace';
import { FiqhCalculatorsWorkspace } from '../components/fiqh/FiqhCalculatorsWorkspace';
import { FiqhSunnahWorkspace } from '../components/fiqh/FiqhSunnahWorkspace';
import { TravelerFiqhGuidePanel } from '../components/fiqh/TravelerFiqhGuidePanel';
import { VerifiedFatwasWorkspace } from '../components/fiqh/VerifiedFatwasWorkspace';
import { ProphetsEncyclopediaWorkspace } from '../components/prophets/ProphetsEncyclopediaWorkspace';
import { SeerahTimelineWorkspace } from '../components/seerah/SeerahTimelineWorkspace';
import { AlZahidBudsWorkspace } from '../components/buds/AlZahidBudsWorkspace';
import { TazkiyahTracksWorkspace } from '../components/tazkiyah/TazkiyahTracksWorkspace';
import { AsmaUlHusnaWorkspace } from '../components/aqidah/AsmaUlHusnaWorkspace';
import { NawawiFortyWorkspace } from '../components/aqidah/NawawiFortyWorkspace';
import { YaqeenProofsWorkspace } from '../components/yaqeen/YaqeenProofsWorkspace';
import { ScholarsDirectoryWorkspace } from '../components/scholars/ScholarsDirectoryWorkspace';
import { ShareDirectLinkButton } from '../components/common/ShareDirectLinkButton';
import { MyLibraryPage } from './MyLibraryPage';
import { SearchPage } from './SearchPage';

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
  const nf = NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar;
  const [selectedBranchId, setSelectedBranchId] = useState<string>(initialBranchId || 'all');
  const [entrySearch, setEntrySearch] = useState('');
  const [showOverviewDrawer, setShowOverviewDrawer] = useState(false);
  const [selectedAgeTrackId, setSelectedAgeTrackId] = useState<string | null>(null);
  const effectiveSlug = slug === 'scholars' ? 'library' : slug;
  const [quranSubTab, setQuranSubTab] = useState<'mushaf' | 'surah-index' | 'thematic' | 'khatmah'>('mushaf');
  const [quranJumpTarget, setQuranJumpTarget] = useState<{
    surah: number;
    ayah: number;
    launchMode?: 'read_only' | 'read_and_listen';
  } | null>(null);
  const [audioSubTab, setAudioSubTab] = useState<'rare-concerts' | 'ibtihalat' | 'mushaf'>('rare-concerts');
  const [fiqhSubTab, setFiqhSubTab] = useState<'fatwas' | 'fiqh-sunnah' | 'tools' | 'traveler'>('fatwas');
  const [aqidahSubTab, setAqidahSubTab] = useState<'asma' | 'nawawi' | 'fiqh-sunnah'>('asma');
  const [justSavedEnc, setJustSavedEnc] = useState(false);

  const encyclopedia = ENCYCLOPEDIA_MAP[effectiveSlug];
  const cmsOverride = encyclopedia ? getPublishedEncyclopediaPage(encyclopedia.id) : undefined;

  useEffect(() => {
    setSelectedBranchId(initialBranchId || 'all');
    setEntrySearch('');
    setShowOverviewDrawer(false);
    if (effectiveSlug === 'quran') {
      setQuranSubTab(
        initialBranchId === 'khatmah'
          ? 'khatmah'
          : initialBranchId === 'thematic' || initialBranchId === 'quran-tadabbur'
            ? 'thematic'
            : initialBranchId === 'surah-index' || initialBranchId === 'quran-surahs'
              ? 'surah-index'
              : 'mushaf'
      );
      try {
        const rawJump = sessionStorage.getItem('zahed_quran_jump_target');
        if (rawJump) {
          const parsed = JSON.parse(rawJump) as {
            surah?: number;
            ayah?: number;
            launchMode?: 'read_only' | 'read_and_listen';
          };
          if (parsed && typeof parsed.surah === 'number' && parsed.surah >= 1 && parsed.surah <= 114) {
            setQuranSubTab('mushaf');
            setQuranJumpTarget({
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
    }
    if (effectiveSlug === 'audio') {
      setAudioSubTab(
        initialBranchId === 'ibtihalat'
          ? 'ibtihalat'
          : initialBranchId === 'mushaf'
            ? 'mushaf'
            : 'rare-concerts'
      );
    }
    if (effectiveSlug === 'fiqh') {
      setFiqhSubTab(
        initialBranchId === 'fatwas' || initialBranchId === 'fasting-itikaf'
          ? 'fatwas'
          : initialBranchId === 'traveler-fiqh'
            ? 'traveler'
            : initialBranchId === 'hajj-umrah' ||
                initialBranchId === 'inheritance-calc' ||
                initialBranchId === 'zakah-calc'
              ? 'tools'
              : initialBranchId === 'fiqh-sunnah' || initialBranchId === 'fiqh-quiz'
                ? 'fiqh-sunnah'
                : 'fatwas'
      );
    }
    if (effectiveSlug === 'aqidah') {
      setAqidahSubTab(
        initialBranchId === 'nawawi' || initialBranchId === 'nawawi-forty'
          ? 'nawawi'
          : initialBranchId === 'fiqh-sunnah'
            ? 'fiqh-sunnah'
            : 'asma'
      );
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
    return <MyLibraryPage />;
  }
  if (slug === 'global-search') {
    return <SearchPage initialQuery="" />;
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

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Compact Emerald Header Strip Across All Encyclopedias */}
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
          <div className="w-7 h-7 rounded-lg bg-[var(--zahed-gold)]/15 border border-[var(--zahed-gold)]/30 text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
            <EncyclopediaIcon iconKey={encyclopedia.iconKey} className="w-3.5 h-3.5" />
          </div>
          <h1 className="font-editorial text-sm sm:text-base font-bold text-[var(--zahed-ivory)] leading-tight truncate">
            {isAr
              ? cmsOverride?.titleAr || encyclopedia.title.ar
              : uiStrings.encyclopediaTitles[encyclopedia.id] ||
                cmsOverride?.titleEn ||
                encyclopedia.title.en}
          </h1>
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
                effectiveSlug === 'quran'
                  ? quranSubTab === 'mushaf'
                    ? undefined
                    : quranSubTab
                  : effectiveSlug === 'audio'
                    ? audioSubTab === 'rare-concerts'
                      ? undefined
                      : audioSubTab
                    : effectiveSlug === 'fiqh' && fiqhSubTab === 'traveler'
                      ? 'traveler-fiqh'
                      : selectedBranchId !== 'all'
                        ? selectedBranchId
                        : undefined,
            }}
            title={
              effectiveSlug === 'quran'
                ? isAr
                  ? quranSubTab === 'mushaf'
                    ? 'المصحف الشريف المرتل والمفسّر — الزاهد'
                    : quranSubTab === 'surah-index'
                      ? 'فهرس سور القرآن الكريم (١١٤ سورة) — الزاهد'
                      : quranSubTab === 'thematic'
                        ? 'الشجرة الموضوعية للتدبّر — الزاهد'
                        : 'خطة ختم القرآن الكريم — الزاهد'
                  : 'Noble Mushaf & Tafsir — Al-Zahid'
                : isAr
                  ? `${cmsOverride?.titleAr || encyclopedia.title.ar} — الزاهد`
                  : `${uiStrings.encyclopediaTitles[encyclopedia.id] || encyclopedia.title.en} — Al-Zahid`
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
      {effectiveSlug === 'quran' && (
        <div className="space-y-4">
          <div className="grid grid-cols-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 gap-1">
            <button
              type="button"
              onClick={() => setQuranSubTab('mushaf')}
              className={`min-h-[34px] sm:min-h-[38px] min-w-0 px-1 sm:px-2 py-1.5 rounded-lg text-[10.5px] sm:text-xs font-bold text-center leading-tight whitespace-nowrap truncate cursor-pointer transition-colors ${
                quranSubTab === 'mushaf'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {nf.mushafShort}
            </button>
            <button
              type="button"
              onClick={() => setQuranSubTab('surah-index')}
              className={`min-h-[34px] sm:min-h-[38px] min-w-0 px-1 sm:px-2 py-1.5 rounded-lg text-[10.5px] sm:text-xs font-bold text-center leading-tight whitespace-nowrap truncate cursor-pointer transition-colors ${
                quranSubTab === 'surah-index'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'الفهرس'
                : locale === 'es'
                  ? 'Índice'
                  : locale === 'fr'
                    ? 'Index'
                    : locale === 'nl'
                      ? 'Index'
                      : locale === 'de'
                        ? 'Index'
                        : locale === 'tr'
                          ? 'Fihrist'
                          : locale === 'id'
                            ? 'Daftar'
                            : locale === 'it'
                              ? 'Indice'
                              : 'Index'}
            </button>
            <button
              type="button"
              onClick={() => setQuranSubTab('thematic')}
              className={`min-h-[34px] sm:min-h-[38px] min-w-0 px-1 sm:px-2 py-1.5 rounded-lg text-[10.5px] sm:text-xs font-bold text-center leading-tight whitespace-nowrap truncate cursor-pointer transition-colors ${
                quranSubTab === 'thematic'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'الموضوعات'
                : locale === 'es'
                  ? 'Temas'
                  : locale === 'fr'
                    ? 'Thèmes'
                    : locale === 'nl'
                      ? 'Thema’s'
                      : locale === 'de'
                        ? 'Themen'
                        : locale === 'tr'
                          ? 'Konular'
                          : locale === 'id'
                            ? 'Tematik'
                            : locale === 'it'
                              ? 'Temi'
                              : 'Topics'}
            </button>
            <button
              type="button"
              onClick={() => setQuranSubTab('khatmah')}
              className={`min-h-[34px] sm:min-h-[38px] min-w-0 px-1 sm:px-2 py-1.5 rounded-lg text-[10.5px] sm:text-xs font-bold text-center leading-tight whitespace-nowrap truncate cursor-pointer transition-colors ${
                quranSubTab === 'khatmah'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'ختم القرآن'
                : locale === 'es'
                  ? 'Khatmah'
                  : locale === 'fr'
                    ? 'Khatmah'
                    : locale === 'nl'
                      ? 'Khatmah'
                      : locale === 'de'
                        ? 'Khatmah'
                        : locale === 'tr'
                          ? 'Hatim'
                          : locale === 'id'
                            ? 'Khatam'
                            : locale === 'it'
                              ? 'Khatmah'
                              : 'Khatmah'}
            </button>
          </div>

          {quranSubTab === 'mushaf' ? (
            <LiveQuranReader
              mode="mushaf"
              initialSurah={quranJumpTarget?.surah}
              initialAyah={quranJumpTarget?.ayah}
              initialLaunchMode={quranJumpTarget?.launchMode}
              initialOpenHifz={initialBranchId === 'hifz' || initialBranchId === 'quran-memorization'}
            />
          ) : quranSubTab === 'surah-index' ? (
            <QuranSurahIndexPanel
              onSelectSurah={(surah) => {
                setQuranJumpTarget({ surah, ayah: 1 });
                setQuranSubTab('mushaf');
              }}
            />
          ) : quranSubTab === 'thematic' ? (
            <QuranThematicTree
              onJumpToMushaf={(surah, ayah) => {
                setQuranJumpTarget({ surah, ayah });
                setQuranSubTab('mushaf');
              }}
            />
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--zahed-gold)]/45 bg-gradient-to-l from-[var(--zahed-petrol)] to-[#0d2f34] p-4 sm:p-5 text-[var(--zahed-ivory)] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="h-11 w-11 rounded-xl bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/40 text-[var(--zahed-gold-soft)] flex items-center justify-center shrink-0">
                    <Users className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[var(--zahed-ivory)]">
                      {locale === 'ar'
                        ? 'الختمة الجماعية بالرابط (٣٠ جزءاً)'
                        : 'Live 30-Juz Group Khatmah by Link'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 mt-0.5 leading-relaxed">
                      {locale === 'ar'
                        ? 'أنشئ ختمة مشتركة لأسرتك أو أصدقائك أو كصدقة جارية وشارك الرابط على واتساب وفيسبوك ليحجز كل شخص جزءه ويقرأه مباشرة من المصحف.'
                        : 'Create a shared 30-Juz Khatmah for family or friends and share the link so each participant reserves and reads their Juz directly in the Mushaf.'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'group_khatmah' })}
                  className="min-h-[44px] px-4 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] font-extrabold text-sm hover:opacity-95 transition-opacity shrink-0 cursor-pointer"
                >
                  {locale === 'ar' ? 'ابدأ ختمة جماعية الآن' : 'Start Group Khatmah'}
                </button>
              </div>
              <QuranKhatmahPlanner
                onJumpToMushaf={(surah, ayah, launchMode) => {
                  setQuranJumpTarget({ surah, ayah, launchMode });
                  setQuranSubTab('mushaf');
                }}
              />
            </div>
          )}
        </div>
      )}

      {slug === 'tafsir' && <LiveQuranReader mode="tafsir" />}

      {slug === 'audio' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 gap-1">
            <button
              type="button"
              onClick={() => setAudioSubTab('rare-concerts')}
              className={`min-h-[42px] min-w-0 px-2 py-2 rounded-lg text-xs sm:text-sm font-bold text-center leading-tight cursor-pointer transition-colors ${
                audioSubTab === 'rare-concerts'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'نوادر الحفلات'
                : locale === 'fr'
                  ? 'Concerts Rares'
                  : locale === 'nl'
                    ? 'Zeldzaam'
                    : locale === 'de'
                      ? 'Seltenheiten'
                      : locale === 'tr'
                        ? 'Nadir Kayıtlar'
                        : locale === 'id'
                          ? 'Rekaman Langka'
                          : locale === 'it'
                            ? 'Concerti Rari'
                            : 'Rare Concerts'}
            </button>
            <button
              type="button"
              onClick={() => setAudioSubTab('ibtihalat')}
              className={`min-h-[42px] min-w-0 px-2 py-2 rounded-lg text-xs sm:text-sm font-bold text-center leading-tight cursor-pointer transition-colors ${
                audioSubTab === 'ibtihalat'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'ابتهالات وأدعية'
                : locale === 'fr'
                  ? 'Ibtihalat & Douas'
                  : locale === 'nl'
                    ? 'Ibtihalat & Dua'
                    : locale === 'de'
                      ? 'Ibtihalat & Dua'
                      : locale === 'tr'
                        ? 'İbtihal & Dua'
                        : locale === 'id'
                          ? 'Ibtihal & Doa'
                          : locale === 'it'
                            ? 'Ibtihalat & Dua'
                            : 'Ibtihalat & Duas'}
            </button>
            <button
              type="button"
              onClick={() => setAudioSubTab('mushaf')}
              className={`min-h-[42px] min-w-0 px-2 py-2 rounded-lg text-xs sm:text-sm font-bold text-center leading-tight cursor-pointer transition-colors ${
                audioSubTab === 'mushaf'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'المصحف الصوتي'
                : locale === 'fr'
                  ? 'Coran Audio'
                  : locale === 'nl'
                    ? 'Audio Koran'
                    : locale === 'de'
                      ? 'Audio-Koran'
                      : locale === 'tr'
                        ? 'Sesli Mushaf'
                        : locale === 'id'
                          ? 'Mushaf Audio'
                          : locale === 'it'
                            ? 'Corano Audio'
                            : 'Full Audio Quran'}
            </button>
          </div>

          {audioSubTab === 'rare-concerts' ? (
            <RareConcertsWorkspace />
          ) : audioSubTab === 'ibtihalat' ? (
            <IbtihalatTawashihStudio />
          ) : (
            <LiveQuranReader mode="audio" initialSchool="rare" />
          )}
        </div>
      )}

      {slug === 'fiqh' && (
        <div className="space-y-4">
          {/* Clean 4-Tab Switch inside Fiqh: Fatwas & Fasting | Fiqh al-Sunnah | Calculators & Hajj | Traveler */}
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 gap-1.5 shadow-xs">
            <button
              type="button"
              onClick={() => setFiqhSubTab('fatwas')}
              className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                fiqhSubTab === 'fatwas'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'الفتاوى والأحكام والصيام'
                : locale === 'es'
                  ? 'Fatuas y Ayuno'
                  : locale === 'fr'
                    ? 'Fatwas & Jeûne'
                    : locale === 'nl'
                      ? 'Fatwa’s & Vasten'
                      : locale === 'de'
                        ? 'Fatwas & Fasten'
                        : locale === 'tr'
                          ? 'Fetvalar ve Oruç'
                          : locale === 'id'
                            ? 'Fatwa & Puasa'
                            : locale === 'it'
                              ? 'Fatwa e Digiuno'
                              : 'Fatwas & Fasting'}
            </button>
            <button
              type="button"
              onClick={() => setFiqhSubTab('fiqh-sunnah')}
              className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                fiqhSubTab === 'fiqh-sunnah'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {nf.fiqhSunnahTab}
            </button>
            <button
              type="button"
              onClick={() => setFiqhSubTab('tools')}
              className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                fiqhSubTab === 'tools'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {nf.fiqhToolsTab}
            </button>
            <button
              type="button"
              onClick={() => setFiqhSubTab('traveler')}
              className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                fiqhSubTab === 'traveler'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'المسافر والمغترب'
                : locale === 'fr'
                  ? 'Voyageur & Expat'
                  : locale === 'nl'
                    ? 'Reiziger & Buitenland'
                    : locale === 'de'
                      ? 'Reisende & Ausland'
                      : locale === 'tr'
                        ? 'Yolcu & Gurbet'
                        : locale === 'id'
                          ? 'Musafir & Rantau'
                          : locale === 'it'
                            ? 'Viaggiatore & Estero'
                            : 'Traveler & Abroad'}
            </button>
          </div>

          {fiqhSubTab === 'fatwas' ? (
            <VerifiedFatwasWorkspace
              initialCategory={initialBranchId === 'fasting-itikaf' ? 'fasting_itikaf' : 'all'}
            />
          ) : fiqhSubTab === 'fiqh-sunnah' ? (
            <FiqhSunnahWorkspace
              initialMode={initialBranchId === 'fiqh-quiz' ? 'quiz' : 'index'}
            />
          ) : fiqhSubTab === 'traveler' ? (
            <TravelerFiqhGuidePanel />
          ) : (
            <FiqhCalculatorsWorkspace
              initialTab={
                initialBranchId === 'hajj-umrah'
                  ? 'hajj-umrah'
                  : initialBranchId === 'inheritance-calc'
                    ? 'inheritance'
                    : 'zakah'
              }
            />
          )}
        </div>
      )}

      {slug === 'yaqeen' && <YaqeenProofsWorkspace initialBranchId={initialBranchId} />}
      {slug === 'hadith' && <LiveHadithReader initialBranchId={initialBranchId} />}
      {slug === 'adhkar' && <LiveAdhkarReader initialBranchId={initialBranchId} />}
      {slug === 'aqidah' && (
        <div className="space-y-4">
          <div className="inline-flex flex-wrap rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 gap-1">
            <button
              type="button"
              onClick={() => setAqidahSubTab('asma')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                aqidahSubTab === 'asma'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'أسماء الله الحسنى والعقيدة'
                : locale === 'es'
                  ? '99 Nombres y Credo'
                  : locale === 'fr'
                    ? '99 Noms & Croyance'
                    : locale === 'nl'
                      ? '99 Namen & Geloofsleer'
                      : locale === 'de'
                        ? '99 Namen & Glaubenslehre'
                        : locale === 'tr'
                          ? 'Esmaül Hüsna ve Akide'
                          : locale === 'id'
                            ? 'Asmaul Husna & Akidah'
                            : locale === 'it'
                              ? '99 Nomi e Credo'
                              : '99 Names & Aqidah'}
            </button>
            <button
              type="button"
              onClick={() => setAqidahSubTab('nawawi')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                aqidahSubTab === 'nawawi'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {locale === 'ar'
                ? 'الأربعون النووية مشروحة'
                : locale === 'es'
                  ? '40 Hadices de An-Nawawi'
                  : locale === 'fr'
                    ? '40 Hadiths d’An-Nawawi'
                    : locale === 'nl'
                      ? '40 Hadith van An-Nawawi'
                      : locale === 'de'
                        ? '40 Hadithe von An-Nawawi'
                        : locale === 'tr'
                          ? 'İmam Nevevi 40 Hadis'
                          : locale === 'id'
                            ? 'Arbain Nawawi'
                            : locale === 'it'
                              ? '40 Hadith di An-Nawawi'
                              : 'Al-Nawawi’s 40 Hadith'}
            </button>
            <button
              type="button"
              onClick={() => setAqidahSubTab('fiqh-sunnah')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                aqidahSubTab === 'fiqh-sunnah'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {nf.fiqhSunnahTab}
            </button>
          </div>
          {aqidahSubTab === 'asma' ? (
            <AsmaUlHusnaWorkspace />
          ) : aqidahSubTab === 'nawawi' ? (
            <NawawiFortyWorkspace />
          ) : (
            <FiqhSunnahWorkspace />
          )}
        </div>
      )}
      {slug === 'prophets' && <ProphetsEncyclopediaWorkspace initialBranchId={initialBranchId} />}
      {slug === 'seerah' && <SeerahTimelineWorkspace initialBranchId={initialBranchId} />}
      {slug === 'tazkiyah' && <TazkiyahTracksWorkspace />}
      {slug === 'buds' && (
        <AlZahidBudsWorkspace
          initialTab={
            initialBranchId === 'videos'
              ? 'videos'
              : initialBranchId === 'stories' || initialBranchId === 'buds-stories'
                ? 'stories'
                : 'play'
          }
        />
      )}
      {slug === 'studio' && <AlZahidStudioWorkspace />}
      {slug === 'community' && (
        <AlZahidCommunityWorkspace
          initialTab={initialBranchId === 'circles' ? 'circles' : undefined}
        />
      )}
      {effectiveSlug === 'library' && (
        <ScholarsDirectoryWorkspace
          initialMode={initialBranchId === 'compare' ? 'compare' : 'directory'}
        />
      )}

      {/* =====================================================================
          2. INTERACTIVE BRANCH BAR + DIRECT PUBLISHED ENTRIES (RIGHT AT THE TOP!)
          ===================================================================== */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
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
                    if (effectiveSlug === 'quran') {
                      if (branch.id === 'khatmah') setQuranSubTab('khatmah');
                      else if (branch.id === 'thematic' || branch.id === 'quran-tadabbur') setQuranSubTab('thematic');
                      else if (branch.id === 'surah-index' || branch.id === 'quran-surahs') setQuranSubTab('surah-index');
                      else setQuranSubTab('mushaf');
                    } else if (effectiveSlug === 'audio') {
                      if (branch.id === 'ibtihalat') setAudioSubTab('ibtihalat');
                      else if (branch.id === 'mushaf') setAudioSubTab('mushaf');
                      else setAudioSubTab('rare-concerts');
                    } else if (effectiveSlug === 'fiqh') {
                      if (branch.id === 'inheritance-calc') {
                        navigate({ view: 'inheritance' });
                        return;
                      }
                      if (branch.id === 'zakah-calc') {
                        navigate({ view: 'zakah' });
                        return;
                      }
                      if (branch.id === 'traveler-fiqh') setFiqhSubTab('traveler');
                      else if (branch.id === 'hajj-umrah') {
                        setFiqhSubTab('tools');
                      } else {
                        setFiqhSubTab('fiqh-sunnah');
                      }
                    } else if (effectiveSlug === 'aqidah') {
                      setAqidahSubTab(branch.id === 'fiqh-sunnah' ? 'fiqh-sunnah' : 'asma');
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
                  className="text-start p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 hover:border-[var(--accent-gold)] transition-colors space-y-3 cursor-pointer flex flex-col justify-between"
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

      {/* Custom CMS Blocks (if published by Admin) */}
      {cmsOverride && cmsOverride.blocks.length > 0 && (
        <CmsBlocksRenderer blocks={cmsOverride.blocks} />
      )}

      {/* Interactive Age Tracks for Al-Zahid Buds */}
      {encyclopedia.ageTracks && encyclopedia.ageTracks.length > 0 && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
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
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                  }`}
                >
                  {track.range[lang]}
                </button>
              );
            })}
          </div>

          {selectedAgeTrack && (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-1.5">
              <div className="text-xs font-semibold text-[var(--accent-secondary)]">
                {selectedAgeTrack.range[lang]} · {selectedAgeTrack.approach[lang]}
              </div>
              <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                {selectedAgeTrack.title[lang]}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {selectedAgeTrack.description[lang]}
              </p>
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
