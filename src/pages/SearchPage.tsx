import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  Compass,
  GraduationCap,
  Loader2,
  Scale,
  ScrollText,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useContent } from '../context/ContentContext';
import { CATALOG_STATS, toArabicDigits } from '../data/catalogStats';
import { ENCYCLOPEDIAS, ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import { SCHOLARS_ENCYCLOPEDIAS } from '../data/scholarsRegistry';
import { pickLoc8 } from '../data/scholarsHelpers';
import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import { ASMA_UL_HUSNA } from '../data/asmaUlHusnaData';
import { CURATED_AUTHENTIC_HADITHS } from '../data/hadithCuratedData';
import { NAWAWI_FORTY_EXPLAINED } from '../data/nawawiFortyData';
import { AUTHENTIC_HADITH_QUDSI } from '../data/hadithQudsiData';
import { RIYAD_SALIHIN_HADITHS } from '../data/riyadSalihinData';
import { FIQH_SUNNAH_BOOKS } from '../data/fiqhSunnahData';
import { FIQH_DAILY_CHAPTERS } from '../data/fiqhDailyEncyclopediaData';
import { VERIFIED_FATWAS } from '../data/verifiedFatwasData';
import { QURANIC_PROPHETS } from '../data/prophetsEncyclopediaData';
import { PROPHETIC_GHAZAWAT, SEERAH_BIOGRAPHIES } from '../data/seerahComprehensiveData';
import { COMPREHENSIVE_VERIFIED_DUAS } from '../data/comprehensiveDuasData';
import { TAZKIYAH_DOSSIERS } from '../data/tazkiyahEncyclopediaData';
import { PATH_TO_ALLAH_STATIONS } from '../data/pathToAllahData';
import { PROPHETIC_ADAB_CHAPTERS } from '../data/propheticAdabData';
import {
  getWisdomChapterById,
  WISDOM_CHAPTERS,
  WISDOM_SAYINGS,
} from '../data/wisdomSayingsData';
import { AQIDAH_CHAPTERS } from '../data/aqidahEncyclopediaData';
import { MIRACLES_ARTICLES } from '../data/scientificMiraclesData';
import { ALL_HUMAN_SUITE_CHAPTERS } from '../data/womanYouthRelationsSuiteData';
import { ALL_YAQEEN_ARTICLES } from '../data/yaqeenDeepExpansion';
import { BRAAEM_GRANDPA_STORIES } from '../data/braaemAlZahidStories';
import {
  AZHAR_BOOKS,
  AZHAR_ENCYCLOPEDIAS,
} from '../yaqeen-atlas/data/azharEncyclopedias';
import { loadQuestionsByLanguage } from '../yaqeen-atlas/data';
import type { DoubtEntry, LanguageCode } from '../yaqeen-atlas/types/encyclopedia';
import {
  searchAllQuranAyahs,
  type QuranSearchHit,
} from '../lib/quranSearchService';
import {
  buildExcerptSnippet,
  extractArabicRoot,
  findDidYouMeanSuggestion,
  scoreDocumentAgainstQuery,
  tokenizeNormalized,
  type SearchMatchKind,
} from '../lib/arabicSearch';
import type { AppRoute, EncyclopediaGroupId } from '../types/zahed';
import { EncyclopediaIcon } from '../components/EncyclopediaIcon';

const GROUP_IDS: EncyclopediaGroupId[] = ['islamic', 'human', 'tools'];

type SearchCategoryKind =
  | 'entry'
  | 'quran'
  | 'hadith'
  | 'yaqeen'
  | 'book'
  | 'scholar'
  | 'fiqh'
  | 'encyclopedia'
  | 'branch';

type SearchKindFilter =
  | 'all'
  | 'quran'
  | 'hadith'
  | 'yaqeen'
  | 'scholar'
  | 'fiqh'
  | 'structure';

const MATCH_KIND_LABELS: Record<SearchMatchKind, { ar: string; en: string }> = {
  exact: { ar: 'مطابقة دقيقة', en: 'Exact Match' },
  normalized: { ar: 'تطبيع عربي', en: 'Normalized Match' },
  root: { ar: 'جذر عربي تقريبي', en: 'Arabic Root Match' },
  fuzzy: { ar: 'تصحيح إملائي تلقائي', en: 'Typo-Tolerant Match' },
};

const KIND_BADGE_LABELS: Record<SearchCategoryKind, { ar: string; en: string }> = {
  entry: { ar: 'محتوى موثّق', en: 'Verified Entry' },
  quran: { ar: 'القرآن الكريم', en: 'Holy Quran' },
  hadith: { ar: 'الحديث والسنّة', en: 'Prophetic Hadith' },
  yaqeen: { ar: 'اليقين والبراهين', en: 'Certainty & Proofs' },
  book: { ar: 'موسوعة وكتاب أزهري', en: 'Al-Azhar Book' },
  scholar: { ar: 'كبار العلماء', en: 'Grand Scholars' },
  fiqh: { ar: 'الفقه والفتاوى', en: 'Fiqh & Fatwas' },
  encyclopedia: { ar: 'موسوعة', en: 'Encyclopedia' },
  branch: { ar: 'فرع وموضوع', en: 'Branch & Topic' },
};

interface SearchResultItem {
  key: string;
  kind: SearchCategoryKind;
  route: AppRoute;
  quranJump?: { surah: number; ayah: number };
  iconKey?: string;
  group: EncyclopediaGroupId;
  title: string;
  parentTitle?: string;
  sourceLabel?: string;
  snippet: string;
  score: number;
  matchKind: SearchMatchKind;
}

interface SearchPageProps {
  initialQuery?: string;
}

function mapLocaleToYaqeenLang(locale: string): LanguageCode {
  const supported: LanguageCode[] = ['ar', 'en', 'fr', 'de', 'nl', 'tr', 'id', 'es', 'ur'];
  return supported.includes(locale as LanguageCode)
    ? (locale as LanguageCode)
    : 'ar';
}

function pickLocalizedMap(
  map: Partial<Record<LanguageCode, string>> | undefined,
  code: LanguageCode
): string {
  if (!map) return '';
  return map[code] || map.ar || map.en || '';
}

export const SearchPage: React.FC<SearchPageProps> = ({ initialQuery = '' }) => {
  const { lang, locale, t, navigate } = useApp();
  const { publishedEntries } = useContent();
  const [query, setQuery] = useState(initialQuery);
  const [groupFilter, setGroupFilter] = useState<'all' | EncyclopediaGroupId>('all');
  const [kindFilter, setKindFilter] = useState<SearchKindFilter>('all');
  const [visibleCount, setVisibleCount] = useState(40);

  // Lazy async search corpora: 6,236 Quran Ayahs + 100 Yaqeen Atlas Q&As
  const [quranHits, setQuranHits] = useState<QuranSearchHit[]>([]);
  const [isSearchingQuran, setIsSearchingQuran] = useState(false);
  const [yaqeenQuestions, setYaqeenQuestions] = useState<DoubtEntry[]>([]);

  const isAr = lang === 'ar';
  const atlasLang = mapLocaleToYaqeenLang(locale);
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setVisibleCount(40);
  }, [query, groupFilter, kindFilter]);

  // Lazily load the 100 Yaqeen Q&As for the active language only once user starts typing
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return;
    let cancelled = false;
    loadQuestionsByLanguage(atlasLang)
      .then((list) => {
        if (!cancelled) setYaqeenQuestions(list);
      })
      .catch(() => {
        // fail silently if offline
      });
    return () => {
      cancelled = true;
    };
  }, [query, atlasLang]);

  // Debounced live search across all 6,236 Quran Ayahs
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setQuranHits([]);
      setIsSearchingQuran(false);
      return;
    }
    let cancelled = false;
    setIsSearchingQuran(true);
    const timer = window.setTimeout(() => {
      searchAllQuranAyahs(trimmed, lang, 18)
        .then((hits) => {
          if (!cancelled) setQuranHits(hits);
        })
        .catch(() => {
          if (!cancelled) setQuranHits([]);
        })
        .finally(() => {
          if (!cancelled) setIsSearchingQuran(false);
        });
    }, 260);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, lang]);

  // Build vocabulary for "Did you mean...?" suggestions across all pillars
  const suggestionVocabulary = useMemo(() => {
    const terms: string[] = [];
    for (const enc of ENCYCLOPEDIAS) {
      terms.push(enc.title.ar, enc.shortTitle.ar, enc.title.en);
      for (const b of enc.branches) {
        terms.push(b.title.ar, ...b.focusTopics.ar);
      }
    }
    for (const sc of SCHOLARS_ENCYCLOPEDIAS) {
      terms.push(sc.name.ar, sc.name.en);
    }
    for (const az of AZHAR_ENCYCLOPEDIAS) {
      terms.push(az.titleByLang.ar || '', az.authorByLang.ar || '');
    }
    for (const s of QURAN_SURAHS) {
      terms.push(s.nameAr, s.nameEn);
    }
    for (const a of ASMA_UL_HUSNA) {
      terms.push(a.arabic);
    }
    for (const p of QURANIC_PROPHETS) {
      terms.push(p.nameAr, p.nameEn);
    }
    for (const entry of publishedEntries) {
      terms.push(entry.titleAr, entry.sourceName, ...(entry.tags || []));
    }
    return terms.filter(Boolean);
  }, [publishedEntries]);

  const activeRoots = useMemo(() => {
    return tokenizeNormalized(query)
      .map((tok) => extractArabicRoot(tok))
      .filter((r) => r.length >= 3);
  }, [query]);

  const allResults = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];
    const trimmed = query.trim();

    // When query is empty, show curated overview of Core Encyclopedias + Grand Scholars + Al-Azhar Encyclopedias
    if (!trimmed) {
      if (kindFilter === 'all' || kindFilter === 'structure') {
        for (const enc of ENCYCLOPEDIAS) {
          if (groupFilter !== 'all' && enc.group !== groupFilter) continue;
          items.push({
            key: `enc-${enc.id}`,
            kind: 'encyclopedia',
            route: { view: 'encyclopedia', slug: enc.id },
            iconKey: enc.iconKey,
            group: enc.group,
            title: enc.title[lang],
            snippet: enc.subtitle[lang],
            score: 100 - enc.order * 0.2,
            matchKind: 'exact',
          });
        }
      }
      if ((kindFilter === 'all' || kindFilter === 'scholar') && (groupFilter === 'all' || groupFilter === 'islamic')) {
        for (const sc of SCHOLARS_ENCYCLOPEDIAS) {
          items.push({
            key: `scholar-${sc.id}`,
            kind: 'scholar',
            route: { view: 'scholar', scholarId: sc.id },
            group: 'islamic',
            title: pickLoc8(sc.name, locale),
            parentTitle: isAr ? 'مكتبة كبار العلماء الأزهريين' : 'Grand Al-Azhar Scholars',
            snippet: pickLoc8(sc.epithet, locale),
            score: 85 - sc.order * 0.2,
            matchKind: 'exact',
          });
        }
      }
      if ((kindFilter === 'all' || kindFilter === 'yaqeen') && (groupFilter === 'all' || groupFilter === 'islamic')) {
        for (const az of AZHAR_ENCYCLOPEDIAS.slice(0, 14)) {
          items.push({
            key: `azhar-enc-${az.id}`,
            kind: 'book',
            route: { view: 'encyclopedia', slug: 'yaqeen', branchId: 'encyclopedias' },
            group: 'islamic',
            title: pickLocalizedMap(az.titleByLang, atlasLang),
            parentTitle: isAr ? 'موسوعات الأزهر واليقين' : 'Al-Azhar & Yaqeen Encyclopedias',
            sourceLabel: pickLocalizedMap(az.authorByLang, atlasLang),
            snippet: pickLocalizedMap(az.ideaSummaryByLang, atlasLang),
            score: 75,
            matchKind: 'exact',
          });
        }
      }
      return items.sort((a, b) => b.score - a.score);
    }

    // 1. Published Verified Content Entries
    if (kindFilter === 'all' || kindFilter === 'structure') {
      for (const entry of publishedEntries) {
        const enc = ENCYCLOPEDIA_MAP[entry.encyclopediaId];
        if (!enc) continue;
        if (groupFilter !== 'all' && enc.group !== groupFilter) continue;

        const scored = scoreDocumentAgainstQuery(trimmed, {
          title: `${entry.titleAr} ${entry.titleEn || ''}`,
          subtitle: `${entry.summaryAr || ''} ${entry.summaryEn || ''} ${entry.surahNameAr || ''} ${entry.hadithNarrator || ''}`,
          body: `${entry.bodyAr} ${entry.bodyEn || ''}`,
          tags: entry.tags,
          source: `${entry.sourceName} ${entry.sourceAuthor || ''} ${entry.commentatorName || ''}`,
        });

        if (scored) {
          items.push({
            key: `entry-${entry.id}`,
            kind: 'entry',
            route: { view: 'entry', id: entry.id },
            iconKey: enc.iconKey,
            group: enc.group,
            title: isAr ? entry.titleAr : entry.titleEn || entry.titleAr,
            parentTitle: enc.shortTitle[lang],
            sourceLabel: entry.sourceName,
            snippet: buildExcerptSnippet(
              isAr
                ? entry.summaryAr || entry.bodyAr
                : entry.summaryEn || entry.bodyEn || entry.bodyAr,
              trimmed,
              190
            ),
            score: scored.score + 22,
            matchKind: scored.matchKind,
          });
        }
      }
    }

    // 2. All 25 Core Encyclopedias & Branches
    if (kindFilter === 'all' || kindFilter === 'structure') {
      for (const enc of ENCYCLOPEDIAS) {
        if (groupFilter !== 'all' && enc.group !== groupFilter) continue;
        const encScored = scoreDocumentAgainstQuery(trimmed, {
          title: `${enc.title.ar} ${enc.title.en} ${enc.shortTitle.ar}`,
          subtitle: `${enc.subtitle.ar} ${enc.subtitle.en}`,
          body: `${enc.mission.ar} ${enc.mission.en}`,
        });
        if (encScored) {
          items.push({
            key: `enc-${enc.id}`,
            kind: 'encyclopedia',
            route: { view: 'encyclopedia', slug: enc.id },
            iconKey: enc.iconKey,
            group: enc.group,
            title: enc.title[lang],
            snippet: enc.subtitle[lang],
            score: encScored.score + 16,
            matchKind: encScored.matchKind,
          });
        }

        for (const branch of enc.branches) {
          const branchScored = scoreDocumentAgainstQuery(trimmed, {
            title: `${branch.title.ar} ${branch.title.en}`,
            subtitle: `${branch.summary.ar} ${branch.summary.en}`,
            tags: [...branch.focusTopics.ar, ...branch.focusTopics.en],
          });
          if (branchScored) {
            items.push({
              key: `branch-${enc.id}-${branch.id}`,
              kind: 'branch',
              route: { view: 'encyclopedia', slug: enc.id, branchId: branch.id },
              iconKey: enc.iconKey,
              group: enc.group,
              title: branch.title[lang],
              parentTitle: enc.shortTitle[lang],
              snippet: branch.summary[lang],
              score: branchScored.score + 4,
              matchKind: branchScored.matchKind,
            });
          }
        }
      }
    }

    // 3. Quran Surahs (114) + Live Full Quran Ayahs (6,236)
    if ((kindFilter === 'all' || kindFilter === 'quran') && (groupFilter === 'all' || groupFilter === 'islamic')) {
      for (const s of QURAN_SURAHS) {
        const scored = scoreDocumentAgainstQuery(trimmed, {
          title: `سورة ${s.nameAr} ${s.nameAr} Surah ${s.nameEn} ${s.nameEn}`,
          subtitle: `${s.revelationType === 'makki' ? 'مكية مكي' : 'مدنية مدني'} ${s.number}`,
        });
        if (scored && scored.score >= 22) {
          items.push({
            key: `surah-${s.number}`,
            kind: 'quran',
            route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
            quranJump: { surah: s.number, ayah: 1 },
            group: 'islamic',
            title: isAr ? `سورة ${s.nameAr}` : `Surah ${s.nameEn} (${s.nameAr})`,
            parentTitle: isAr ? 'مصحف الزاهد الميسّر' : 'Mushaf Al-Zahid',
            sourceLabel: isAr
              ? `${s.revelationType === 'makki' ? 'مكية' : 'مدنية'} · ${toArabicDigits(s.ayahCount)} آية`
              : `${s.revelationType === 'makki' ? 'Meccan' : 'Medinan'} · ${s.ayahCount} verses`,
            snippet: isAr
              ? `افتح سورة ${s.nameAr} مباشرة في المصحف الشريف للتلاوة والتدبر والتفسير.`
              : `Open Surah ${s.nameEn} directly in the Holy Mushaf for reading, audio, and Tafsir.`,
            score: scored.score + 20,
            matchKind: scored.matchKind,
          });
        }
      }

      for (const hit of quranHits) {
        items.push({
          key: `ayah-${hit.surahNumber}-${hit.ayahNumber}`,
          kind: 'quran',
          route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
          quranJump: { surah: hit.surahNumber, ayah: hit.ayahNumber },
          group: 'islamic',
          title: isAr
            ? `سورة ${hit.surahNameAr} · آية ${toArabicDigits(hit.ayahNumber)}`
            : `Surah ${hit.surahNameEn} · Verse ${hit.ayahNumber}`,
          parentTitle: isAr ? 'القرآن الكريم' : 'Holy Quran',
          snippet: buildExcerptSnippet(hit.text, trimmed, 220),
          score: Math.min(98, 44 + hit.score * 0.45),
          matchKind: hit.matchType === 'fuzzy' ? 'fuzzy' : 'exact',
        });
      }
    }

    // 4. All 62 Al-Azhar & Yaqeen Encyclopedias + 85 Full Books + 100 Q&As + Yaqeen Deep Articles
    if ((kindFilter === 'all' || kindFilter === 'yaqeen') && (groupFilter === 'all' || groupFilter === 'islamic')) {
      for (const az of AZHAR_ENCYCLOPEDIAS) {
        const titleAr = az.titleByLang.ar || '';
        const titleLoc = pickLocalizedMap(az.titleByLang, atlasLang);
        const authorAr = az.authorByLang.ar || '';
        const authorLoc = pickLocalizedMap(az.authorByLang, atlasLang);
        const summaryLoc = pickLocalizedMap(az.ideaSummaryByLang, atlasLang);
        const scored = scoreDocumentAgainstQuery(trimmed, {
          title: `${titleAr} ${titleLoc}`,
          subtitle: `${authorAr} ${authorLoc}`,
          body: `${az.ideaSummaryByLang.ar || ''} ${summaryLoc}`,
        });
        if (scored && scored.score >= 16) {
          const firstBookId = az.volumeIds[0];
          items.push({
            key: `azhar-enc-${az.id}`,
            kind: 'book',
            route: {
              view: 'encyclopedia',
              slug: 'yaqeen',
              branchId: firstBookId ? `book:${firstBookId}:0` : 'encyclopedias',
            },
            group: 'islamic',
            title: titleLoc || titleAr,
            parentTitle: isAr ? 'الموسوعات الأزهرية الكاملة' : 'Al-Azhar Full Encyclopedias',
            sourceLabel: authorLoc || authorAr,
            snippet: buildExcerptSnippet(summaryLoc, trimmed, 190),
            score: scored.score + 14,
            matchKind: scored.matchKind,
          });
        }
      }

      for (const book of AZHAR_BOOKS) {
        const titleAr = book.titleByLang.ar || '';
        const titleLoc = pickLocalizedMap(book.titleByLang, atlasLang);
        const authorLoc = pickLocalizedMap(book.authorByLang, atlasLang);
        const descLoc = pickLocalizedMap(book.descriptionByLang, atlasLang);
        const subLoc = pickLocalizedMap(book.subtitleByLang, atlasLang);
        const scored = scoreDocumentAgainstQuery(trimmed, {
          title: `${titleAr} ${titleLoc} ${book.shortVolumeTitleAr}`,
          subtitle: `${authorLoc} ${book.authorByLang.ar || ''} ${subLoc}`,
          body: `${book.descriptionByLang.ar || ''} ${descLoc}`,
        });
        if (scored && scored.score >= 18) {
          items.push({
            key: `azhar-book-${book.id}`,
            kind: 'book',
            route: {
              view: 'encyclopedia',
              slug: 'yaqeen',
              branchId: `book:${book.id}:0`,
            },
            group: 'islamic',
            title: titleLoc || titleAr,
            parentTitle: isAr ? 'كتب اليقين والأزهر' : 'Yaqeen & Al-Azhar Books',
            sourceLabel: `${authorLoc} · ${isAr ? book.editionLabelAr : book.editionLabelEn}`,
            snippet: buildExcerptSnippet(descLoc || subLoc, trimmed, 190),
            score: scored.score + 10,
            matchKind: scored.matchKind,
          });
        }
      }

      for (const qItem of yaqeenQuestions) {
        const scored = scoreDocumentAgainstQuery(trimmed, {
          title: qItem.question_title,
          subtitle: `${qItem.category} ${(qItem.youth_phrasings || []).join(' ')}`,
          body: `${qItem.tldr_summary} ${qItem.logical_response} ${qItem.scriptural_response}`,
          tags: qItem.tags,
        });
        if (scored && scored.score >= 18) {
          items.push({
            key: `yaqeen-q-${qItem.id}`,
            kind: 'yaqeen',
            route: {
              view: 'encyclopedia',
              slug: 'yaqeen',
              branchId: `question:${qItem.id}@${qItem.category_id}`,
            },
            group: 'islamic',
            title: qItem.question_title,
            parentTitle: isAr
              ? `اليقين والبراهين · ${qItem.category}`
              : `Certainty & Proofs · ${qItem.category}`,
            snippet: buildExcerptSnippet(qItem.tldr_summary, trimmed, 200),
            score: scored.score + 15,
            matchKind: scored.matchKind,
          });
        }
      }

      for (const art of ALL_YAQEEN_ARTICLES) {
        const titleLoc = art.title[locale] || art.title.ar;
        const questionLoc = art.question[locale] || art.question.ar;
        const answerLoc = art.dialogueAnswer[locale] || art.dialogueAnswer.ar;
        const scored = scoreDocumentAgainstQuery(trimmed, {
          title: `${art.title.ar} ${titleLoc} ${art.question.ar}`,
          subtitle: questionLoc,
          body: `${art.dialogueAnswer.ar} ${answerLoc}`,
          tags: [...art.keywordsAr, ...art.keywordsEn],
        });
        if (scored && scored.score >= 18) {
          items.push({
            key: `yaqeen-art-${art.id}`,
            kind: 'yaqeen',
            route: { view: 'encyclopedia', slug: 'yaqeen', branchId: art.id },
            group: 'islamic',
            title: titleLoc,
            parentTitle: isAr ? 'موسوعة اليقين والبراهين' : 'Certainty & Proofs',
            snippet: buildExcerptSnippet(answerLoc, trimmed, 195),
            score: scored.score + 8,
            matchKind: scored.matchKind,
          });
        }
      }
    }

    // 5. All 18 Grand Scholars + Their Volumes & Chapters
    if ((kindFilter === 'all' || kindFilter === 'scholar') && (groupFilter === 'all' || groupFilter === 'islamic')) {
      for (const sc of SCHOLARS_ENCYCLOPEDIAS) {
        const sName = pickLoc8(sc.name, locale);
        const sTag = pickLoc8(sc.epithet, locale);
        const scScored = scoreDocumentAgainstQuery(trimmed, {
          title: `${sc.name.ar} ${sc.name.en} ${sName}`,
          subtitle: `${sc.epithet.ar} ${sTag}`,
          body: `${sc.biography.ar || ''} ${sc.biography.en || ''}`,
        });
        if (scScored && scScored.score >= 18) {
          items.push({
            key: `scholar-${sc.id}`,
            kind: 'scholar',
            route: { view: 'scholar', scholarId: sc.id },
            group: 'islamic',
            title: sName,
            parentTitle: isAr ? 'مكتبة كبار العلماء الأزهريين' : 'Grand Al-Azhar Scholars',
            snippet: buildExcerptSnippet(sTag, trimmed, 190),
            score: scScored.score + 16,
            matchKind: scScored.matchKind,
          });
        }

        for (const vol of sc.volumes) {
          const vTitle = pickLoc8(vol.title, locale);
          for (const ch of vol.chapters) {
            const chTitle = pickLoc8(ch.title, locale);
            const chScored = scoreDocumentAgainstQuery(trimmed, {
              title: `${ch.title.ar} ${chTitle}`,
              subtitle: `${ch.summary.ar} ${pickLoc8(ch.summary, locale)}`,
              body: isAr ? ch.bodyAr : ch.bodyEn,
              tags: ch.keywords,
            });
            if (chScored && chScored.score >= 20) {
              items.push({
                key: `scholar-ch-${sc.id}-${ch.id}`,
                kind: 'scholar',
                route: {
                  view: 'scholar',
                  scholarId: sc.id,
                  volumeId: vol.id,
                  chapterId: ch.id,
                },
                group: 'islamic',
                title: chTitle,
                parentTitle: `${sName} · ${vTitle}`,
                snippet: buildExcerptSnippet(isAr ? ch.bodyAr : ch.bodyEn, trimmed, 195),
                score: chScored.score + 6,
                matchKind: chScored.matchKind,
              });
            }
          }
        }
      }
    }

    // 6. Prophetic Sunnah & Hadith (Curated, 40 Nawawi, Hadith Qudsi, Riyad al-Salihin)
    if ((kindFilter === 'all' || kindFilter === 'hadith') && (groupFilter === 'all' || groupFilter === 'islamic')) {
      for (const h of CURATED_AUTHENTIC_HADITHS) {
        const scored = scoreDocumentAgainstQuery(trimmed, {
          title: `${h.titleAr} ${h.titleEn}`,
          subtitle: `${h.narratorAr} ${h.sourceAr}`,
          body: `${h.textAr} ${h.textEn}`,
          tags: h.keywords,
        });
        if (scored && scored.score >= 18) {
          items.push({
            key: `hadith-${h.id}`,
            kind: 'hadith',
            route: { view: 'encyclopedia', slug: 'hadith', branchId: 'books' },
            group: 'islamic',
            title: isAr ? h.titleAr : h.titleEn,
            parentTitle: isAr ? 'الحديث الشريف والسنّة' : 'Prophetic Sunnah',
            sourceLabel: isAr ? `${h.sourceAr} · ${h.gradeAr}` : `${h.sourceEn} · ${h.gradeEn}`,
            snippet: buildExcerptSnippet(isAr ? h.textAr : h.textEn, trimmed, 200),
            score: scored.score + 10,
            matchKind: scored.matchKind,
          });
        }
      }

      for (const nw of NAWAWI_FORTY_EXPLAINED) {
        const scored = scoreDocumentAgainstQuery(trimmed, {
          title: `${nw.titleAr} ${nw.titleEn} الأربعون النووية`,
          subtitle: `${nw.narratorAr} ${nw.sourceAr}`,
          body: `${nw.textAr} ${nw.explanationAr} ${nw.textEn}`,
        });
        if (scored && scored.score >= 18) {
          items.push({
            key: `nawawi-${nw.number}`,
            kind: 'hadith',
            route: { view: 'encyclopedia', slug: 'aqidah', branchId: 'nawawi' },
            group: 'islamic',
            title: isAr
              ? `الحديث ${toArabicDigits(nw.number)}: ${nw.titleAr}`
              : `Hadith #${nw.number}: ${nw.titleEn}`,
            parentTitle: isAr ? 'الأربعون النووية' : "Al-Nawawi's Forty Hadith",
            sourceLabel: nw.sourceAr,
            snippet: buildExcerptSnippet(isAr ? nw.textAr : nw.textEn, trimmed, 200),
            score: scored.score + 10,
            matchKind: scored.matchKind,
          });
        }
      }

      for (const qd of AUTHENTIC_HADITH_QUDSI) {
        const scored = scoreDocumentAgainstQuery(trimmed, {
          title: `${qd.titleAr} ${qd.titleEn} حديث قدسي`,
          subtitle: `${qd.narratorAr} ${qd.sourceAr}`,
          body: `${qd.textAr} ${qd.insightAr} ${qd.textEn}`,
        });
        if (scored && scored.score >= 18) {
          items.push({
            key: `qudsi-${qd.id}`,
            kind: 'hadith',
            route: { view: 'encyclopedia', slug: 'hadith', branchId: 'qudsi' },
            group: 'islamic',
            title: isAr ? qd.titleAr : qd.titleEn,
            parentTitle: isAr ? 'الأحاديث القدسية الصحيحة' : 'Authentic Hadith Qudsi',
            sourceLabel: isAr ? qd.sourceAr : qd.sourceEn,
            snippet: buildExcerptSnippet(isAr ? qd.textAr : qd.textEn, trimmed, 200),
            score: scored.score + 10,
            matchKind: scored.matchKind,
          });
        }
      }

      for (const ry of RIYAD_SALIHIN_HADITHS) {
        const scored = scoreDocumentAgainstQuery(trimmed, {
          title: `${ry.titleAr} ${ry.titleEn} رياض الصالحين`,
          subtitle: `${ry.narratorAr} ${ry.sourceAr}`,
          body: `${ry.textAr} ${ry.explanationAr} ${ry.textEn}`,
        });
        if (scored && scored.score >= 18) {
          items.push({
            key: `riyad-${ry.id}`,
            kind: 'hadith',
            route: { view: 'encyclopedia', slug: 'hadith', branchId: 'riyad' },
            group: 'islamic',
            title: isAr ? ry.titleAr : ry.titleEn,
            parentTitle: isAr ? 'رياض الصالحين للإمام النووي' : 'Riyad al-Salihin',
            sourceLabel: isAr ? ry.sourceAr : ry.sourceEn,
            snippet: buildExcerptSnippet(isAr ? ry.textAr : ry.textEn, trimmed, 200),
            score: scored.score + 8,
            matchKind: scored.matchKind,
          });
        }
      }
    }

    // 7. Fiqh al-Sunnah, Daily Fiqh & Verified Fatwas
    if ((kindFilter === 'all' || kindFilter === 'fiqh') && (groupFilter === 'all' || groupFilter === 'islamic')) {
      for (const book of FIQH_SUNNAH_BOOKS) {
        for (const ch of book.chapters) {
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${ch.titleAr} ${ch.titleEn} ${book.titleAr}`,
            subtitle: `${ch.summaryAr} ${ch.summaryEn}`,
            body: `${ch.rulingsAr.join(' ')} ${ch.rulingsEn.join(' ')}`,
            tags: ch.keywords,
          });
          if (scored && scored.score >= 18) {
            items.push({
              key: `fiqh-sunnah-${ch.id}`,
              kind: 'fiqh',
              route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-sunnah' },
              group: 'islamic',
              title: isAr ? ch.titleAr : ch.titleEn,
              parentTitle: isAr ? `فقه السنّة · ${book.titleAr}` : `Fiqh al-Sunnah · ${book.titleEn}`,
              snippet: buildExcerptSnippet(isAr ? ch.summaryAr : ch.summaryEn, trimmed, 195),
              score: scored.score + 10,
              matchKind: scored.matchKind,
            });
          }
        }
      }

      for (const fd of FIQH_DAILY_CHAPTERS) {
        const fdTitle = fd.title[locale] || fd.title.ar;
        const scored = scoreDocumentAgainstQuery(trimmed, {
          title: `${fd.title.ar} ${fdTitle}`,
          subtitle: `${fd.subtitleAr} ${fd.subtitleEn}`,
          body: `${fd.editorialSummaryAr} ${fd.editorialSummaryEn}`,
          tags: fd.keywords,
        });
        if (scored && scored.score >= 18) {
          items.push({
            key: `fiqh-daily-${fd.id}`,
            kind: 'fiqh',
            route: { view: 'encyclopedia', slug: 'fiqh', branchId: fd.moduleId },
            group: 'islamic',
            title: fdTitle,
            parentTitle: isAr ? 'الفقه اليومي الميسّر' : 'Daily Fiqh',
            snippet: buildExcerptSnippet(
              isAr ? fd.editorialSummaryAr : fd.editorialSummaryEn,
              trimmed,
              195
            ),
            score: scored.score + 8,
            matchKind: scored.matchKind,
          });
        }
      }

      for (const fw of VERIFIED_FATWAS) {
        const scored = scoreDocumentAgainstQuery(trimmed, {
          title: `${fw.questionAr} ${fw.questionEn}`,
          subtitle: `${fw.rulingSummaryAr} ${fw.rulingSummaryEn}`,
          body: `${fw.detailsAr} ${fw.detailsEn} ${fw.evidenceAr}`,
          source: `${fw.sourceRefAr} ${fw.sourceRefEn}`,
        });
        if (scored && scored.score >= 18) {
          items.push({
            key: `fatwa-${fw.id}`,
            kind: 'fiqh',
            route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fatwas' },
            group: 'islamic',
            title: isAr ? fw.questionAr : fw.questionEn,
            parentTitle: isAr ? 'الفتاوى الموثّقة' : 'Verified Fatwas',
            sourceLabel: isAr ? fw.sourceRefAr : fw.sourceRefEn,
            snippet: buildExcerptSnippet(
              isAr ? fw.rulingSummaryAr : fw.rulingSummaryEn,
              trimmed,
              200
            ),
            score: scored.score + 12,
            matchKind: scored.matchKind,
          });
        }
      }
    }

    // 8. Remaining Pillars: 99 Names, Aqidah, Prophets, Seerah, Duas, Tazkiyah, Path to Allah, Adab, Miracles, Human Suite, Kids
    if (kindFilter === 'all' || kindFilter === 'structure') {
      if (groupFilter === 'all' || groupFilter === 'islamic') {
        for (const asma of ASMA_UL_HUSNA) {
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${asma.arabic} ${asma.transliteration}`,
            subtitle: `${asma.meaningAr} ${asma.meaningEn}`,
            body: `${asma.duaAr} ${asma.quranRefAr}`,
          });
          if (scored && scored.score >= 20) {
            items.push({
              key: `asma-${asma.number}`,
              kind: 'entry',
              route: { view: 'encyclopedia', slug: 'aqidah', branchId: 'names' },
              group: 'islamic',
              title: isAr ? `اسم الله: ${asma.arabic}` : `Name of Allah: ${asma.transliteration} (${asma.arabic})`,
              parentTitle: isAr ? 'أسماء الله الحسنى' : '99 Names of Allah',
              snippet: buildExcerptSnippet(isAr ? asma.meaningAr : asma.meaningEn, trimmed, 190),
              score: scored.score + 12,
              matchKind: scored.matchKind,
            });
          }
        }

        for (const aq of AQIDAH_CHAPTERS) {
          const aqTitle = aq.title[locale] || aq.title.ar;
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${aq.title.ar} ${aqTitle}`,
            subtitle: `${aq.subtitleAr} ${aq.subtitleEn}`,
            body: `${aq.editorialSummaryAr} ${aq.editorialSummaryEn}`,
            tags: aq.keywords,
          });
          if (scored && scored.score >= 18) {
            items.push({
              key: `aqidah-${aq.id}`,
              kind: 'entry',
              route: { view: 'encyclopedia', slug: 'aqidah', branchId: aq.moduleId },
              group: 'islamic',
              title: aqTitle,
              parentTitle: isAr ? 'موسوعة العقيدة الإسلامية' : 'Islamic Aqidah',
              snippet: buildExcerptSnippet(
                isAr ? aq.editorialSummaryAr : aq.editorialSummaryEn,
                trimmed,
                190
              ),
              score: scored.score + 7,
              matchKind: scored.matchKind,
            });
          }
        }

        for (const pr of QURANIC_PROPHETS) {
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${pr.nameAr} ${pr.nameEn} ${pr.titleAr}`,
            subtitle: `${pr.summaryAr} ${pr.summaryEn}`,
            body: `${pr.biographyAr} ${pr.miraclesAr.join(' ')}`,
            tags: pr.keywords,
          });
          if (scored && scored.score >= 18) {
            items.push({
              key: `prophet-${pr.id}`,
              kind: 'entry',
              route: { view: 'encyclopedia', slug: 'prophets', branchId: pr.id },
              group: 'islamic',
              title: isAr ? `${pr.nameAr} ${pr.honorificAr}` : `${pr.nameEn} ${pr.honorificEn}`,
              parentTitle: isAr ? 'موسوعة الأنبياء والرسل' : 'Encyclopedia of Prophets',
              snippet: buildExcerptSnippet(isAr ? pr.summaryAr : pr.summaryEn, trimmed, 195),
              score: scored.score + 12,
              matchKind: scored.matchKind,
            });
          }
        }

        for (const bio of SEERAH_BIOGRAPHIES) {
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${bio.nameAr} ${bio.nameEn} ${bio.epithetAr}`,
            subtitle: `${bio.summaryAr} ${bio.summaryEn}`,
            body: `${bio.biographyAr} ${bio.biographyEn}`,
          });
          if (scored && scored.score >= 18) {
            items.push({
              key: `seerah-bio-${bio.id}`,
              kind: 'entry',
              route: { view: 'encyclopedia', slug: 'seerah', branchId: bio.group },
              group: 'islamic',
              title: isAr ? `${bio.nameAr} — ${bio.epithetAr}` : `${bio.nameEn} — ${bio.epithetEn}`,
              parentTitle: isAr ? 'موسوعة السيرة النبوية والصحابة' : 'Seerah & Companions',
              sourceLabel: isAr ? bio.sourceAr : bio.sourceEn,
              snippet: buildExcerptSnippet(isAr ? bio.summaryAr : bio.summaryEn, trimmed, 195),
              score: scored.score + 9,
              matchKind: scored.matchKind,
            });
          }
        }

        for (const gz of PROPHETIC_GHAZAWAT) {
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${gz.nameAr} ${gz.nameEn}`,
            subtitle: `${gz.yearAr} ${gz.locationAr}`,
            body: `${gz.summaryAr} ${gz.summaryEn} ${gz.lessonsAr.join(' ')}`,
          });
          if (scored && scored.score >= 18) {
            items.push({
              key: `ghazwa-${gz.id}`,
              kind: 'entry',
              route: { view: 'encyclopedia', slug: 'seerah', branchId: 'ghazawat' },
              group: 'islamic',
              title: isAr ? gz.nameAr : gz.nameEn,
              parentTitle: isAr ? 'السيرة · الغزوات والفتوحات' : 'Seerah · Major Ghazawat',
              sourceLabel: isAr ? gz.sourceAr : gz.sourceEn,
              snippet: buildExcerptSnippet(isAr ? gz.summaryAr : gz.summaryEn, trimmed, 195),
              score: scored.score + 9,
              matchKind: scored.matchKind,
            });
          }
        }

        for (const dua of COMPREHENSIVE_VERIFIED_DUAS) {
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${dua.titleAr} ${dua.titleEn}`,
            body: `${dua.textAr} ${dua.textEn} ${dua.noteAr || ''}`,
            source: `${dua.sourceAr} ${dua.sourceEn}`,
          });
          if (scored && scored.score >= 18) {
            items.push({
              key: `dua-${dua.id}`,
              kind: 'entry',
              route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'duas' },
              group: 'islamic',
              title: isAr ? dua.titleAr : dua.titleEn,
              parentTitle: isAr ? 'مجلدات الدعاء المستجاب' : 'Verified Duas',
              sourceLabel: isAr ? dua.sourceAr : dua.sourceEn,
              snippet: buildExcerptSnippet(isAr ? dua.textAr : dua.textEn, trimmed, 200),
              score: scored.score + 9,
              matchKind: scored.matchKind,
            });
          }
        }

        for (const tz of TAZKIYAH_DOSSIERS) {
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${tz.titleAr} ${tz.titleEn}`,
            subtitle: `${tz.subtitleAr} ${tz.subtitleEn}`,
            body: `${tz.summaryAr} ${tz.goldenRuleAr} ${tz.summaryEn}`,
            tags: [...tz.keywordsAr, ...tz.keywordsEn],
          });
          if (scored && scored.score >= 18) {
            items.push({
              key: `tazkiyah-${tz.id}`,
              kind: 'entry',
              route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: tz.axis },
              group: 'islamic',
              title: isAr ? tz.titleAr : tz.titleEn,
              parentTitle: isAr ? 'موسوعة التزكية والأخلاق' : 'Tazkiyah & Ethics',
              snippet: buildExcerptSnippet(isAr ? tz.summaryAr : tz.summaryEn, trimmed, 195),
              score: scored.score + 8,
              matchKind: scored.matchKind,
            });
          }
        }

        for (const st of PATH_TO_ALLAH_STATIONS) {
          const stTitle = st.title[locale] || st.title.ar;
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${st.title.ar} ${stTitle}`,
            subtitle: `${st.subtitleAr} ${st.subtitleEn}`,
            body: `${st.goldenRuleAr} ${st.deepExpositionAr} ${st.goldenRuleEn}`,
            tags: st.keywords,
          });
          if (scored && scored.score >= 18) {
            items.push({
              key: `path-allah-${st.id}`,
              kind: 'entry',
              route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: `path-allah:${st.id}` },
              group: 'islamic',
              title: stTitle,
              parentTitle: isAr ? 'الطريق إلى الله وحبّ الله' : 'Path & Love of Allah',
              snippet: buildExcerptSnippet(
                isAr ? st.goldenRuleAr : st.goldenRuleEn,
                trimmed,
                195
              ),
              score: scored.score + 9,
              matchKind: scored.matchKind,
            });
          }
        }

        for (const adab of PROPHETIC_ADAB_CHAPTERS) {
          const adabTitle = adab.title[locale] || adab.title.ar;
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${adab.title.ar} ${adabTitle}`,
            subtitle: `${adab.subtitleAr} ${adab.subtitleEn}`,
            body: `${adab.goldenRuleAr} ${adab.everydaySummaryAr}`,
            tags: adab.keywords,
          });
          if (scored && scored.score >= 18) {
            items.push({
              key: `adab-${adab.id}`,
              kind: 'entry',
              route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: `prophetic-adab:${adab.id}` },
              group: 'islamic',
              title: adabTitle,
              parentTitle: isAr ? 'الآداب النبوية اليومية' : 'Everyday Prophetic Adab',
              snippet: buildExcerptSnippet(
                isAr ? adab.everydaySummaryAr : adab.everydaySummaryEn,
                trimmed,
                195
              ),
              score: scored.score + 8,
              matchKind: scored.matchKind,
            });
          }
        }

        for (const wch of WISDOM_CHAPTERS) {
          const wchTitle = wch.title[locale] || wch.title.ar;
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${wch.title.ar} ${wchTitle} حكم واقوال ماثورة`,
            subtitle: `${wch.subtitleAr} ${wch.subtitleEn}`,
            body: `${wch.subtitleAr} ${wch.subtitleEn}`,
            tags: [...wch.keywords, 'حكمة', 'حكم', 'أقوال مأثورة', 'wisdom', 'quotes'],
          });
          if (scored && scored.score >= 16) {
            items.push({
              key: `wisdom-ch-${wch.id}`,
              kind: 'entry',
              route: {
                view: 'encyclopedia',
                slug: 'tazkiyah',
                branchId: `wisdom-sayings:${wch.id}`,
              },
              group: 'islamic',
              title: isAr ? `حِكَم وأقوال مأثورة: ${wch.title.ar}` : `Wisdom: ${wchTitle}`,
              parentTitle: isAr ? 'حِكَم وأقوال مأثورة · التزكية' : 'Wisdom & Sayings · Tazkiyah',
              snippet: buildExcerptSnippet(
                isAr ? wch.subtitleAr : wch.subtitleEn,
                trimmed,
                195
              ),
              score: scored.score + 10,
              matchKind: scored.matchKind,
            });
          }
        }

        let wisdomHitsAdded = 0;
        for (const ws of WISDOM_SAYINGS) {
          if (wisdomHitsAdded >= 12) break;
          const wch = getWisdomChapterById(ws.chapterId);
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${ws.textAr} ${ws.authorAr} ${ws.authorEn}`,
            subtitle: `${wch.title.ar} ${ws.sourceAr}`,
            body: `${ws.textEn} ${ws.reflectionAr} ${ws.reflectionEn}`,
            tags: ws.keywords,
          });
          if (scored && scored.score >= 18) {
            wisdomHitsAdded += 1;
            items.push({
              key: `wisdom-quote-${ws.id}`,
              kind: 'entry',
              route: {
                view: 'encyclopedia',
                slug: 'tazkiyah',
                branchId: `wisdom-sayings:quote:${ws.id}`,
              },
              group: 'islamic',
              title: isAr
                ? `«${ws.textAr.slice(0, 72)}${ws.textAr.length > 72 ? '…' : ''}»`
                : `“${ws.textEn.slice(0, 72)}${ws.textEn.length > 72 ? '…' : ''}”`,
              parentTitle: isAr
                ? `حِكَم وأقوال مأثورة · ${ws.authorAr}`
                : `Wisdom & Sayings · ${ws.authorEn}`,
              snippet: buildExcerptSnippet(
                isAr
                  ? `${ws.textAr} — ${ws.authorAr} (${ws.sourceAr})`
                  : `${ws.textEn} — ${ws.authorEn} (${ws.sourceEn})`,
                trimmed,
                210
              ),
              score: scored.score + 9,
              matchKind: scored.matchKind,
            });
          }
        }

        for (const mir of MIRACLES_ARTICLES) {
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${mir.titleAr} ${mir.titleEn}`,
            subtitle: `${mir.subtitleAr} ${mir.subtitleEn}`,
            body: `${mir.scientificFactAr} ${mir.scientificFactEn}`,
            tags: mir.keywords,
          });
          if (scored && scored.score >= 18) {
            items.push({
              key: `miracle-${mir.id}`,
              kind: 'entry',
              route: { view: 'encyclopedia', slug: 'miracles', branchId: mir.pillarId },
              group: 'islamic',
              title: isAr ? mir.titleAr : mir.titleEn,
              parentTitle: isAr ? 'الإعجاز العلمي في القرآن والسنة' : 'Scientific Miracles',
              snippet: buildExcerptSnippet(
                isAr ? mir.scientificFactAr : mir.scientificFactEn,
                trimmed,
                195
              ),
              score: scored.score + 8,
              matchKind: scored.matchKind,
            });
          }
        }
      }

      if (groupFilter === 'all' || groupFilter === 'human') {
        for (const hm of ALL_HUMAN_SUITE_CHAPTERS) {
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${hm.titleAr} ${hm.titleEn}`,
            subtitle: `${hm.subtitleAr} ${hm.subtitleEn} ${hm.kickerAr}`,
            tags: hm.keywords,
          });
          if (scored && scored.score >= 18) {
            items.push({
              key: `human-${hm.id}`,
              kind: 'entry',
              route: {
                view: 'encyclopedia',
                slug: hm.encyclopediaSlug,
                branchId: hm.branchId,
              },
              group: 'human',
              title: isAr ? hm.titleAr : hm.titleEn,
              parentTitle: isAr ? hm.kickerAr : hm.kickerEn,
              snippet: buildExcerptSnippet(isAr ? hm.subtitleAr : hm.subtitleEn, trimmed, 195),
              score: scored.score + 8,
              matchKind: scored.matchKind,
            });
          }
        }

        for (const story of BRAAEM_GRANDPA_STORIES) {
          const sTitle = story.title[locale] || story.title.ar;
          const scored = scoreDocumentAgainstQuery(trimmed, {
            title: `${story.title.ar} ${sTitle}`,
            subtitle: `${story.subtitleAr} ${story.subtitleEn}`,
            body: `${story.moralAr} ${story.moralEn}`,
            tags: story.keywords,
          });
          if (scored && scored.score >= 18) {
            items.push({
              key: `grandpa-${story.id}`,
              kind: 'entry',
              route: { view: 'encyclopedia', slug: 'buds', branchId: 'bedtime' },
              group: 'human',
              title: sTitle,
              parentTitle: isAr ? 'براعم الزاهد · حواديت جدو حسام' : 'Al-Zahid Buds · Tales',
              snippet: buildExcerptSnippet(isAr ? story.moralAr : story.moralEn, trimmed, 190),
              score: scored.score + 8,
              matchKind: scored.matchKind,
            });
          }
        }
      }
    }

    return items.sort((a, b) => b.score - a.score);
  }, [
    query,
    groupFilter,
    kindFilter,
    lang,
    locale,
    atlasLang,
    isAr,
    publishedEntries,
    quranHits,
    yaqeenQuestions,
  ]);

  const didYouMean = useMemo(() => {
    if (!query.trim()) return null;
    if (allResults.some((r) => r.matchKind === 'exact' || r.matchKind === 'normalized')) {
      return null;
    }
    return findDidYouMeanSuggestion(query, suggestionVocabulary);
  }, [query, allResults, suggestionVocabulary]);

  const handleOpenResult = (item: SearchResultItem) => {
    if (item.quranJump) {
      try {
        window.localStorage.setItem(
          'zahed_quran_jump_target',
          JSON.stringify({
            surah: item.quranJump.surah,
            ayah: item.quranJump.ayah,
            ts: Date.now(),
          })
        );
      } catch {
        // ignore storage errors
      }
    }
    navigate(item.route);
  };

  const renderKindIcon = (item: SearchResultItem) => {
    switch (item.kind) {
      case 'quran':
        return <BookOpen className="w-3.5 h-3.5 text-emerald-600 shrink-0" />;
      case 'hadith':
        return <ScrollText className="w-3.5 h-3.5 text-amber-600 shrink-0" />;
      case 'yaqeen':
        return <ShieldCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />;
      case 'book':
        return <BookMarked className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />;
      case 'scholar':
        return <GraduationCap className="w-3.5 h-3.5 text-[var(--zahed-gold-deep)] shrink-0" />;
      case 'fiqh':
        return <Scale className="w-3.5 h-3.5 text-sky-600 shrink-0" />;
      case 'entry':
        return <BookOpenCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />;
      default:
        return item.iconKey ? (
          <EncyclopediaIcon
            iconKey={item.iconKey}
            className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0"
          />
        ) : (
          <Sparkles className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
        );
    }
  };

  const visibleResults = allResults.slice(0, visibleCount);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header & Search Input — Open Canvas */}
      <section className="pb-6 border-b border-[var(--border-hairline)] space-y-5">
        <div className="space-y-2">
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
            {t.search.title}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
            {isAr
              ? `ابحث بأي كلمة في كل أركان الموسوعة: القرآن الكريم وآياته، الأحاديث النبوية، ${toArabicDigits(CATALOG_STATS.totalEncyclopedias)} موسوعة و${toArabicDigits(CATALOG_STATS.totalBooks)}+ كتاب ومجلد أزهري، كبار العلماء، اليقين والبراهين، الفقه والفتاوى، السيرة، والأسرة.`
              : `Search by any word across the entire encyclopedia: Holy Quran verses, Prophetic Hadiths, ${CATALOG_STATS.totalEncyclopedias} encyclopedias & ${CATALOG_STATS.totalBooks}+ Al-Azhar books, Grand Scholars, Certainty & Proofs, Fiqh, Fatwas, Seerah, and Family.`}
          </p>
        </div>

        <div className="relative">
          <Search
            className="w-5 h-5 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr
                ? 'اكتب أي كلمة للبحث في كل الموسوعة (آية، حديث، كتاب، عالم، شبهة، فتوى، دعاء)...'
                : t.search.inputPlaceholder
            }
            aria-label={t.search.title}
            className="w-full min-h-[50px] ps-12 pe-12 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t.encyclopedia.clearFilter}
              className="min-w-[40px] min-h-[40px] absolute top-1/2 -translate-y-1/2 end-1.5 inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Active Arabic Root Analysis & Did You Mean */}
        {(activeRoots.length > 0 || didYouMean || isSearchingQuran) && (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {isSearchingQuran && (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-medium">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{isAr ? 'جارٍ البحث في آيات القرآن الكريم...' : 'Searching Holy Quran verses...'}</span>
              </span>
            )}
            {activeRoots.length > 0 && (
              <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                <Compass className="w-3.5 h-3.5 text-[var(--zahed-gold-deep)]" />
                <span>{isAr ? 'الجذور العربية المكتشفة:' : 'Detected Arabic roots:'}</span>
                <strong className="text-[var(--text-primary)]">
                  {Array.from(new Set(activeRoots)).join(' · ')}
                </strong>
              </span>
            )}
            {didYouMean && (
              <span className="inline-flex items-center gap-1.5 text-amber-800 dark:text-amber-200">
                <span>{isAr ? 'هل تقصد:' : 'Did you mean:'}</span>
                <button
                  type="button"
                  onClick={() => setQuery(didYouMean)}
                  className="font-bold underline cursor-pointer"
                >
                  {didYouMean}
                </button>
              </span>
            )}
          </div>
        )}

        {/* Suggested Quick Queries */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[var(--text-muted)] font-medium">
            {t.search.suggestedQueriesLabel}:
          </span>
          {t.search.suggestedQueries.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Filters Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center gap-2">
            {/* Domain Scope Filter */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs">
              {(
                [
                  { id: 'all', ar: 'الكل', en: 'All' },
                  { id: 'quran', ar: 'القرآن', en: 'Quran' },
                  { id: 'hadith', ar: 'الحديث', en: 'Hadith' },
                  { id: 'yaqeen', ar: 'اليقين والأزهر', en: 'Yaqeen & Books' },
                  { id: 'scholar', ar: 'كبار العلماء', en: 'Scholars' },
                  { id: 'fiqh', ar: 'الفقه والفتاوى', en: 'Fiqh' },
                  { id: 'structure', ar: 'الموسوعات', en: 'Encyclopedias' },
                ] as const
              ).map((k) => (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => setKindFilter(k.id)}
                  className={`px-2.5 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    kindFilter === k.id
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isAr ? k.ar : k.en}
                </button>
              ))}
            </div>

            {/* Group Filter */}
            <div
              role="tablist"
              aria-label={t.search.allGroups}
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={groupFilter === 'all'}
                onClick={() => setGroupFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  groupFilter === 'all'
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.search.allGroups}
              </button>
              {GROUP_IDS.map((gid) => (
                <button
                  key={gid}
                  type="button"
                  role="tab"
                  aria-selected={groupFilter === gid}
                  onClick={() => setGroupFilter(gid)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    groupFilter === gid
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.groups[gid].title}
                </button>
              ))}
            </div>
          </div>

          <span className="text-xs text-[var(--text-muted)] tabular-nums font-medium">
            {isAr ? toArabicDigits(allResults.length) : allResults.length}{' '}
            {t.search.resultsSummary}
          </span>
        </div>
      </section>

      {/* Results List */}
      {allResults.length === 0 ? (
        <section className="py-12 text-center space-y-3">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
            {t.search.noResultsTitle}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            {t.search.noResultsBody}
          </p>
          {didYouMean && (
            <p className="text-sm text-[var(--text-primary)]">
              {isAr ? 'هل تقصد: ' : 'Did you mean: '}
              <button
                type="button"
                onClick={() => setQuery(didYouMean)}
                className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] underline cursor-pointer"
              >
                {didYouMean}
              </button>
            </p>
          )}
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setGroupFilter('all');
              setKindFilter('all');
            }}
            className="mt-2 px-4 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
          >
            {t.encyclopedia.clearFilter}
          </button>
        </section>
      ) : (
        <section className="space-y-3">
          {visibleResults.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => handleOpenResult(item)}
              className="w-full text-start p-4 sm:p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  {renderKindIcon(item)}
                  <span className="font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {KIND_BADGE_LABELS[item.kind][lang]}
                  </span>
                  {item.parentTitle && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[var(--text-secondary)] font-medium">
                        {item.parentTitle}
                      </span>
                    </>
                  )}
                  {query.trim() && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="px-2 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[11px]">
                        {MATCH_KIND_LABELS[item.matchKind][lang]}
                      </span>
                    </>
                  )}
                </div>

                <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                  {item.title}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.snippet}
                </p>
                {item.sourceLabel && (
                  <div className="text-xs text-[var(--text-muted)]">
                    {isAr ? 'المصدر: ' : 'Source: '}
                    <strong className="text-[var(--text-secondary)]">{item.sourceLabel}</strong>
                  </div>
                )}
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] whitespace-nowrap shrink-0">
                <span>{t.search.openPage}</span>
                <DirArrow className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}

          {allResults.length > visibleCount && (
            <div className="pt-3 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 40)}
                className="px-6 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-sm font-semibold text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                {isAr
                  ? `عرض المزيد من النتائج (${toArabicDigits(allResults.length - visibleCount)} متبقية)`
                  : `Show more results (${allResults.length - visibleCount} remaining)`}
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
