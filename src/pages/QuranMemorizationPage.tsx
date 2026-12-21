import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  Volume2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import {
  getCachedJson,
  getSurahOfflineCacheKey,
  putCachedJson,
  type CachedSurahAyahPayload,
} from '../lib/quranOfflineService';
import { QuranMemorizationTrainer } from '../components/quran/QuranMemorizationTrainer';
import { PageBriefTipCard } from '../components/common/PageBriefTipCard';
import { ShareDirectLinkButton } from '../components/common/ShareDirectLinkButton';

interface ReferenceReciter {
  id: string;
  everyAyahFolder: string;
  nameAr: string;
  nameEn: string;
}

const REFERENCE_RECITERS: ReferenceReciter[] = [
  {
    id: 'ar.husary-muallim',
    everyAyahFolder: 'Husary_Muallim_128kbps',
    nameAr: 'الشيخ محمود خليل الحصري (المصحف المعلم)',
    nameEn: 'Sheikh Mahmoud Al-Husary (Muallim - Teaching)',
  },
  {
    id: 'ar.husary',
    everyAyahFolder: 'Husary_128kbps',
    nameAr: 'الشيخ محمود خليل الحصري (مرتّل)',
    nameEn: 'Sheikh Mahmoud Al-Husary (Murattal)',
  },
  {
    id: 'ar.muhammadjibreel',
    everyAyahFolder: 'Muhammad_Jibreel_128kbps',
    nameAr: 'الشيخ محمد جبريل',
    nameEn: 'Sheikh Muhammad Jibreel',
  },
  {
    id: 'ar.minshawi',
    everyAyahFolder: 'Minshawy_Murattal_128kbps',
    nameAr: 'الشيخ محمد صديق المنشاوي',
    nameEn: 'Sheikh Muhammad Al-Minshawi',
  },
  {
    id: 'ar.alafasy',
    everyAyahFolder: 'Alafasy_128kbps',
    nameAr: 'الشيخ مشاري راشد العفاسي',
    nameEn: 'Sheikh Mishary Alafasy',
  },
  {
    id: 'ar.abdulbasit',
    everyAyahFolder: 'Abdul_Basit_Murattal_192kbps',
    nameAr: 'الشيخ عبد الباسط عبد الصمد (مرتّل)',
    nameEn: 'Sheikh Abdul Basit (Murattal)',
  },
];

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

interface QuranMemorizationPageProps {
  initialSurah?: number;
  initialAyah?: number;
}

interface SimpleAyah {
  number: number;
  numberInSurah: number;
  text: string;
}

export const QuranMemorizationPage: React.FC<QuranMemorizationPageProps> = ({
  initialSurah = 1,
  initialAyah = 1,
}) => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [selectedSurah, setSelectedSurah] = useState<number>(
    initialSurah >= 1 && initialSurah <= 114 ? initialSurah : 1
  );
  const [selectedAyahNum, setSelectedAyahNum] = useState<number>(Math.max(1, initialAyah));
  const [reciterId, setReciterId] = useState<string>('ar.husary-muallim');
  const [surahAyahs, setSurahAyahs] = useState<SimpleAyah[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [lastAyahDurationMs, setLastAyahDurationMs] = useState<number>(4000);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const surahMeta = useMemo(
    () => QURAN_SURAHS.find((s) => s.number === selectedSurah) || QURAN_SURAHS[0],
    [selectedSurah]
  );

  const activeReciter = useMemo(
    () => REFERENCE_RECITERS.find((r) => r.id === reciterId) || REFERENCE_RECITERS[0],
    [reciterId]
  );

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  }, []);

  const loadSurah = useCallback(async (surahNum: number) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const cacheKey = getSurahOfflineCacheKey(surahNum, 'quran-uthmani');
      const cached = await getCachedJson<CachedSurahAyahPayload[] | { ayahs?: CachedSurahAyahPayload[] }>(cacheKey);
      const cachedArr = Array.isArray(cached) ? cached : cached?.ayahs;
      if (cachedArr && cachedArr.length > 0) {
        const list: SimpleAyah[] = cachedArr.map((a) => ({
          number: a.number,
          numberInSurah: a.numberInSurah,
          text: a.text,
        }));
        setSurahAyahs(list);
        setSelectedAyahNum((prev) => Math.min(Math.max(1, prev), list.length));
        setLoading(false);
        return;
      }

      const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/quran-uthmani`);
      if (!res.ok) throw new Error('API_FAIL');
      const json = (await res.json()) as {
        data?: { ayahs?: Array<{ number: number; numberInSurah: number; text: string }> };
      };
      const rawAyahs = json.data?.ayahs || [];
      if (rawAyahs.length === 0) throw new Error('EMPTY_SURA');

      const list: SimpleAyah[] = rawAyahs.map((a) => ({
        number: a.number,
        numberInSurah: a.numberInSurah,
        text: a.text,
      }));
      setSurahAyahs(list);
      setSelectedAyahNum((prev) => Math.min(Math.max(1, prev), list.length));

      // Cache for instant offline reuse
      void putCachedJson(
        `https://zahed.offline/memorization-surah-${surahNum}.json`,
        list
      );
    } catch {
      // Fallback to jsDelivr mirror if alquran.cloud is unreachable
      try {
        const cachedSimple = await getCachedJson<SimpleAyah[]>(
          `https://zahed.offline/memorization-surah-${surahNum}.json`
        );
        if (cachedSimple && cachedSimple.length > 0) {
          setSurahAyahs(cachedSimple);
          setSelectedAyahNum((prev) => Math.min(Math.max(1, prev), cachedSimple.length));
          setLoading(false);
          return;
        }
        const mirror = await fetch(
          `https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/ara-quranuthmanihaf/${surahNum}.json`
        );
        if (!mirror.ok) throw new Error('MIRROR_FAIL');
        const mJson = (await mirror.json()) as {
          chapter?: Array<{ verse: number; text: string }>;
        };
        const mList: SimpleAyah[] = (mJson.chapter || []).map((v) => ({
          number: surahNum * 1000 + v.verse,
          numberInSurah: v.verse,
          text: v.text,
        }));
        if (mList.length === 0) throw new Error('MIRROR_EMPTY');
        setSurahAyahs(mList);
        setSelectedAyahNum((prev) => Math.min(Math.max(1, prev), mList.length));
      } catch {
        setErrorMsg(
          isAr
            ? 'تعذّر تحميل آيات السورة الآن — تأكد من الاتصال ثم أعد المحاولة.'
            : 'Could not load Surah verses right now — please retry.'
        );
      }
    } finally {
      setLoading(false);
    }
  }, [isAr]);

  useEffect(() => {
    stopAudio();
    void loadSurah(selectedSurah);
  }, [selectedSurah, loadSurah, stopAudio]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const activeAyah = useMemo(() => {
    if (surahAyahs.length === 0) return null;
    return (
      surahAyahs.find((a) => a.numberInSurah === selectedAyahNum) ||
      surahAyahs[0]
    );
  }, [surahAyahs, selectedAyahNum]);

  const handleTogglePlayAyah = useCallback(() => {
    if (!activeAyah) return;
    if (isPlaying) {
      stopAudio();
      return;
    }

    const candidates = [
      `https://everyayah.com/data/${activeReciter.everyAyahFolder}/${pad3(selectedSurah)}${pad3(activeAyah.numberInSurah)}.mp3`,
      `https://everyayah.com/data/Alafasy_128kbps/${pad3(selectedSurah)}${pad3(activeAyah.numberInSurah)}.mp3`,
      `/api/stream-proxy?url=${encodeURIComponent(`https://everyayah.com/data/${activeReciter.everyAyahFolder}/${pad3(selectedSurah)}${pad3(activeAyah.numberInSurah)}.mp3`)}`,
    ];

    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = 'auto';
    }
    const audio = audioRef.current;

    const tryIdx = (idx: number) => {
      if (idx >= candidates.length) {
        setIsPlaying(false);
        return;
      }
      audio.onloadedmetadata = () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          setLastAyahDurationMs(Math.round(audio.duration * 1000));
        }
      };
      audio.onended = () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          setLastAyahDurationMs(Math.round(audio.duration * 1000));
        }
        setIsPlaying(false);
      };
      audio.onerror = () => tryIdx(idx + 1);
      audio.src = candidates[idx];
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => setIsPlaying(true)).catch(() => tryIdx(idx + 1));
      } else {
        setIsPlaying(true);
      }
    };

    tryIdx(0);
  }, [activeAyah, activeReciter.everyAyahFolder, isPlaying, selectedSurah, stopAudio]);

  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const PrevAyahIcon = isAr ? ChevronRight : ChevronLeft;
  const NextAyahIcon = isAr ? ChevronLeft : ChevronRight;
  const totalAyahs = surahAyahs.length || surahMeta.ayahCount;

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Compact Focused Emerald Header */}
      <section className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            aria-label={isAr ? 'العودة للرئيسية' : 'Back to Home'}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            <BackIcon className="w-4 h-4" />
          </button>
          <div className="w-8 h-8 rounded-lg bg-[var(--zahed-gold)]/15 border border-[var(--zahed-gold)]/35 text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h1 className="font-editorial text-sm sm:text-base font-bold leading-tight truncate">
              {isAr
                ? 'مدرّب الحفظ والتكرار والتسميع الصوتي'
                : 'Quran Memorization & Voice Recitation Trainer'}
            </h1>
            <p className="text-[11px] text-[var(--zahed-ivory)]/80 truncate">
              {isAr
                ? `سورة ${surahMeta.nameAr} · الآية ${selectedAyahNum} من ${totalAyahs}`
                : `Surah ${surahMeta.nameEn} · Ayah ${selectedAyahNum} of ${totalAyahs}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'quran' })}
            className="h-8 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
            <span className="hidden sm:inline">{isAr ? 'فتح المصحف' : 'Open Mushaf'}</span>
          </button>
          <ShareDirectLinkButton
            route={{ view: 'memorization', surah: selectedSurah, ayah: selectedAyahNum }}
            title={
              isAr
                ? `مدرّب الحفظ والتسميع الصوتي — سورة ${surahMeta.nameAr} (الزاهد)`
                : `Quran Memorization Trainer — Surah ${surahMeta.nameEn} (Al-Zahid)`
            }
            description={
              isAr
                ? 'تسميع صوتي مجاني للقرآن الكريم، إخفاء الكلمات، تحدي الحفظ، ومراجعة متباعدة.'
                : 'Free Quran voice recitation check, word-hide trainer, and spaced repetition.'
            }
            compact
            variant="onDark"
          />
        </div>
      </section>

      <PageBriefTipCard
        pageKey="quran_memorization"
        titleAr="التسميع الصوتي الحي وتصحيح التلاوة"
        titleEn="Live Voice Recitation & Tajweed Workspace"
        bodyAr="اختر السورة والآية والقارئ، وابدأ التسميع الصوتي الحي على صفحة فاضية مع تقييم التشكيل وأحكام التجويد بالألوان (أخضر/أصفر/أحمر) وتشغيل المقرئ تلقائياً عند وجود خطأ."
        bodyEn="Pick your Surah, Ayah, and Reciter, then recite aloud onto a blank page with live Green/Yellow/Red tashkeel & tajweed checks and automatic reciter modeling."
      />

      {/* Clean Focused Surah + Ayah + Reciter Control Strip */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 sm:p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <select
            value={selectedSurah}
            onChange={(e) => {
              stopAudio();
              setSelectedSurah(Number(e.target.value));
              setSelectedAyahNum(1);
            }}
            aria-label={isAr ? 'اختر السورة' : 'Select Surah'}
            className="h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)]"
          >
            {QURAN_SURAHS.map((s) => (
              <option key={s.number} value={s.number}>
                {isAr ? `${s.number}. سورة ${s.nameAr} (${s.ayahCount})` : `${s.number}. ${s.nameEn} (${s.ayahCount})`}
              </option>
            ))}
          </select>

          <select
            value={selectedAyahNum}
            onChange={(e) => {
              stopAudio();
              setSelectedAyahNum(Number(e.target.value));
            }}
            aria-label={isAr ? 'اختر الآية' : 'Select Ayah'}
            className="h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)] tabular-nums"
          >
            {Array.from({ length: totalAyahs }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num}>
                {isAr ? `الآية ${num} من ${totalAyahs}` : `Verse ${num} of ${totalAyahs}`}
              </option>
            ))}
          </select>

          <select
            value={reciterId}
            onChange={(e) => {
              stopAudio();
              setReciterId(e.target.value);
            }}
            aria-label={isAr ? 'اختر القارئ المرجعي' : 'Select Reference Reciter'}
            className="h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)]"
          >
            {REFERENCE_RECITERS.map((r) => (
              <option key={r.id} value={r.id}>
                {isAr ? r.nameAr : r.nameEn}
              </option>
            ))}
          </select>
        </div>

        {/* Ayah Transport Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            disabled={selectedAyahNum <= 1}
            onClick={() => {
              stopAudio();
              setSelectedAyahNum((n) => Math.max(1, n - 1));
            }}
            className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
          >
            <PrevAyahIcon className="w-4 h-4" />
            <span>{isAr ? 'الآية السابقة' : 'Prev Ayah'}</span>
          </button>

          <button
            type="button"
            onClick={handleTogglePlayAyah}
            disabled={!activeAyah}
            className={`h-9 px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              isPlaying
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border border-[var(--zahed-gold)]'
                : 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <Volume2 className="w-3.5 h-3.5" />
            <span>
              {isPlaying
                ? isAr
                  ? 'إيقاف القارئ'
                  : 'Pause Reciter'
                : isAr
                  ? 'استمع للآية من القارئ'
                  : 'Listen to Reciter'}
            </span>
          </button>

          <button
            type="button"
            disabled={selectedAyahNum >= totalAyahs}
            onClick={() => {
              stopAudio();
              setSelectedAyahNum((n) => Math.min(totalAyahs, n + 1));
            }}
            className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
          >
            <span>{isAr ? 'الآية التالية' : 'Next Ayah'}</span>
            <NextAyahIcon className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Main Memorization + Itqan Free Voice Recitation Trainer */}
      {loading ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-14 flex flex-col items-center justify-center gap-2 text-sm text-[var(--text-secondary)]">
          <Loader2 className="w-6 h-6 animate-spin text-[var(--accent-secondary)]" />
          <span>{isAr ? 'جارٍ تجهيز الآية ومدرّب الحفظ...' : 'Preparing verse and trainer...'}</span>
        </div>
      ) : errorMsg || !activeAyah ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-10 text-center space-y-3">
          <p className="text-sm text-[var(--status-alert)]">{errorMsg}</p>
          <button
            type="button"
            onClick={() => void loadSurah(selectedSurah)}
            className="px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{isAr ? 'إعادة المحاولة' : 'Retry'}</span>
          </button>
        </div>
      ) : (
        <QuranMemorizationTrainer
          surahNumber={selectedSurah}
          ayahNumber={activeAyah.numberInSurah}
          ayahText={activeAyah.text}
          isAyahPlaying={isPlaying}
          lastAyahDurationMs={lastAyahDurationMs}
          onPlayActiveAyah={handleTogglePlayAyah}
          onStopActiveAyah={stopAudio}
          defaultTab="voice"
          onJumpToAyah={(targetSurah, targetAyah) => {
            stopAudio();
            setSelectedSurah(targetSurah);
            setSelectedAyahNum(targetAyah);
          }}
        />
      )}
    </div>
  );
};
