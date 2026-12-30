import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Car,
  Heart,
  Moon,
  Music,
  Pause,
  Play,
  Radio,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';
import type { AppLocale } from '../../i18n/languages';
import {
  RARE_CONCERT_TRACKS,
  getRareConcertStreamUrl,
} from '../../data/rareConcertsArchive';
import {
  IBTIHALAT_TRACKS,
  getIbtihalStreamUrl,
} from '../../data/ibtihalatArchive';
import {
  loadAudioPlaylist,
  type CustomPlaylistItem,
} from '../../lib/audioPlaylistService';
import { isAutoCacheAudioEnabled } from '../../lib/audioAutoCacheService';

async function resolveCachedAudioUrl(cacheName: string, url: string): Promise<string | null> {
  try {
    if (typeof caches === 'undefined') return null;
    const cache = await caches.open(cacheName);
    const match = await cache.match(url);
    if (!match) return null;
    const blob = await match.blob();
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

async function maybeAutoCache(cacheName: string, url: string): Promise<void> {
  try {
    if (!isAutoCacheAudioEnabled() || typeof caches === 'undefined') return;
    const cache = await caches.open(cacheName);
    const existing = await cache.match(url);
    if (existing) return;
    const res = await fetch(url);
    if (res.ok) await cache.put(url, res.clone());
  } catch {
    // ignore offline cache failures
  }
}

type DrivingSource = 'playlist' | 'concerts' | 'ibtihalat';

interface DrivingTrack {
  id: string;
  titleAr: string;
  titleEn: string;
  artistAr: string;
  artistEn: string;
  url: string;
  duration: string;
  cacheName: string;
}

const DRIVING_COPY: Record<
  AppLocale,
  {
    title: string;
    subtitle: string;
    exit: string;
    myPlaylist: string;
    rareConcerts: string;
    ibtihalat: string;
    emptyPlaylist: string;
    sleepOff: string;
    sleepTimer: string;
    minSuffix: string;
    playing: string;
    paused: string;
    prev: string;
    next: string;
    autoPlayHint: string;
  }
> = {
  ar: {
    title: 'وضع السيارة والقيادة الآمنة',
    subtitle: 'أزرار كبيرة وواضحة للاستماع المتواصل دون تشتيت',
    exit: 'خروج',
    myPlaylist: 'قائمتي ★',
    rareConcerts: 'نوادر التلاوات',
    ibtihalat: 'الابتهالات والأدعية',
    emptyPlaylist: 'قائمتك فارغة حالياً — اضغط على النجمة ★ بجانب أي تلاوة أو ابتهال لإضافته هنا، أو اختر النوادر والابتهالات أعلاه.',
    sleepOff: 'مؤقّت النوم: إيقاف',
    sleepTimer: 'مؤقّت النوم',
    minSuffix: 'د',
    playing: 'يعمل الآن في الخلفية',
    paused: 'متوقف مؤقتاً',
    prev: 'السابق',
    next: 'التالي',
    autoPlayHint: 'ينتقل تلقائياً للمقطع التالي · يدعم بلوتوث السيارة وشاشة القفل',
  },
  en: {
    title: 'Safe Car & Driving Audio Mode',
    subtitle: 'Oversized, high-contrast controls for distraction-free listening',
    exit: 'Exit',
    myPlaylist: 'My Playlist ★',
    rareConcerts: 'Rare Concerts',
    ibtihalat: 'Ibtihalat & Duas',
    emptyPlaylist: 'Your playlist is empty — tap ★ on any recitation or Ibtihal to add it here, or switch to Rare Concerts or Ibtihalat above.',
    sleepOff: 'Sleep Timer: Off',
    sleepTimer: 'Sleep Timer',
    minSuffix: 'm',
    playing: 'Playing Continuously',
    paused: 'Paused',
    prev: 'Previous',
    next: 'Next',
    autoPlayHint: 'Auto-advances to next track · Supports Car Bluetooth & Lock Screen',
  },
  es: {
    title: 'Modo Coche y Conducción Segura',
    subtitle: 'Botones grandes y claros para escuchar sin distracciones',
    exit: 'Salir',
    myPlaylist: 'Mi Lista ★',
    rareConcerts: 'Recitaciones Raras',
    ibtihalat: 'Ibtihalat y Duas',
    emptyPlaylist: 'Tu lista está vacía — toca ★ en cualquier audio para añadirlo aquí, o elige Recitaciones Raras arriba.',
    sleepOff: 'Temporizador: Apagado',
    sleepTimer: 'Temporizador',
    minSuffix: 'm',
    playing: 'Reproducción continua',
    paused: 'En pausa',
    prev: 'Anterior',
    next: 'Siguiente',
    autoPlayHint: 'Avanza automáticamente · Compatible con Bluetooth y pantalla bloqueada',
  },
  fr: {
    title: 'Mode Voiture & Conduite Sûre',
    subtitle: 'Grands boutons contrastés pour une écoute sans distraction',
    exit: 'Quitter',
    myPlaylist: 'Ma Liste ★',
    rareConcerts: 'Concerts Rares',
    ibtihalat: 'Ibtihalat & Duas',
    emptyPlaylist: 'Votre liste est vide — appuyez sur ★ sur un audio pour l’ajouter ici.',
    sleepOff: 'Minuteur : Désactivé',
    sleepTimer: 'Minuteur',
    minSuffix: 'min',
    playing: 'Lecture continue',
    paused: 'En pause',
    prev: 'Précédent',
    next: 'Suivant',
    autoPlayHint: 'Enchaînement automatique · Bluetooth voiture pris en charge',
  },
  nl: {
    title: 'Veilige Auto- & Rijmodus',
    subtitle: 'Grote knoppen met hoog contrast voor luisteren zonder afleiding',
    exit: 'Sluiten',
    myPlaylist: 'Mijn Lijst ★',
    rareConcerts: 'Zeldzame Recitaties',
    ibtihalat: 'Ibtihalat & Dua',
    emptyPlaylist: 'Je afspeellijst is leeg — tik op ★ bij een opname om toe te voegen.',
    sleepOff: 'Slaaptimer: Uit',
    sleepTimer: 'Slaaptimer',
    minSuffix: 'm',
    playing: 'Speelt doorlopend',
    paused: 'Gepauzeerd',
    prev: 'Vorige',
    next: 'Volgende',
    autoPlayHint: 'Gaat automatisch door · Ondersteunt auto-Bluetooth',
  },
  de: {
    title: 'Sicherer Auto- & Fahrmodus',
    subtitle: 'Große, kontrastreiche Tasten für ablenkungsfreies Hören',
    exit: 'Beenden',
    myPlaylist: 'Meine Liste ★',
    rareConcerts: 'Seltene Konzerte',
    ibtihalat: 'Ibtihalat & Duas',
    emptyPlaylist: 'Deine Playlist ist leer — tippe auf ★, um Aufnahmen hinzuzufügen.',
    sleepOff: 'Schlaftimer: Aus',
    sleepTimer: 'Schlaftimer',
    minSuffix: 'Min',
    playing: 'Läuft fortlaufend',
    paused: 'Pausiert',
    prev: 'Zurück',
    next: 'Weiter',
    autoPlayHint: 'Automatischer Übergang · Auto-Bluetooth unterstützt',
  },
  tr: {
    title: 'Güvenli Araç & Sürüş Modu',
    subtitle: 'Dikkat dağıtmadan dinlemek için büyük, yüksek kontrastlı tuşlar',
    exit: 'Çıkış',
    myPlaylist: 'Listem ★',
    rareConcerts: 'Nadir Tilavetler',
    ibtihalat: 'İbtihal & Dualar',
    emptyPlaylist: 'Listeniz boş — eklemek için herhangi bir kayıtta ★ simgesine dokunun.',
    sleepOff: 'Uyku Zamanlayıcı: Kapalı',
    sleepTimer: 'Uyku Zamanlayıcı',
    minSuffix: 'dk',
    playing: 'Kesintisiz Çalıyor',
    paused: 'Duraklatıldı',
    prev: 'Önceki',
    next: 'Sonraki',
    autoPlayHint: 'Otomatik sıradaki kayda geçer · Araç Bluetooth uyumlu',
  },
  id: {
    title: 'Mode Mobil & Berkendara Aman',
    subtitle: 'Tombol besar kontras tinggi untuk mendengarkan tanpa gangguan',
    exit: 'Keluar',
    myPlaylist: 'Daftar Saya ★',
    rareConcerts: 'Tilawah Langka',
    ibtihalat: 'Ibtihal & Doa',
    emptyPlaylist: 'Daftar putar kosong — ketuk ★ pada audio mana saja untuk menambahkan.',
    sleepOff: 'Timer Tidur: Mati',
    sleepTimer: 'Timer Tidur',
    minSuffix: 'mnt',
    playing: 'Memutar Berkelanjutan',
    paused: 'Dijeda',
    prev: 'Sebelumnya',
    next: 'Berikutnya',
    autoPlayHint: 'Lanjut otomatis · Mendukung Bluetooth mobil & layar kunci',
  },
  it: {
    title: 'Modalità Auto & Guida Sicura',
    subtitle: 'Pulsanti grandi ad alto contrasto per ascoltare senza distrazioni',
    exit: 'Esci',
    myPlaylist: 'La Mia Lista ★',
    rareConcerts: 'Recitazioni Rare',
    ibtihalat: 'Ibtihalat & Dua',
    emptyPlaylist: 'La tua playlist è vuota — tocca ★ su qualsiasi audio per aggiungerlo.',
    sleepOff: 'Timer Sonno: Off',
    sleepTimer: 'Timer Sonno',
    minSuffix: 'min',
    playing: 'Riproduzione continua',
    paused: 'In pausa',
    prev: 'Precedente',
    next: 'Successivo',
    autoPlayHint: 'Avanzamento automatico · Supporta Bluetooth auto',
  },
};

interface DrivingAudioModeModalProps {
  open: boolean;
  initialSource?: DrivingSource;
  onClose: () => void;
}

const SLEEP_OPTIONS = [0, 15, 30, 60] as const;

export const DrivingAudioModeModal: React.FC<DrivingAudioModeModalProps> = ({
  open,
  initialSource = 'concerts',
  onClose,
}) => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const copy = DRIVING_COPY[locale] || DRIVING_COPY.en;

  const [source, setSource] = useState<DrivingSource>(initialSource);
  const [playlistItems, setPlaylistItems] = useState<CustomPlaylistItem[]>(() =>
    loadAudioPlaylist()
  );
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sleepIdx, setSleepIdx] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sleepTimerRef = useRef<number | null>(null);
  const modalScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(open);
  useContainedScroll(modalScrollRef, open);

  useEffect(() => {
    if (open) {
      const latest = loadAudioPlaylist();
      setPlaylistItems(latest);
      if (initialSource === 'playlist' && latest.length === 0) {
        setSource('concerts');
      } else {
        setSource(initialSource);
      }
      setTrackIndex(0);
    }
  }, [open, initialSource]);

  const tracks: DrivingTrack[] = useMemo(() => {
    if (source === 'playlist') {
      return playlistItems.map((p) => ({
        id: p.id,
        titleAr: p.titleAr,
        titleEn: p.titleEn,
        artistAr: p.artistAr,
        artistEn: p.artistEn,
        url: p.url,
        duration: p.duration,
        cacheName: p.kind === 'rare_concert' ? 'zahed-rare-concerts-v1' : 'zahed-ibtihalat-v1',
      }));
    }
    if (source === 'concerts') {
      return RARE_CONCERT_TRACKS.map((c) => ({
        id: c.id,
        titleAr: c.titleAr,
        titleEn: c.titleEn,
        artistAr: c.masterAr,
        artistEn: c.masterEn,
        url: getRareConcertStreamUrl(c),
        duration: c.duration,
        cacheName: 'zahed-rare-concerts-v1',
      }));
    }
    return IBTIHALAT_TRACKS.map((t) => ({
      id: t.id,
      titleAr: t.titleAr,
      titleEn: t.titleEn,
      artistAr: t.munshidAr,
      artistEn: t.munshidEn,
      url: getIbtihalStreamUrl(t),
      duration: t.duration,
      cacheName: 'zahed-ibtihalat-v1',
    }));
  }, [source, playlistItems]);

  const activeTrack = tracks[trackIndex] || tracks[0] || null;

  useEffect(() => {
    if (sleepTimerRef.current) {
      window.clearTimeout(sleepTimerRef.current);
      sleepTimerRef.current = null;
    }
    const mins = SLEEP_OPTIONS[sleepIdx];
    if (mins > 0 && isPlaying) {
      sleepTimerRef.current = window.setTimeout(() => {
        audioRef.current?.pause();
        setIsPlaying(false);
        setSleepIdx(0);
      }, mins * 60_000);
    }
    return () => {
      if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
    };
  }, [sleepIdx, isPlaying]);

  const playIndex = async (idx: number) => {
    if (!tracks.length) return;
    const safeIdx = ((idx % tracks.length) + tracks.length) % tracks.length;
    setTrackIndex(safeIdx);
    const target = tracks[safeIdx];
    const audio = audioRef.current;
    if (!audio || !target) return;
    const cached = await resolveCachedAudioUrl(target.cacheName, target.url);
    audio.src = cached || target.url;
    try {
      await audio.play();
      setIsPlaying(true);
      void maybeAutoCache(target.cacheName, target.url);
      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: isAr ? target.titleAr : target.titleEn,
          artist: isAr ? target.artistAr : target.artistEn,
          album: isAr ? 'الزاهد — وضع القيادة' : 'Al-Zahid Driving Mode',
        });
      }
    } catch {
      setIsPlaying(false);
    }
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !activeTrack) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else if (audio.src && audio.currentTime > 0) {
      void audio.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      void playIndex(trackIndex);
    }
  };

  useEffect(() => {
    if (!open && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [open]);

  if (!open) return null;

  const sleepMinutes = SLEEP_OPTIONS[sleepIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      className="fixed inset-0 z-50 bg-[#06141a] text-[#f4efe4] flex flex-col overflow-hidden select-none"
    >
      <audio
        ref={audioRef}
        onEnded={() => void playIndex(trackIndex + 1)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      {/* Top Driving Bar — Pinned */}
      <div className="shrink-0 px-4 sm:px-6 pt-4 sm:pt-6 pb-3 border-b border-white/10">
        <div className="max-w-2xl w-full mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-11 h-11 rounded-2xl bg-[#c6a15b] text-[#06141a] inline-flex items-center justify-center shrink-0">
              <Car className="w-6 h-6" />
            </span>
            <div className="min-w-0">
              <h2 className="font-editorial text-lg sm:text-xl font-bold break-words leading-snug">
                {copy.title}
              </h2>
              <p className="text-xs text-[#d8c6a5]/80 break-words leading-snug">{copy.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              audioRef.current?.pause();
              setIsPlaying(false);
              onClose();
            }}
            className="min-h-[48px] px-4 rounded-2xl bg-white/12 hover:bg-white/20 border border-white/20 text-sm font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
            <span>{copy.exit}</span>
          </button>
        </div>
      </div>

      {/* Scrollable Driving Body */}
      <div
        ref={modalScrollRef}
        className="flex-1 min-h-0 overflow-y-auto zahed-scroll-contain px-4 sm:px-6 pb-4 sm:pb-6 flex flex-col justify-between"
      >
      {/* Big Source Switcher (3 Huge Touch Buttons) */}
      <div className="max-w-2xl w-full mx-auto grid grid-cols-3 gap-2.5 my-4">
        {(
          [
            { id: 'playlist', label: copy.myPlaylist, icon: Heart },
            { id: 'concerts', label: copy.rareConcerts, icon: Radio },
            { id: 'ibtihalat', label: copy.ibtihalat, icon: Music },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = source === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setSource(tab.id);
                setTrackIndex(0);
                audioRef.current?.pause();
                setIsPlaying(false);
              }}
              className={`min-h-[56px] px-2.5 py-2.5 rounded-2xl border text-xs sm:text-sm font-bold flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
                active
                  ? 'bg-[#c6a15b] text-[#06141a] border-[#c6a15b]'
                  : 'bg-white/8 text-white/90 border-white/15 hover:bg-white/15'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="leading-tight text-center">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Center Oversized Now-Playing Stage */}
      <div className="max-w-2xl w-full mx-auto flex-1 flex flex-col justify-center items-center text-center space-y-6 py-4">
        {activeTrack ? (
          <>
            <div className="space-y-2.5 px-2">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#c6a15b]">
                <Volume2 className="w-4 h-4" />
                <span>{isPlaying ? copy.playing : copy.paused}</span>
                <span>·</span>
                <span className="tabular-nums">
                  {trackIndex + 1} / {tracks.length}
                </span>
              </div>
              <h3 className="font-editorial text-2xl sm:text-4xl font-bold leading-snug text-white">
                {isAr ? activeTrack.titleAr : activeTrack.titleEn}
              </h3>
              <p className="text-base sm:text-xl font-semibold text-[#d8c6a5]">
                {isAr ? activeTrack.artistAr : activeTrack.artistEn} · {activeTrack.duration}
              </p>
            </div>

            {/* HUGE Car-Safe Transport Buttons */}
            <div className="w-full grid grid-cols-3 gap-3 sm:gap-5 items-center pt-2">
              <button
                type="button"
                onClick={() => void playIndex(trackIndex - 1)}
                aria-label={copy.prev}
                className="h-20 sm:h-24 rounded-3xl bg-white/10 hover:bg-white/20 border-2 border-white/20 flex flex-col items-center justify-center gap-1 cursor-pointer active:scale-95 transition-transform"
              >
                <SkipBack className="w-8 h-8 sm:w-9 sm:h-9" />
                <span className="text-xs font-bold">{copy.prev}</span>
              </button>

              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? copy.paused : copy.playing}
                className="h-24 sm:h-28 rounded-3xl bg-[#c6a15b] text-[#06141a] shadow-2xl flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              >
                {isPlaying ? (
                  <Pause className="w-12 h-12 fill-current" />
                ) : (
                  <Play className="w-12 h-12 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={() => void playIndex(trackIndex + 1)}
                aria-label={copy.next}
                className="h-20 sm:h-24 rounded-3xl bg-white/10 hover:bg-white/20 border-2 border-white/20 flex flex-col items-center justify-center gap-1 cursor-pointer active:scale-95 transition-transform"
              >
                <SkipForward className="w-8 h-8 sm:w-9 sm:h-9" />
                <span className="text-xs font-bold">{copy.next}</span>
              </button>
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-white/15 bg-white/8 p-6 max-w-md space-y-3">
            <Heart className="w-10 h-10 text-[#c6a15b] mx-auto" />
            <p className="text-sm sm:text-base leading-relaxed text-[#f4efe4]/90">
              {copy.emptyPlaylist}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Sleep Timer & Bluetooth Hint */}
      <div className="max-w-2xl w-full mx-auto space-y-3 pt-2">
        <button
          type="button"
          onClick={() => setSleepIdx((i) => (i + 1) % SLEEP_OPTIONS.length)}
          className={`w-full min-h-[54px] px-4 rounded-2xl border text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 cursor-pointer ${
            sleepMinutes > 0
              ? 'bg-[#c6a15b]/20 border-[#c6a15b] text-[#c6a15b]'
              : 'bg-white/8 border-white/15 text-white/90 hover:bg-white/15'
          }`}
        >
          <Moon className="w-5 h-5" />
          <span>
            {sleepMinutes > 0
              ? `${copy.sleepTimer}: ${sleepMinutes} ${copy.minSuffix}`
              : copy.sleepOff}
          </span>
        </button>

        <p className="text-center text-xs text-white/60">{copy.autoPlayHint}</p>
      </div>
      </div>
    </div>
  );
};
