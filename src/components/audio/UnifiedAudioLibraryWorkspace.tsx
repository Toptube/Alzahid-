import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Headphones,
  Heart,
  Loader2,
  Pause,
  Play,
  Scale,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import type { AppRoute } from '../../types/zahed';
import {
  KITAB_AL_UMM_CHAPTERS,
  KITAB_AL_UMM_VOLUMES,
} from '../../data/kitabAlUmmData';
import {
  GHAZALI_COMPLETE_CHAPTERS,
  GHAZALI_COMPLETE_VOLUMES,
} from '../../data/ghazaliCompleteEncyclopediaData';
import { WOMAN_STATUS_MANIFESTO_CHAPTERS } from '../../data/womanStatusManifestoData';
import { MOTHER_DUAS, MOTHER_STUDIES } from '../../data/motherEncyclopediaData';
import { SHAARAWI_DUAS } from '../../data/shaarawiDuasData';
import { pickLoc8 } from '../../data/scholarsHelpers';
import { formatDigits } from '../../lib/arabicDigits';
import {
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
  type OfflineSpeechSnapshot,
  type SpeechSegment,
} from '../../lib/offlineSpeechService';

type AudioLibraryCategory =
  | 'all'
  | 'kitab-al-umm'
  | 'ghazali-ihya-fiqh'
  | 'woman-status'
  | 'mother-birr'
  | 'shaarawi-duas';

interface UnifiedAudioTrack {
  id: string;
  category: Exclude<AudioLibraryCategory, 'all'>;
  titleAr: string;
  titleEn: string;
  titleLocalized?: string;
  subtitleAr: string;
  subtitleEn: string;
  subtitleLocalized?: string;
  badgeAr: string;
  badgeEn: string;
  speechTextAr: string;
  speechTextEn: string;
  segmentsAr?: SpeechSegment[];
  humanAudioUrls?: string[];
  voiceStyle?: 'scholar' | 'dua' | 'hadith';
  openRoute: AppRoute;
  keywords: string[];
}

interface UnifiedAudioUiCopy {
  heading: string;
  subheading: string;
  searchPlaceholder: string;
  catAll: string;
  catUmm: string;
  catGhazali: string;
  catWoman: string;
  catMother: string;
  catShaarawi: string;
  tracksWord: string;
  openChapter: string;
  stopPlaying: string;
  nowPlaying: string;
  quickGatewaysTitle: string;
  signsGatewayTitle: string;
  signsGatewayDesc: string;
  scholarsGatewayTitle: string;
  scholarsGatewayDesc: string;
  noResults: string;
  resetSearch: string;
}

const UNIFIED_AUDIO_UI_9: Record<AppLocale, UnifiedAudioUiCopy> = {
  ar: {
    heading: 'المكتبة الصوتية الموحّدة — الموسوعات والكتب المسموعة والأدعية',
    subheading:
      'استمع مباشرةً إلى مجلدات «كتاب الأم» للإمام الشافعي، و«إحياء علوم الدين والبسيط والوسيط والوجيز» للإمام الغزالي، وموسوعتي «مكانة المرأة» و«مكانة الأم»، وأدعية الإمام الشعراوي بالصوت الأصلي — بنظام الصوت الواحد المنفرد وإيقاف تلقائي عند المغادرة.',
    searchPlaceholder: 'ابحث عن كتاب، باب، مجلد، أو دعاء مسموع...',
    catAll: 'الكل',
    catUmm: 'كتاب الأم (الشافعي)',
    catGhazali: 'الإحياء والفقه الشافعي (الغزالي)',
    catWoman: 'مكانة المرأة في الإسلام',
    catMother: 'مكانة الأم وبرّ الوالدين',
    catShaarawi: 'أدعية الشيخ الشعراوي',
    tracksWord: 'مادة صوتية',
    openChapter: 'افتح النص الكامل',
    stopPlaying: 'إيقاف الصوت',
    nowPlaying: 'يُذاع الآن',
    quickGatewaysTitle: 'بوابات صوتية متخصصة مرتبطة',
    signsGatewayTitle: 'موسوعة علامات يوم القيامة (بالصوت الأصلي والتفريغ)',
    signsGatewayDesc: 'دروس الشعراوي ومحمد حسان وعمر عبد الكافي كاملة بالصوت والنص.',
    scholarsGatewayTitle: 'مكتبة كبار العلماء والأئمة (١٩ موسوعة مسموعة)',
    scholarsGatewayDesc: 'تصفّح الإمام الشافعي والغزالي والنووي وشيخ الأزهر والشعراوي وغيرهم.',
    noResults: 'لا توجد مواد صوتية مطابقة لبحثك.',
    resetSearch: 'عرض كل المكتبة الصوتية',
  },
  en: {
    heading: 'Unified Audio Library — Scholarly Audiobooks, Encyclopedias & Duas',
    subheading:
      'Listen directly to Imam al-Shafi‘i’s Kitab al-Umm, Imam al-Ghazali’s Ihya’ Ulum al-Din & Al-Basit/Al-Wasit/Al-Wajiz, Status of Women, Status of Mothers, and Sheikh Al-Shaarawi’s original voice supplications — with strict single-audio playback & automatic stop-on-leave.',
    searchPlaceholder: 'Search audiobooks, volumes, chapters, or duas...',
    catAll: 'All',
    catUmm: 'Kitab al-Umm (al-Shafi‘i)',
    catGhazali: 'Ihya’ & Fiqh (al-Ghazali)',
    catWoman: 'Status of Women',
    catMother: 'Status of Mothers',
    catShaarawi: 'Sh. Al-Shaarawi Duas',
    tracksWord: 'audio tracks',
    openChapter: 'Read Full Text',
    stopPlaying: 'Stop Audio',
    nowPlaying: 'Now Playing',
    quickGatewaysTitle: 'Connected Specialized Audio Libraries',
    signsGatewayTitle: 'Signs of the Hour Audio & Transcript Library',
    signsGatewayDesc: 'Original recorded lectures by Al-Shaarawi, Hassan & Abdelkafy with transcripts.',
    scholarsGatewayTitle: 'Grand Scholars’ Library (19 Audio Encyclopedias)',
    scholarsGatewayDesc: 'Explore Imam al-Shafi‘i, al-Ghazali, al-Nawawi, Grand Imam Al-Tayeb & more.',
    noResults: 'No matching audio tracks found.',
    resetSearch: 'Show All Audio Tracks',
  },
  es: {
    heading: 'Biblioteca de Audio Unificada — Audiolibros, Enciclopedias y Duas',
    subheading:
      'Escucha Kitab al-Umm del Imam al-Shafi‘i, Ihya’ Ulum al-Din y Al-Basit/Al-Wasit/Al-Wajiz de al-Ghazali, Estatus de la Mujer y de la Madre, y súplicas de Al-Shaarawi.',
    searchPlaceholder: 'Buscar capítulos, libros o súplicas...',
    catAll: 'Todo',
    catUmm: 'Kitab al-Umm (al-Shafi‘i)',
    catGhazali: 'Ihya’ y Fiqh (al-Ghazali)',
    catWoman: 'Estatus de la Mujer',
    catMother: 'Estatus de la Madre',
    catShaarawi: 'Súplicas de Al-Shaarawi',
    tracksWord: 'pistas de audio',
    openChapter: 'Abrir Texto',
    stopPlaying: 'Detener Audio',
    nowPlaying: 'Reproduciendo',
    quickGatewaysTitle: 'Bibliotecas de Audio Conectadas',
    signsGatewayTitle: 'Señales del Día del Juicio (Audio y Transcripción)',
    signsGatewayDesc: 'Lecciones originales de Al-Shaarawi, Hassan y Abdelkafy.',
    scholarsGatewayTitle: 'Grandes Sabios (19 Enciclopedias en Audio)',
    scholarsGatewayDesc: 'Explora al Imam al-Shafi‘i, al-Ghazali, al-Nawawi y más.',
    noResults: 'No se encontraron pistas.',
    resetSearch: 'Mostrar todo',
  },
  fr: {
    heading: 'Bibliothèque Audio Unifiée — Livres Audio, Encyclopédies & Invocations',
    subheading:
      'Écoutez Kitâb al-Umm d’al-Châfi‘î, Ihyâ’ ‘Ulûm al-Dîn et Al-Basît/Al-Wasît/Al-Wajîz d’al-Ghazâlî, Statut de la Femme, Statut de la Mère et les invocations d’Al-Shaarawi.',
    searchPlaceholder: 'Rechercher livres audio, chapitres ou invocations...',
    catAll: 'Tout',
    catUmm: 'Kitâb al-Umm (al-Châfi‘î)',
    catGhazali: 'Ihyâ’ & Fiqh (al-Ghazâlî)',
    catWoman: 'Statut de la Femme',
    catMother: 'Statut de la Mère',
    catShaarawi: 'Invocations Al-Shaarawi',
    tracksWord: 'pistes audio',
    openChapter: 'Lire le Texte',
    stopPlaying: 'Arrêter l’audio',
    nowPlaying: 'En cours',
    quickGatewaysTitle: 'Bibliothèques Audio Spécialisées',
    signsGatewayTitle: 'Signes de l’Heure (Audio & Transcriptions)',
    signsGatewayDesc: 'Cours originaux d’Al-Shaarawi, Hassan et Abdelkafy.',
    scholarsGatewayTitle: 'Grands Savants (19 Encyclopédies Audio)',
    scholarsGatewayDesc: 'Découvrez l’Imam al-Châfi‘î, al-Ghazâlî, al-Nawawî et plus.',
    noResults: 'Aucune piste correspondante.',
    resetSearch: 'Tout afficher',
  },
  nl: {
    heading: 'Geünificeerde Audiobibliotheek — Luisterboeken, Encyclopedieën & Smeekbeden',
    subheading:
      'Luister direct naar Kitab al-Umm van al-Shafi‘i, Ihya’ & Fiqh van al-Ghazali, Status van de Vrouw, Status van de Moeder en smeekbeden van Al-Shaarawi.',
    searchPlaceholder: 'Zoek luisterboeken, hoofdstukken of dua’s...',
    catAll: 'Alles',
    catUmm: 'Kitab al-Umm (al-Shafi‘i)',
    catGhazali: 'Ihya’ & Fiqh (al-Ghazali)',
    catWoman: 'Status van de Vrouw',
    catMother: 'Status van de Moeder',
    catShaarawi: 'Al-Shaarawi Smeekbeden',
    tracksWord: 'audiotracks',
    openChapter: 'Lees Tekst',
    stopPlaying: 'Stop Audio',
    nowPlaying: 'Nu aan het spelen',
    quickGatewaysTitle: 'Gekoppelde Audiobibliotheken',
    signsGatewayTitle: 'Tekenen van het Uur (Audio & Transcript)',
    signsGatewayDesc: 'Originele lezingen van Al-Shaarawi, Hassan & Abdelkafy.',
    scholarsGatewayTitle: 'Grote Geleerden (19 Audio-Encyclopedieën)',
    scholarsGatewayDesc: 'Ontdek Imam al-Shafi‘i, al-Ghazali, al-Nawawi en meer.',
    noResults: 'Geen audiotracks gevonden.',
    resetSearch: 'Toon alles',
  },
  de: {
    heading: 'Einheitliche Audiobibliothek — Hörbücher, Enzyklopädien & Bittgebete',
    subheading:
      'Hören Sie Kitab al-Umm von al-Schafi‘i, Ihya’ & Fiqh von al-Ghazali, Stellung der Frau, Stellung der Mutter sowie Original-Bittgebete von Al-Shaarawi.',
    searchPlaceholder: 'Hörbücher, Kapitel oder Bittgebete suchen...',
    catAll: 'Alle',
    catUmm: 'Kitab al-Umm (al-Schafi‘i)',
    catGhazali: 'Ihya’ & Fiqh (al-Ghazali)',
    catWoman: 'Stellung der Frau',
    catMother: 'Stellung der Mutter',
    catShaarawi: 'Al-Shaarawi Bittgebete',
    tracksWord: 'Audiobeiträge',
    openChapter: 'Text öffnen',
    stopPlaying: 'Audio stoppen',
    nowPlaying: 'Läuft gerade',
    quickGatewaysTitle: 'Verbundene Audiobibliotheken',
    signsGatewayTitle: 'Zeichen der Stunde (Audio & Transkript)',
    signsGatewayDesc: 'Originalvorträge von Al-Shaarawi, Hassan & Abdelkafy.',
    scholarsGatewayTitle: 'Große Gelehrte (19 Audio-Enzyklopädien)',
    scholarsGatewayDesc: 'Imam al-Schafi‘i, al-Ghazali, al-Nawawi und mehr.',
    noResults: 'Keine Audiobeiträge gefunden.',
    resetSearch: 'Alle anzeigen',
  },
  tr: {
    heading: 'Birleşik Sesli Kütüphane — Sesli Kitaplar, Ansiklopediler ve Dualar',
    subheading:
      'İmam Şâfiî’nin Kitâbü’l-Ümm’ünü, İmam Gazzâlî’nin İhyâ ve el-Basît/el-Vasît/el-Vecîz eserlerini, Kadın ve Anne Makamı külliyatlarını ve Şa‘râvî dualarını dinleyin.',
    searchPlaceholder: 'Sesli kitap, bölüm veya dua ara...',
    catAll: 'Tümü',
    catUmm: 'Kitâbü’l-Ümm (Şâfiî)',
    catGhazali: 'İhyâ ve Fıkıh (Gazzâlî)',
    catWoman: 'İslam’da Kadının Değeri',
    catMother: 'Anne Hakkı ve İyilik',
    catShaarawi: 'Şeyh Şa‘râvî Duaları',
    tracksWord: 'sesli kayıt',
    openChapter: 'Metni Aç',
    stopPlaying: 'Sesi Durdur',
    nowPlaying: 'Çalınıyor',
    quickGatewaysTitle: 'Bağlantılı Sesli Kütüphaneler',
    signsGatewayTitle: 'Kıyamet Alametleri (Sesli ve Yazılı)',
    signsGatewayDesc: 'Şa‘râvî, Muhammed Hassan ve Ömer Abdülkâfî dersleri.',
    scholarsGatewayTitle: 'Büyük Âlimler (19 Sesli Külliyat)',
    scholarsGatewayDesc: 'İmam Şâfiî, Gazzâlî, Nevevî ve Ezher âlimleri.',
    noResults: 'Eşleşen sesli kayıt bulunamadı.',
    resetSearch: 'Tümünü Göster',
  },
  id: {
    heading: 'Perpustakaan Audio Terpadu — Buku Audio, Ensiklopedia & Doa',
    subheading:
      'Dengarkan Kitab Al-Umm Imam Asy-Syafi‘i, Ihya’ Ulumuddin & Al-Basith/Al-Wasith/Al-Wajiz Imam Al-Ghazali, Kedudukan Wanita & Ibu, serta doa Syekh Asy-Sya’rawi.',
    searchPlaceholder: 'Cari buku audio, bab, atau doa...',
    catAll: 'Semua',
    catUmm: 'Kitab Al-Umm (Asy-Syafi‘i)',
    catGhazali: 'Ihya’ & Fikih (Al-Ghazali)',
    catWoman: 'Kedudukan Wanita',
    catMother: 'Kedudukan Ibu & Birrul Walidain',
    catShaarawi: 'Doa Syekh Asy-Sya’rawi',
    tracksWord: 'rekaman audio',
    openChapter: 'Buka Teks',
    stopPlaying: 'Hentikan Audio',
    nowPlaying: 'Sedang Diputar',
    quickGatewaysTitle: 'Perpustakaan Audio Terkait',
    signsGatewayTitle: 'Tanda-Tanda Hari Kiamat (Audio & Transkrip)',
    signsGatewayDesc: 'Kajian asli Asy-Sya’rawi, Muhammad Hassan & Umar Abdul Kafi.',
    scholarsGatewayTitle: 'Ulama Besar (19 Ensiklopedia Audio)',
    scholarsGatewayDesc: 'Jelajahi Imam Asy-Syafi‘i, Al-Ghazali, An-Nawawi & lainnya.',
    noResults: 'Tidak ada rekaman yang cocok.',
    resetSearch: 'Tampilkan Semua',
  },
  it: {
    heading: 'Biblioteca Audio Unificata — Audiolibri, Enciclopedie e Invocazioni',
    subheading:
      'Ascolta Kitab al-Umm dell’Imam al-Shafi‘i, Ihya’ Ulum al-Din e Al-Basit/Al-Wasit/Al-Wajiz di al-Ghazali, Status della Donna e della Madre e le invocazioni di Al-Shaarawi.',
    searchPlaceholder: 'Cerca audiolibri, capitoli o invocazioni...',
    catAll: 'Tutto',
    catUmm: 'Kitab al-Umm (al-Shafi‘i)',
    catGhazali: 'Ihya’ e Fiqh (al-Ghazali)',
    catWoman: 'Status della Donna',
    catMother: 'Status della Madre',
    catShaarawi: 'Invocazioni Al-Shaarawi',
    tracksWord: 'tracce audio',
    openChapter: 'Apri Testo',
    stopPlaying: 'Ferma Audio',
    nowPlaying: 'In riproduzione',
    quickGatewaysTitle: 'Biblioteche Audio Collegate',
    signsGatewayTitle: 'Segni dell’Ora (Audio e Trascrizioni)',
    signsGatewayDesc: 'Lezioni originali di Al-Shaarawi, Hassan e Abdelkafy.',
    scholarsGatewayTitle: 'Grandi Sapienti (19 Enciclopedie Audio)',
    scholarsGatewayDesc: 'Esplora Imam al-Shafi‘i, al-Ghazali, al-Nawawi e altri.',
    noResults: 'Nessuna traccia trovata.',
    resetSearch: 'Mostra tutto',
  },
};

export const UnifiedAudioLibraryWorkspace: React.FC = () => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = UNIFIED_AUDIO_UI_9[locale] || UNIFIED_AUDIO_UI_9.ar;

  const [category, setCategory] = useState<AudioLibraryCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [speechSnap, setSpeechSnap] = useState<OfflineSpeechSnapshot>({
    speakingId: null,
    loading: false,
    speed: 'normal',
    supported: true,
    sleepTimerMode: 'off',
    sleepRemainingSec: null,
  });

  // Subscribe to global single-audio state + strict Stop-On-Leave on unmount
  useEffect(() => {
    const unsub = subscribeOfflineSpeech(setSpeechSnap);
    return () => {
      unsub();
      stopOfflineSpeech();
    };
  }, []);

  const allTracks: UnifiedAudioTrack[] = useMemo(() => {
    const list: UnifiedAudioTrack[] = [];

    // 1. Kitab al-Umm (24 chapters across 8 volumes)
    const ummVolMap = new Map(KITAB_AL_UMM_VOLUMES.map((v) => [v.id, v]));
    for (const ch of KITAB_AL_UMM_CHAPTERS) {
      const vol = ummVolMap.get(ch.volumeId);
      const segmentsAr: SpeechSegment[] = [
        {
          kind: 'tts',
          lang: 'ar',
          style: 'scholar',
          text: `كتاب الأم للإمام الشافعي. ${ch.title.ar}. ${ch.subtitle.ar}.`,
        },
        ...ch.quranEvidence.slice(0, 1).flatMap((q): SpeechSegment[] => [
          { kind: 'tts', lang: 'ar', style: 'scholar', text: `قال الله تعالى في ${q.surahNameAr}:` },
          { kind: 'quran', ref: { surah: q.surah, fromAyah: q.ayah, toAyah: q.endAyah } },
        ]),
        {
          kind: 'tts',
          lang: 'ar',
          style: 'scholar',
          text: ch.sections.map((s) => `${s.headingAr}. ${s.bodyAr}`).join(' '),
        },
      ];
      list.push({
        id: `ua_umm_${ch.id}`,
        category: 'kitab-al-umm',
        titleAr: ch.title.ar,
        titleEn: ch.title.en,
        titleLocalized: pickLoc8(ch.title, locale),
        subtitleAr: ch.subtitle.ar,
        subtitleEn: ch.subtitle.en,
        subtitleLocalized: pickLoc8(ch.subtitle, locale),
        badgeAr: `كتاب الأم · مجلد ${formatDigits(vol?.number || 1, true)}`,
        badgeEn: `Kitab al-Umm · Vol. ${vol?.number || 1}`,
        speechTextAr: `${ch.title.ar}. ${ch.subtitle.ar}. ${ch.sections.map((s) => s.bodyAr).join(' ')}`,
        speechTextEn: `${ch.title.en}. ${ch.subtitle.en}. ${ch.sections.map((s) => s.bodyEn).join(' ')}`,
        segmentsAr,
        voiceStyle: 'scholar',
        openRoute: { view: 'encyclopedia', slug: 'fiqh', branchId: ch.id },
        keywords: ch.keywords,
      });
    }

    // 2. Imam al-Ghazali: Ihya' Ulum al-Din + Al-Basit / Al-Wasit / Al-Wajiz (24 chapters across 8 volumes)
    const ghazaliVolMap = new Map(GHAZALI_COMPLETE_VOLUMES.map((v) => [v.id, v]));
    for (const ch of GHAZALI_COMPLETE_CHAPTERS) {
      const vol = ghazaliVolMap.get(ch.volumeId);
      const isIhya = vol?.wingId === 'ihya';
      const segmentsAr: SpeechSegment[] = [
        {
          kind: 'tts',
          lang: 'ar',
          style: 'scholar',
          text: `${isIhya ? 'إحياء علوم الدين' : 'الفقه الشافعي البسيط والوسيط والوجيز'} للإمام الغزالي. ${ch.title.ar}. ${ch.subtitle.ar}.`,
        },
        ...ch.quranEvidence.slice(0, 1).flatMap((q): SpeechSegment[] => [
          { kind: 'tts', lang: 'ar', style: 'scholar', text: `قال الله تعالى في ${q.surahNameAr}:` },
          { kind: 'quran', ref: { surah: q.surah, fromAyah: q.ayah, toAyah: q.endAyah } },
        ]),
        {
          kind: 'tts',
          lang: 'ar',
          style: 'scholar',
          text: ch.sections.map((s) => `${s.headingAr}. ${s.bodyAr}`).join(' '),
        },
      ];
      list.push({
        id: `ua_ghazali_${ch.id}`,
        category: 'ghazali-ihya-fiqh',
        titleAr: ch.title.ar,
        titleEn: ch.title.en,
        titleLocalized: pickLoc8(ch.title, locale),
        subtitleAr: ch.subtitle.ar,
        subtitleEn: ch.subtitle.en,
        subtitleLocalized: pickLoc8(ch.subtitle, locale),
        badgeAr: isIhya
          ? `إحياء علوم الدين · مجلد ${formatDigits(vol?.number || 1, true)}`
          : `البسيط والوسيط والوجيز · مجلد ${formatDigits(vol?.number || 5, true)}`,
        badgeEn: isIhya
          ? `Ihya’ Ulum al-Din · Vol. ${vol?.number || 1}`
          : `Basit/Wasit/Wajiz · Vol. ${vol?.number || 5}`,
        speechTextAr: `${ch.title.ar}. ${ch.subtitle.ar}. ${ch.sections.map((s) => s.bodyAr).join(' ')}`,
        speechTextEn: `${ch.title.en}. ${ch.subtitle.en}. ${ch.sections.map((s) => s.bodyEn).join(' ')}`,
        segmentsAr,
        voiceStyle: 'scholar',
        openRoute: { view: 'encyclopedia', slug: 'fiqh', branchId: ch.id },
        keywords: ch.keywords,
      });
    }

    // 3. Status of Women in Islam (8 foundational chapters)
    for (const ch of WOMAN_STATUS_MANIFESTO_CHAPTERS) {
      list.push({
        id: `ua_woman_${ch.id}`,
        category: 'woman-status',
        titleAr: ch.titleAr,
        titleEn: ch.titleEn,
        subtitleAr: ch.subtitleAr,
        subtitleEn: ch.subtitleEn,
        badgeAr: `مكانة المرأة · فصل ${ch.indexNum}`,
        badgeEn: `Status of Women · Ch. ${ch.indexNum}`,
        speechTextAr: `${ch.titleAr}. ${ch.subtitleAr}. ${ch.paragraphsAr.join(' ')}`,
        speechTextEn: `${ch.titleEn}. ${ch.subtitleEn}. ${ch.paragraphsEn.join(' ')}`,
        voiceStyle: 'scholar',
        openRoute: { view: 'encyclopedia', slug: 'woman', branchId: `manifesto:${ch.id}` },
        keywords: ch.keywords,
      });
    }

    // 4. Status of Mothers & Filial Piety (14 studies + 12 duas)
    for (const st of MOTHER_STUDIES) {
      list.push({
        id: `ua_mother_st_${st.id}`,
        category: 'mother-birr',
        titleAr: st.titleAr,
        titleEn: st.titleEn,
        subtitleAr: st.subtitleAr,
        subtitleEn: st.subtitleEn,
        badgeAr: 'مكانة الأم · دراسة',
        badgeEn: 'Status of Mothers · Study',
        speechTextAr: `${st.titleAr}. ${st.subtitleAr}. ${st.sections.map((s) => `${s.headingAr}. ${s.bodyAr}`).join(' ')}`,
        speechTextEn: `${st.titleEn}. ${st.subtitleEn}. ${st.sections.map((s) => `${s.headingEn}. ${s.bodyEn}`).join(' ')}`,
        voiceStyle: 'scholar',
        openRoute: { view: 'encyclopedia', slug: 'mother', branchId: st.id },
        keywords: st.keywords,
      });
    }
    for (const dua of MOTHER_DUAS) {
      list.push({
        id: `ua_mother_dua_${dua.id}`,
        category: 'mother-birr',
        titleAr: dua.titleAr,
        titleEn: dua.titleEn,
        subtitleAr: dua.textAr,
        subtitleEn: dua.textEn,
        badgeAr: 'دعاء للأم',
        badgeEn: 'Dua for Mother',
        speechTextAr: `${dua.titleAr}. ${dua.textAr}`,
        speechTextEn: `${dua.titleEn}. ${dua.textEn}`,
        voiceStyle: 'dua',
        openRoute: { view: 'encyclopedia', slug: 'mother', branchId: 'mother-duas' },
        keywords: ['الأم', 'دعاء للأم', 'mother dua'],
      });
    }

    // 5. Imam Al-Shaarawi Authentic Voice Supplications (24 real MP3 tracks!)
    for (const d of SHAARAWI_DUAS) {
      list.push({
        id: `ua_shaarawi_${d.id}`,
        category: 'shaarawi-duas',
        titleAr: d.titleAr,
        titleEn: d.titleEn,
        subtitleAr: d.textAr,
        subtitleEn: d.textEn,
        badgeAr: 'صوت الشيخ الشعراوي الأصلي',
        badgeEn: 'Sh. Al-Shaarawi Original Voice',
        speechTextAr: d.textAr,
        speechTextEn: d.textEn,
        humanAudioUrls: [d.audioUrl, d.fallbackAudioUrl],
        voiceStyle: 'dua',
        openRoute: { view: 'encyclopedia', slug: 'adhkar', branchId: 'shaarawi-duas' },
        keywords: ['الشعراوي', 'دعاء', 'shaarawi', 'dua'],
      });
    }

    return list;
  }, [locale]);

  const counts = useMemo(
    () => ({
      all: allTracks.length,
      'kitab-al-umm': allTracks.filter((t) => t.category === 'kitab-al-umm').length,
      'ghazali-ihya-fiqh': allTracks.filter((t) => t.category === 'ghazali-ihya-fiqh').length,
      'woman-status': allTracks.filter((t) => t.category === 'woman-status').length,
      'mother-birr': allTracks.filter((t) => t.category === 'mother-birr').length,
      'shaarawi-duas': allTracks.filter((t) => t.category === 'shaarawi-duas').length,
    }),
    [allTracks]
  );

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allTracks.filter((t) => {
      if (category !== 'all' && t.category !== category) return false;
      if (!q) return true;
      const hay = [
        t.titleAr,
        t.titleEn,
        t.titleLocalized || '',
        t.subtitleAr,
        t.subtitleEn,
        t.badgeAr,
        t.badgeEn,
        ...t.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allTracks, category, searchQuery]);

  const handleTogglePlay = (track: UnifiedAudioTrack) => {
    const text = isAr ? track.speechTextAr : track.speechTextEn;
    toggleSpeakArabicOffline(track.id, text, {
      lang: track.humanAudioUrls ? 'ar' : isAr ? 'ar' : locale,
      voiceStyle: track.voiceStyle || 'scholar',
      segments: isAr && track.segmentsAr ? track.segmentsAr : undefined,
      humanAudioUrls: track.humanAudioUrls,
    });
  };

  const activeTrack = useMemo(
    () => allTracks.find((t) => t.id === speechSnap.speakingId) || null,
    [allTracks, speechSnap.speakingId]
  );

  const NextIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-5">
      {/* Masthead */}
      <section className="rounded-3xl bg-[var(--zahed-petrol)] text-white p-5 sm:p-7 border border-[var(--zahed-gold)]/30 space-y-4">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--zahed-gold-soft)]">
            <Headphones className="w-4 h-4 shrink-0" />
            <span>
              {formatDigits(allTracks.length, isAr)} {ui.tracksWord}
            </span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug text-white">
            {ui.heading}
          </h2>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">{ui.subheading}</p>
        </div>

        {/* Search Input */}
        <div className="relative max-w-lg">
          <Search
            className="w-4 h-4 text-white/60 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full min-h-[42px] ps-9 pe-9 py-1.5 rounded-xl border border-white/20 bg-white/10 text-xs sm:text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-[var(--zahed-gold)]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={ui.resetSearch}
              className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-white/75 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>

      {/* Active Now-Playing Bar (Sticky-like compact strip) */}
      {activeTrack && (
        <div className="rounded-2xl border border-[var(--zahed-gold)] bg-[var(--zahed-petrol)]/95 text-white px-4 py-3 flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] flex items-center justify-center shrink-0">
              {speechSnap.loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-[var(--zahed-gold-soft)]">
                {ui.nowPlaying} · {isAr ? activeTrack.badgeAr : activeTrack.badgeEn}
              </div>
              <div className="text-xs sm:text-sm font-bold truncate">
                {isAr ? activeTrack.titleAr : activeTrack.titleLocalized || activeTrack.titleEn}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => stopOfflineSpeech()}
            className="min-h-[34px] px-3 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Pause className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.stopPlaying}</span>
          </button>
        </div>
      )}

      {/* Category Filter Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {(
          [
            { id: 'all', label: ui.catAll, count: counts.all },
            { id: 'kitab-al-umm', label: ui.catUmm, count: counts['kitab-al-umm'] },
            { id: 'ghazali-ihya-fiqh', label: ui.catGhazali, count: counts['ghazali-ihya-fiqh'] },
            { id: 'shaarawi-duas', label: ui.catShaarawi, count: counts['shaarawi-duas'] },
            { id: 'woman-status', label: ui.catWoman, count: counts['woman-status'] },
            { id: 'mother-birr', label: ui.catMother, count: counts['mother-birr'] },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCategory(tab.id)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
              category === tab.id
                ? 'bg-[var(--zahed-petrol)] text-white border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] dark:border-[var(--zahed-gold)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--zahed-gold)]'
            }`}
          >
            {tab.label} ({formatDigits(tab.count, isAr)})
          </button>
        ))}
      </div>

      {/* Tracks List */}
      {filteredTracks.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center space-y-3">
          <p className="text-sm text-[var(--text-secondary)]">{ui.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategory('all');
            }}
            className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] underline cursor-pointer"
          >
            {ui.resetSearch}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredTracks.map((track) => {
            const isPlaying = speechSnap.speakingId === track.id;
            const isLoading = isPlaying && speechSnap.loading;
            return (
              <div
                key={track.id}
                className={`rounded-2xl border p-4 transition-all flex items-start gap-3.5 ${
                  isPlaying
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/8 shadow-xs'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)]/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleTogglePlay(track)}
                  aria-label={
                    isPlaying
                      ? ui.stopPlaying
                      : isAr
                        ? `تشغيل ${track.titleAr}`
                        : `Play ${track.titleEn}`
                  }
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                    isPlaying
                      ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                      : 'bg-[var(--zahed-petrol)] text-white hover:opacity-90'
                  }`}
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5 ms-0.5" />
                  )}
                </button>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                    {isAr ? track.badgeAr : track.badgeEn}
                  </div>
                  <h3 className="font-editorial text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug">
                    {isAr ? track.titleAr : track.titleLocalized || track.titleEn}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                    {isAr ? track.subtitleAr : track.subtitleLocalized || track.subtitleEn}
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        stopOfflineSpeech();
                        navigate(track.openRoute);
                      }}
                      className="text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span>{ui.openChapter}</span>
                      <NextIcon className="w-3 h-3 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Connected Specialized Audio Gateways */}
      <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3.5">
        <div className="text-xs font-bold text-[var(--accent-secondary)] flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{ui.quickGatewaysTitle}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={() => {
              stopOfflineSpeech();
              navigate({ view: 'encyclopedia', slug: 'signs-of-hour' });
            }}
            className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] p-4 transition-all cursor-pointer flex items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                <span>{ui.signsGatewayTitle}</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">{ui.signsGatewayDesc}</p>
            </div>
            <NextIcon className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              stopOfflineSpeech();
              navigate({ view: 'encyclopedia', slug: 'library' });
            }}
            className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] p-4 transition-all cursor-pointer flex items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                <span>{ui.scholarsGatewayTitle}</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">{ui.scholarsGatewayDesc}</p>
            </div>
            <NextIcon className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};
