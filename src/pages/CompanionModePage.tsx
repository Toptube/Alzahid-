import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Clock,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QuickShareButtons } from '../components/common/QuickShareControls';
import { playBeadTick, playCompletionChime } from '../lib/worshipAudioEngine';

type CompanionMode = 'morning' | 'sleep';
type SleepTimerOption = 'off' | '15' | '30' | '45' | '60' | 'end_of_surah';

interface CompanionDhikrItem {
  id: string;
  titleAr: string;
  titleEn: string;
  textAr: string;
  translationEn: string;
  sourceAr: string;
  sourceEn: string;
  target: number;
}

interface CompanionSurahTrack {
  id: string;
  surahNumber: number;
  titleAr: string;
  titleEn: string;
  noteAr: string;
  noteEn: string;
}

const MORNING_ADHKAR: CompanionDhikrItem[] = [
  {
    id: 'm_sayyid',
    titleAr: 'سيد الاستغفار',
    titleEn: 'Master Supplication of Forgiveness',
    textAr:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',
    translationEn:
      'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant... forgive me, for none forgives sins except You.',
    sourceAr: 'رواه البخاري',
    sourceEn: 'Sahih al-Bukhari',
    target: 1,
  },
  {
    id: 'm_asbahna',
    titleAr: 'دعاء استفتاح الصباح',
    titleEn: 'Morning Opening Remembrance',
    textAr:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ.',
    translationEn:
      'We have entered the morning and the whole kingdom belongs to Allah. All praise is due to Allah; O Lord, I ask You for the goodness of this day and what follows it.',
    sourceAr: 'رواه مسلم',
    sourceEn: 'Sahih Muslim',
    target: 1,
  },
  {
    id: 'm_bismillah',
    titleAr: 'التحصين بسم الله',
    titleEn: 'Morning Protection',
    textAr:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.',
    translationEn:
      'In the Name of Allah, with whose Name nothing on earth or in heaven can cause harm, and He is the All-Hearing, All-Knowing.',
    sourceAr: 'رواه أبو داود والترمذي · ٣ مرات',
    sourceEn: 'Abu Dawud & At-Tirmidhi · 3×',
    target: 3,
  },
  {
    id: 'm_raditu',
    titleAr: 'الرضا بالله رباً',
    titleEn: 'Contentment with Faith',
    textAr: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.',
    translationEn:
      'I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my Prophet.',
    sourceAr: 'رواه أحمد وأبو داود · ٣ مرات',
    sourceEn: 'Ahmad & Abu Dawud · 3×',
    target: 3,
  },
  {
    id: 'm_ilm',
    titleAr: 'سؤال العلم النافع والرزق الطيب',
    titleEn: 'Beneficial Knowledge & Provision',
    textAr: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.',
    translationEn:
      'O Allah, I ask You for beneficial knowledge, wholesome provision, and deeds that are accepted.',
    sourceAr: 'رواه ابن ماجه وأحمد',
    sourceEn: 'Ibn Majah & Ahmad',
    target: 1,
  },
  {
    id: 'm_salawat',
    titleAr: 'الصلاة على النبي ﷺ',
    titleEn: 'Blessings upon the Prophet ﷺ',
    textAr: 'اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ.',
    translationEn: 'O Allah, send peace and blessings upon our Prophet Muhammad, his family, and his companions.',
    sourceAr: 'سنة نبوية صباحاً · ١٠ مرات',
    sourceEn: 'Morning Sunnah · 10×',
    target: 10,
  },
];

const SLEEP_ADHKAR: CompanionDhikrItem[] = [
  {
    id: 's_bismika',
    titleAr: 'دعاء وضع الجنب للنوم',
    titleEn: 'Supplication Before Sleep',
    textAr: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.',
    translationEn: 'In Your Name, O Allah, I die and I live.',
    sourceAr: 'رواه البخاري',
    sourceEn: 'Sahih al-Bukhari',
    target: 1,
  },
  {
    id: 's_qini',
    titleAr: 'الدعاء بالسكينة والنجاة',
    titleEn: 'Seeking Peace & Shelter',
    textAr: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.',
    translationEn: 'O Allah, protect me from Your punishment on the Day You resurrect Your servants.',
    sourceAr: 'رواه أبو داود والترمذي · ٣ مرات',
    sourceEn: 'Abu Dawud & At-Tirmidhi · 3×',
    target: 3,
  },
  {
    id: 's_aslamtu',
    titleAr: 'تفويض الأمر لله تعالى',
    titleEn: 'Entrusting the Soul to Allah',
    textAr:
      'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ.',
    translationEn:
      'O Allah, I surrender myself to You, entrust my affair to You, turn my face to You, and rely upon You in hope and reverence.',
    sourceAr: 'متفق عليه',
    sourceEn: 'Al-Bukhari & Muslim',
    target: 1,
  },
  {
    id: 's_hamd',
    titleAr: 'حمد الله على الكفاية والمأوى',
    titleEn: 'Gratitude for Shelter & Care',
    textAr: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ.',
    translationEn:
      'All praise is due to Allah who fed us, gave us drink, sufficed us, and sheltered us—how many have none to suffice or shelter them.',
    sourceAr: 'رواه مسلم',
    sourceEn: 'Sahih Muslim',
    target: 1,
  },
  {
    id: 's_tasbih_fatimah',
    titleAr: 'تسبيح فاطمة قبل النوم',
    titleEn: 'Bedtime Tasbih',
    textAr: 'سُبْحَانَ اللَّهِ (٣٣) · الْحَمْدُ لِلَّهِ (٣٣) · اللَّهُ أَكْبَرُ (٣٤).',
    translationEn: 'SubhanAllah (33), Alhamdulillah (33), Allahu Akbar (34) — better than a helper.',
    sourceAr: 'متفق عليه · اختمها ٣ مرات هنا',
    sourceEn: 'Al-Bukhari & Muslim · Tap 3 sets',
    target: 3,
  },
];

const MORNING_TRACKS: CompanionSurahTrack[] = [
  {
    id: 'yasin',
    surahNumber: 36,
    titleAr: 'سورة يس',
    titleEn: 'Surah Yasin',
    noteAr: 'تلاوة هادئة لبداية اليوم بانشراح وسكينة',
    noteEn: 'Serene morning recitation for a grounded start',
  },
  {
    id: 'waqiah',
    surahNumber: 56,
    titleAr: 'سورة الواقعة',
    titleEn: 'Surah Al-Waqi’ah',
    noteAr: 'ورد قرآني مبارك للبركة والتدبّر',
    noteEn: 'Blessed reflective recitation',
  },
  {
    id: 'duha',
    surahNumber: 93,
    titleAr: 'سورة الضحى',
    titleEn: 'Surah Ad-Duha',
    noteAr: 'آيات الطمأنينة والبشارة الصباحية',
    noteEn: 'Verses of reassurance and bright hope',
  },
];

const SLEEP_TRACKS: CompanionSurahTrack[] = [
  {
    id: 'mulk',
    surahNumber: 67,
    titleAr: 'سورة المُلك (تبارك)',
    titleEn: 'Surah Al-Mulk',
    noteAr: 'السورة المنجية قبل النوم · ٣٠ آية',
    noteEn: 'The protective nightly Sunnah Surah · 30 Ayat',
  },
  {
    id: 'sajdah',
    surahNumber: 32,
    titleAr: 'سورة السجدة',
    titleEn: 'Surah As-Sajdah',
    noteAr: 'كان النبي ﷺ لا ينام حتى يقرأها مع سورة الملك',
    noteEn: 'Recited nightly by the Prophet ﷺ alongside Al-Mulk',
  },
  {
    id: 'insan',
    surahNumber: 76,
    titleAr: 'سورة الإنسان',
    titleEn: 'Surah Al-Insan',
    noteAr: 'تلاوة خاشعة تهدّئ القلب قبل المنام',
    noteEn: 'Calm reflective recitation before rest',
  },
];

const COMPANION_RECITERS = [
  { id: 'ar.husary', nameAr: 'الشيخ محمود خليل الحصري', nameEn: 'Sheikh Al-Husary' },
  { id: 'ar.alafasy', nameAr: 'الشيخ مشاري راشد العفاسي', nameEn: 'Sheikh Mishary Alafasy' },
  { id: 'ar.minshawi', nameAr: 'الشيخ محمد صديق المنشاوي', nameEn: 'Sheikh Al-Minshawi' },
] as const;

const STORAGE_KEY = 'zahed_companion_progress_v1';

function getTodayStamp(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function loadSavedCounts(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as { day?: string; counts?: Record<string, number> };
    if (parsed.day !== getTodayStamp()) return {};
    return parsed.counts || {};
  } catch {
    return {};
  }
}

function saveCounts(counts: Record<string, number>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ day: getTodayStamp(), counts }));
  } catch {
    // ignore
  }
}

function formatCountdown(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const CompanionModePage: React.FC = () => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const initialMode: CompanionMode = useMemo(() => {
    const h = new Date().getHours();
    return h >= 4 && h < 17 ? 'morning' : 'sleep';
  }, []);

  const [mode, setMode] = useState<CompanionMode>(initialMode);
  const [counts, setCounts] = useState<Record<string, number>>(() => loadSavedCounts());
  const [reciterId, setReciterId] = useState<string>('ar.husary');
  const [activeTrackId, setActiveTrackId] = useState<string>(
    initialMode === 'morning' ? MORNING_TRACKS[0].id : SLEEP_TRACKS[0].id
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [sleepTimer, setSleepTimer] = useState<SleepTimerOption>(
    initialMode === 'sleep' ? '30' : 'off'
  );
  const [remainingSec, setRemainingSec] = useState<number>(initialMode === 'sleep' ? 30 * 60 : 0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const tracks = mode === 'morning' ? MORNING_TRACKS : SLEEP_TRACKS;
  const adhkarList = mode === 'morning' ? MORNING_ADHKAR : SLEEP_ADHKAR;
  const activeTrack = tracks.find((t) => t.id === activeTrackId) || tracks[0];

  // Keep track in sync when switching between Morning and Sleep modes
  const handleSwitchMode = (nextMode: CompanionMode) => {
    setMode(nextMode);
    const firstTrack = nextMode === 'morning' ? MORNING_TRACKS[0] : SLEEP_TRACKS[0];
    setActiveTrackId(firstTrack.id);
    setAudioError(null);
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
    if (nextMode === 'sleep' && sleepTimer === 'off') {
      setSleepTimer('30');
      setRemainingSec(30 * 60);
    } else if (nextMode === 'morning') {
      setSleepTimer('off');
      setRemainingSec(0);
    }
  };

  const handleSelectTimer = (opt: SleepTimerOption) => {
    setSleepTimer(opt);
    if (opt === 'off' || opt === 'end_of_surah') {
      setRemainingSec(0);
    } else {
      setRemainingSec(Number(opt) * 60);
    }
  };

  const audioUrl = `https://cdn.islamic.network/quran/audio-surah/128/${reciterId}/${activeTrack.surahNumber}.mp3`;

  const togglePlayback = async () => {
    const el = audioRef.current;
    if (!el) return;
    setAudioError(null);

    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setIsLoadingAudio(true);
      el.volume = isMuted ? 0 : 1;
      if (el.src !== audioUrl) {
        el.src = audioUrl;
      }
      await el.play();
      setIsPlaying(true);
      if (sleepTimer !== 'off' && sleepTimer !== 'end_of_surah' && remainingSec <= 0) {
        setRemainingSec(Number(sleepTimer) * 60);
      }
    } catch {
      setIsPlaying(false);
      setAudioError(
        isAr
          ? 'تعذّر تشغيل التلاوة الآن؛ تحقّق من الاتصال أو جرّب قارئاً آخر.'
          : 'Could not start recitation right now. Check connection or try another reciter.'
      );
    } finally {
      setIsLoadingAudio(false);
    }
  };

  // Switch source smoothly if reciter or track changes while playing
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    setAudioError(null);
    if (isPlaying) {
      el.src = audioUrl;
      el.volume = isMuted ? 0 : 1;
      el.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [audioUrl]);

  // Smart sleep timer with smooth 8-second gentle fade-out
  useEffect(() => {
    if (!isPlaying) return;
    if (sleepTimer === 'off' || sleepTimer === 'end_of_surah') return;

    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          const el = audioRef.current;
          if (el) {
            el.pause();
            el.volume = isMuted ? 0 : 1;
          }
          setIsPlaying(false);
          return 0;
        }
        const next = prev - 1;
        const el = audioRef.current;
        if (el && !isMuted && next <= 8) {
          el.volume = Math.max(0.05, next / 8);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying, sleepTimer, isMuted]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleTapDhikr = (item: CompanionDhikrItem) => {
    const cur = counts[item.id] || 0;
    if (cur >= item.target) return;
    const nextVal = cur + 1;
    const nextCounts = { ...counts, [item.id]: nextVal };
    setCounts(nextCounts);
    saveCounts(nextCounts);
    if (nextVal >= item.target) {
      playCompletionChime();
    } else {
      playBeadTick();
    }
  };

  const handleResetModeCounts = () => {
    const next = { ...counts };
    for (const item of adhkarList) {
      delete next[item.id];
    }
    setCounts(next);
    saveCounts(next);
  };

  const completedItems = adhkarList.filter((item) => (counts[item.id] || 0) >= item.target).length;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <audio
        ref={audioRef}
        preload="none"
        onEnded={() => {
          setIsPlaying(false);
          if (audioRef.current) audioRef.current.volume = isMuted ? 0 : 1;
        }}
        onError={() => {
          setIsPlaying(false);
          setIsLoadingAudio(false);
        }}
      />

      {/* Editorial Header */}
      <header className="border-b border-[var(--border-hairline)] pb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <span>{isAr ? 'الأذكار والسكينة' : 'Adhkar & Serenity'}</span>
            <span aria-hidden="true">·</span>
            <span>
              {mode === 'morning'
                ? isAr
                  ? 'بداية يوم مطمئن'
                  : 'Calm Morning Start'
                : isAr
                  ? 'سكينة قبل المنام'
                  : 'Peaceful Bedtime'}
            </span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {isAr ? 'رفيق الصباح والنوم' : 'Morning & Sleep Companion'}
          </h1>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {isAr
              ? 'مساحة هادئة بضغطة واحدة تجمع أهم الأذكار المأثورة مع تلاوة خاشعة ومؤقّت نوم ذكي يُغلق الصوت تلقائياً برفق.'
              : 'A calm one-tap sanctuary uniting essential authentic Adhkar with soothing Quran recitation and a gentle fade-out sleep timer.'}
          </p>
        </div>

        <QuickShareButtons
          route={{ view: 'companion' }}
          title={isAr ? 'رفيق الصباح والنوم — موسوعة الزاهد' : 'Morning & Sleep Companion — Al-Zahid'}
          description={
            isAr
              ? 'أذكار الصباح والنوم مع تلاوة سورة الملك ويس ومؤقّت نوم ذكي.'
              : 'Authentic Morning & Sleep Adhkar with Surah Al-Mulk, Yasin, and a smart sleep timer.'
          }
          isAr={isAr}
          variant="bar"
        />
      </header>

      {/* Clean 2-Mode Segmented Control */}
      <div className="inline-flex p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <button
          type="button"
          onClick={() => handleSwitchMode('morning')}
          className={`min-h-[42px] px-5 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
            mode === 'morning'
              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Sun className="w-4 h-4 shrink-0" />
          <span>{isAr ? 'وضع الصباح' : 'Morning Mode'}</span>
        </button>
        <button
          type="button"
          onClick={() => handleSwitchMode('sleep')}
          className={`min-h-[42px] px-5 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
            mode === 'sleep'
              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Moon className="w-4 h-4 shrink-0" />
          <span>{isAr ? 'وضع النوم' : 'Sleep Mode'}</span>
        </button>
      </div>

      {/* Serene Audio Recitation Deck + Smart Sleep Timer */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
              {mode === 'morning'
                ? isAr
                  ? 'الاستماع الصباحي للقرآن الكريم'
                  : 'Morning Quran Recitation'
                : isAr
                  ? 'تلاوة السكينة قبل النوم'
                  : 'Soothing Bedtime Recitation'}
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              {isAr ? activeTrack.noteAr : activeTrack.noteEn}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label={isAr ? 'اختر القارئ' : 'Select Reciter'}
              value={reciterId}
              onChange={(e) => setReciterId(e.target.value)}
              className="min-h-[40px] px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-medium text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)]"
            >
              {COMPANION_RECITERS.map((r) => (
                <option key={r.id} value={r.id}>
                  {isAr ? r.nameAr : r.nameEn}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                const nextMuted = !isMuted;
                setIsMuted(nextMuted);
                if (audioRef.current) audioRef.current.volume = nextMuted ? 0 : 1;
              }}
              aria-label={isMuted ? (isAr ? 'إلغاء الكتم' : 'Unmute') : isAr ? 'كتم الصوت' : 'Mute'}
              className="w-10 h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Surah Selection Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {tracks.map((track) => {
            const selected = track.id === activeTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveTrackId(track.id)}
                className={`p-3.5 rounded-xl border text-start transition-colors cursor-pointer ${
                  selected
                    ? 'border-[var(--accent-gold)] bg-[var(--bg-canvas)]'
                    : 'border-[var(--border-hairline)] hover:border-[var(--accent-gold)]/50'
                }`}
              >
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  {isAr ? track.titleAr : track.titleEn}
                </div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5 break-words leading-snug">
                  {isAr ? track.noteAr : track.noteEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Primary Play Control + Smart Sleep Timer */}
        <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={togglePlayback}
            disabled={isLoadingAudio}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-semibold inline-flex items-center gap-2 hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>
              {isLoadingAudio
                ? isAr
                  ? 'جارٍ التحضير…'
                  : 'Loading…'
                : isPlaying
                  ? isAr
                    ? `إيقاف مؤقّت · ${activeTrack.titleAr}`
                    : `Pause · ${activeTrack.titleEn}`
                  : isAr
                    ? `استماع الآن · ${activeTrack.titleAr}`
                    : `Listen Now · ${activeTrack.titleEn}`}
            </span>
          </button>

          {/* Smart Sleep Timer */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <Clock className="w-3.5 h-3.5" />
              <span>{isAr ? 'مؤقّت النوم:' : 'Sleep Timer:'}</span>
            </span>
            <div className="inline-flex flex-wrap items-center gap-1">
              {(
                [
                  { id: 'off', ar: 'بدون', en: 'Off' },
                  { id: '15', ar: '١٥ د', en: '15m' },
                  { id: '30', ar: '٣٠ د', en: '30m' },
                  { id: '45', ar: '٤٥ د', en: '45m' },
                  { id: '60', ar: '٦٠ د', en: '60m' },
                  { id: 'end_of_surah', ar: 'نهاية السورة', en: 'End of Surah' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectTimer(opt.id)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    sleepTimer === opt.id
                      ? 'bg-[var(--bg-canvas)] border border-[var(--accent-gold)] text-[var(--text-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)]'
                  }`}
                >
                  {isAr ? opt.ar : opt.en}
                </button>
              ))}
            </div>
            {sleepTimer !== 'off' && sleepTimer !== 'end_of_surah' && remainingSec > 0 && (
              <span className="text-xs font-mono tabular-nums font-semibold text-[var(--accent-primary)] ps-1">
                {formatCountdown(remainingSec)}
              </span>
            )}
          </div>
        </div>

        {audioError && <p className="text-xs text-rose-600 dark:text-rose-400">{audioError}</p>}
      </section>

      {/* Verified Adhkar Checklist */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
              {mode === 'morning'
                ? isAr
                  ? 'أذكار الصباح المختارة'
                  : 'Essential Morning Adhkar'
                : isAr
                  ? 'أذكار النوم المأثورة'
                  : 'Essential Sleep Adhkar'}
            </h2>
            <p className="text-xs text-[var(--text-muted)] tabular-nums mt-0.5">
              {isAr
                ? `أتممت ${completedItems} من ${adhkarList.length} — اضغط على الذكر للعدّ الهادئ`
                : `Completed ${completedItems} of ${adhkarList.length} — tap any remembrance to count`}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleResetModeCounts}
              className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'إعادة العدّ' : 'Reset'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar' })}
              className="text-xs font-semibold text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isAr ? 'كل الأذكار' : 'All Adhkar'}</span>
            </button>
          </div>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
          {adhkarList.map((item) => {
            const cur = counts[item.id] || 0;
            const done = cur >= item.target;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTapDhikr(item)}
                className={`w-full text-start p-5 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                  done ? 'bg-[var(--bg-canvas)]/60 opacity-80' : 'hover:bg-[var(--bg-canvas)]/40'
                }`}
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {isAr ? item.titleAr : item.titleEn}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{isAr ? item.sourceAr : item.sourceEn}</span>
                  </div>
                  <p className="font-scripture text-lg sm:text-xl leading-[2] text-[var(--text-primary)]">
                    {item.textAr}
                  </p>
                  {!isAr && (
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {item.translationEn}
                    </p>
                  )}
                </div>

                <div
                  className={`shrink-0 min-w-[54px] h-10 px-3 rounded-lg border flex items-center justify-center text-xs font-mono tabular-nums font-bold ${
                    done
                      ? 'border-emerald-600/40 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10'
                      : 'border-[var(--border-hairline)] text-[var(--text-primary)] bg-[var(--bg-canvas)]'
                  }`}
                >
                  {done ? <Check className="w-4 h-4" /> : `${cur}/${item.target}`}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
