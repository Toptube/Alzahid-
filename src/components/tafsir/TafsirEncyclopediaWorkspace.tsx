import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Feather,
  Home,
  Loader2,
  Play,
  ScrollText,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { QURAN_SURAHS } from '../../data/quranSurahRegistry';
import {
  TAFSIR_SCIENCES_CHAPTERS,
  type TafsirScienceChapter,
} from '../../data/tafsirSciencesData';
import { TAFSIR_HUB_UI_9 } from '../../data/quranTafsirHadithUi9';
import { formatDigits } from '../../lib/arabicDigits';
import { useLiveTranslatedBatch, useLiveTranslatedText } from '../../lib/liveTranslateClient';
import {
  getOfflineSpeechSnapshot,
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
  type OfflineSpeechSnapshot,
  type SpeechSegment,
} from '../../lib/offlineSpeechService';
import { getCachedJson, putCachedJson } from '../../lib/quranOfflineService';
import { fetchShaarawyWrittenTafsir } from '../../lib/shaarawyService';
import { ShaarawyInAppPlayer } from '../readers/ShaarawyInAppPlayer';
import { LATAIF_UI_9 } from '../../data/quranLataifData';
import { QuranLataifPanel } from './QuranLataifPanel';

type TafsirViewState =
  | { kind: 'hub' }
  | { kind: 'classical' }
  | { kind: 'shaarawi' }
  | { kind: 'compare' }
  | { kind: 'sciences_list' }
  | { kind: 'sciences_reader'; chapter: TafsirScienceChapter }
  | { kind: 'lataif' };

type ClassicalBookId =
  | 'muyassar'
  | 'jalalayn'
  | 'baghawi'
  | 'waseet'
  | 'ibn_kathir'
  | 'saadi'
  | 'qurtubi'
  | 'shaarawy';

interface ClassicalBookMeta {
  id: ClassicalBookId;
  titleAr: string;
  titleEn: string;
  authorAr: string;
  authorEn: string;
  methodAr: string;
  methodEn: string;
}

const CLASSICAL_BOOKS: ClassicalBookMeta[] = [
  {
    id: 'muyassar',
    titleAr: 'التفسير الميسّر',
    titleEn: 'Al-Tafsir Al-Muyassar',
    authorAr: 'نخبة من علماء التفسير',
    authorEn: 'Panel of Classical Exegetes',
    methodAr: 'ميسّر وموجز للمعنى المباشر',
    methodEn: 'Clear & concise direct meaning',
  },
  {
    id: 'waseet',
    titleAr: 'التفسير الوسيط (طنطاوي)',
    titleEn: 'Al-Tafsir Al-Waseet (Al-Tantawi)',
    authorAr: 'الإمام الأكبر الشيخ محمد سيد طنطاوي',
    authorEn: 'Grand Imam M. Sayyid Tantawi (Al-Azhar)',
    methodAr: 'أزهري تحليلي بياني معاصر',
    methodEn: 'Analytical Azhari rhetorical exegesis',
  },
  {
    id: 'ibn_kathir',
    titleAr: 'تفسير ابن كثير',
    titleEn: 'Tafsir Ibn Kathir',
    authorAr: 'الحافظ عماد الدين إسماعيل بن كثير',
    authorEn: 'Imam Ibn Kathir',
    methodAr: 'تفسير بالمأثور (القرآن والسنة والصحابة)',
    methodEn: 'Narration-based (Quran, Sunnah & Companions)',
  },
  {
    id: 'saadi',
    titleAr: 'تفسير السعدي (تيسير الكريم الرحمن)',
    titleEn: 'Tafsir Al-Sa’di',
    authorAr: 'الشيخ عبد الرحمن بن ناصر السعدي',
    authorEn: 'Sheikh Abd al-Rahman al-Sa’di',
    methodAr: 'تربوي وإيماني سلس الفوائد',
    methodEn: 'Devotional & practical lessons',
  },
  {
    id: 'jalalayn',
    titleAr: 'تفسير الجلالين',
    titleEn: 'Tafsir Al-Jalalayn',
    authorAr: 'الإمامان جلال الدين المحلي والسيوطي',
    authorEn: 'Imam al-Mahalli & Imam al-Suyuti',
    methodAr: 'لغوي موجز ودقيق',
    methodEn: 'Concise linguistic commentary',
  },
  {
    id: 'baghawi',
    titleAr: 'تفسير البغوي (معالم التنزيل)',
    titleEn: 'Tafsir Al-Baghawi (Ma’alim al-Tanzil)',
    authorAr: 'الإمام الحسين بن مسعود البغوي',
    authorEn: 'Imam Al-Husayn ibn Mas’ud Al-Baghawi',
    methodAr: 'تفسير بالمأثور مختصر وواضح وخالٍ من الإسرائيليات',
    methodEn: 'Clear classical narration-based exegesis',
  },
  {
    id: 'qurtubi',
    titleAr: 'تفسير القرطبي (الجامع لأحكام القرآن)',
    titleEn: 'Tafsir Al-Qurtubi',
    authorAr: 'الإمام أبو عبد الله محمد القرطبي',
    authorEn: 'Imam al-Qurtubi',
    methodAr: 'فقهي واستنباط الأحكام واللغة',
    methodEn: 'Legal rulings & linguistic depth',
  },
  {
    id: 'shaarawy',
    titleAr: 'خواطر الشيخ الشعراوي',
    titleEn: 'Sheikh Al-Shaarawi’s Reflections',
    authorAr: 'فضيلة الشيخ محمد متولي الشعراوي',
    authorEn: 'Sheikh Muhammad Metwalli Al-Shaarawi',
    methodAr: 'خواطر إيمانية وبيانية مقاصدية',
    methodEn: 'Faith-centered rhetorical reflections',
  },
];

function resolveTafsirView(branchId?: string): TafsirViewState {
  if (!branchId || branchId === 'all' || branchId === 'hub') return { kind: 'hub' };
  if (branchId === 'tafsir-classical') return { kind: 'classical' };
  if (branchId === 'tafsir-shaarawi') return { kind: 'shaarawi' };
  if (branchId === 'tafsir-compare') return { kind: 'compare' };
  if (branchId === 'tafsir-sciences') return { kind: 'sciences_list' };
  if (branchId === 'tafsir-lataif') return { kind: 'lataif' };
  const scienceChap = TAFSIR_SCIENCES_CHAPTERS.find((c) => c.id === branchId);
  if (scienceChap) return { kind: 'sciences_reader', chapter: scienceChap };
  return { kind: 'hub' };
}

async function loadSurahArabicAyahs(
  surahNum: number
): Promise<Array<{ num: number; text: string }>> {
  const cacheKey = `https://zahed.local/offline/tafsir-studio/ayahs/${surahNum}.json`;
  const cached = await getCachedJson<Array<{ num: number; text: string }>>(cacheKey);
  if (cached && cached.length > 0) return cached;

  const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/quran-uthmani`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const rows = Array.isArray(json?.data?.ayahs) ? json.data.ayahs : [];
  const parsed = rows.map((r: { numberInSurah?: number; text?: string }, i: number) => ({
    num: Number(r.numberInSurah || i + 1),
    text: String(r.text || '').trim(),
  }));
  if (parsed.length > 0) {
    void putCachedJson(cacheKey, parsed, { isTafsir: true });
  }
  return parsed;
}

async function loadBookForAyah(
  bookId: ClassicalBookId,
  surahNum: number,
  ayahNum: number
): Promise<string> {
  if (bookId === 'shaarawy') {
    return fetchShaarawyWrittenTafsir(surahNum, ayahNum);
  }

  const cacheKey = `https://zahed.local/offline/tafsir-book/${bookId}/${surahNum}.json`;
  let surahMap = await getCachedJson<Record<number, string>>(cacheKey);

  if (!surahMap || Object.keys(surahMap).length === 0) {
    surahMap = {};
    if (
      bookId === 'muyassar' ||
      bookId === 'jalalayn' ||
      bookId === 'waseet' ||
      bookId === 'baghawi'
    ) {
      const edition =
        bookId === 'muyassar'
          ? 'ar.muyassar'
          : bookId === 'jalalayn'
            ? 'ar.jalalayn'
            : bookId === 'baghawi'
              ? 'ar.baghawi'
              : 'ar.waseet';
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/${edition}`);
      if (res.ok) {
        const json = await res.json();
        const arr = Array.isArray(json?.data?.ayahs) ? json.data.ayahs : [];
        for (const row of arr) {
          const num = Number(row.numberInSurah || row.id);
          if (num >= 1 && typeof row.text === 'string') {
            surahMap[num] = row.text.trim();
          }
        }
      }
      if (bookId === 'baghawi' && Object.keys(surahMap).length === 0) {
        const fallbackRes = await fetch(
          `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/ar-tafsir-al-baghawi/${surahNum}.json`
        );
        if (fallbackRes.ok) {
          const json = await fallbackRes.json();
          const arr = Array.isArray(json) ? json : Array.isArray(json?.ayahs) ? json.ayahs : [];
          for (const row of arr) {
            const num = Number(row.ayah || row.numberInSurah || row.id);
            if (num >= 1 && typeof row.text === 'string') {
              surahMap[num] = row.text.trim();
            }
          }
        }
      }
    } else {
      const slugMap: Record<'ibn_kathir' | 'saadi' | 'qurtubi', string> = {
        ibn_kathir: 'ar-tafsir-ibn-kathir',
        saadi: 'ar-tafseer-al-saddi',
        qurtubi: 'ar-tafseer-al-qurtubi',
      };
      const res = await fetch(
        `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${slugMap[bookId]}/${surahNum}.json`
      );
      if (res.ok) {
        const json = await res.json();
        const arr = Array.isArray(json) ? json : Array.isArray(json?.ayahs) ? json.ayahs : [];
        for (const row of arr) {
          const num = Number(row.ayah || row.numberInSurah || row.id);
          if (num >= 1 && typeof row.text === 'string') {
            surahMap[num] = row.text.trim();
          }
        }
      }
    }
    if (Object.keys(surahMap).length > 0) {
      void putCachedJson(cacheKey, surahMap, { isTafsir: true });
    }
  }

  return surahMap[ayahNum] || '';
}

interface TafsirEncyclopediaWorkspaceProps {
  initialBranchId?: string;
}

export const TafsirEncyclopediaWorkspace: React.FC<TafsirEncyclopediaWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = TAFSIR_HUB_UI_9[locale] || TAFSIR_HUB_UI_9.en;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  const [view, setView] = useState<TafsirViewState>(() => resolveTafsirView(initialBranchId));
  const [selectedSurah, setSelectedSurah] = useState<number>(1);
  const [selectedAyah, setSelectedAyah] = useState<number>(1);
  const [surahAyahs, setSurahAyahs] = useState<Array<{ num: number; text: string }>>([]);
  const [ayahsLoading, setAyahsLoading] = useState(false);

  // Classical single-book state
  const [activeBook, setActiveBook] = useState<ClassicalBookId>('muyassar');
  const [bookText, setBookText] = useState('');
  const [bookLoading, setBookLoading] = useState(false);

  // Shaarawi mode state
  const [shaarawiMode, setShaarawiMode] = useState<'written' | 'media'>('written');
  const [shaarawiText, setShaarawiText] = useState('');
  const [shaarawiLoading, setShaarawiLoading] = useState(false);

  // Comparative mode state (2–3 scholars side by side)
  const [compareBooks, setCompareBooks] = useState<ClassicalBookId[]>([
    'muyassar',
    'ibn_kathir',
    'saadi',
  ]);
  const [compareTexts, setCompareTexts] = useState<Record<string, string>>({});
  const [compareLoading, setCompareLoading] = useState(false);

  const [speechSnap, setSpeechSnap] = useState<OfflineSpeechSnapshot>(() =>
    getOfflineSpeechSnapshot()
  );

  // Live 9-language translation of Arabic Tafsir prose (Classical, Shaarawi, Compare, Sciences)
  const translatedBookText = useLiveTranslatedText(bookText, locale, locale === 'ar' || !bookText);
  const translatedShaarawiText = useLiveTranslatedText(
    shaarawiText,
    locale,
    locale === 'ar' || !shaarawiText
  );
  const compareRawList = useMemo(
    () => compareBooks.map((bId) => compareTexts[bId] || ''),
    [compareBooks, compareTexts]
  );
  const translatedCompareList = useLiveTranslatedBatch(
    compareRawList,
    locale,
    locale === 'ar' || compareRawList.every((x) => !x)
  );
  const scienceListBase = useMemo(
    () =>
      TAFSIR_SCIENCES_CHAPTERS.flatMap((c) => [
        isAr ? c.kickerAr : c.kickerEn,
        isAr ? c.title.ar : c.title.en,
        isAr ? c.subtitle.ar : c.subtitle.en,
      ]),
    [isAr]
  );
  const translatedScienceList = useLiveTranslatedBatch(
    scienceListBase,
    locale,
    locale === 'ar' || locale === 'en'
  );
  const activeScienceChapter = view.kind === 'sciences_reader' ? view.chapter : null;
  const activeScienceFields = useMemo(() => {
    if (!activeScienceChapter) return [] as string[];
    const out: string[] = [
      isAr ? activeScienceChapter.kickerAr : activeScienceChapter.kickerEn,
      isAr ? activeScienceChapter.title.ar : activeScienceChapter.title.en,
      isAr ? activeScienceChapter.subtitle.ar : activeScienceChapter.subtitle.en,
    ];
    activeScienceChapter.verses.forEach((v) => out.push(v.translationEn));
    activeScienceChapter.sections.forEach((s) => {
      out.push(isAr ? s.headingAr : s.headingEn);
      out.push(isAr ? s.bodyAr : s.bodyEn);
    });
    return out;
  }, [activeScienceChapter, isAr]);
  const translatedActiveScience = useLiveTranslatedBatch(
    activeScienceFields,
    locale,
    locale === 'ar' || locale === 'en' || !activeScienceChapter
  );

  useEffect(() => subscribeOfflineSpeech(setSpeechSnap), []);
  useEffect(() => () => stopOfflineSpeech(), []);

  useEffect(() => {
    setView(resolveTafsirView(initialBranchId));
    stopOfflineSpeech();
  }, [initialBranchId]);

  const currentSurahMeta = useMemo(
    () => QURAN_SURAHS.find((s) => s.number === selectedSurah) || QURAN_SURAHS[0],
    [selectedSurah]
  );

  // Load Arabic Ayahs whenever Surah changes inside Tafsir interactive views
  useEffect(() => {
    if (view.kind !== 'classical' && view.kind !== 'shaarawi' && view.kind !== 'compare') return;
    let active = true;
    setAyahsLoading(true);
    loadSurahArabicAyahs(selectedSurah)
      .then((list) => {
        if (!active) return;
        setSurahAyahs(list);
        setSelectedAyah((prev) => (prev >= 1 && prev <= list.length ? prev : 1));
      })
      .catch(() => {
        if (active) setSurahAyahs([]);
      })
      .finally(() => {
        if (active) setAyahsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedSurah, view.kind]);

  // Load Classical Book text
  useEffect(() => {
    if (view.kind !== 'classical') return;
    let active = true;
    setBookLoading(true);
    loadBookForAyah(activeBook, selectedSurah, selectedAyah)
      .then((txt) => {
        if (active) setBookText(txt);
      })
      .catch(() => {
        if (active) setBookText('');
      })
      .finally(() => {
        if (active) setBookLoading(false);
      });
    return () => {
      active = false;
    };
  }, [view.kind, activeBook, selectedSurah, selectedAyah]);

  // Load Sheikh Al-Shaarawi written text
  useEffect(() => {
    if (view.kind !== 'shaarawi' || shaarawiMode !== 'written') return;
    let active = true;
    setShaarawiLoading(true);
    fetchShaarawyWrittenTafsir(selectedSurah, selectedAyah)
      .then((txt) => {
        if (active) setShaarawiText(txt);
      })
      .catch(() => {
        if (active) setShaarawiText('');
      })
      .finally(() => {
        if (active) setShaarawiLoading(false);
      });
    return () => {
      active = false;
    };
  }, [view.kind, shaarawiMode, selectedSurah, selectedAyah]);

  // Load Comparative texts in parallel
  useEffect(() => {
    if (view.kind !== 'compare') return;
    let active = true;
    setCompareLoading(true);
    Promise.all(
      compareBooks.map(async (bId) => ({
        bId,
        txt: await loadBookForAyah(bId, selectedSurah, selectedAyah).catch(() => ''),
      }))
    )
      .then((results) => {
        if (!active) return;
        const map: Record<string, string> = {};
        results.forEach((r) => {
          map[r.bId] = r.txt;
        });
        setCompareTexts(map);
      })
      .finally(() => {
        if (active) setCompareLoading(false);
      });
    return () => {
      active = false;
    };
  }, [view.kind, compareBooks, selectedSurah, selectedAyah]);

  const currentAyahObj = useMemo(
    () => surahAyahs.find((a) => a.num === selectedAyah) || surahAyahs[0] || null,
    [surahAyahs, selectedAyah]
  );

  const openRoute = (nextBranch?: string) => {
    stopOfflineSpeech();
    setView(resolveTafsirView(nextBranch));
    navigate({
      view: 'encyclopedia',
      slug: 'tafsir',
      branchId: nextBranch,
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleCompareBook = (bookId: ClassicalBookId) => {
    setCompareBooks((prev) => {
      if (prev.includes(bookId)) {
        return prev.length > 2 ? prev.filter((id) => id !== bookId) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), bookId];
      }
      return [...prev, bookId];
    });
  };

  const speakVerseAndTafsir = (speechId: string, label: string, body: string) => {
    if (!body.trim()) return;
    const segments: SpeechSegment[] = [
      { kind: 'quran', ref: { surah: selectedSurah, fromAyah: selectedAyah } },
      { kind: 'tts', text: `${label}. ${body}`, lang: locale, style: 'scholar' },
    ];
    toggleSpeakArabicOffline(`${speechId}::${locale}`, body, {
      lang: locale,
      voiceStyle: 'scholar',
      segments,
    });
  };

  const renderSurahAyahControls = () => (
    <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-5 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-[11px] font-semibold text-[var(--zahed-ivory)]/80 block">
            {isAr ? 'اختر السورة الكريمة' : 'Select Surah'}
          </label>
          <select
            value={selectedSurah}
            onChange={(e) => {
              setSelectedSurah(Number(e.target.value));
              setSelectedAyah(1);
            }}
            className="w-full h-11 px-3 rounded-xl border border-white/20 bg-[#0b232e] text-white text-sm font-semibold"
          >
            {QURAN_SURAHS.map((s) => (
              <option key={s.number} value={s.number}>
                {formatDigits(s.number, isAr)}. {isAr ? s.nameAr : s.nameEn}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-semibold text-[var(--zahed-ivory)]/80 block">
            {isAr ? 'اختر الآية الكريمة' : 'Select Ayah'}
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={selectedAyah <= 1}
              onClick={() => setSelectedAyah((a) => Math.max(1, a - 1))}
              aria-label={isAr ? 'الآية السابقة' : 'Previous Ayah'}
              className="w-11 h-11 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 disabled:opacity-40 inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              <PrevIcon className="w-4 h-4" />
            </button>
            <select
              value={selectedAyah}
              onChange={(e) => setSelectedAyah(Number(e.target.value))}
              className="flex-1 h-11 px-3 rounded-xl border border-white/20 bg-[#0b232e] text-white text-sm font-semibold"
            >
              {Array.from({ length: currentSurahMeta.ayahCount }, (_, idx) => idx + 1).map((n) => (
                <option key={n} value={n}>
                  {isAr ? `الآية ${formatDigits(n, true)}` : `Ayah ${n}`}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={selectedAyah >= currentSurahMeta.ayahCount}
              onClick={() =>
                setSelectedAyah((a) => Math.min(currentSurahMeta.ayahCount, a + 1))
              }
              aria-label={isAr ? 'الآية التالية' : 'Next Ayah'}
              className="w-11 h-11 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 disabled:opacity-40 inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              <NextIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Distinct Scripture Box (strictly separated from Tafsir commentary) */}
      <div className="rounded-xl border border-[var(--zahed-gold)]/35 bg-[#0a212a] p-4 sm:p-5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--zahed-gold)]">
          <span className="font-bold">
            {isAr
              ? `سورة ${currentSurahMeta.nameAr} · الآية ${formatDigits(selectedAyah, true)}`
              : `Surah ${currentSurahMeta.nameEn} · Ayah ${selectedAyah}`}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                stopOfflineSpeech();
                try {
                  sessionStorage.setItem(
                    'zahed_quran_jump_target',
                    JSON.stringify({
                      surah: selectedSurah,
                      ayah: selectedAyah,
                      launchMode: 'read_only',
                    })
                  );
                } catch {
                  // ignore
                }
                navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[var(--zahed-gold)]/45 bg-white/5 hover:bg-white/15 text-[var(--zahed-ivory)] text-xs font-semibold cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
              <span>{isAr ? 'افتح في المصحف' : 'Open in Mushaf'}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                toggleSpeakArabicOffline(
                  `tafsir_verse_${selectedSurah}_${selectedAyah}`,
                  currentAyahObj?.text || '',
                  {
                    quranRef: { surah: selectedSurah, fromAyah: selectedAyah },
                  }
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] text-xs font-semibold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
              <span>{isAr ? 'تلاوة الآية' : 'Recite Verse'}</span>
            </button>
          </div>
        </div>

        {ayahsLoading ? (
          <div className="py-4 flex items-center justify-center gap-2 text-xs text-white/70">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{isAr ? 'جاري تحميل نص الآية...' : 'Loading verse text...'}</span>
          </div>
        ) : (
          <p
            dir="rtl"
            className="font-quran text-2xl sm:text-3xl leading-[2.2] text-[var(--zahed-ivory)] text-center"
          >
            ﴿{currentAyahObj?.text || ''}﴾
          </p>
        )}
      </div>
    </div>
  );

  // =========================================================================
  // LEVEL 1: TAFSIR & QURANIC SCIENCES GATEWAY HUB
  // =========================================================================
  if (view.kind === 'hub') {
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { id: 'tafsir-classical', icon: BookOpen, title: ui.classicalTitle, desc: ui.classicalDesc, cta: ui.classicalCta },
            { id: 'tafsir-shaarawi', icon: Feather, title: ui.shaarawiTitle, desc: ui.shaarawiDesc, cta: ui.shaarawiCta },
            { id: 'tafsir-compare', icon: Columns2, title: ui.compareTitle, desc: ui.compareDesc, cta: ui.compareCta },
            { id: 'tafsir-sciences', icon: ScrollText, title: ui.sciencesTitle, desc: ui.sciencesDesc, cta: ui.sciencesCta },
            {
              id: 'tafsir-lataif',
              icon: BookOpenCheck,
              title: (LATAIF_UI_9[locale] || LATAIF_UI_9.en).title,
              desc: (LATAIF_UI_9[locale] || LATAIF_UI_9.en).subtitle,
              cta: isAr ? 'افتح لطائف وحقائق القرآن' : 'Explore Quranic Facts & Q&A',
            },
          ].map((door) => {
            const Icon = door.icon;
            return (
              <button
                key={door.id}
                type="button"
                onClick={() => openRoute(door.id)}
                className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 transition-colors cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-secondary)]">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{ui.homeLabel}</span>
                  </div>
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                    {door.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {door.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{door.cta}</span>
                  <ForwardArrow className="w-4 h-4 shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Breadcrumb bar shared by all Level-2 & Level-3 Tafsir views
  const currentTitle =
    view.kind === 'classical'
      ? ui.classicalTitle
      : view.kind === 'shaarawi'
        ? ui.shaarawiTitle
        : view.kind === 'compare'
          ? ui.compareTitle
          : view.kind === 'sciences_list'
            ? ui.sciencesTitle
            : view.kind === 'lataif'
              ? (LATAIF_UI_9[locale] || LATAIF_UI_9.en).title
              : translatedActiveScience[1] || (isAr ? view.chapter.title.ar : view.chapter.title.en);

  return (
    <div className="space-y-4">
      <nav
        aria-label={ui.homeLabel}
        className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
          <button
            type="button"
            onClick={() => openRoute(undefined)}
            className="inline-flex items-center gap-1.5 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer shrink-0"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{ui.homeLabel}</span>
          </button>
          {view.kind === 'sciences_reader' && (
            <>
              <span className="text-[var(--text-muted)]">/</span>
              <button
                type="button"
                onClick={() => openRoute('tafsir-sciences')}
                className="font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer shrink-0"
              >
                {ui.sciencesIndexLabel}
              </button>
            </>
          )}
          <span className="text-[var(--text-muted)]">/</span>
          <span className="font-semibold text-[var(--text-primary)] break-words leading-snug">{currentTitle}</span>
        </div>

        <button
          type="button"
          onClick={() =>
            view.kind === 'sciences_reader' ? openRoute('tafsir-sciences') : openRoute(undefined)
          }
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer shrink-0"
        >
          <BackArrow className="w-3.5 h-3.5" />
          <span>
            {view.kind === 'sciences_reader' ? ui.sciencesIndexLabel : ui.backGateway}
          </span>
        </button>
      </nav>

      {/* ===============================================================
          BRANCH 1: CLASSICAL ATTRIBUTED EXEGESIS
          =============================================================== */}
      {view.kind === 'classical' && (
        <div className="space-y-4">
          {renderSurahAyahControls()}

          <div className="flex flex-wrap gap-1.5">
            {CLASSICAL_BOOKS.filter((b) => b.id !== 'shaarawy').map((book) => {
              const active = activeBook === book.id;
              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => setActiveBook(book.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isAr ? book.titleAr : book.titleEn}
                </button>
              );
            })}
          </div>

          {(() => {
            const meta = CLASSICAL_BOOKS.find((b) => b.id === activeBook) || CLASSICAL_BOOKS[0];
            const speechId = `classical_tafsir_${activeBook}_${selectedSurah}_${selectedAyah}`;
            const isSpeaking = speechSnap.speakingId === `${speechId}::${locale}`;
            return (
              <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
                  <div className="space-y-1">
                    <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                      {isAr ? meta.titleAr : meta.titleEn}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      {isAr ? meta.authorAr : meta.authorEn} · {isAr ? meta.methodAr : meta.methodEn}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={!bookText || bookLoading}
                    onClick={() =>
                      speakVerseAndTafsir(
                        speechId,
                        isAr ? meta.titleAr : meta.titleEn,
                        isAr ? bookText : translatedBookText || bookText
                      )
                    }
                    className={`min-h-[40px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-40 ${
                      isSpeaking
                        ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                        : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isSpeaking ? ui.stopAudio : ui.listenTafsir}</span>
                  </button>
                </div>

                {bookLoading ? (
                  <div className="py-10 flex items-center justify-center gap-2 text-sm text-[var(--text-muted)]">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>{ui.loadingText}</span>
                  </div>
                ) : bookText ? (
                  <div
                    dir={isAr ? 'rtl' : 'ltr'}
                    className="text-base sm:text-lg leading-[2.05] text-[var(--text-primary)] whitespace-pre-line"
                  >
                    {isAr ? bookText : translatedBookText || bookText}
                  </div>
                ) : (
                  <p className="text-sm text-[var(--text-muted)] py-6 text-center">
                    {isAr
                      ? 'تعذّر تحميل هذا الموضع الآن؛ يمكنك اختيار تفسير آخر أو المحاولة بعد لحظة.'
                      : 'This passage could not be loaded right now. Try another book or retry shortly.'}
                  </p>
                )}
              </article>
            );
          })()}
        </div>
      )}

      {/* ===============================================================
          BRANCH 2: SHEIKH AL-SHAARAWI DEDICATED SANCTUARY
          =============================================================== */}
      {view.kind === 'shaarawi' && (
        <div className="space-y-4">
          {renderSurahAyahControls()}

          <div className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 gap-1">
            <button
              type="button"
              onClick={() => setShaarawiMode('written')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                shaarawiMode === 'written'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isAr ? 'الخواطر المكتوبة آيةً بآية' : 'Written Verse Reflections'}
            </button>
            <button
              type="button"
              onClick={() => setShaarawiMode('media')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                shaarawiMode === 'media'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isAr ? 'الحلقات المرئية والصوتية' : 'Video & Audio Episodes'}
            </button>
          </div>

          {shaarawiMode === 'written' ? (
            <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
                <div className="space-y-1">
                  <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                    {isAr
                      ? 'خواطر فضيلة الشيخ محمد متولي الشعراوي'
                      : 'Sheikh Muhammad Metwalli Al-Shaarawi'}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    {isAr
                      ? `سورة ${currentSurahMeta.nameAr} · الآية ${formatDigits(selectedAyah, true)}`
                      : `Surah ${currentSurahMeta.nameEn} · Ayah ${selectedAyah}`}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!shaarawiText || shaarawiLoading}
                  onClick={() =>
                    speakVerseAndTafsir(
                      `shaarawi_${selectedSurah}_${selectedAyah}`,
                      ui.shaarawiTitle,
                      isAr ? shaarawiText : translatedShaarawiText || shaarawiText
                    )
                  }
                  className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-40"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{ui.listenTafsir}</span>
                </button>
              </div>

              {shaarawiLoading ? (
                <div className="py-10 flex items-center justify-center gap-2 text-sm text-[var(--text-muted)]">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>{ui.loadingText}</span>
                </div>
              ) : shaarawiText ? (
                <div
                  dir={isAr ? 'rtl' : 'ltr'}
                  className="text-base sm:text-lg leading-[2.05] text-[var(--text-primary)] whitespace-pre-line"
                >
                  {isAr ? shaarawiText : translatedShaarawiText || shaarawiText}
                </div>
              ) : (
                <p className="text-sm text-[var(--text-muted)] py-6 text-center">
                  {isAr
                    ? 'لم تتوفر خواطر مكتوبة مفردة لهذه الآية؛ يمكنك مشاهدة الحلقات المرئية والصوتية للسورة من التبويب المجاور.'
                    : 'No standalone written passage for this verse; switch to Video & Audio Episodes for full Surah commentary.'}
                </p>
              )}
            </article>
          ) : (
            <ShaarawyInAppPlayer
              surahNumber={selectedSurah}
              surahNameAr={currentSurahMeta.nameAr}
              surahNameEn={currentSurahMeta.nameEn}
              ayahs={surahAyahs.map((a) => ({
                numberInSurah: a.num,
                text: a.text,
                tafsirMuyassar: '',
                tafsirJalalayn: '',
                tafsirWaseet: '',
                translationEn: '',
              }))}
              initialAyahIndex={Math.max(0, selectedAyah - 1)}
              lang={lang}
              onClose={() => setShaarawiMode('written')}
              onPrevSurah={selectedSurah > 1 ? () => setSelectedSurah(selectedSurah - 1) : undefined}
              onNextSurah={
                selectedSurah < 114 ? () => setSelectedSurah(selectedSurah + 1) : undefined
              }
            />
          )}
        </div>
      )}

      {/* ===============================================================
          BRANCH 3: SIDE-BY-SIDE COMPARATIVE TAFSIR STUDIO
          =============================================================== */}
      {view.kind === 'compare' && (
        <div className="space-y-4">
          {renderSurahAyahControls()}

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-2.5">
            <div className="text-xs font-bold text-[var(--text-secondary)]">
              {isAr
                ? 'اختر من تفسيرين إلى ٣ تفاسير للمقارنة جنباً إلى جنب:'
                : 'Select 2 to 3 exegetes to compare side by side:'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CLASSICAL_BOOKS.map((book) => {
                const selected = compareBooks.includes(book.id);
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => toggleCompareBook(book.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isAr ? book.titleAr : book.titleEn}
                  </button>
                );
              })}
            </div>
          </div>

          {compareLoading ? (
            <div className="py-10 flex items-center justify-center gap-2 text-sm text-[var(--text-muted)]">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{isAr ? 'جاري تجهيز المقارنة بين المفسرين...' : 'Loading comparative exegesis...'}</span>
            </div>
          ) : (
            <div
              className={`grid grid-cols-1 gap-4 ${
                compareBooks.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
              }`}
            >
              {compareBooks.map((bId, colIdx) => {
                const meta = CLASSICAL_BOOKS.find((b) => b.id === bId) || CLASSICAL_BOOKS[0];
                const rawTxt = compareTexts[bId] || '';
                const txt = isAr ? rawTxt : translatedCompareList[colIdx] || rawTxt;
                return (
                  <article
                    key={bId}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="pb-2.5 border-b border-[var(--border-hairline)] space-y-0.5">
                        <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                          {isAr ? meta.titleAr : meta.titleEn}
                        </h3>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          {isAr ? meta.authorAr : meta.authorEn} ·{' '}
                          {isAr ? meta.methodAr : meta.methodEn}
                        </p>
                      </div>
                      <div
                        dir={isAr ? 'rtl' : 'ltr'}
                        className="text-sm sm:text-base leading-[2] text-[var(--text-primary)] whitespace-pre-line max-h-[420px] overflow-y-auto pe-1"
                      >
                        {txt ||
                          (isAr
                            ? 'لا يتوفر نص مفرد لهذا الموضع.'
                            : 'No standalone passage available for this Ayah.')}
                      </div>
                    </div>

                    {txt && (
                      <div className="pt-2.5 border-t border-[var(--border-hairline)]">
                        <button
                          type="button"
                          onClick={() =>
                            speakVerseAndTafsir(
                              `compare_${bId}_${selectedSurah}_${selectedAyah}`,
                              isAr ? meta.titleAr : meta.titleEn,
                              txt
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{ui.listenTafsir}</span>
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ===============================================================
          BRANCH 4 (LEVEL 2): QURANIC SCIENCES & ASBAB AL-NUZUL LIST
          =============================================================== */}
      {view.kind === 'sciences_list' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-bold text-[var(--zahed-gold)]">
              {isAr ? 'منهجية الفهم والتدبّر الموثّق' : 'Foundations of Quranic Understanding'}
            </p>
            <h2 className="font-editorial text-2xl font-bold">
              {isAr ? 'علوم القرآن وأسباب النزول' : 'Quranic Sciences & Asbab al-Nuzul'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 max-w-2xl">
              {isAr
                ? 'اختر أي فصل لقراءته في صفحة مستقلة مع تلاوة الآيات القرآنية بصوت الشيخ محمد جبريل والقراءة الصوتية بـ ٩ لغات.'
                : 'Choose any chapter to open its dedicated reading page with Quranic recitation and 9-language audio.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TAFSIR_SCIENCES_CHAPTERS.map((chap, idx) => (
              <button
                key={chap.id}
                type="button"
                onClick={() => openRoute(chap.id)}
                className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 transition-colors cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="text-xs text-[var(--accent-secondary)] font-semibold">
                    {translatedScienceList[idx * 3] || (isAr ? chap.kickerAr : chap.kickerEn)} ·{' '}
                    {formatDigits(chap.readMinutes, isAr)} min
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {translatedScienceList[idx * 3 + 1] || (isAr ? chap.title.ar : chap.title.en)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {translatedScienceList[idx * 3 + 2] ||
                      (isAr ? chap.subtitle.ar : chap.subtitle.en)}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{ui.sciencesCta}</span>
                  <ForwardArrow className="w-4 h-4 shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ===============================================================
          BRANCH 4 (LEVEL 3): QURANIC SCIENCES DEDICATED CHAPTER READER
          =============================================================== */}
      {view.kind === 'sciences_reader' && (() => {
        const chap = view.chapter;
        const speechId = `tafsir_science_${chap.id}::${locale}`;
        const isSpeaking = speechSnap.speakingId === speechId;
        const trKicker = translatedActiveScience[0] || (isAr ? chap.kickerAr : chap.kickerEn);
        const trTitle = translatedActiveScience[1] || (isAr ? chap.title.ar : chap.title.en);
        const trSubtitle =
          translatedActiveScience[2] || (isAr ? chap.subtitle.ar : chap.subtitle.en);
        const verseCount = chap.verses.length;

        const handlePlayChapter = () => {
          const segments: SpeechSegment[] = [
            {
              kind: 'tts',
              lang: locale,
              style: 'scholar',
              text: `${trTitle}. ${trSubtitle}`,
            },
          ];
          chap.verses.forEach((v) => {
            segments.push({
              kind: 'quran',
              ref: { surah: v.surah, fromAyah: v.ayah, toAyah: v.endAyah },
            });
          });
          chap.sections.forEach((sec, idx) => {
            const h =
              translatedActiveScience[3 + verseCount + idx * 2] ||
              (isAr ? sec.headingAr : sec.headingEn);
            const b =
              translatedActiveScience[4 + verseCount + idx * 2] ||
              (isAr ? sec.bodyAr : sec.bodyEn);
            segments.push({
              kind: 'tts',
              lang: locale,
              style: 'scholar',
              text: `${h}. ${b}`,
            });
          });

          toggleSpeakArabicOffline(speechId, trTitle, {
            lang: locale,
            voiceStyle: 'scholar',
            segments,
          });
        };

        return (
          <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6">
            <header className="space-y-3 pb-4 border-b border-[var(--border-hairline)]">
              <div className="text-xs font-semibold text-[var(--accent-secondary)]">
                {trKicker} · {formatDigits(chap.readMinutes, isAr)} min
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
                {trTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {trSubtitle}
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={handlePlayChapter}
                  className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer ${
                    isSpeaking
                      ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                      : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{isSpeaking ? ui.stopAudio : ui.listenTafsir}</span>
                </button>
              </div>
            </header>

            {/* Verbatim Quranic Proofs */}
            <div className="space-y-3">
              {chap.verses.map((v, vIdx) => (
                <div
                  key={`${v.surah}:${v.ayah}:${vIdx}`}
                  className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--accent-secondary)] font-semibold">
                    <span>
                      {isAr
                        ? `${v.surahNameAr} · الآية ${formatDigits(v.ayah, true)}`
                        : `${v.surahNameEn} · Ayah ${v.ayah}`}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        toggleSpeakArabicOffline(`science_v_${v.surah}_${v.ayah}`, v.textAr, {
                          quranRef: { surah: v.surah, fromAyah: v.ayah, toAyah: v.endAyah },
                        })
                      }
                      className="inline-flex items-center gap-1 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{ui.listenVerse}</span>
                    </button>
                  </div>
                  <p
                    dir="rtl"
                    className="font-quran text-xl sm:text-2xl leading-[2.1] text-[var(--text-primary)]"
                  >
                    ﴿{v.textAr}﴾
                  </p>
                  {!isAr && (
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] italic">
                      {translatedActiveScience[3 + vIdx] || v.translationEn}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Structured Scholarly Sections */}
            <div className="space-y-5">
              {chap.sections.map((sec, idx) => (
                <section key={idx} className="space-y-2">
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                    {translatedActiveScience[3 + verseCount + idx * 2] ||
                      (isAr ? sec.headingAr : sec.headingEn)}
                  </h3>
                  <p className="text-sm sm:text-base leading-[1.95] text-[var(--text-secondary)]">
                    {translatedActiveScience[4 + verseCount + idx * 2] ||
                      (isAr ? sec.bodyAr : sec.bodyEn)}
                  </p>
                </section>
              ))}
            </div>

            {/* Verified Classical Sources */}
            <footer className="pt-4 border-t border-[var(--border-hairline)] space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                <BookOpenCheck className="w-4 h-4" />
                <span>{isAr ? 'المراجع العلمية الموثّقة' : 'Verified Scholarly Sources'}</span>
              </div>
              <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-muted)]">
                {(isAr ? chap.sourcesAr : chap.sourcesEn).map((src, i) => (
                  <li key={i}>• {src}</li>
                ))}
              </ul>
            </footer>
          </article>
        );
      })()}

      {view.kind === 'lataif' && <QuranLataifPanel />}
    </div>
  );
};
