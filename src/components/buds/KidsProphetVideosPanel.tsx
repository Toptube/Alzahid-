import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Film,
  Play,
  Star,
  Subtitles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getLocalizedProphetName,
  getProphetVideoEmbedUrl,
  getProphetVideoPosterUrl,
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
    subtitlesOn: string;
    subtitlesOff: string;
    storySummaryTitle: string;
    moralTitle: string;
    prevEpisode: string;
    nextEpisode: string;
    watchedBadge: string;
    markWatchedBtn: string;
    catalogTitle: string;
    qualityTip: string;
  }
> = {
  ar: {
    badge: 'مسلسل قصص الأنبياء بالصلصال · مراجعة الأزهر الشريف',
    heading: 'سينما براعم الزاهد — قصص الأنبياء كاملة بالترتيب',
    subtitle: '٢٣ حلقة كرتونية هادفة مرتّبة من سيدنا آدم إلى سيدنا محمد ﷺ — بث سريع وخفيف مباشرة داخل الصفحة.',
    episodePrefix: 'الحلقة',
    subtitlesOn: 'العبرة مفعلة',
    subtitlesOff: 'العبرة مخفية',
    storySummaryTitle: 'حكاية الحلقة بلغة بسيطة للأبطال',
    moralTitle: 'ماذا تعلّمنا من هذه القصة؟',
    prevEpisode: 'الحلقة السابقة',
    nextEpisode: 'الحلقة التالية',
    watchedBadge: 'شاهدتها ✓',
    markWatchedBtn: 'أتممت المشاهدة (+٢ نجمة)',
    catalogTitle: 'قائمة الحلقات بالترتيب الزمني (٢٣ حلقة)',
    qualityTip: 'تعمل بجودة خفيفة وسريعة تلقائياً ويمكنك رفع الجودة من ترس الإعدادات داخل الفيديو',
  },
  en: {
    badge: 'Classic Claymation Prophet Stories · Al-Azhar Reviewed',
    heading: 'Al-Zahid Buds Cinema — Complete Prophet Stories in Order',
    subtitle: '23 chronological animated episodes from Prophet Adam (AS) to Prophet Muhammad ﷺ — fast, lightweight streaming directly inline.',
    episodePrefix: 'Episode',
    subtitlesOn: 'Moral Banner ON',
    subtitlesOff: 'Moral Banner OFF',
    storySummaryTitle: 'Kid-Friendly Story Summary',
    moralTitle: 'What Did We Learn?',
    prevEpisode: 'Previous Episode',
    nextEpisode: 'Next Episode',
    watchedBadge: 'Watched ✓',
    markWatchedBtn: 'Mark Watched (+2 Stars)',
    catalogTitle: 'All Episodes in Chronological Order (23)',
    qualityTip: 'Starts in lightweight smooth quality — adjust resolution anytime via the player gear icon',
  },
  es: {
    badge: 'Historias de los Profetas en Animación · Revisadas por Al-Azhar',
    heading: 'Cine Infantil Al-Zahid — 23 Historias de los Profetas en Orden',
    subtitle: '23 episodios animados cronológicos desde el Profeta Adán (AS) hasta el Profeta Muhammad ﷺ — reproducción rápida y ligera.',
    episodePrefix: 'Episodio',
    subtitlesOn: 'Moraleja ACTIVA',
    subtitlesOff: 'Moraleja OCULTA',
    storySummaryTitle: 'Resumen sencillo para los niños',
    moralTitle: '¿Qué aprendimos de esta historia?',
    prevEpisode: 'Episodio anterior',
    nextEpisode: 'Siguiente episodio',
    watchedBadge: 'Visto ✓',
    markWatchedBtn: 'Marcar como visto (+2 estrellas)',
    catalogTitle: 'Todos los episodios en orden cronológico (23)',
    qualityTip: 'Comienza en calidad ligera y fluida — puedes ajustar la resolución en el icono de ajustes del video',
  },
  fr: {
    badge: 'Histoires des Prophètes en Pâte à Modeler · Revues par Al-Azhar',
    heading: 'Cinéma des Enfants — 23 Histoires des Prophètes',
    subtitle: '23 épisodes chronologiques d’Adam à Mohammed ﷺ, lecture rapide et fluide directement ici.',
    episodePrefix: 'Épisode',
    subtitlesOn: 'Leçon activée',
    subtitlesOff: 'Leçon masquée',
    storySummaryTitle: 'Résumé de l’épisode pour les enfants',
    moralTitle: 'La leçon du jour',
    prevEpisode: 'Précédent',
    nextEpisode: 'Suivant',
    watchedBadge: 'Vu ✓',
    markWatchedBtn: 'Marquer vu (+2 étoiles)',
    catalogTitle: 'Tous les épisodes dans l’ordre (23)',
    qualityTip: 'Qualité légère et fluide — modifiable dans les paramètres du lecteur',
  },
  nl: {
    badge: 'Profetenverhalen Animatie · Al-Azhar Gekeurd',
    heading: 'Al-Zahid Kinderbioscoop — 23 Profetenverhalen',
    subtitle: '23 chronologische afleveringen van Profeet Adam tot Profeet Mohammed ﷺ, snel en soepel afgespeeld.',
    episodePrefix: 'Aflevering',
    subtitlesOn: 'Les AAN',
    subtitlesOff: 'Les UIT',
    storySummaryTitle: 'Kindvriendelijke samenvatting',
    moralTitle: 'Wat leren we hiervan?',
    prevEpisode: 'Vorige',
    nextEpisode: 'Volgende',
    watchedBadge: 'Bekeken ✓',
    markWatchedBtn: 'Bekeken (+2 sterren)',
    catalogTitle: 'Alle 23 afleveringen op volgorde',
    qualityTip: 'Start snel in lichte kwaliteit — aanpasbaar via het tandwielicoon',
  },
  de: {
    badge: 'Prophetengeschichten Knet-Animation · Al-Azhar Geprüft',
    heading: 'Kinderkino — 23 Prophetengeschichten der Reihe nach',
    subtitle: '23 chronologische Folgen von Prophet Adam bis Prophet Muhammad ﷺ — schnell und flüssig abspielbar.',
    episodePrefix: 'Folge',
    subtitlesOn: 'Lehre AN',
    subtitlesOff: 'Lehre AUS',
    storySummaryTitle: 'Kinderfreundliche Zusammenfassung',
    moralTitle: 'Was lernen wir daraus?',
    prevEpisode: 'Vorherige',
    nextEpisode: 'Nächste',
    watchedBadge: 'Gesehen ✓',
    markWatchedBtn: 'Als gesehen markieren (+2 Sterne)',
    catalogTitle: 'Alle 23 Folgen in Reihenfolge',
    qualityTip: 'Startet leicht & flüssig — Qualität jederzeit im Player-Menü anpassbar',
  },
  tr: {
    badge: 'Peygamber Hikayeleri Çizgi Film · Ezher Onaylı',
    heading: 'Çocuk Sineması — Sıralı 23 Peygamber Kıssası',
    subtitle: 'Hz. Âdem’den Hz. Muhammed’e ﷺ kronolojik 23 bölüm, hızlı ve kesintisiz izleme.',
    episodePrefix: 'Bölüm',
    subtitlesOn: 'Ders Açık',
    subtitlesOff: 'Ders Kapalı',
    storySummaryTitle: 'Çocuklar İçin Bölüm Özeti',
    moralTitle: 'Bu Kıssadan Ne Öğrendik?',
    prevEpisode: 'Önceki',
    nextEpisode: 'Sonraki',
    watchedBadge: 'İzlendi ✓',
    markWatchedBtn: 'İzledim (+2 Yıldız)',
    catalogTitle: 'Kronolojik Tüm Bölümler (23)',
    qualityTip: 'Hızlı ve hafif kalitede açılır — ayarlardan çözünürlüğü yükseltebilirsiniz',
  },
  id: {
    badge: 'Kartun Kisah Para Nabi · Tinjauan Al-Azhar',
    heading: 'Bioskop Anak — 23 Kisah Para Nabi Berurutan',
    subtitle: '23 episode kronologis dari Nabi Adam AS hingga Nabi Muhammad ﷺ, cepat dan lancar.',
    episodePrefix: 'Episode',
    subtitlesOn: 'Hikmah AKTIF',
    subtitlesOff: 'Hikmah MATI',
    storySummaryTitle: 'Ringkasan Cerita untuk Anak',
    moralTitle: 'Pelajaran yang Kita Ambil',
    prevEpisode: 'Sebelumnya',
    nextEpisode: 'Berikutnya',
    watchedBadge: 'Ditonton ✓',
    markWatchedBtn: 'Selesai Ditonton (+2 Bintang)',
    catalogTitle: 'Daftar 23 Episode Berurutan',
    qualityTip: 'Memutar ringan dan cepat — kualitas dapat diubah lewat ikon pengaturan video',
  },
  it: {
    badge: 'Storie dei Profeti Animate · Revisionate da Al-Azhar',
    heading: 'Cinema dei Bambini — 23 Storie dei Profeti in Ordine',
    subtitle: '23 episodi cronologici da Adamo al Profeta Muhammad ﷺ con riproduzione rapida e leggera.',
    episodePrefix: 'Episodio',
    subtitlesOn: 'Morale ON',
    subtitlesOff: 'Morale OFF',
    storySummaryTitle: 'Riassunto semplice per bambini',
    moralTitle: 'Cosa impariamo da questa storia?',
    prevEpisode: 'Precedente',
    nextEpisode: 'Successivo',
    watchedBadge: 'Visto ✓',
    markWatchedBtn: 'Segna visto (+2 stelle)',
    catalogTitle: 'Tutti i 23 episodi in ordine',
    qualityTip: 'Avvio leggero e fluido — puoi regolare la qualità dal menu del player',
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
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeIdx = useMemo(
    () => (activeEp ? KIDS_PROPHET_VIDEOS.findIndex((e) => e.id === activeEp.id) : -1),
    [activeEp]
  );

  useEffect(() => {
    try {
      localStorage.setItem(WATCHED_VIDEOS_KEY, JSON.stringify(watchedIds));
    } catch {
      // ignore
    }
  }, [watchedIds]);

  const selectEpisode = (ep: KidsProphetVideoEpisode) => {
    setActiveEp(ep);
    requestAnimationFrame(() => {
      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleMarkWatched = (epId: string) => {
    if (!watchedIds.includes(epId)) {
      setWatchedIds((prev) => [...prev, epId]);
      if (loadWorshipPrefs().soundEnabled) {
        playCompletionChime();
      }
      onEarnStars?.(2);
    }
  };

  const episodeTitle = (ep: KidsProphetVideoEpisode) =>
    `${copy.episodePrefix} ${ep.episodeNumber} — ${getLocalizedProphetName(ep, locale)}`;

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  const backToListLabel: Record<AppLocale, string> = {
    ar: 'رجوع لقائمة الحلقات',
    en: 'Back to Episodes',
    es: 'Volver a los episodios',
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
    es: 'Inicio',
    fr: 'Accueil',
    nl: 'Start',
    de: 'Startseite',
    tr: 'Ana Sayfa',
    id: 'Beranda',
    it: 'Home',
  };

  // FULL-PAGE FOCUSED FAST YOUTUBE EPISODE THEATER VIEW
  if (activeEp) {
    const isWatched = watchedIds.includes(activeEp.id);
    return (
      <div ref={stageRef} className="space-y-4 animate-fadeIn">
        {/* Top Back / Home / Episode Counter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveEp(null)}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <PrevIcon className="w-4 h-4 shrink-0" />
              <span>{backToListLabel[locale] || backToListLabel.en}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer hover:border-[var(--zahed-gold)]"
            >
              <span>{homeLabel[locale] || homeLabel.en}</span>
            </button>
          </div>
          <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
            {activeIdx + 1} / {KIDS_PROPHET_VIDEOS.length}
          </span>
        </div>

        {/* Focused Fast YouTube Video Theater (Single Reliable Player — Zero Black Screen) */}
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
                <button
                  type="button"
                  onClick={() => handleMarkWatched(activeEp.id)}
                  disabled={isWatched}
                  className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                    isWatched
                      ? 'bg-emerald-500/25 text-emerald-200 cursor-default'
                      : 'bg-white/15 hover:bg-white/25 text-white'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isWatched ? copy.watchedBadge : copy.markWatchedBtn}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Direct Lightweight YouTube Privacy-Enhanced Embed */}
          <div className="relative bg-black">
            <iframe
              key={`yt-${activeEp.id}`}
              src={getProphetVideoEmbedUrl(activeEp, true)}
              title={episodeTitle(activeEp)}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="w-full aspect-video max-h-[540px] border-0 bg-black"
            />
            {showCaptions && (
              <div className="bg-[var(--zahed-midnight)]/95 text-[var(--zahed-ivory)] px-4 py-2.5 border-t border-[var(--zahed-gold)]/30">
                <p className="text-xs sm:text-sm font-semibold leading-relaxed text-center">
                  {activeEp.moral[locale] || activeEp.moral.en}
                </p>
              </div>
            )}
          </div>

          {/* Prev / Next Episode Controls + Quality Tip */}
          <div className="p-3 sm:p-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={activeIdx <= 0}
              onClick={() => {
                if (activeIdx > 0) selectEpisode(KIDS_PROPHET_VIDEOS[activeIdx - 1]);
              }}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PrevIcon className="w-4 h-4" />
              <span>{copy.prevEpisode}</span>
            </button>

            <span className="text-[11px] font-medium text-[var(--text-muted)] text-center hidden md:inline">
              {copy.qualityTip}
            </span>

            <button
              type="button"
              disabled={activeIdx >= KIDS_PROPHET_VIDEOS.length - 1}
              onClick={() => {
                if (activeIdx < KIDS_PROPHET_VIDEOS.length - 1) {
                  selectEpisode(KIDS_PROPHET_VIDEOS[activeIdx + 1]);
                }
              }}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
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

  // CHRONOLOGICAL 23-EPISODE CATALOG VIEW WITH FAST YOUTUBE THUMBNAILS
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {KIDS_PROPHET_VIDEOS.map((ep) => {
          const isWatched = watchedIds.includes(ep.id);
          return (
            <button
              key={ep.id}
              type="button"
              onClick={() => selectEpisode(ep)}
              className="group rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)] text-[var(--text-primary)] text-start transition-all cursor-pointer overflow-hidden flex flex-col"
            >
              {/* Lightweight YouTube Thumbnail Preview */}
              <div className="relative aspect-video w-full bg-[var(--zahed-midnight)] overflow-hidden">
                <img
                  src={getProphetVideoPosterUrl(ep)}
                  alt={getLocalizedProphetName(ep, locale)}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex items-center justify-center">
                  <span className="w-11 h-11 rounded-full bg-[var(--zahed-petrol)]/90 text-[var(--zahed-gold-soft)] border border-[var(--zahed-gold)]/70 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <Play className="w-5 h-5 fill-current ms-0.5" />
                  </span>
                </div>
                <span className="absolute bottom-2 end-2 px-2 py-0.5 rounded-md bg-black/75 text-white text-[10px] font-bold tabular-nums">
                  {ep.duration}
                </span>
                <span className="absolute top-2 start-2 px-2 py-0.5 rounded-md bg-[var(--zahed-petrol)]/90 text-[var(--zahed-gold-soft)] text-[10px] font-bold">
                  {copy.episodePrefix} {ep.episodeNumber}
                </span>
              </div>

              <div className="p-3 flex items-center justify-between gap-2">
                <div className="min-w-0 space-y-0.5">
                  <div className="font-editorial text-sm font-bold leading-snug truncate">
                    {getLocalizedProphetName(ep, locale)}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] truncate">
                    {isAr ? ep.quranRefAr : ep.quranRefEn}
                  </div>
                </div>
                {isWatched && (
                  <span className="text-[10px] font-bold inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
