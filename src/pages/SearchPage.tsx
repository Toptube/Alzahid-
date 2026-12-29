import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  Check,
  Clock,
  Compass,
  Copy,
  GraduationCap,
  Headphones,
  Hourglass,
  Loader2,
  Mic,
  MicOff,
  Scale,
  ScrollText,
  Search,
  ShieldCheck,
  SlidersHorizontal,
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
import { SHAARAWI_DUAS } from '../data/shaarawiDuasData';
import {
  ALL_SIGNS_EPISODES,
  SIGNS_MYTHS_ENTRIES,
  SIGNS_TIMELINE_NODES,
  getSignsEpisodeById,
  getSignsScholarById,
} from '../data/signsOfHourData';
import {
  VERBATIM_TRANSCRIPT_MANIFEST,
  searchVerbatimTranscripts,
  type VerbatimTranscriptSearchHit,
} from '../data/signsTranscriptManifest';
import {
  MOTHER_DUAS,
  MOTHER_PILLARS,
  MOTHER_STUDIES,
  getMotherPillarById,
} from '../data/motherEncyclopediaData';
import { WOMAN_STATUS_MANIFESTO_CHAPTERS } from '../data/womanStatusManifestoData';
import {
  KITAB_AL_UMM_CHAPTERS,
  KITAB_AL_UMM_VOLUMES,
} from '../data/kitabAlUmmData';
import {
  GHAZALI_COMPLETE_CHAPTERS,
  GHAZALI_COMPLETE_VOLUMES,
} from '../data/ghazaliCompleteEncyclopediaData';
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
import { QURAN_ENGINEERING_TREATISES } from '../data/quranEngineeringData';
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
  normalizeArabicText as normalizeArabic,
  scoreDocumentAgainstQuery,
  tokenizeNormalized,
  type SearchMatchKind,
} from '../lib/arabicSearch';
import type { AppRoute, EncyclopediaGroupId } from '../types/zahed';
import { EncyclopediaIcon } from '../components/EncyclopediaIcon';

const RECENT_SEARCHES_KEY = 'zahed_recent_searches_v2';

type SearchCategoryKind =
  | 'quran'
  | 'hadith'
  | 'signs'
  | 'yaqeen'
  | 'book'
  | 'scholar'
  | 'fiqh'
  | 'duas_tazkiyah'
  | 'entry'
  | 'encyclopedia'
  | 'branch';

type SearchScopeId =
  | 'all'
  | 'quran'
  | 'hadith'
  | 'signs'
  | 'yaqeen'
  | 'scholar'
  | 'fiqh'
  | 'duas_tazkiyah'
  | 'structure';

type SearchMode = 'smart' | 'exact' | 'titles' | 'audio';
type SearchSortMode = 'relevance' | 'title' | 'category';

const KIND_LABELS: Record<SearchCategoryKind, { ar: string; en: string }> = {
  quran: { ar: 'القرآن الكريم', en: 'Holy Quran' },
  hadith: { ar: 'الحديث والسنّة', en: 'Prophetic Hadith' },
  signs: { ar: 'علامات يوم القيامة', en: 'Signs of the Hour' },
  yaqeen: { ar: 'اليقين والبراهين', en: 'Certainty & Proofs' },
  book: { ar: 'الكتب والموسوعات الأزهرية', en: 'Al-Azhar Books' },
  scholar: { ar: 'كبار العلماء', en: 'Grand Scholars' },
  fiqh: { ar: 'الفقه والفتاوى', en: 'Fiqh & Fatwas' },
  duas_tazkiyah: { ar: 'الأدعية والتزكية والسيرة', en: 'Duas, Ethics & Seerah' },
  entry: { ar: 'مادة موثّقة', en: 'Verified Article' },
  encyclopedia: { ar: 'موسوعة', en: 'Encyclopedia' },
  branch: { ar: 'فرع وموضوع', en: 'Section' },
};

const MATCH_KIND_LABELS: Record<SearchMatchKind, { ar: string; en: string }> = {
  exact: { ar: 'مطابقة دقيقة', en: 'Exact Match' },
  normalized: { ar: 'مطابقة نصية', en: 'Text Match' },
  root: { ar: 'جذر لغوي', en: 'Arabic Root' },
  fuzzy: { ar: 'تقريب إملائي', en: 'Typo-Tolerant' },
};

interface SearchResultItem {
  key: string;
  kind: SearchCategoryKind;
  scope: Exclude<SearchScopeId, 'all'>;
  route: AppRoute;
  quranJump?: { surah: number; ayah: number };
  signsParagraphJump?: { episodeId: string; paragraphIndex: number };
  iconKey?: string;
  group: EncyclopediaGroupId;
  title: string;
  parentTitle?: string;
  sourceLabel?: string;
  snippet: string;
  score: number;
  matchKind: SearchMatchKind;
  hasAudio?: boolean;
  hasVerbatimTranscript?: boolean;
}

interface SearchPageProps {
  initialQuery?: string;
}

function mapLocaleToYaqeenLang(locale: string): LanguageCode {
  const supported: LanguageCode[] = ['ar', 'en', 'fr', 'de', 'nl', 'tr', 'id', 'es', 'ur'];
  return supported.includes(locale as LanguageCode) ? (locale as LanguageCode) : 'ar';
}

function pickLocalizedMap(
  map: Partial<Record<LanguageCode, string>> | undefined,
  code: LanguageCode
): string {
  if (!map) return '';
  return map[code] || map.ar || map.en || '';
}

function loadRecentSearches(): string[] {
  try {
    const raw = window.localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string').slice(0, 6) : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(term: string): string[] {
  const clean = term.trim();
  if (clean.length < 2) return loadRecentSearches();
  const prev = loadRecentSearches().filter((x) => x !== clean);
  const next = [clean, ...prev].slice(0, 6);
  try {
    window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

/** Highlights matching Arabic/English query terms inside titles and snippets cleanly */
function renderHighlightedText(text: string, query: string): React.ReactNode {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length < 2) return text;
  const tokens = Array.from(
    new Set(
      trimmed
        .split(/\s+/)
        .map((t) => t.trim())
        .filter((t) => t.length >= 2)
    )
  ).slice(0, 6);
  if (tokens.length === 0) return text;

  const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);
  if (parts.length <= 1) return text;

  return parts.map((part, idx) => {
    const isHit = tokens.some(
      (tok) =>
        part.toLowerCase() === tok.toLowerCase() ||
        normalizeArabic(part) === normalizeArabic(tok)
    );
    return isHit ? (
      <mark
        key={idx}
        className="bg-[var(--zahed-gold)]/28 text-[var(--text-primary)] rounded px-0.5 font-semibold"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    );
  });
}

const CURATED_RESEARCH_TOPICS_AR = [
  { term: 'آية الكرسي', sub: 'القرآن والتفسير' },
  { term: 'المسيح الدجال', sub: 'علامات يوم القيامة' },
  { term: 'أدعية الشيخ الشعراوي', sub: 'صوت ونص' },
  { term: 'بر الوالدين', sub: 'الآداب والتزكية' },
  { term: 'الإعجاز الكوني', sub: 'الإعجاز العلمي' },
  { term: 'عذاب القبر', sub: 'الدار الآخرة' },
  { term: 'شروط الزكاة', sub: 'الفقه والفتاوى' },
  { term: 'الأربعون النووية', sub: 'الحديث الشريف' },
];

const CURATED_RESEARCH_TOPICS_EN = [
  { term: 'Ayat al-Kursi', sub: 'Holy Quran' },
  { term: 'Dajjal', sub: 'Signs of the Hour' },
  { term: 'Al-Shaarawi', sub: 'Grand Scholars' },
  { term: 'Zakah', sub: 'Fiqh & Fatwas' },
  { term: 'Nawawi', sub: 'Prophetic Hadith' },
  { term: 'Mercy', sub: 'Tazkiyah & Duas' },
];

export const SearchPage: React.FC<SearchPageProps> = ({ initialQuery = '' }) => {
  const { lang, locale, t, navigate } = useApp();
  const { publishedEntries } = useContent();
  const isAr = lang === 'ar';
  const atlasLang = mapLocaleToYaqeenLang(locale);
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState(initialQuery);
  const [scope, setScope] = useState<SearchScopeId>('all');
  const [searchMode, setSearchMode] = useState<SearchMode>('smart');
  const [sortMode, setSortMode] = useState<SearchSortMode>('relevance');
  const [visibleCount, setVisibleCount] = useState(30);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => loadRecentSearches());
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Voice Search state (Web Speech API)
  const [isListeningVoice, setIsListeningVoice] = useState(false);
  const voiceRecRef = useRef<{ stop: () => void } | null>(null);

  // Async corpora: 6,236 Quran Ayahs + 100 Yaqeen Atlas Q&As + 49 Verbatim Audio Transcripts (~298k words)
  const [quranHits, setQuranHits] = useState<QuranSearchHit[]>([]);
  const [isSearchingQuran, setIsSearchingQuran] = useState(false);
  const [yaqeenQuestions, setYaqeenQuestions] = useState<DoubtEntry[]>([]);
  const [transcriptHits, setTranscriptHits] = useState<VerbatimTranscriptSearchHit[]>([]);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setVisibleCount(30);
  }, [query, scope, searchMode, sortMode]);

  // Keyboard shortcut `/` to focus search bar
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Save meaningful query to recent searches after brief pause
  useEffect(() => {
    const clean = query.trim();
    if (clean.length < 3) return;
    const tmr = window.setTimeout(() => {
      setRecentSearches(saveRecentSearch(clean));
    }, 1400);
    return () => window.clearTimeout(tmr);
  }, [query]);

  // Cleanup voice recognition on unmount
  useEffect(() => {
    return () => {
      try {
        voiceRecRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  const toggleVoiceSearch = useCallback(() => {
    if (isListeningVoice) {
      try {
        voiceRecRef.current?.stop();
      } catch {
        // ignore
      }
      setIsListeningVoice(false);
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
    };
    const SpeechRec = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SpeechRec) return;
    try {
      const rec = new SpeechRec();
      rec.lang = isAr ? 'ar-EG' : 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript?.trim();
        if (transcript) {
          setQuery(transcript);
          setRecentSearches(saveRecentSearch(transcript));
        }
      };
      rec.onerror = () => setIsListeningVoice(false);
      rec.onend = () => setIsListeningVoice(false);
      voiceRecRef.current = rec;
      setIsListeningVoice(true);
      rec.start();
    } catch {
      setIsListeningVoice(false);
    }
  }, [isListeningVoice, isAr]);

  const supportsVoice =
    typeof window !== 'undefined' &&
    Boolean(
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
        (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
          .webkitSpeechRecognition
    );

  // Lazy load Yaqeen Q&As
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return;
    let cancelled = false;
    loadQuestionsByLanguage(atlasLang)
      .then((list) => {
        if (!cancelled) setYaqeenQuestions(list);
      })
      .catch(() => {});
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
      searchAllQuranAyahs(trimmed, lang, 24)
        .then((hits) => {
          if (!cancelled) setQuranHits(hits);
        })
        .catch(() => {
          if (!cancelled) setQuranHits([]);
        })
        .finally(() => {
          if (!cancelled) setIsSearchingQuran(false);
        });
    }, 240);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, lang]);

  // Debounced full-text search across all 49 Verbatim Audio Transcripts (~298,000 Arabic words)
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 3 || searchMode === 'titles') {
      setTranscriptHits([]);
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(() => {
      searchVerbatimTranscripts(trimmed, {
        exactPhrase: searchMode === 'exact',
        limit: 18,
      })
        .then((hits) => {
          if (!cancelled) setTranscriptHits(hits);
        })
        .catch(() => {
          if (!cancelled) setTranscriptHits([]);
        });
    }, 280);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, searchMode]);

  // Vocabulary for Did-You-Mean suggestions
  const suggestionVocabulary = useMemo(() => {
    const terms: string[] = [];
    for (const enc of ENCYCLOPEDIAS) {
      if (enc.id === 'global-search') continue;
      terms.push(enc.title.ar, enc.shortTitle.ar, enc.title.en);
    }
    for (const sc of SCHOLARS_ENCYCLOPEDIAS) terms.push(sc.name.ar, sc.name.en);
    for (const az of AZHAR_ENCYCLOPEDIAS) terms.push(az.titleByLang.ar || '', az.authorByLang.ar || '');
    for (const s of QURAN_SURAHS) terms.push(s.nameAr, s.nameEn);
    for (const a of ASMA_UL_HUSNA) terms.push(a.arabic);
    for (const p of QURANIC_PROPHETS) terms.push(p.nameAr, p.nameEn);
    for (const ep of ALL_SIGNS_EPISODES) terms.push(ep.titleAr);
    return terms.filter(Boolean);
  }, []);

  const activeRoots = useMemo(() => {
    return tokenizeNormalized(query)
      .map((tok) => extractArabicRoot(tok))
      .filter((r) => r.length >= 3);
  }, [query]);

  // Build full candidate results across ALL corpora first (so scope tabs can show real live counts!)
  const unfilteredResults = useMemo<SearchResultItem[]>(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    const normQuery = normalizeArabic(trimmed).toLowerCase();
    const items: SearchResultItem[] = [];

    const checkMatch = (fields: {
      title: string;
      subtitle?: string;
      body?: string;
      tags?: string[];
      source?: string;
    }) => {
      if (searchMode === 'titles') {
        const sc = scoreDocumentAgainstQuery(trimmed, { title: fields.title });
        return sc && sc.score >= 16 ? sc : null;
      }
      if (searchMode === 'exact') {
        const hay = normalizeArabic(
          `${fields.title} ${fields.subtitle || ''} ${fields.body || ''} ${fields.source || ''}`
        ).toLowerCase();
        if (!hay.includes(normQuery)) return null;
        const inTitle = normalizeArabic(fields.title).toLowerCase().includes(normQuery);
        return { score: inTitle ? 95 : 70, matchKind: 'exact' as SearchMatchKind };
      }
      return scoreDocumentAgainstQuery(trimmed, fields);
    };

    // 1. Quran Surahs (114) & Live Full Ayahs (6,236)
    for (const s of QURAN_SURAHS) {
      const scored = checkMatch({
        title: `سورة ${s.nameAr} ${s.nameAr} Surah ${s.nameEn}`,
        subtitle: `${s.revelationType === 'makki' ? 'مكية مكي' : 'مدنية مدني'} ${s.number}`,
      });
      if (scored && scored.score >= 22) {
        items.push({
          key: `surah-${s.number}`,
          kind: 'quran',
          scope: 'quran',
          route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
          quranJump: { surah: s.number, ayah: 1 },
          group: 'islamic',
          title: isAr ? `سورة ${s.nameAr}` : `Surah ${s.nameEn} (${s.nameAr})`,
          parentTitle: isAr ? 'المصحف الشريف' : 'Holy Mushaf',
          sourceLabel: isAr
            ? `${s.revelationType === 'makki' ? 'مكية' : 'مدنية'} · ${toArabicDigits(s.ayahCount)} آية`
            : `${s.revelationType === 'makki' ? 'Meccan' : 'Medinan'} · ${s.ayahCount} verses`,
          snippet: isAr
            ? `افتح سورة ${s.nameAr} مباشرة في المصحف الشريف للتلاوة والتدبر والتفسير.`
            : `Open Surah ${s.nameEn} directly in the Holy Mushaf for reading, audio, and Tafsir.`,
          score: scored.score + 20,
          matchKind: scored.matchKind,
          hasAudio: true,
        });
      }
    }

    if (searchMode !== 'titles') {
      for (const hit of quranHits) {
        if (searchMode === 'exact' && !normalizeArabic(hit.text).toLowerCase().includes(normQuery)) {
          continue;
        }
        items.push({
          key: `ayah-${hit.surahNumber}-${hit.ayahNumber}`,
          kind: 'quran',
          scope: 'quran',
          route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
          quranJump: { surah: hit.surahNumber, ayah: hit.ayahNumber },
          group: 'islamic',
          title: isAr
            ? `سورة ${hit.surahNameAr} · آية ${toArabicDigits(hit.ayahNumber)}`
            : `Surah ${hit.surahNameEn} · Verse ${hit.ayahNumber}`,
          parentTitle: isAr ? 'القرآن الكريم' : 'Holy Quran',
          snippet: buildExcerptSnippet(hit.text, trimmed, 220),
          score: Math.min(98, 46 + hit.score * 0.45),
          matchKind: hit.matchType === 'fuzzy' ? 'fuzzy' : 'exact',
          hasAudio: true,
        });
      }
    }

    // 2. Signs of the Hour (142 Audio Lectures + 30 Timeline Signs + 16 Myth Dossiers)
    for (const ep of ALL_SIGNS_EPISODES) {
      const scholar = getSignsScholarById(ep.scholarId);
      const scored = checkMatch({
        title: `${ep.titleAr} ${ep.titleEn} ${scholar?.nameAr || ''} ${scholar?.nameEn || ''}`,
        subtitle: `${ep.subtitleAr} ${ep.subtitleEn} ${ep.sourceNoteAr}`,
        body: `${ep.writtenParagraphsAr.join(' ')} ${ep.summaryEn}`,
        tags: ep.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `signs-ep-${ep.id}`,
          kind: 'signs',
          scope: 'signs',
          route: { view: 'encyclopedia', slug: 'signs-of-hour', branchId: ep.id },
          group: 'islamic',
          title: isAr ? ep.titleAr : ep.titleEn,
          parentTitle: isAr ? scholar?.nameAr || 'علامات يوم القيامة' : scholar?.nameEn || 'Signs of the Hour',
          sourceLabel: isAr ? `${ep.durationLabel} · ${ep.sourceNoteAr}` : `${ep.durationLabel} · ${scholar?.volumeTitleEn || ''}`,
          snippet: buildExcerptSnippet(
            isAr ? ep.writtenParagraphsAr[0] || ep.subtitleAr : ep.summaryEn,
            trimmed,
            195
          ),
          score: scored.score + 12,
          matchKind: scored.matchKind,
          hasAudio: true,
          hasVerbatimTranscript: Boolean(VERBATIM_TRANSCRIPT_MANIFEST[ep.id]),
        });
      }
    }

    // 2b. Deep Verbatim Audio Transcript Matches (49 Full Lectures — ~298,000 spoken Arabic words)
    if (searchMode !== 'titles') {
      for (const th of transcriptHits) {
        const ep = getSignsEpisodeById(th.episodeId);
        if (!ep) continue;
        const scholar = getSignsScholarById(ep.scholarId);
        items.push({
          key: `signs-tr-${th.episodeId}-${th.paragraphIndex}`,
          kind: 'signs',
          scope: 'signs',
          route: { view: 'encyclopedia', slug: 'signs-of-hour', branchId: ep.id },
          signsParagraphJump: {
            episodeId: ep.id,
            paragraphIndex: th.paragraphIndex,
          },
          group: 'islamic',
          title: isAr ? ep.titleAr : ep.titleEn,
          parentTitle: isAr
            ? `تفريغ صوتي حرفي · ${scholar?.nameAr || 'علامات يوم القيامة'}`
            : `Verbatim Transcript · ${scholar?.nameEn || 'Signs of the Hour'}`,
          sourceLabel: isAr
            ? `الفقرة ${toArabicDigits(th.paragraphIndex + 1)} · ${ep.durationLabel}`
            : `Paragraph ${th.paragraphIndex + 1} · ${ep.durationLabel}`,
          snippet: buildExcerptSnippet(th.excerpt, trimmed, 220),
          score: Math.min(96, 42 + th.matchScore * 0.42),
          matchKind: 'exact',
          hasAudio: true,
          hasVerbatimTranscript: true,
        });
      }
    }

    for (const node of SIGNS_TIMELINE_NODES) {
      const scored = checkMatch({
        title: `${node.titleAr} ${node.titleEn}`,
        subtitle: `${node.shortDescAr} ${node.shortDescEn}`,
        body: `${node.detailedExplanationAr.join(' ')} ${node.detailedExplanationEn}`,
        tags: node.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `signs-tl-${node.id}`,
          kind: 'signs',
          scope: 'signs',
          route: { view: 'encyclopedia', slug: 'signs-of-hour', branchId: 'timeline' },
          group: 'islamic',
          title: isAr ? node.titleAr : node.titleEn,
          parentTitle: isAr ? 'الخريطة الزمنية لعلامات يوم القيامة' : 'Interactive Timeline of the Hour',
          sourceLabel: isAr ? node.hadithRef.sourceAr : node.hadithRef.sourceEn,
          snippet: buildExcerptSnippet(isAr ? node.shortDescAr : node.shortDescEn, trimmed, 190),
          score: scored.score + 11,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const myth of SIGNS_MYTHS_ENTRIES) {
      const scored = checkMatch({
        title: `${myth.claimAr} ${myth.claimEn}`,
        subtitle: `${myth.verdictLabelAr} ${myth.scholarRulingAr}`,
        body: `${myth.truthAr.join(' ')} ${myth.truthEn}`,
        tags: myth.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `signs-myth-${myth.id}`,
          kind: 'signs',
          scope: 'signs',
          route: { view: 'encyclopedia', slug: 'signs-of-hour', branchId: 'myths' },
          group: 'islamic',
          title: isAr ? myth.claimAr : myth.claimEn,
          parentTitle: isAr ? 'صحيح أم شائعة؟ في علامات الساعة' : 'Authentic or Myth?',
          sourceLabel: isAr ? myth.verdictLabelAr : myth.verdictLabelEn,
          snippet: buildExcerptSnippet(
            isAr ? myth.truthAr[0] || myth.scholarRulingAr : myth.truthEn,
            trimmed,
            190
          ),
          score: scored.score + 11,
          matchKind: scored.matchKind,
        });
      }
    }

    // 3. Prophetic Hadith (Curated, 40 Nawawi, Qudsi, Riyad al-Salihin)
    for (const h of CURATED_AUTHENTIC_HADITHS) {
      const scored = checkMatch({
        title: `${h.titleAr} ${h.titleEn}`,
        subtitle: `${h.narratorAr} ${h.sourceAr}`,
        body: `${h.textAr} ${h.textEn}`,
        tags: h.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `hadith-${h.id}`,
          kind: 'hadith',
          scope: 'hadith',
          route: { view: 'encyclopedia', slug: 'hadith', branchId: 'books' },
          group: 'islamic',
          title: isAr ? h.titleAr : h.titleEn,
          parentTitle: isAr ? 'الحديث الشريف والسنّة' : 'Prophetic Sunnah',
          sourceLabel: isAr ? `${h.sourceAr} · ${h.gradeAr}` : `${h.sourceEn} · ${h.gradeEn}`,
          snippet: buildExcerptSnippet(isAr ? h.textAr : h.textEn, trimmed, 200),
          score: scored.score + 11,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const nw of NAWAWI_FORTY_EXPLAINED) {
      const scored = checkMatch({
        title: `${nw.titleAr} ${nw.titleEn} الأربعون النووية`,
        subtitle: `${nw.narratorAr} ${nw.sourceAr}`,
        body: `${nw.textAr} ${nw.explanationAr} ${nw.textEn}`,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `nawawi-${nw.number}`,
          kind: 'hadith',
          scope: 'hadith',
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
      const scored = checkMatch({
        title: `${qd.titleAr} ${qd.titleEn} حديث قدسي`,
        subtitle: `${qd.narratorAr} ${qd.sourceAr}`,
        body: `${qd.textAr} ${qd.insightAr} ${qd.textEn}`,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `qudsi-${qd.id}`,
          kind: 'hadith',
          scope: 'hadith',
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
      const scored = checkMatch({
        title: `${ry.titleAr} ${ry.titleEn} رياض الصالحين`,
        subtitle: `${ry.narratorAr} ${ry.sourceAr}`,
        body: `${ry.textAr} ${ry.explanationAr} ${ry.textEn}`,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `riyad-${ry.id}`,
          kind: 'hadith',
          scope: 'hadith',
          route: { view: 'encyclopedia', slug: 'hadith', branchId: 'riyad' },
          group: 'islamic',
          title: isAr ? ry.titleAr : ry.titleEn,
          parentTitle: isAr ? 'رياض الصالحين' : 'Riyad al-Salihin',
          sourceLabel: isAr ? ry.sourceAr : ry.sourceEn,
          snippet: buildExcerptSnippet(isAr ? ry.textAr : ry.textEn, trimmed, 200),
          score: scored.score + 9,
          matchKind: scored.matchKind,
        });
      }
    }

    // 4. Al-Azhar Encyclopedias, 85 Books, Yaqeen Q&As & Articles
    for (const az of AZHAR_ENCYCLOPEDIAS) {
      const titleAr = az.titleByLang.ar || '';
      const titleLoc = pickLocalizedMap(az.titleByLang, atlasLang);
      const authorLoc = pickLocalizedMap(az.authorByLang, atlasLang);
      const summaryLoc = pickLocalizedMap(az.ideaSummaryByLang, atlasLang);
      const scored = checkMatch({
        title: `${titleAr} ${titleLoc}`,
        subtitle: `${az.authorByLang.ar || ''} ${authorLoc}`,
        body: `${az.ideaSummaryByLang.ar || ''} ${summaryLoc}`,
      });
      if (scored && scored.score >= 16) {
        const firstBookId = az.volumeIds[0];
        items.push({
          key: `azhar-enc-${az.id}`,
          kind: 'book',
          scope: 'yaqeen',
          route: {
            view: 'encyclopedia',
            slug: 'yaqeen',
            branchId: firstBookId ? `book:${firstBookId}:0` : 'encyclopedias',
          },
          group: 'islamic',
          title: titleLoc || titleAr,
          parentTitle: isAr ? 'الموسوعات الأزهرية الكاملة' : 'Al-Azhar Full Encyclopedias',
          sourceLabel: authorLoc || az.authorByLang.ar || '',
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
      const scored = checkMatch({
        title: `${titleAr} ${titleLoc} ${book.shortVolumeTitleAr}`,
        subtitle: `${authorLoc} ${book.authorByLang.ar || ''}`,
        body: `${book.descriptionByLang.ar || ''} ${descLoc}`,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `azhar-book-${book.id}`,
          kind: 'book',
          scope: 'yaqeen',
          route: { view: 'encyclopedia', slug: 'yaqeen', branchId: `book:${book.id}:0` },
          group: 'islamic',
          title: titleLoc || titleAr,
          parentTitle: isAr ? 'كتب اليقين والأزهر' : 'Yaqeen & Al-Azhar Books',
          sourceLabel: `${authorLoc} · ${isAr ? book.editionLabelAr : book.editionLabelEn}`,
          snippet: buildExcerptSnippet(descLoc, trimmed, 190),
          score: scored.score + 10,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const qItem of yaqeenQuestions) {
      const scored = checkMatch({
        title: qItem.question_title,
        subtitle: `${qItem.category} ${(qItem.youth_phrasings || []).join(' ')}`,
        body: `${qItem.tldr_summary} ${qItem.logical_response} ${qItem.scriptural_response}`,
        tags: qItem.tags,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `yaqeen-q-${qItem.id}`,
          kind: 'yaqeen',
          scope: 'yaqeen',
          route: {
            view: 'encyclopedia',
            slug: 'yaqeen',
            branchId: `question:${qItem.id}@${qItem.category_id}`,
          },
          group: 'islamic',
          title: qItem.question_title,
          parentTitle: isAr ? `اليقين والبراهين · ${qItem.category}` : `Certainty & Proofs · ${qItem.category}`,
          snippet: buildExcerptSnippet(qItem.tldr_summary, trimmed, 200),
          score: scored.score + 15,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const art of ALL_YAQEEN_ARTICLES) {
      const titleLoc = art.title[locale] || art.title.ar;
      const answerLoc = art.dialogueAnswer[locale] || art.dialogueAnswer.ar;
      const scored = checkMatch({
        title: `${art.title.ar} ${titleLoc} ${art.question.ar}`,
        body: `${art.dialogueAnswer.ar} ${answerLoc}`,
        tags: [...art.keywordsAr, ...art.keywordsEn],
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `yaqeen-art-${art.id}`,
          kind: 'yaqeen',
          scope: 'yaqeen',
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

    // 5. Grand Scholars (18 Scholars + Chapters)
    for (const sc of SCHOLARS_ENCYCLOPEDIAS) {
      const sName = pickLoc8(sc.name, locale);
      const sTag = pickLoc8(sc.epithet, locale);
      const scScored = checkMatch({
        title: `${sc.name.ar} ${sc.name.en} ${sName}`,
        subtitle: `${sc.epithet.ar} ${sTag}`,
        body: `${sc.biography.ar || ''} ${sc.biography.en || ''}`,
      });
      if (scScored && scScored.score >= 18) {
        items.push({
          key: `scholar-${sc.id}`,
          kind: 'scholar',
          scope: 'scholar',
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
          const chScored = checkMatch({
            title: `${ch.title.ar} ${chTitle}`,
            subtitle: `${ch.summary.ar} ${pickLoc8(ch.summary, locale)}`,
            body: isAr ? ch.bodyAr : ch.bodyEn,
            tags: ch.keywords,
          });
          if (chScored && chScored.score >= 20) {
            items.push({
              key: `scholar-ch-${sc.id}-${ch.id}`,
              kind: 'scholar',
              scope: 'scholar',
              route: { view: 'scholar', scholarId: sc.id, volumeId: vol.id, chapterId: ch.id },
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

    // 6. Fiqh al-Sunnah, Daily Fiqh & Verified Fatwas
    for (const book of FIQH_SUNNAH_BOOKS) {
      for (const ch of book.chapters) {
        const scored = checkMatch({
          title: `${ch.titleAr} ${ch.titleEn} ${book.titleAr}`,
          subtitle: `${ch.summaryAr} ${ch.summaryEn}`,
          body: `${ch.rulingsAr.join(' ')} ${ch.rulingsEn.join(' ')}`,
          tags: ch.keywords,
        });
        if (scored && scored.score >= 18) {
          items.push({
            key: `fiqh-sunnah-${ch.id}`,
            kind: 'fiqh',
            scope: 'fiqh',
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
      const scored = checkMatch({
        title: `${fd.title.ar} ${fdTitle}`,
        subtitle: `${fd.subtitleAr} ${fd.subtitleEn}`,
        body: `${fd.editorialSummaryAr} ${fd.editorialSummaryEn}`,
        tags: fd.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `fiqh-daily-${fd.id}`,
          kind: 'fiqh',
          scope: 'fiqh',
          route: { view: 'encyclopedia', slug: 'fiqh', branchId: fd.moduleId },
          group: 'islamic',
          title: fdTitle,
          parentTitle: isAr ? 'الفقه اليومي الميسّر' : 'Daily Fiqh',
          snippet: buildExcerptSnippet(isAr ? fd.editorialSummaryAr : fd.editorialSummaryEn, trimmed, 195),
          score: scored.score + 8,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const fw of VERIFIED_FATWAS) {
      const scored = checkMatch({
        title: `${fw.questionAr} ${fw.questionEn}`,
        subtitle: `${fw.rulingSummaryAr} ${fw.rulingSummaryEn}`,
        body: `${fw.detailsAr} ${fw.detailsEn} ${fw.evidenceAr}`,
        source: `${fw.sourceRefAr} ${fw.sourceRefEn}`,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `fatwa-${fw.id}`,
          kind: 'fiqh',
          scope: 'fiqh',
          route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fatwas' },
          group: 'islamic',
          title: isAr ? fw.questionAr : fw.questionEn,
          parentTitle: isAr ? 'الفتاوى الموثّقة' : 'Verified Fatwas',
          sourceLabel: isAr ? fw.sourceRefAr : fw.sourceRefEn,
          snippet: buildExcerptSnippet(isAr ? fw.rulingSummaryAr : fw.rulingSummaryEn, trimmed, 200),
          score: scored.score + 12,
          matchKind: scored.matchKind,
        });
      }
    }

    // 7. Duas, Shaarawi Audio Duas, Tazkiyah, Seerah, Prophets, Aqidah, Miracles & Engineering
    for (const sd of SHAARAWI_DUAS) {
      const scored = checkMatch({
        title: `${sd.titleAr} ${sd.titleEn} أدعية الشيخ الشعراوي`,
        body: `${sd.textAr} ${sd.textEn} ${sd.contextAr}`,
        source: 'الإمام محمد متولي الشعراوي · Sheikh Al-Shaarawi',
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `shaarawi-dua-${sd.id}`,
          kind: 'duas_tazkiyah',
          scope: 'duas_tazkiyah',
          route: { view: 'encyclopedia', slug: 'adhkar', branchId: sd.id },
          group: 'islamic',
          title: isAr ? sd.titleAr : sd.titleEn,
          parentTitle: isAr ? 'أدعية الشيخ الشعراوي' : 'Sheikh Al-Shaarawi Duas',
          sourceLabel: isAr ? 'صوت ونص · الإمام الشعراوي' : 'Audio & Text · Imam Al-Shaarawi',
          snippet: buildExcerptSnippet(isAr ? sd.textAr : sd.textEn, trimmed, 200),
          score: scored.score + 12,
          matchKind: scored.matchKind,
          hasAudio: true,
        });
      }
    }

    for (const dua of COMPREHENSIVE_VERIFIED_DUAS) {
      const scored = checkMatch({
        title: `${dua.titleAr} ${dua.titleEn}`,
        body: `${dua.textAr} ${dua.textEn} ${dua.noteAr || ''}`,
        source: `${dua.sourceAr} ${dua.sourceEn}`,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `dua-${dua.id}`,
          kind: 'duas_tazkiyah',
          scope: 'duas_tazkiyah',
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

    for (const pr of QURANIC_PROPHETS) {
      const scored = checkMatch({
        title: `${pr.nameAr} ${pr.nameEn} ${pr.titleAr}`,
        subtitle: `${pr.summaryAr} ${pr.summaryEn}`,
        body: `${pr.biographyAr} ${pr.miraclesAr.join(' ')}`,
        tags: pr.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `prophet-${pr.id}`,
          kind: 'duas_tazkiyah',
          scope: 'duas_tazkiyah',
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
      const scored = checkMatch({
        title: `${bio.nameAr} ${bio.nameEn} ${bio.epithetAr}`,
        subtitle: `${bio.summaryAr} ${bio.summaryEn}`,
        body: `${bio.biographyAr} ${bio.biographyEn}`,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `seerah-bio-${bio.id}`,
          kind: 'duas_tazkiyah',
          scope: 'duas_tazkiyah',
          route: { view: 'encyclopedia', slug: 'seerah', branchId: bio.group },
          group: 'islamic',
          title: isAr ? `${bio.nameAr} — ${bio.epithetAr}` : `${bio.nameEn} — ${bio.epithetEn}`,
          parentTitle: isAr ? 'السيرة النبوية والصحابة' : 'Seerah & Companions',
          sourceLabel: isAr ? bio.sourceAr : bio.sourceEn,
          snippet: buildExcerptSnippet(isAr ? bio.summaryAr : bio.summaryEn, trimmed, 195),
          score: scored.score + 9,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const gz of PROPHETIC_GHAZAWAT) {
      const scored = checkMatch({
        title: `${gz.nameAr} ${gz.nameEn}`,
        subtitle: `${gz.yearAr} ${gz.locationAr}`,
        body: `${gz.summaryAr} ${gz.summaryEn} ${gz.lessonsAr.join(' ')}`,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `ghazwa-${gz.id}`,
          kind: 'duas_tazkiyah',
          scope: 'duas_tazkiyah',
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

    for (const tz of TAZKIYAH_DOSSIERS) {
      const scored = checkMatch({
        title: `${tz.titleAr} ${tz.titleEn}`,
        subtitle: `${tz.subtitleAr} ${tz.subtitleEn}`,
        body: `${tz.summaryAr} ${tz.goldenRuleAr} ${tz.summaryEn}`,
        tags: [...tz.keywordsAr, ...tz.keywordsEn],
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `tazkiyah-${tz.id}`,
          kind: 'duas_tazkiyah',
          scope: 'duas_tazkiyah',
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
      const scored = checkMatch({
        title: `${st.title.ar} ${stTitle}`,
        subtitle: `${st.subtitleAr} ${st.subtitleEn}`,
        body: `${st.goldenRuleAr} ${st.deepExpositionAr}`,
        tags: st.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `path-allah-${st.id}`,
          kind: 'duas_tazkiyah',
          scope: 'duas_tazkiyah',
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: `path-allah:${st.id}` },
          group: 'islamic',
          title: stTitle,
          parentTitle: isAr ? 'الطريق إلى الله وحبّ الله' : 'Path & Love of Allah',
          snippet: buildExcerptSnippet(isAr ? st.goldenRuleAr : st.goldenRuleEn, trimmed, 195),
          score: scored.score + 9,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const adab of PROPHETIC_ADAB_CHAPTERS) {
      const adabTitle = adab.title[locale] || adab.title.ar;
      const scored = checkMatch({
        title: `${adab.title.ar} ${adabTitle}`,
        subtitle: `${adab.subtitleAr} ${adab.subtitleEn}`,
        body: `${adab.goldenRuleAr} ${adab.everydaySummaryAr}`,
        tags: adab.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `adab-${adab.id}`,
          kind: 'duas_tazkiyah',
          scope: 'duas_tazkiyah',
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: `prophetic-adab:${adab.id}` },
          group: 'islamic',
          title: adabTitle,
          parentTitle: isAr ? 'الآداب النبوية اليومية' : 'Everyday Prophetic Adab',
          snippet: buildExcerptSnippet(isAr ? adab.everydaySummaryAr : adab.everydaySummaryEn, trimmed, 195),
          score: scored.score + 8,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const wch of WISDOM_CHAPTERS) {
      const wchTitle = wch.title[locale] || wch.title.ar;
      const scored = checkMatch({
        title: `${wch.title.ar} ${wchTitle} حكم واقوال ماثورة`,
        subtitle: `${wch.subtitleAr} ${wch.subtitleEn}`,
        tags: [...wch.keywords, 'حكمة', 'حكم', 'wisdom'],
      });
      if (scored && scored.score >= 16) {
        items.push({
          key: `wisdom-ch-${wch.id}`,
          kind: 'duas_tazkiyah',
          scope: 'duas_tazkiyah',
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: `wisdom-sayings:${wch.id}` },
          group: 'islamic',
          title: isAr ? `حِكَم وأقوال مأثورة: ${wch.title.ar}` : `Wisdom: ${wchTitle}`,
          parentTitle: isAr ? 'التزكية والأخلاق' : 'Tazkiyah & Ethics',
          snippet: buildExcerptSnippet(isAr ? wch.subtitleAr : wch.subtitleEn, trimmed, 195),
          score: scored.score + 9,
          matchKind: scored.matchKind,
        });
      }
    }

    let wisdomAdded = 0;
    for (const ws of WISDOM_SAYINGS) {
      if (wisdomAdded >= 10) break;
      const wch = getWisdomChapterById(ws.chapterId);
      const scored = checkMatch({
        title: `${ws.textAr} ${ws.authorAr} ${ws.authorEn}`,
        subtitle: `${wch.title.ar} ${ws.sourceAr}`,
        body: `${ws.textEn} ${ws.reflectionAr}`,
        tags: ws.keywords,
      });
      if (scored && scored.score >= 18) {
        wisdomAdded += 1;
        items.push({
          key: `wisdom-q-${ws.id}`,
          kind: 'duas_tazkiyah',
          scope: 'duas_tazkiyah',
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: `wisdom-sayings:quote:${ws.id}` },
          group: 'islamic',
          title: isAr
            ? `«${ws.textAr.slice(0, 72)}${ws.textAr.length > 72 ? '…' : ''}»`
            : `“${ws.textEn.slice(0, 72)}${ws.textEn.length > 72 ? '…' : ''}”`,
          parentTitle: isAr ? `حِكَم مأثورة · ${ws.authorAr}` : `Wisdom · ${ws.authorEn}`,
          snippet: buildExcerptSnippet(isAr ? `${ws.textAr} — ${ws.authorAr}` : `${ws.textEn} — ${ws.authorEn}`, trimmed, 200),
          score: scored.score + 8,
          matchKind: scored.matchKind,
        });
      }
    }

    // 8. Core Structure: Encyclopedias, Published Entries, 99 Names, Aqidah, Miracles, Quran Engineering, Human Suite, Buds
    for (const entry of publishedEntries) {
      const enc = ENCYCLOPEDIA_MAP[entry.encyclopediaId];
      if (!enc) continue;
      const scored = checkMatch({
        title: `${entry.titleAr} ${entry.titleEn || ''}`,
        subtitle: `${entry.summaryAr || ''} ${entry.surahNameAr || ''}`,
        body: `${entry.bodyAr} ${entry.bodyEn || ''}`,
        tags: entry.tags,
        source: `${entry.sourceName} ${entry.sourceAuthor || ''}`,
      });
      if (scored) {
        items.push({
          key: `entry-${entry.id}`,
          kind: 'entry',
          scope: 'structure',
          route: { view: 'entry', id: entry.id },
          iconKey: enc.iconKey,
          group: enc.group,
          title: isAr ? entry.titleAr : entry.titleEn || entry.titleAr,
          parentTitle: enc.shortTitle[lang],
          sourceLabel: entry.sourceName,
          snippet: buildExcerptSnippet(
            isAr ? entry.summaryAr || entry.bodyAr : entry.summaryEn || entry.bodyEn || entry.bodyAr,
            trimmed,
            190
          ),
          score: scored.score + 20,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const enc of ENCYCLOPEDIAS) {
      if (enc.id === 'global-search') continue;
      const encScored = checkMatch({
        title: `${enc.title.ar} ${enc.title.en} ${enc.shortTitle.ar}`,
        subtitle: `${enc.subtitle.ar} ${enc.subtitle.en}`,
        body: `${enc.mission.ar} ${enc.mission.en}`,
      });
      if (encScored) {
        items.push({
          key: `enc-${enc.id}`,
          kind: 'encyclopedia',
          scope: 'structure',
          route: { view: 'encyclopedia', slug: enc.id },
          iconKey: enc.iconKey,
          group: enc.group,
          title: enc.title[lang],
          snippet: enc.subtitle[lang],
          score: encScored.score + 15,
          matchKind: encScored.matchKind,
        });
      }
      for (const branch of enc.branches) {
        const bScored = checkMatch({
          title: `${branch.title.ar} ${branch.title.en}`,
          subtitle: `${branch.summary.ar} ${branch.summary.en}`,
          tags: [...branch.focusTopics.ar, ...branch.focusTopics.en],
        });
        if (bScored) {
          items.push({
            key: `branch-${enc.id}-${branch.id}`,
            kind: 'branch',
            scope: 'structure',
            route: { view: 'encyclopedia', slug: enc.id, branchId: branch.id },
            iconKey: enc.iconKey,
            group: enc.group,
            title: branch.title[lang],
            parentTitle: enc.shortTitle[lang],
            snippet: branch.summary[lang],
            score: bScored.score + 4,
            matchKind: bScored.matchKind,
          });
        }
      }
    }

    for (const asma of ASMA_UL_HUSNA) {
      const scored = checkMatch({
        title: `${asma.arabic} ${asma.transliteration}`,
        subtitle: `${asma.meaningAr} ${asma.meaningEn}`,
        body: `${asma.duaAr} ${asma.quranRefAr}`,
      });
      if (scored && scored.score >= 20) {
        items.push({
          key: `asma-${asma.number}`,
          kind: 'entry',
          scope: 'structure',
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
      const scored = checkMatch({
        title: `${aq.title.ar} ${aqTitle}`,
        subtitle: `${aq.subtitleAr} ${aq.subtitleEn}`,
        body: `${aq.editorialSummaryAr} ${aq.editorialSummaryEn}`,
        tags: aq.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `aqidah-${aq.id}`,
          kind: 'entry',
          scope: 'structure',
          route: { view: 'encyclopedia', slug: 'aqidah', branchId: aq.moduleId },
          group: 'islamic',
          title: aqTitle,
          parentTitle: isAr ? 'موسوعة العقيدة الإسلامية' : 'Islamic Aqidah',
          snippet: buildExcerptSnippet(isAr ? aq.editorialSummaryAr : aq.editorialSummaryEn, trimmed, 190),
          score: scored.score + 8,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const mir of MIRACLES_ARTICLES) {
      const scored = checkMatch({
        title: `${mir.titleAr} ${mir.titleEn}`,
        subtitle: `${mir.subtitleAr} ${mir.subtitleEn}`,
        body: `${mir.scientificFactAr} ${mir.scientificFactEn}`,
        tags: mir.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `miracle-${mir.id}`,
          kind: 'entry',
          scope: 'structure',
          route: { view: 'encyclopedia', slug: 'miracles', branchId: mir.pillarId },
          group: 'islamic',
          title: isAr ? mir.titleAr : mir.titleEn,
          parentTitle: isAr ? 'الإعجاز العلمي في القرآن الكريم' : 'Scientific Miracles',
          snippet: buildExcerptSnippet(isAr ? mir.scientificFactAr : mir.scientificFactEn, trimmed, 195),
          score: scored.score + 9,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const tr of QURAN_ENGINEERING_TREATISES) {
      const chapterTitles = tr.chapters.map((c) => `${c.titleAr} ${c.titleEn}`).join(' ');
      const scored = checkMatch({
        title: `${tr.titleAr} ${tr.titleEn} ${tr.bookProvenance.bookTitleAr}`,
        subtitle: `${tr.subtitleAr} ${tr.subtitleEn} ${tr.bookProvenance.authorAr}`,
        body: `${tr.executiveSummaryAr} ${tr.executiveSummaryEn} ${chapterTitles}`,
        tags: tr.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `quran-eng-${tr.id}`,
          kind: 'book',
          scope: 'structure',
          route: { view: 'encyclopedia', slug: 'miracles', branchId: tr.id },
          group: 'islamic',
          title: isAr ? tr.titleAr : tr.titleEn,
          parentTitle: isAr ? 'الإعجاز العلمي · هندسة وإحكام القرآن' : 'Scientific Miracles · Quranic Architecture',
          sourceLabel: isAr
            ? `${tr.bookProvenance.bookTitleAr} — ${tr.bookProvenance.authorAr}`
            : `${tr.bookProvenance.bookTitleEn} — ${tr.bookProvenance.authorEn}`,
          snippet: buildExcerptSnippet(isAr ? tr.executiveSummaryAr : tr.executiveSummaryEn, trimmed, 200),
          score: scored.score + 11,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const hm of ALL_HUMAN_SUITE_CHAPTERS) {
      const scored = checkMatch({
        title: `${hm.titleAr} ${hm.titleEn}`,
        subtitle: `${hm.subtitleAr} ${hm.subtitleEn} ${hm.kickerAr}`,
        tags: hm.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `human-${hm.id}`,
          kind: 'entry',
          scope: 'structure',
          route: { view: 'encyclopedia', slug: hm.encyclopediaSlug, branchId: hm.branchId },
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
      const scored = checkMatch({
        title: `${story.title.ar} ${sTitle}`,
        subtitle: `${story.subtitleAr} ${story.subtitleEn}`,
        body: `${story.moralAr} ${story.moralEn}`,
        tags: story.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `grandpa-${story.id}`,
          kind: 'entry',
          scope: 'structure',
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

    // 11. Encyclopedia of the Mother (6 Pillars + 14 Verified Studies + 12 Categorized Duas)
    for (const pillar of MOTHER_PILLARS) {
      const scored = checkMatch({
        title: `${pillar.titleAr} ${pillar.titleEn}`,
        subtitle: `${pillar.subtitleAr} ${pillar.subtitleEn}`,
        body: `${pillar.descriptionAr} ${pillar.descriptionEn}`,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `mother-pillar-${pillar.id}`,
          kind: 'entry',
          scope: 'structure',
          route: { view: 'encyclopedia', slug: 'mother', branchId: pillar.id },
          iconKey: 'heart',
          group: 'human',
          title: isAr ? pillar.titleAr : pillar.titleEn,
          parentTitle: isAr ? 'مكانة الأم وبرّ الوالدين' : 'Status of Mothers & Filial Piety',
          snippet: buildExcerptSnippet(
            isAr ? pillar.descriptionAr : pillar.descriptionEn,
            trimmed,
            195
          ),
          score: scored.score + 10,
          matchKind: scored.matchKind,
        });
      }
    }

    for (const st of MOTHER_STUDIES) {
      const pillar = getMotherPillarById(st.pillarId);
      const scored = checkMatch({
        title: `${st.titleAr} ${st.titleEn}`,
        subtitle: `${st.subtitleAr} ${st.subtitleEn}`,
        body: `${st.sections.map((s) => `${s.headingAr} ${s.bodyAr} ${s.bodyEn}`).join(' ')} ${st.quranEvidence.map((q) => q.verseAr).join(' ')} ${st.hadithEvidence.map((h) => h.textAr).join(' ')}`,
        tags: st.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `mother-study-${st.id}`,
          kind: 'entry',
          scope: 'structure',
          route: { view: 'encyclopedia', slug: 'mother', branchId: st.id },
          iconKey: 'heart',
          group: 'human',
          title: isAr ? st.titleAr : st.titleEn,
          parentTitle: isAr
            ? `مكانة الأم وبرّ الوالدين · ${pillar?.titleAr || ''}`
            : `Status of Mothers & Filial Piety · ${pillar?.titleEn || ''}`,
          sourceLabel: isAr ? st.sourceNoteAr : st.sourceNoteEn,
          snippet: buildExcerptSnippet(
            isAr ? st.sections[0]?.bodyAr || st.subtitleAr : st.sections[0]?.bodyEn || st.subtitleEn,
            trimmed,
            200
          ),
          score: scored.score + 11,
          matchKind: scored.matchKind,
          hasAudio: true,
        });
      }
    }

    for (const dua of MOTHER_DUAS) {
      const scored = checkMatch({
        title: `${dua.titleAr} ${dua.titleEn}`,
        subtitle: `${dua.referenceAr} ${dua.referenceEn}`,
        body: `${dua.textAr} ${dua.textEn}`,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `mother-dua-${dua.id}`,
          kind: 'duas_tazkiyah',
          scope: 'duas_tazkiyah',
          route: { view: 'encyclopedia', slug: 'mother', branchId: 'mother-duas' },
          iconKey: 'heart',
          group: 'human',
          title: isAr ? dua.titleAr : dua.titleEn,
          parentTitle: isAr ? 'مكانة الأم وبرّ الوالدين · أدعية للأم' : 'Status of Mothers & Filial Piety · Duas',
          sourceLabel: isAr ? dua.referenceAr : dua.referenceEn,
          snippet: buildExcerptSnippet(isAr ? dua.textAr : dua.textEn, trimmed, 195),
          score: scored.score + 10,
          matchKind: scored.matchKind,
          hasAudio: true,
        });
      }
    }

    // Foundational 8-Chapter Treatise: «مكانة المرأة في الإسلام»
    for (const ch of WOMAN_STATUS_MANIFESTO_CHAPTERS) {
      const scored = checkMatch({
        title: `${ch.titleAr} ${ch.titleEn} ${ch.kickerAr} ${ch.kickerEn}`,
        subtitle: `${ch.subtitleAr} ${ch.subtitleEn} ${ch.pullQuoteAr} ${ch.pullQuoteEn}`,
        body: `${ch.paragraphsAr.join(' ')} ${ch.paragraphsEn.join(' ')} ${ch.verses.map((v) => v.textAr).join(' ')} ${ch.hadiths.map((h) => `${h.textAr} ${h.textEn}`).join(' ')} ${ch.pillarsAr.join(' ')}`,
        tags: ch.keywords,
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `woman-manifesto-${ch.id}`,
          kind: 'entry',
          scope: 'structure',
          route: { view: 'encyclopedia', slug: 'woman', branchId: ch.id },
          iconKey: 'heart',
          group: 'human',
          title: isAr ? ch.titleAr : ch.titleEn,
          parentTitle: isAr
            ? 'مكانة المرأة في الإسلام · الرسالة التأسيسية'
            : 'Status of Women in Islam · Foundational Treatise',
          sourceLabel: isAr ? ch.sourcesAr[0] : ch.sourcesEn[0],
          snippet: buildExcerptSnippet(
            isAr ? ch.paragraphsAr[0] || ch.subtitleAr : ch.paragraphsEn[0] || ch.subtitleEn,
            trimmed,
            200
          ),
          score: scored.score + 13,
          matchKind: scored.matchKind,
          hasAudio: true,
        });
      }
    }

    // Monumental Fiqh Encyclopedia: «كتاب الأم» للإمام الشافعي (8 Volumes · 24 Chapters)
    const ummVolMap = new Map(KITAB_AL_UMM_VOLUMES.map((v) => [v.id, v]));
    for (const ch of KITAB_AL_UMM_CHAPTERS) {
      const vol = ummVolMap.get(ch.volumeId);
      const scored = checkMatch({
        title: `${ch.title.ar} ${ch.title.en} كتاب الأم الإمام الشافعي`,
        subtitle: `${ch.subtitle.ar} ${ch.subtitle.en} ${vol?.title.ar || ''} ${vol?.title.en || ''}`,
        body: `${ch.sections.map((s) => `${s.headingAr} ${s.bodyAr} ${s.headingEn} ${s.bodyEn}`).join(' ')} ${ch.rulingsAr.join(' ')} ${ch.rulingsEn.join(' ')} ${ch.hadithEvidence.textAr}`,
        tags: [...ch.keywords, 'كتاب الأم', 'الشافعي', 'kitab al-umm', 'imam shafii'],
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `kitab-al-umm-${ch.id}`,
          kind: 'entry',
          scope: 'fiqh',
          route: { view: 'encyclopedia', slug: 'fiqh', branchId: ch.id },
          iconKey: 'scale',
          group: 'islamic',
          title: isAr ? ch.title.ar : ch.title[locale] || ch.title.en,
          parentTitle: isAr
            ? `كتاب الأم — الإمام الشافعي · ${vol?.title.ar || ''}`
            : `Kitab al-Umm — Imam al-Shafi‘i · ${vol?.title.en || ''}`,
          sourceLabel: isAr ? ch.sourceCitationAr : ch.sourceCitationEn,
          snippet: buildExcerptSnippet(
            isAr ? ch.sections[0]?.bodyAr || ch.subtitle.ar : ch.sections[0]?.bodyEn || ch.subtitle.en,
            trimmed,
            200
          ),
          score: scored.score + 14,
          matchKind: scored.matchKind,
          hasAudio: true,
        });
      }
    }

    // Complete Imam al-Ghazali Encyclopedia: «إحياء علوم الدين» و«البسيط والوسيط والوجيز» (8 Volumes · 24 Chapters)
    const ghazaliVolMap = new Map(GHAZALI_COMPLETE_VOLUMES.map((v) => [v.id, v]));
    for (const ch of GHAZALI_COMPLETE_CHAPTERS) {
      const vol = ghazaliVolMap.get(ch.volumeId);
      const scored = checkMatch({
        title: `${ch.title.ar} ${ch.title.en} إحياء علوم الدين البسيط والوسيط والوجيز الغزالي`,
        subtitle: `${ch.subtitle.ar} ${ch.subtitle.en} ${vol?.title.ar || ''} ${vol?.title.en || ''}`,
        body: `${ch.sections.map((s) => `${s.headingAr} ${s.bodyAr} ${s.headingEn} ${s.bodyEn}`).join(' ')} ${ch.rulingsAr.join(' ')} ${ch.rulingsEn.join(' ')} ${ch.hadithEvidence.textAr}`,
        tags: [...ch.keywords, 'إحياء علوم الدين', 'الغزالي', 'البسيط', 'الوسيط', 'الوجيز', 'المستصفى'],
      });
      if (scored && scored.score >= 18) {
        items.push({
          key: `ghazali-complete-${ch.id}`,
          kind: 'entry',
          scope: 'fiqh',
          route: { view: 'encyclopedia', slug: 'fiqh', branchId: ch.id },
          iconKey: 'scale',
          group: 'islamic',
          title: isAr ? ch.title.ar : ch.title[locale] || ch.title.en,
          parentTitle: isAr
            ? `الإمام الغزالي (الإحياء والبسيط والوسيط والوجيز) · ${vol?.title.ar || ''}`
            : `Imam al-Ghazali (Ihya’ & Fiqh Trilogy) · ${vol?.title.en || ''}`,
          sourceLabel: isAr ? ch.sourceCitationAr : ch.sourceCitationEn,
          snippet: buildExcerptSnippet(
            isAr ? ch.sections[0]?.bodyAr || ch.subtitle.ar : ch.sections[0]?.bodyEn || ch.subtitle.en,
            trimmed,
            200
          ),
          score: scored.score + 14,
          matchKind: scored.matchKind,
          hasAudio: true,
        });
      }
    }

    // Apply Audio-only mode filter if selected
    const modeFiltered =
      searchMode === 'audio' ? items.filter((it) => it.hasAudio) : items;

    return modeFiltered;
  }, [
    query,
    searchMode,
    lang,
    locale,
    atlasLang,
    isAr,
    publishedEntries,
    quranHits,
    yaqeenQuestions,
    transcriptHits,
  ]);

  // Live per-scope counts for the tab bar
  const scopeCounts = useMemo(() => {
    const counts: Record<SearchScopeId, number> = {
      all: unfilteredResults.length,
      quran: 0,
      hadith: 0,
      signs: 0,
      yaqeen: 0,
      scholar: 0,
      fiqh: 0,
      duas_tazkiyah: 0,
      structure: 0,
    };
    for (const r of unfilteredResults) {
      counts[r.scope] += 1;
    }
    return counts;
  }, [unfilteredResults]);

  // Filtered & sorted final results
  const finalResults = useMemo(() => {
    const scoped =
      scope === 'all' ? unfilteredResults : unfilteredResults.filter((r) => r.scope === scope);
    const copy = [...scoped];
    if (sortMode === 'title') {
      copy.sort((a, b) => a.title.localeCompare(b.title, isAr ? 'ar' : 'en'));
    } else if (sortMode === 'category') {
      copy.sort((a, b) => a.scope.localeCompare(b.scope) || b.score - a.score);
    } else {
      copy.sort((a, b) => b.score - a.score);
    }
    return copy;
  }, [unfilteredResults, scope, sortMode, isAr]);

  const didYouMean = useMemo(() => {
    if (!query.trim()) return null;
    if (unfilteredResults.some((r) => r.matchKind === 'exact' || r.matchKind === 'normalized')) {
      return null;
    }
    return findDidYouMeanSuggestion(query, suggestionVocabulary);
  }, [query, unfilteredResults, suggestionVocabulary]);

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
        // ignore
      }
    }
    if (item.signsParagraphJump) {
      try {
        sessionStorage.setItem(
          'zahed_signs_jump_para',
          JSON.stringify(item.signsParagraphJump)
        );
      } catch {
        // ignore
      }
    }
    navigate(item.route);
  };

  const handleCopySnippet = async (e: React.MouseEvent, item: SearchResultItem) => {
    e.stopPropagation();
    const text = `${item.title}\n${item.snippet}${item.sourceLabel ? `\n— ${item.sourceLabel}` : ''}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(item.key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === item.key ? null : prev)), 1800);
    } catch {
      // ignore
    }
  };

  const renderKindIcon = (item: SearchResultItem) => {
    switch (item.kind) {
      case 'quran':
        return <BookOpen className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />;
      case 'hadith':
        return <ScrollText className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />;
      case 'signs':
        return <Hourglass className="w-3.5 h-3.5 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0" />;
      case 'yaqeen':
        return <ShieldCheck className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />;
      case 'book':
        return <BookMarked className="w-3.5 h-3.5 text-indigo-700 dark:text-indigo-400 shrink-0" />;
      case 'scholar':
        return <GraduationCap className="w-3.5 h-3.5 text-[var(--zahed-gold-deep)] shrink-0" />;
      case 'fiqh':
        return <Scale className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400 shrink-0" />;
      case 'duas_tazkiyah':
        return <BookOpenCheck className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />;
      default:
        return item.iconKey ? (
          <EncyclopediaIcon
            iconKey={item.iconKey}
            className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0"
          />
        ) : (
          <BookOpen className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
        );
    }
  };

  const scopeTabs: Array<{ id: SearchScopeId; ar: string; en: string }> = [
    { id: 'all', ar: 'الكل', en: 'All' },
    { id: 'quran', ar: 'القرآن الكريم', en: 'Quran' },
    { id: 'hadith', ar: 'الحديث والسنّة', en: 'Hadith' },
    { id: 'signs', ar: 'علامات القيامة', en: 'Signs of the Hour' },
    { id: 'yaqeen', ar: 'اليقين والكتب الأزهرية', en: 'Yaqeen & Books' },
    { id: 'scholar', ar: 'كبار العلماء', en: 'Scholars' },
    { id: 'fiqh', ar: 'الفقه والفتاوى', en: 'Fiqh & Fatwas' },
    { id: 'duas_tazkiyah', ar: 'الأدعية والتزكية والسيرة', en: 'Duas & Seerah' },
    { id: 'structure', ar: 'الموسوعات والإعجاز', en: 'Encyclopedias' },
  ];

  const searchModes: Array<{ id: SearchMode; ar: string; en: string }> = [
    { id: 'smart', ar: 'بحث ذكي شامل', en: 'Smart Search' },
    { id: 'exact', ar: 'عبارة مطابقة تماماً', en: 'Exact Phrase' },
    { id: 'titles', ar: 'في العناوين فقط', en: 'Titles Only' },
    { id: 'audio', ar: 'الصوتيات والمحاضرات', en: 'Audio & Lectures' },
  ];

  const hasQuery = query.trim().length > 0;
  const visibleResults = finalResults.slice(0, visibleCount);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* ==================== AUTHORITATIVE RESEARCH SEARCH HERO ==================== */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            {isAr
              ? `٦٬٢٣٦ آية قرآنية · ${toArabicDigits(CATALOG_STATS.totalBooks)}+ كتاب وموسوعة أزهرية · ١٤٢ محاضرة صوتية · كبار العلماء والفقه والفتاوى`
              : `6,236 Quranic Verses · ${CATALOG_STATS.totalBooks}+ Al-Azhar Books · 142 Audio Lectures · Grand Scholars, Fiqh & Fatwas`}
          </p>
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
            {t.search.title}
          </h1>
        </div>

        {/* Main Search Input with Voice Search & Clear */}
        <div className="relative flex items-center">
          <Search
            className="w-5 h-5 text-[var(--text-muted)] absolute start-4 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr
                ? 'ابحث بآية، حديث، عنوان درس، اسم عالم، مسألة فقهية، دعاء، أو علامة من علامات الساعة...'
                : 'Search any verse, Hadith, lecture, scholar, fatwa, dua, or encyclopedia topic...'
            }
            aria-label={t.search.title}
            className="w-full min-h-[54px] ps-12 pe-24 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
          />
          <div className="absolute end-2 flex items-center gap-1">
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label={t.encyclopedia.clearFilter}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            {supportsVoice && (
              <button
                type="button"
                onClick={toggleVoiceSearch}
                title={isAr ? 'البحث بالصوت' : 'Voice Search'}
                aria-label={isAr ? 'البحث بالصوت' : 'Voice Search'}
                className={`w-9 h-9 inline-flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                  isListeningVoice
                    ? 'bg-red-600 text-white border-red-600'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)]'
                }`}
              >
                {isListeningVoice ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>

        {/* Search Modes Bar (4 Refined Search Strategies) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] me-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{isAr ? 'أسلوب البحث:' : 'Mode:'}</span>
            </span>
            {searchModes.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSearchMode(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                  searchMode === m.id
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] dark:border-[var(--zahed-gold)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isAr ? m.ar : m.en}
              </button>
            ))}
          </div>

          {hasQuery && (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[var(--text-muted)]">{isAr ? 'الترتيب:' : 'Sort:'}</span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SearchSortMode)}
                aria-label={isAr ? 'ترتيب النتائج' : 'Sort results'}
                className="px-2.5 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
              >
                <option value="relevance">{isAr ? 'الأكثر صلة' : 'Most Relevant'}</option>
                <option value="category">{isAr ? 'حسب القسم' : 'By Section'}</option>
                <option value="title">{isAr ? 'أبجدياً' : 'Alphabetical'}</option>
              </select>
            </div>
          )}
        </div>

        {/* Live Linguistic Insights (Quran Progress / Arabic Roots / Did You Mean) */}
        {(isSearchingQuran || activeRoots.length > 0 || didYouMean) && hasQuery && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 border-t border-[var(--border-hairline)] text-xs">
            {isSearchingQuran && (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-medium">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{isAr ? 'جارٍ فحص آيات القرآن الكريم...' : 'Scanning Holy Quran verses...'}</span>
              </span>
            )}
            {activeRoots.length > 0 && (
              <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                <Compass className="w-3.5 h-3.5 text-[var(--zahed-gold-deep)]" />
                <span>{isAr ? 'الجذور اللغوية:' : 'Arabic roots:'}</span>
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

        {/* Recent Searches Strip */}
        {recentSearches.length > 0 && !hasQuery && (
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-hairline)] text-xs">
            <span className="inline-flex items-center gap-1 text-[var(--text-muted)] font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>{isAr ? 'عمليات بحث سابقة:' : 'Recent:'}</span>
            </span>
            {recentSearches.map((term, idx) => (
              <button
                key={`${term}-${idx}`}
                type="button"
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setRecentSearches([]);
                try {
                  window.localStorage.removeItem(RECENT_SEARCHES_KEY);
                } catch {
                  // ignore
                }
              }}
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] ms-auto cursor-pointer"
            >
              {isAr ? 'مسح السجل' : 'Clear'}
            </button>
          </div>
        )}
      </section>

      {/* ==================== ZERO-STATE RESEARCH DISCOVERY PORTAL ==================== */}
      {!hasQuery ? (
        <div className="space-y-8">
          {/* Curated Research Topics */}
          <section className="space-y-3">
            <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              {isAr ? 'أبرز موضوعات البحث السريع' : 'Featured Research Queries'}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(isAr ? CURATED_RESEARCH_TOPICS_AR : CURATED_RESEARCH_TOPICS_EN).map((item, idx) => (
                <button
                  key={`${item.term}-${idx}`}
                  type="button"
                  onClick={() => setQuery(item.term)}
                  className="text-start p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer space-y-1"
                >
                  <div className="text-sm font-bold text-[var(--text-primary)]">{item.term}</div>
                  <div className="text-xs text-[var(--text-muted)]">{item.sub}</div>
                </button>
              ))}
            </div>
          </section>

          {/* Direct Research Pillars Overview */}
          <section className="space-y-3">
            <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              {isAr ? 'نطاقات البحث المفهرسة في الموسوعة' : 'Indexed Knowledge Domains'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {(isAr
                ? [
                    {
                      title: 'القرآن الكريم والمصحف',
                      meta: '١١٤ سورة · ٦٬٢٣٦ آية مفهرسة',
                      desc: 'ابحث بأي كلمة قرآنية أو اسم سورة للانتقال المباشر للآية في المصحف.',
                      route: { view: 'encyclopedia', slug: 'quran' } as AppRoute,
                    },
                    {
                      title: 'الحديث الشريف والسنّة',
                      meta: 'البخاري · مسلم · الأربعون النووية · القدسي · رياض الصالحين',
                      desc: 'بحث في متون الأحاديث الصحيحة وتخريجها وشروحها الموثّقة.',
                      route: { view: 'encyclopedia', slug: 'hadith' } as AppRoute,
                    },
                    {
                      title: 'علامات يوم القيامة',
                      meta: '١٤٢ محاضرة صوتية · ٤٩ تفريغاً حرفياً · ٣٠ علامة · ١٦ تحقيقاً',
                      desc: 'مكتبات الإمام الشعراوي والشيخ محمد حسان ود. عمر عبد الكافي والخريطة الزمنية.',
                      route: { view: 'encyclopedia', slug: 'signs-of-hour' } as AppRoute,
                    },
                    {
                      title: 'مكتبة كبار العلماء الأزهريين',
                      meta: '١٩ عالماً وإماماً أزهرياً',
                      desc: 'فهارس ومجلدات كبار علماء الأزهر والأئمة (بما فيها الشافعي والغزالي والنووي والشعراوي).',
                      route: { view: 'encyclopedia', slug: 'library' } as AppRoute,
                    },
                    {
                      title: 'اليقين والكتب الأزهرية',
                      meta: '٦٢ موسوعة · ٨٥ كتاباً · ١٢٢ سؤالاً وإجابة',
                      desc: 'بنك الشبهات والبراهين العقلية والموسوعات الأزهرية المطبوعة.',
                      route: { view: 'encyclopedia', slug: 'yaqeen' } as AppRoute,
                    },
                    {
                      title: 'مكانة المرأة والأم في الإسلام',
                      meta: '٨ فصول تأسيسية · ٦ محاور للأم · رائدات التاريخ',
                      desc: 'مكانة المرأة في الإسلام وحكمة الحجاب والستر، ومكانة الأم وبرّ الوالدين والأدعية الجامعة.',
                      route: { view: 'encyclopedia', slug: 'woman' } as AppRoute,
                    },
                    {
                      title: 'الفقه والفتاوى وكتاب الأم والإحياء',
                      meta: 'كتاب الأم · البسيط والوسيط والوجيز · فقه السنّة · الفتاوى',
                      desc: 'أحكام العبادات والمعاملات وموسوعة الشافعي وموسوعة الغزالي الكاملة بالصوت والنص.',
                      route: { view: 'encyclopedia', slug: 'fiqh' } as AppRoute,
                    },
                  ]
                : [
                    {
                      title: 'Holy Quran & Mushaf',
                      meta: '114 Surahs · 6,236 Indexed Verses',
                      desc: 'Search any Quranic word or Surah name to open the exact verse directly.',
                      route: { view: 'encyclopedia', slug: 'quran' } as AppRoute,
                    },
                    {
                      title: 'Prophetic Hadith & Sunnah',
                      meta: 'Bukhari · Muslim · 40 Nawawi · Qudsi · Riyad',
                      desc: 'Search authentic graded Hadiths and verified scholarly commentaries.',
                      route: { view: 'encyclopedia', slug: 'hadith' } as AppRoute,
                    },
                    {
                      title: 'Signs of the Hour',
                      meta: '142 Audio Lectures · 49 Verbatim Transcripts · 30 Timeline Signs',
                      desc: 'Imam Al-Shaarawi, Sheikh Muhammad Hassan, and Dr. Omar Abdel-Kafy libraries.',
                      route: { view: 'encyclopedia', slug: 'signs-of-hour' } as AppRoute,
                    },
                    {
                      title: 'Grand Al-Azhar Scholars',
                      meta: '19 Distinguished Scholars & Imams',
                      desc: 'Browse Imam al-Shafi‘i, Imam al-Ghazali, al-Nawawi, Al-Tayeb, Al-Shaarawi & more.',
                      route: { view: 'encyclopedia', slug: 'library' } as AppRoute,
                    },
                    {
                      title: 'Certainty & Al-Azhar Books',
                      meta: '62 Encyclopedias · 85 Books · 122 Q&As',
                      desc: 'Intellectual proofs, doubt resolution, and classic Al-Azhar volumes.',
                      route: { view: 'encyclopedia', slug: 'yaqeen' } as AppRoute,
                    },
                    {
                      title: 'Fiqh, Kitab al-Umm & Ihya’',
                      meta: 'Kitab al-Umm · Al-Basit/Wasit/Wajiz · Fiqh al-Sunnah · Fatwas',
                      desc: 'Daily jurisprudence, verified rulings, Imam al-Shafi‘i & Imam al-Ghazali complete works.',
                      route: { view: 'encyclopedia', slug: 'fiqh' } as AppRoute,
                    },
                  ]
              ).map((card, idx) => (
                <button
                  key={`${card.title}-${idx}`}
                  type="button"
                  onClick={() => navigate(card.route)}
                  className="text-start p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer space-y-1.5"
                >
                  <div className="text-xs text-[var(--text-muted)]">{card.meta}</div>
                  <h3 className="font-editorial text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {card.desc}
                  </p>
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : (
        /* ==================== LIVE RESULTS VIEW ==================== */
        <div className="space-y-5">
          {/* Domain Scope Filter Bar with Real Counts */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {scopeTabs.map((tab) => {
                const count = scopeCounts[tab.id];
                if (tab.id !== 'all' && count === 0 && scope !== tab.id) return null;
                const active = scope === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setScope(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 ${
                      active
                        ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] dark:border-[var(--zahed-gold)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{isAr ? tab.ar : tab.en}</span>
                    <span className="tabular-nums opacity-75">
                      ({isAr ? toArabicDigits(count) : count})
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-[var(--text-muted)] tabular-nums font-medium">
              {isAr ? toArabicDigits(finalResults.length) : finalResults.length}{' '}
              {t.search.resultsSummary}
            </span>
          </div>

          {/* Empty state or Results List */}
          {finalResults.length === 0 ? (
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-12 px-6 text-center space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                {t.search.noResultsTitle}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                {searchMode !== 'smart'
                  ? isAr
                    ? 'لم نجد نتائج بهذا الأسلوب المحدد؛ جرّب التبديل إلى «بحث ذكي شامل» لتوسيع نطاق المطابقة.'
                    : 'No matches under this strict filter. Try switching to Smart Search.'
                  : t.search.noResultsBody}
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
              <div className="pt-2 flex flex-wrap justify-center gap-2">
                {searchMode !== 'smart' && (
                  <button
                    type="button"
                    onClick={() => setSearchMode('smart')}
                    className="px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-semibold cursor-pointer"
                  >
                    {isAr ? 'التبديل إلى البحث الذكي' : 'Switch to Smart Search'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setScope('all');
                    setSearchMode('smart');
                  }}
                  className="px-4 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
                >
                  {t.encyclopedia.clearFilter}
                </button>
              </div>
            </section>
          ) : (
            <section className="space-y-3">
              {visibleResults.map((item) => (
                <div
                  key={item.key}
                  onClick={() => handleOpenResult(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenResult(item);
                    }
                  }}
                  className="w-full text-start p-4 sm:p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1.5 min-w-0 flex-1">
                    {/* Clean unboxed metadata row */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)]">
                      {renderKindIcon(item)}
                      <span className="font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        {KIND_LABELS[item.kind][lang]}
                      </span>
                      {item.parentTitle && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[var(--text-secondary)] font-medium">
                            {item.parentTitle}
                          </span>
                        </>
                      )}
                      {item.hasAudio && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[var(--accent-primary)] font-medium">
                            <Headphones className="w-3 h-3" />
                            <span>{isAr ? 'صوتي' : 'Audio'}</span>
                          </span>
                        </>
                      )}
                      {item.hasVerbatimTranscript && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                            {isAr ? 'تفريغ نصي كامل' : 'Full Transcript'}
                          </span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>{MATCH_KIND_LABELS[item.matchKind][lang]}</span>
                    </div>

                    <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                      {renderHighlightedText(item.title, query)}
                    </h2>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {renderHighlightedText(item.snippet, query)}
                    </p>

                    {item.sourceLabel && (
                      <div className="text-xs text-[var(--text-muted)] pt-0.5">
                        {isAr ? 'المصدر: ' : 'Source: '}
                        <span className="font-medium text-[var(--text-secondary)]">
                          {item.sourceLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Clean right action controls */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] whitespace-nowrap">
                      <span>{t.search.openPage}</span>
                      <DirArrow className="w-3.5 h-3.5" />
                    </span>
                    <button
                      type="button"
                      onClick={(e) => void handleCopySnippet(e, item)}
                      title={isAr ? 'نسخ المقتطف' : 'Copy excerpt'}
                      aria-label={isAr ? 'نسخ المقتطف' : 'Copy excerpt'}
                      className="p-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      {copiedKey === item.key ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              ))}

              {finalResults.length > visibleCount && (
                <div className="pt-3 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 30)}
                    className="px-6 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-sm font-semibold text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    {isAr
                      ? `عرض المزيد من النتائج (${toArabicDigits(finalResults.length - visibleCount)} متبقية)`
                      : `Show more results (${finalResults.length - visibleCount} remaining)`}
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
