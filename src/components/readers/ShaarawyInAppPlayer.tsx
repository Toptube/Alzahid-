import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Film,
  Headphones,
  Loader2,
  Maximize2,
  Minimize2,
  Monitor,
  Smartphone,
  Video,
  X,
} from 'lucide-react';
import {
  fetchShaarawySurahEpisodes,
  fetchShaarawyWrittenTafsir,
  type ShaarawyMediaEpisode,
} from '../../lib/shaarawyService';
import { notifyExternalAudioStarted } from '../../lib/offlineSpeechService';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';
import type { Language } from '../../types/zahed';

export interface ShaarawyAyahPreview {
  numberInSurah: number;
  text: string;
  tafsirMuyassar: string;
  tafsirJalalayn: string;
  tafsirWaseet: string;
  translationEn: string;
}

interface ShaarawyInAppPlayerProps {
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  ayahs: ShaarawyAyahPreview[];
  initialAyahIndex: number;
  lang: Language;
  onClose: () => void;
  onPrevSurah?: () => void;
  onNextSurah?: () => void;
}

export const ShaarawyInAppPlayer: React.FC<ShaarawyInAppPlayerProps> = ({
  surahNumber,
  surahNameAr,
  surahNameEn,
  ayahs,
  initialAyahIndex,
  lang,
  onClose,
  onPrevSurah,
  onNextSurah,
}) => {
  const isAr = lang === 'ar';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(true);
  useContainedScroll(contentScrollRef, true);

  const [episodes, setEpisodes] = useState<ShaarawyMediaEpisode[]>([]);
  const [loadingEpisodes, setLoadingEpisodes] = useState(true);
  const [selectedEpIdx, setSelectedEpIdx] = useState(0);
  const [mediaError, setMediaError] = useState(false);

  const [viewFormat, setViewFormat] = useState<'landscape' | 'story'>('landscape');
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeMode, setActiveMode] = useState<'both' | 'read'>('both');

  const [ayahIdx, setAyahIdx] = useState(initialAyahIndex);
  const [writtenShaarawy, setWrittenShaarawy] = useState<string>('');
  const [loadingWritten, setLoadingWritten] = useState<boolean>(false);
  const [companionTafsir, setCompanionTafsir] = useState<'shaarawy_text' | 'waseet' | 'muyassar' | 'jalalayn'>('shaarawy_text');

  // Video ALWAYS takes priority over written TTS (saving any active TTS resume checkpoint!)
  useEffect(() => {
    if (activeMode === 'both') {
      notifyExternalAudioStarted('video');
    }
  }, [activeMode, selectedEpIdx]);

  // Sync fullscreen state with native browser Fullscreen API (desktop)
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsExpanded(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    };
  }, []);

  // Portrait-safe fullscreen: on mobile/tablet (<1024px) expand edge-to-edge 100dvh×100vw
  // WITHOUT calling native requestFullscreen() (which forces Android phones to rotate sideways!).
  // User can still naturally rotate their phone to landscape anytime and the UI adapts automatically.
  const toggleFullscreen = async () => {
    const next = !isExpanded;
    setIsExpanded(next);
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
    if (!isDesktop) return;
    try {
      if (next && containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      } else if (!next && document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Graceful CSS 100dvh full-bleed fallback
    }
  };

  useEffect(() => {
    setAyahIdx(Math.min(Math.max(0, initialAyahIndex), Math.max(0, ayahs.length - 1)));
  }, [initialAyahIndex, ayahs.length, surahNumber]);

  // 1. Load direct HTML5 MP4/MP3 episodes for this Surah
  useEffect(() => {
    let active = true;
    setLoadingEpisodes(true);
    setSelectedEpIdx(0);
    setMediaError(false);

    fetchShaarawySurahEpisodes(surahNumber, surahNameAr)
      .then((list) => {
        if (active) setEpisodes(list);
      })
      .finally(() => {
        if (active) setLoadingEpisodes(false);
      });

    return () => {
      active = false;
    };
  }, [surahNumber, surahNameAr]);

  const currentAyah = ayahs[ayahIdx] || ayahs[0];

  // 2. Load authentic written Tafsir of Sheikh Al-Shaarawy for the active Ayah
  useEffect(() => {
    if (!currentAyah) return;
    let active = true;
    setLoadingWritten(true);
    fetchShaarawyWrittenTafsir(surahNumber, currentAyah.numberInSurah)
      .then((text) => {
        if (active) setWrittenShaarawy(text);
      })
      .finally(() => {
        if (active) setLoadingWritten(false);
      });
    return () => {
      active = false;
    };
  }, [surahNumber, currentAyah]);

  const activeEpisode = episodes[selectedEpIdx];
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={
        isAr
          ? `خواطر الشيخ محمد متولي الشعراوي — سورة ${surahNameAr}`
          : `Sheikh Al-Shaarawy Reflections — Surah ${surahNameEn}`
      }
      className={`fixed inset-0 z-[120] flex items-center justify-center bg-[#06131c]/95 backdrop-blur-md ${
        isExpanded ? 'p-0' : 'p-0 sm:p-4'
      }`}
    >
      <div
        className={`relative w-full flex flex-col overflow-hidden bg-[#0d2331] text-[var(--zahed-ivory)] border-[var(--zahed-gold)]/45 shadow-2xl ${
          isExpanded
            ? 'h-[100dvh] w-screen max-w-none rounded-none border-0'
            : 'h-[100dvh] sm:h-auto sm:max-h-[94dvh] sm:max-w-4xl rounded-none sm:rounded-3xl sm:border'
        }`}
      >
        {/* Crisp Mobile-Safe Header (Row 1: Full Readable Title + Actions, Row 2: Mode Bar) */}
        <header
          className={`px-3 sm:px-5 border-b border-white/15 bg-[#091a26] shrink-0 ${
            isExpanded ? 'py-2 space-y-0' : 'py-2.5 sm:py-3 space-y-2'
          }`}
        >
          {/* Row 1: Crisp single-line title — zero wrapped/crushed text on narrow phones */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <div className="w-7 h-7 rounded-lg bg-[var(--zahed-gold)]/15 border border-[var(--zahed-gold)]/35 text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
                <Film className="w-3.5 h-3.5" />
              </div>
              <h3 className="font-editorial text-sm sm:text-base font-bold text-white break-words leading-snug whitespace-nowrap">
                {isAr
                  ? `الشيخ الشعراوي · سورة ${surahNameAr}`
                  : `Al-Shaarawy · Surah ${surahNameEn}`}
              </h3>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={toggleFullscreen}
                title={isExpanded ? (isAr ? 'إنهاء ملء الشاشة' : 'Exit Fullscreen') : (isAr ? 'ملء الشاشة' : 'Fullscreen')}
                aria-label={isExpanded ? 'Exit Fullscreen' : 'Fullscreen'}
                className={`h-8 px-2 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                  isExpanded
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                    : 'border-white/20 bg-white/5 hover:bg-white/15 text-white'
                }`}
              >
                {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">
                  {isExpanded ? (isAr ? 'تصغير' : 'Exit') : (isAr ? 'ملء الشاشة' : 'Full')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (document.fullscreenElement) {
                    document.exitFullscreen().catch(() => {});
                  }
                  onClose();
                }}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Row 2: Clean Mode & Aspect Bar (Hidden when Expanded Fullscreen is active so media fills the screen!) */}
          {!isExpanded && (
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center rounded-lg border border-white/20 bg-white/5 p-0.5 flex-1 sm:flex-none">
                <button
                  type="button"
                  onClick={() => setActiveMode('both')}
                  className={`flex-1 sm:flex-none h-8 px-3 rounded-md text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeMode === 'both'
                      ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Video className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'مشاهدة وقراءة' : 'Watch & Read'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMode('read')}
                  className={`flex-1 sm:flex-none h-8 px-3 rounded-md text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeMode === 'read'
                      ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'قراءة فقط' : 'Read Only'}</span>
                </button>
              </div>

              {activeMode === 'both' && (
                <div className="inline-flex items-center rounded-lg border border-white/20 bg-white/5 p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewFormat('landscape')}
                    title={isAr ? 'عرض عريض (16:9)' : 'Wide (16:9)'}
                    aria-label={isAr ? 'عرض عريض' : 'Wide'}
                    className={`h-8 px-2 rounded-md text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                      viewFormat === 'landscape'
                        ? 'bg-white text-[#0d2331]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewFormat('story')}
                    title={isAr ? 'عرض طولي للموبايل' : 'Mobile Vertical'}
                    aria-label={isAr ? 'عرض طولي' : 'Vertical'}
                    className={`h-8 px-2 rounded-md text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                      viewFormat === 'story'
                        ? 'bg-white text-[#0d2331]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </header>

        {/* Scrollable Content */}
        <div ref={contentScrollRef} className="flex-1 overflow-y-auto zahed-scroll-contain p-3 sm:p-5 space-y-4">
          {/* PART 1: Native HTML5 Video / Audio Stream Player (Direct MP4/MP3 — Zero Broken Embeds!) */}
          {activeMode === 'both' && (
            <div className="space-y-3">
              <div
                className={`mx-auto rounded-2xl overflow-hidden border border-[var(--zahed-gold)]/30 bg-black shadow-lg ${
                  activeEpisode?.mediaKind === 'audio'
                    ? 'w-full'
                    : viewFormat === 'story'
                      ? 'w-full max-w-[340px] aspect-[9/14]'
                      : 'w-full aspect-video max-h-[52dvh]'
                }`}
              >
                {loadingEpisodes ? (
                  <div className="w-full h-full min-h-[200px] flex flex-col items-center justify-center gap-2.5 text-xs sm:text-sm text-white/80 p-6 text-center">
                    <Loader2 className="w-7 h-7 animate-spin text-[var(--zahed-gold)]" />
                    <span>
                      {isAr
                        ? `جارٍ تجهيز حلقات الشيخ الشعراوي لسورة ${surahNameAr}...`
                        : `Loading Sheikh Al-Shaarawy episodes for Surah ${surahNameEn}...`}
                    </span>
                  </div>
                ) : activeEpisode && activeEpisode.mediaKind === 'video' && !mediaError ? (
                  <video
                    key={activeEpisode.streamUrl}
                    src={activeEpisode.streamUrl}
                    controls
                    playsInline
                    preload="metadata"
                    onError={() => setMediaError(true)}
                    className="w-full h-full bg-black object-contain"
                  />
                ) : activeEpisode && activeEpisode.mediaKind === 'audio' && !mediaError ? (
                  <div className="p-5 sm:p-6 bg-[#081620] flex flex-col items-center gap-3 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--zahed-gold)]/15 border border-[var(--zahed-gold)]/40 text-[var(--zahed-gold)] inline-flex items-center justify-center">
                      <Headphones className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-bold text-white">{activeEpisode.title}</p>
                    <audio
                      key={activeEpisode.streamUrl}
                      src={activeEpisode.streamUrl}
                      controls
                      preload="metadata"
                      onPlay={() => notifyExternalAudioStarted('video')}
                      onError={() => setMediaError(true)}
                      className="w-full max-w-lg"
                    />
                  </div>
                ) : activeEpisode ? (
                  <iframe
                    key={`${activeEpisode.identifier}-embed`}
                    src={activeEpisode.embedUrl}
                    title={activeEpisode.title}
                    className="w-full h-full min-h-[240px] border-0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="w-full min-h-[160px] flex flex-col items-center justify-center gap-2 p-5 text-center text-white/85">
                    <BookOpen className="w-6 h-6 text-[var(--zahed-gold)]" />
                    <p className="text-sm font-semibold">
                      {isAr
                        ? `لم تتوفر حلقة مرئية مفهرسة لسورة ${surahNameAr} حالياً.`
                        : `No archived video episode is indexed for Surah ${surahNameEn} right now.`}
                    </p>
                    <p className="text-xs text-white/70">
                      {isAr
                        ? 'يمكنك قراءة التفسير المكتوب للشيخ الشعراوي والآيات مباشرة أدناه.'
                        : 'You can read the written commentary and verses right below.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Episode Selector & Surah Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                {episodes.length > 0 ? (
                  <div className="flex items-center gap-2 flex-1 min-w-[210px]">
                    <label className="text-xs font-bold text-[var(--zahed-gold)] shrink-0">
                      {isAr ? `الحلقات (${episodes.length}):` : `Episodes (${episodes.length}):`}
                    </label>
                    <select
                      value={selectedEpIdx}
                      onChange={(e) => {
                        setMediaError(false);
                        setSelectedEpIdx(Number(e.target.value));
                      }}
                      className="flex-1 h-9 px-2.5 rounded-xl bg-[#091a26] border border-white/20 text-xs text-white font-medium min-w-0"
                    >
                      {episodes.map((ep, idx) => (
                        <option key={ep.id} value={idx}>
                          {ep.title}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <span className="text-xs text-white/70">
                    {isAr
                      ? 'خواطر فضيلة الإمام محمد متولي الشعراوي'
                      : 'Reflections of Sheikh Muhammad Metwalli Al-Shaarawy'}
                  </span>
                )}

                <div className="flex items-center gap-1.5 shrink-0">
                  {onPrevSurah && (
                    <button
                      type="button"
                      disabled={surahNumber <= 1}
                      onClick={onPrevSurah}
                      className="h-8 px-2.5 rounded-lg border border-white/20 text-xs font-semibold inline-flex items-center gap-1 disabled:opacity-35 cursor-pointer"
                    >
                      <PrevIcon className="w-3.5 h-3.5" />
                      <span>{isAr ? 'السورة السابقة' : 'Prev Surah'}</span>
                    </button>
                  )}
                  {onNextSurah && (
                    <button
                      type="button"
                      disabled={surahNumber >= 114}
                      onClick={onNextSurah}
                      className="h-8 px-2.5 rounded-lg border border-white/20 text-xs font-semibold inline-flex items-center gap-1 disabled:opacity-35 cursor-pointer"
                    >
                      <span>{isAr ? 'السورة التالية' : 'Next Surah'}</span>
                      <NextIcon className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PART 2: Synced Ayah + Authentic Written Tafsir of Sheikh Al-Shaarawy (القراءة المكتوبة) */}
          {currentAyah && (
            <section className="rounded-2xl border border-[var(--zahed-gold)]/35 bg-[#081620]/90 p-4 sm:p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[var(--zahed-gold)]">
                    {isAr
                      ? `آيات سورة ${surahNameAr}`
                      : `Surah ${surahNameEn}`}
                  </span>
                  <select
                    value={ayahIdx}
                    onChange={(e) => setAyahIdx(Number(e.target.value))}
                    className="h-8 px-2 rounded-lg bg-[#0d2331] border border-white/20 text-xs text-white font-semibold tabular-nums"
                  >
                    {ayahs.map((a, idx) => (
                      <option key={a.numberInSurah} value={idx}>
                        {isAr ? `الآية ${a.numberInSurah}` : `Verse ${a.numberInSurah}`}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {activeMode === 'read' && (writtenShaarawy || currentAyah.tafsirWaseet || currentAyah.tafsirMuyassar) && (
                    <SpeakArabicButton
                      id={`shaarawy-modal-tafsir-${surahNumber}-${currentAyah.numberInSurah}-${companionTafsir}`}
                      textAr={`تفسير الآية ${currentAyah.numberInSurah} من سورة ${surahNameAr}: ${
                        companionTafsir === 'shaarawy_text'
                          ? writtenShaarawy || currentAyah.tafsirWaseet || currentAyah.tafsirMuyassar
                          : companionTafsir === 'waseet'
                            ? currentAyah.tafsirWaseet || currentAyah.tafsirMuyassar
                            : companionTafsir === 'jalalayn'
                              ? currentAyah.tafsirJalalayn || currentAyah.tafsirMuyassar
                              : currentAyah.tafsirMuyassar
                      }`}
                      speechLang="ar"
                      voiceStyle="scholar"
                      compact
                    />
                  )}
                  <button
                    type="button"
                    disabled={ayahIdx <= 0}
                    onClick={() => setAyahIdx((i) => Math.max(0, i - 1))}
                    className="h-8 px-2.5 rounded-lg border border-white/20 text-xs font-semibold inline-flex items-center gap-1 disabled:opacity-35 cursor-pointer"
                  >
                    <PrevIcon className="w-3.5 h-3.5" />
                    <span>{isAr ? 'الآية السابقة' : 'Prev'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={ayahIdx >= ayahs.length - 1}
                    onClick={() => setAyahIdx((i) => Math.min(ayahs.length - 1, i + 1))}
                    className="h-8 px-2.5 rounded-lg border border-white/20 text-xs font-semibold inline-flex items-center gap-1 disabled:opacity-35 cursor-pointer"
                  >
                    <span>{isAr ? 'الآية التالية' : 'Next'}</span>
                    <NextIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Verse Text */}
              <p
                dir="rtl"
                className="font-scripture text-xl sm:text-2xl text-white leading-[2.2] text-center py-1"
              >
                {currentAyah.text}{' '}
                <span className="text-[var(--zahed-gold)] font-sans text-base tabular-nums">
                  ﴿{currentAyah.numberInSurah}﴾
                </span>
              </p>

              {/* Written Commentary Selector & Body */}
              <div className="pt-2.5 border-t border-white/10 space-y-2.5">
                {isAr ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--zahed-gold)]">
                        {companionTafsir === 'shaarawy_text'
                          ? `تفسير الشيخ الشعراوي مكتوباً — الآية ${currentAyah.numberInSurah}`
                          : `التفسير النصي للآية ${currentAyah.numberInSurah}`}
                      </span>
                      <select
                        value={companionTafsir}
                        onChange={(e) =>
                          setCompanionTafsir(
                            e.target.value as 'shaarawy_text' | 'waseet' | 'muyassar' | 'jalalayn'
                          )
                        }
                        className="h-8 px-2.5 rounded-lg bg-[#0d2331] border border-white/20 text-xs text-white font-semibold"
                      >
                        <option value="shaarawy_text">تفسير الشيخ الشعراوي (مكتوب)</option>
                        <option value="waseet">التفسير الوسيط (شيخ الأزهر)</option>
                        <option value="muyassar">التفسير الميسّر (مجمع الملك فهد)</option>
                        <option value="jalalayn">تفسير الجلالين</option>
                      </select>
                    </div>

                    {companionTafsir === 'shaarawy_text' ? (
                      loadingWritten ? (
                        <div className="py-6 flex items-center justify-center gap-2 text-xs text-white/75">
                          <Loader2 className="w-4 h-4 animate-spin text-[var(--zahed-gold)]" />
                          <span>جارٍ تحميل خواطر الشيخ الشعراوي المكتوبة لهذه الآية...</span>
                        </div>
                      ) : writtenShaarawy ? (
                        <div className="space-y-2">
                          <div className="text-sm sm:text-base text-white/95 leading-[1.95] whitespace-pre-line max-h-[42dvh] overflow-y-auto pe-1">
                            {writtenShaarawy}
                          </div>
                          <p className="text-[11px] text-[var(--zahed-gold)]/80 pt-1">
                            المصدر: تفسير الشعراوي (الطبعة الكاملة — ٢٠ جزءاً) لفضيلة الإمام محمد متولي الشعراوي
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2 text-xs sm:text-sm text-white/85 leading-relaxed">
                          <p className="text-[var(--zahed-gold)] font-semibold">
                            ملاحظة تاريخية: لم يكتمل التفسير المكتوب للشيخ الشعراوي رحمه الله لهذه الآية قبل وفاته — ونعرض لك التفسير الوسيط للأزهر الشريف بديلاً موثّقاً:
                          </p>
                          <p>{currentAyah.tafsirWaseet || currentAyah.tafsirMuyassar}</p>
                        </div>
                      )
                    ) : (
                      <p className="text-sm sm:text-base text-white/90 leading-[1.9]">
                        {companionTafsir === 'waseet'
                          ? currentAyah.tafsirWaseet || currentAyah.tafsirMuyassar
                          : companionTafsir === 'jalalayn'
                            ? currentAyah.tafsirJalalayn
                            : currentAyah.tafsirMuyassar}
                      </p>
                    )}
                  </>
                ) : (
                  <p dir="ltr" className="text-xs sm:text-sm text-white/90 leading-relaxed">
                    <strong className="text-[var(--zahed-gold)]">Saheeh International: </strong>
                    {currentAyah.translationEn}
                  </p>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
