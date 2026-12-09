import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Film,
  Loader2,
  Maximize2,
  Play,
  RefreshCw,
  Star,
  Subtitles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getLocalizedProphetName,
  getProphetVideoEmbedUrl,
  getProphetVideoPosterUrl,
  getProphetVideoSources,
  KIDS_PROPHET_VIDEOS,
  type KidsProphetVideoEpisode,
} from '../../data/kidsProphetVideos';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';

const WATCHED_VIDEOS_KEY = 'zahed_kids_watched_videos_v1';

const VIDEO_UI_COPY: Record<
  AppLocale,
  {
    badge: string;
    heading: string;
    subtitle: string;
    episodePrefix: string;
    fullscreenLandscape: string;
    subtitlesOn: string;
    subtitlesOff: string;
    storySummaryTitle: string;
    moralTitle: string;
    prevEpisode: string;
    nextEpisode: string;
    watchedBadge: string;
    catalogTitle: string;
    languageCaptionHint: string;
  }
> = {
  ar: {
    badge: 'مسلسل قصص الأنبياء بالصلصال · مراجعة الأزهر الشريف',
    heading: 'سينما براعم الزاهد — قصص الأنبياء كاملة بالترتيب',
    subtitle: '٢٣ حلقة كرتونية هادفة مرتّبة من سيدنا آدم إلى سيدنا محمد ﷺ — تعمل مباشرة داخل الصفحة مع ملء الشاشة والوضع العرضي.',
    episodePrefix: 'الحلقة',
    fullscreenLandscape: 'ملء الشاشة بالعرض',
    subtitlesOn: 'الشرح المصاحب مفعل',
    subtitlesOff: 'الشرح المصاحب مخفي',
    storySummaryTitle: 'حكاية الحلقة بلغة بسيطة للأبطال',
    moralTitle: 'ماذا تعلّمنا من هذه القصة؟',
    prevEpisode: 'الحلقة السابقة',
    nextEpisode: 'الحلقة التالية',
    watchedBadge: 'شاهدتها ✓',
    catalogTitle: 'قائمة الحلقات بالترتيب الزمني (٢٣ حلقة)',
    languageCaptionHint: 'مترجمة تلقائياً حسب لغتك المختارة في التطبيق',
  },
  en: {
    badge: 'Classic Claymation Prophet Stories · Al-Azhar Reviewed',
    heading: 'Al-Zahid Buds Cinema — Complete Prophet Stories in Order',
    subtitle: '23 chronological animated episodes from Prophet Adam (AS) to Prophet Muhammad ﷺ — plays directly inline with fullscreen & landscape support.',
    episodePrefix: 'Episode',
    fullscreenLandscape: 'Fullscreen Landscape',
    subtitlesOn: 'Caption Banner ON',
    subtitlesOff: 'Caption Banner OFF',
    storySummaryTitle: 'Kid-Friendly Story Summary',
    moralTitle: 'What Did We Learn?',
    prevEpisode: 'Previous Episode',
    nextEpisode: 'Next Episode',
    watchedBadge: 'Watched ✓',
    catalogTitle: 'All Episodes in Chronological Order (23)',
    languageCaptionHint: 'Automatically translated into your selected language',
  },
  fr: {
    badge: 'Histoires des Prophètes en Pâte à Modeler · Revues par Al-Azhar',
    heading: 'Cinéma des Enfants — 23 Histoires des Prophètes',
    subtitle: '23 épisodes chronologiques d’Adam à Mohammed ﷺ, lecture directe avec plein écran.',
    episodePrefix: 'Épisode',
    fullscreenLandscape: 'Plein écran paysage',
    subtitlesOn: 'Sous-titres activés',
    subtitlesOff: 'Sous-titres masqués',
    storySummaryTitle: 'Résumé de l’épisode pour les enfants',
    moralTitle: 'La leçon du jour',
    prevEpisode: 'Précédent',
    nextEpisode: 'Suivant',
    watchedBadge: 'Vu ✓',
    catalogTitle: 'Tous les épisodes dans l’ordre (23)',
    languageCaptionHint: 'Traduit automatiquement selon votre langue',
  },
  nl: {
    badge: 'Profetenverhalen Animatie · Al-Azhar Gekeurd',
    heading: 'Al-Zahid Kinderbioscoop — 23 Profetenverhalen',
    subtitle: '23 chronologische afleveringen van Profeet Adam tot Profeet Mohammed ﷺ.',
    episodePrefix: 'Aflevering',
    fullscreenLandscape: 'Volledig scherm',
    subtitlesOn: 'Ondertiteling AAN',
    subtitlesOff: 'Ondertiteling UIT',
    storySummaryTitle: 'Kindvriendelijke samenvatting',
    moralTitle: 'Wat leren we hiervan?',
    prevEpisode: 'Vorige',
    nextEpisode: 'Volgende',
    watchedBadge: 'Bekeken ✓',
    catalogTitle: 'Alle 23 afleveringen op volgorde',
    languageCaptionHint: 'Automatisch vertaald naar jouw taal',
  },
  de: {
    badge: 'Prophetengeschichten Knet-Animation · Al-Azhar Geprüft',
    heading: 'Kinderkino — 23 Prophetengeschichten der Reihe nach',
    subtitle: '23 chronologische Folgen von Prophet Adam bis Prophet Muhammad ﷺ.',
    episodePrefix: 'Folge',
    fullscreenLandscape: 'Vollbild Querformat',
    subtitlesOn: 'Untertitel AN',
    subtitlesOff: 'Untertitel AUS',
    storySummaryTitle: 'Kinderfreundliche Zusammenfassung',
    moralTitle: 'Was lernen wir daraus?',
    prevEpisode: 'Vorherige',
    nextEpisode: 'Nächste',
    watchedBadge: 'Gesehen ✓',
    catalogTitle: 'Alle 23 Folgen in Reihenfolge',
    languageCaptionHint: 'Automatisch in deiner Sprache übersetzt',
  },
  tr: {
    badge: 'Peygamber Hikayeleri Çizgi Film · Ezher Onaylı',
    heading: 'Çocuk Sineması — Sıralı 23 Peygamber Kıssası',
    subtitle: 'Hz. Âdem’den Hz. Muhammed’e ﷺ kronolojik 23 bölüm, tam ekran destekli.',
    episodePrefix: 'Bölüm',
    fullscreenLandscape: 'Tam Ekran Yatay',
    subtitlesOn: 'Altyazı Açık',
    subtitlesOff: 'Altyazı Kapalı',
    storySummaryTitle: 'Çocuklar İçin Bölüm Özeti',
    moralTitle: 'Bu Kıssadan Ne Öğrendik?',
    prevEpisode: 'Önceki',
    nextEpisode: 'Sonraki',
    watchedBadge: 'İzlendi ✓',
    catalogTitle: 'Kronolojik Tüm Bölümler (23)',
    languageCaptionHint: 'Seçtiğiniz dile otomatik çevrilir',
  },
  id: {
    badge: 'Kartun Kisah Para Nabi · Tinjauan Al-Azhar',
    heading: 'Bioskop Anak — 23 Kisah Para Nabi Berurutan',
    subtitle: '23 episode kronologis dari Nabi Adam AS hingga Nabi Muhammad ﷺ langsung di dalam aplikasi.',
    episodePrefix: 'Episode',
    fullscreenLandscape: 'Layar Penuh Lanskap',
    subtitlesOn: 'Teks Terjemahan AKTIF',
    subtitlesOff: 'Teks Terjemahan MATI',
    storySummaryTitle: 'Ringkasan Cerita untuk Anak',
    moralTitle: 'Pelajaran yang Kita Ambil',
    prevEpisode: 'Sebelumnya',
    nextEpisode: 'Berikutnya',
    watchedBadge: 'Ditonton ✓',
    catalogTitle: 'Daftar 23 Episode Berurutan',
    languageCaptionHint: 'Otomatis diterjemahkan sesuai bahasamu',
  },
  it: {
    badge: 'Storie dei Profeti Animate · Revisionate da Al-Azhar',
    heading: 'Cinema dei Bambini — 23 Storie dei Profeti in Ordine',
    subtitle: '23 episodi cronologici da Adamo al Profeta Muhammad ﷺ con schermo intero.',
    episodePrefix: 'Episodio',
    fullscreenLandscape: 'Schermo intero',
    subtitlesOn: 'Sottotitoli ON',
    subtitlesOff: 'Sottotitoli OFF',
    storySummaryTitle: 'Riassunto semplice per bambini',
    moralTitle: 'Cosa impariamo da questa storia?',
    prevEpisode: 'Precedente',
    nextEpisode: 'Successivo',
    watchedBadge: 'Visto ✓',
    catalogTitle: 'Tutti i 23 episodi in ordine',
    languageCaptionHint: 'Tradotto automaticamente nella tua lingua',
  },
};

function loadWatchedIds(): string[] {
  try {
    const raw = localStorage.getItem(WATCHED_VIDEOS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface KidsProphetVideosPanelProps {
  onEarnStars?: (delta: number) => void;
}

export const KidsProphetVideosPanel: React.FC<KidsProphetVideosPanelProps> = ({ onEarnStars }) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = VIDEO_UI_COPY[locale] || VIDEO_UI_COPY.en;

  const [activeEp, setActiveEp] = useState<KidsProphetVideoEpisode | null>(null);
  const [watchedIds, setWatchedIds] = useState<string[]>(() => loadWatchedIds());
  const [showCaptions, setShowCaptions] = useState<boolean>(true);
  const [mirrorIdx, setMirrorIdx] = useState<number>(0);
  const [useEmbedPlayer, setUseEmbedPlayer] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeIdx = useMemo(
    () => (activeEp ? KIDS_PROPHET_VIDEOS.findIndex((e) => e.id === activeEp.id) : -1),
    [activeEp]
  );

  const activeSources = useMemo(
    () => (activeEp ? getProphetVideoSources(activeEp) : []),
    [activeEp]
  );

  useEffect(() => {
    try {
      localStorage.setItem(WATCHED_VIDEOS_KEY, JSON.stringify(watchedIds));
    } catch {
      // ignore
    }
  }, [watchedIds]);

  // Reset mirror/embed state cleanly whenever episode changes
  useEffect(() => {
    if (!activeEp) return;
    setMirrorIdx(0);
    setUseEmbedPlayer(false);
    setIsBuffering(true);
  }, [activeEp?.id]);

  // Smart stall guard: if direct HTML5 stream hasn't become playable in 9s, auto-advance mirror or switch to embed player
  useEffect(() => {
    if (!activeEp || useEmbedPlayer || !isBuffering) return;
    const timer = window.setTimeout(() => {
      const vid = videoRef.current;
      if (vid && vid.readyState >= 2) {
        setIsBuffering(false);
        return;
      }
      if (mirrorIdx < activeSources.length - 1) {
        setMirrorIdx((prev) => prev + 1);
      } else {
        setUseEmbedPlayer(true);
        setIsBuffering(false);
      }
    }, 9000);
    return () => window.clearTimeout(timer);
  }, [activeEp, mirrorIdx, useEmbedPlayer, isBuffering, activeSources.length]);

  const handleVideoSourceError = () => {
    if (mirrorIdx < activeSources.length - 1) {
      setMirrorIdx((prev) => prev + 1);
      setIsBuffering(true);
    } else {
      setUseEmbedPlayer(true);
      setIsBuffering(false);
    }
  };

  const selectEpisode = (ep: KidsProphetVideoEpisode) => {
    setActiveEp(ep);
    requestAnimationFrame(() => {
      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleVideoEnded = () => {
    if (activeEp && !watchedIds.includes(activeEp.id)) {
      setWatchedIds((prev) => [...prev, activeEp.id]);
      if (loadWorshipPrefs().soundEnabled) {
        playCompletionChime();
      }
      onEarnStars?.(2);
    }
  };

  const handleFullscreenLandscape = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      const webkitVideo = video as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
      if (video.requestFullscreen) {
        await video.requestFullscreen();
      } else if (webkitVideo.webkitEnterFullscreen) {
        webkitVideo.webkitEnterFullscreen();
      }
      const orientation = screen.orientation as ScreenOrientation & {
        lock?: (mode: string) => Promise<void>;
      };
      if (orientation?.lock) {
        await orientation.lock('landscape').catch(() => {});
      }
    } catch {
      // ignore if browser blocks orientation lock
    }
  };

  const episodeTitle = (ep: KidsProphetVideoEpisode) =>
    `${copy.episodePrefix} ${ep.episodeNumber} — ${getLocalizedProphetName(ep, locale)}`;

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  const backToListLabel: Record<AppLocale, string> = {
    ar: 'رجوع لقائمة الحلقات',
    en: 'Back to Episodes',
    fr: 'Retour aux épisodes',
    nl: 'Terug naar afleveringen',
    de: 'Zurück zu den Folgen',
    tr: 'Bölümlere Dön',
    id: 'Kembali ke Daftar Episode',
    it: 'Torna agli Episodi',
  };

  const homeLabel: Record<AppLocale, string> = {
    ar: 'الرئيسية',
    en: 'Home',
    fr: 'Accueil',
    nl: 'Start',
    de: 'Startseite',
    tr: 'Ana Sayfa',
    id: 'Beranda',
    it: 'Home',
  };

  // FULL-PAGE FOCUSED EPISODE THEATER VIEW (opens immediately when user taps any episode!)
  if (activeEp) {
    return (
      <div ref={stageRef} className="space-y-4 animate-fadeIn">
        {/* Top Back / Home / Episode Counter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveEp(null)}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <PrevIcon className="w-4 h-4 shrink-0" />
              <span>{backToListLabel[locale] || backToListLabel.en}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer hover:border-[var(--zahed-gold)]"
            >
              <span>{homeLabel[locale] || homeLabel.en}</span>
            </button>
          </div>
          <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
            {activeIdx + 1} / {KIDS_PROPHET_VIDEOS.length}
          </span>
        </div>

        {/* Focused Video Theater */}
        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] overflow-hidden shadow-sm">
          <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-editorial text-base sm:text-lg font-bold leading-snug">
                {episodeTitle(activeEp)}
              </h3>
              <span className="text-[11px] font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>
                  {watchedIds.length} / {KIDS_PROPHET_VIDEOS.length}
                </span>
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
                <span>
                  {isAr ? activeEp.quranRefAr : activeEp.quranRefEn} · {activeEp.duration}
                </span>
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (useEmbedPlayer) {
                      setUseEmbedPlayer(false);
                      setMirrorIdx(0);
                      setIsBuffering(true);
                    } else {
                      setUseEmbedPlayer(true);
                      setIsBuffering(false);
                    }
                  }}
                  className="min-h-[32px] px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>
                    {useEmbedPlayer
                      ? isAr
                        ? 'المشغّل السريع'
                        : 'Direct Player'
                      : isAr
                        ? 'مشغّل بديل'
                        : 'Alt Player'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCaptions((v) => !v)}
                  className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                    showCaptions
                      ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                      : 'bg-white/15 text-white'
                  }`}
                >
                  <Subtitles className="w-3.5 h-3.5" />
                  <span>{showCaptions ? copy.subtitlesOn : copy.subtitlesOff}</span>
                </button>
                {!useEmbedPlayer && (
                  <button
                    type="button"
                    onClick={() => void handleFullscreenLandscape()}
                    className="min-h-[32px] px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{copy.fullscreenLandscape}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="relative bg-black">
            {useEmbedPlayer ? (
              <iframe
                key={`embed-${activeEp.id}`}
                src={getProphetVideoEmbedUrl(activeEp)}
                title={episodeTitle(activeEp)}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="w-full aspect-video max-h-[520px] border-0 bg-black"
              />
            ) : (
              <>
                <video
                  key={`${activeEp.id}-m${mirrorIdx}`}
                  ref={videoRef}
                  src={activeSources[mirrorIdx] || activeSources[0]}
                  poster={getProphetVideoPosterUrl(activeEp)}
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                  onLoadStart={() => setIsBuffering(true)}
                  onLoadedData={() => setIsBuffering(false)}
                  onCanPlay={() => setIsBuffering(false)}
                  onPlaying={() => setIsBuffering(false)}
                  onWaiting={() => setIsBuffering(true)}
                  onError={handleVideoSourceError}
                  onEnded={handleVideoEnded}
                  className="w-full aspect-video max-h-[520px] bg-black"
                />
                {isBuffering && (
                  <div className="pointer-events-none absolute top-3 end-3 rounded-lg bg-black/75 border border-white/15 px-2.5 py-1.5 text-[11px] font-semibold text-white inline-flex items-center gap-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--zahed-gold)]" />
                    <span>{isAr ? 'جارٍ تحميل الحلقة...' : 'Loading episode...'}</span>
                  </div>
                )}
              </>
            )}
            {showCaptions && (
              <div className="bg-[var(--zahed-midnight)]/95 text-[var(--zahed-ivory)] px-4 py-2.5 border-t border-[var(--zahed-gold)]/30">
                <p className="text-xs sm:text-sm font-semibold leading-relaxed text-center">
                  {activeEp.moral[locale] || activeEp.moral.en}
                </p>
              </div>
            )}
          </div>

          {/* Prev / Next Episode Controls */}
          <div className="p-3 sm:p-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={activeIdx <= 0}
              onClick={() => {
                if (activeIdx > 0) selectEpisode(KIDS_PROPHET_VIDEOS[activeIdx - 1]);
              }}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
            >
              <PrevIcon className="w-4 h-4" />
              <span>{copy.prevEpisode}</span>
            </button>

            <span className="text-[11px] font-semibold text-[var(--text-muted)] text-center hidden sm:inline">
              {copy.languageCaptionHint}
            </span>

            <button
              type="button"
              disabled={activeIdx >= KIDS_PROPHET_VIDEOS.length - 1}
              onClick={() => {
                if (activeIdx < KIDS_PROPHET_VIDEOS.length - 1) {
                  selectEpisode(KIDS_PROPHET_VIDEOS[activeIdx + 1]);
                }
              }}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
            >
              <span>{copy.nextEpisode}</span>
              <NextIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Translated Kid-Friendly Story Summary & Moral */}
          <div className="p-4 sm:p-5 space-y-3 bg-[var(--bg-surface)]">
            <div className="space-y-1">
              <h4 className="font-editorial text-sm sm:text-base font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 text-[var(--zahed-gold)]" />
                <span>{copy.storySummaryTitle}</span>
              </h4>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {activeEp.summary[locale] || activeEp.summary.en}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--zahed-gold)]/50 bg-[var(--zahed-gold)]/10 p-3.5 space-y-1">
              <div className="text-xs font-bold text-[var(--accent-secondary)]">{copy.moralTitle}</div>
              <p className="font-editorial text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug">
                {activeEp.moral[locale] || activeEp.moral.en}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CHRONOLOGICAL 23-EPISODE CATALOG VIEW (Tap any episode to open full-page theater!)
  return (
    <div ref={stageRef} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
            {copy.catalogTitle}
          </h4>
          <p className="text-xs text-[var(--text-secondary)]">{copy.subtitle}</p>
        </div>
        <span className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1 tabular-nums">
          <Star className="w-3.5 h-3.5 fill-current" />
          <span>
            {watchedIds.length} / {KIDS_PROPHET_VIDEOS.length}
          </span>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {KIDS_PROPHET_VIDEOS.map((ep) => {
          const isWatched = watchedIds.includes(ep.id);
          return (
            <button
              key={ep.id}
              type="button"
              onClick={() => selectEpisode(ep)}
              className="p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)] text-[var(--text-primary)] text-start transition-colors cursor-pointer flex items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-1">
                <div className="text-[11px] font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                  <span>
                    {copy.episodePrefix} {ep.episodeNumber}
                  </span>
                  <span>·</span>
                  <span className="tabular-nums">{ep.duration}</span>
                </div>
                <div className="font-editorial text-sm font-bold leading-snug">
                  {getLocalizedProphetName(ep, locale)}
                </div>
                {isWatched && (
                  <div className="text-[10px] font-bold inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{copy.watchedBadge}</span>
                  </div>
                )}
              </div>

              <span className="w-9 h-9 rounded-xl inline-flex items-center justify-center shrink-0 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]">
                <Play className="w-4 h-4 fill-current" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
