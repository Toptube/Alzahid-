import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  GraduationCap,
  Heart,
  Home,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  COMPREHENSIVE_VERIFIED_DUAS,
  DUA_VOLUMES,
  type DuaVolumeId,
  type VerifiedDuaEntry,
} from '../../data/comprehensiveDuasData';
import { SHAARAWI_UI } from '../../data/shaarawiDuasData';
import { formatDigits } from '../../lib/arabicDigits';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import {
  getSectionReadingProgress,
  recordReadingProgress,
} from '../../lib/readingProgressService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { ContinueReadingBanner } from '../common/ContinueReadingBanner';
import { EditorialActionToolbar } from '../common/EditorialActionToolbar';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';
import { LiveAdhkarReader } from '../readers/LiveAdhkarReader';
import { DailyTasbihWorkspace } from '../worship/DailyTasbihWorkspace';
import { PrayerTimesWorkspace } from '../worship/PrayerTimesWorkspace';
import { DailyAdhkarWorkspace } from '../worship/DailyAdhkarWorkspace';
import { QiblaCompassWorkspace } from '../worship/QiblaCompassWorkspace';
import { MonthlyScheduleWorkspace } from '../worship/MonthlyScheduleWorkspace';
import { WorshipSavedWorkspace } from '../worship/WorshipSavedWorkspace';
import { ShaarawiDuasView } from './ShaarawiDuasView';

interface AdhkarEncyclopediaWorkspaceProps {
  initialBranchId?: string;
}

type AdhkarViewState =
  | { kind: 'hub' }
  | { kind: 'shaarawi_duas'; focusDuaId?: string }
  | { kind: 'volume_list'; volumeId: DuaVolumeId }
  | { kind: 'dua_reader'; dua: VerifiedDuaEntry }
  | {
      kind: 'live_tool';
      toolBranch:
        | 'adhkar-daily'
        | 'tasbih'
        | 'prayer'
        | 'qibla'
        | 'monthly-schedule'
        | 'saved-worship'
        | 'hijri';
    };

interface AdhkarUiCopy {
  hubHeading: string;
  hubSubheading: string;
  flagshipLabel: string;
  moreVolumesLabel: string;
  dailyToolsLabel: string;
  openSection: string;
  backToHub: string;
  backToList: string;
  homeBtn: string;
  searchPlaceholder: string;
  noResults: string;
  resetSearch: string;
  duasWord: string;
  prevDua: string;
  nextDua: string;
  copyText: string;
  copied: string;
  exportRowLabel: string;
  exportImage: string;
  exportPdf: string;
  openStudio: string;
  sourceLabel: string;
  benefitLabel: string;
  openInMushaf: string;
  lastReadBadge: string;
  jibrilAutoNote: string;
  authenticityTitle: string;
  authenticityDesc: string;
}

const ADHKAR_UI: Record<AppLocale, AdhkarUiCopy> = {
  ar: {
    hubHeading: 'موسوعة الأدعية والأذكار الجامعة الموثّقة',
    hubSubheading:
      'أدعية القرآن الكريم بتلاوة الشيخ محمد جبريل، جوامع الدعاء النبوي الصحيح، أدعية القنوت، أبواب وأوقات الدعاء المستجاب، أدعية المتوفى والجنائز وفوق القبر، وأذكار اليوم والليلة والرقية الشرعية — من القرآن والسنة الصحيحة فقط.',
    flagshipLabel: 'الأبواب الرئيسية الجامعة',
    moreVolumesLabel: 'مجلدات الأدعية المأثورة لكل حال',
    dailyToolsLabel: 'أذكار اليوم والليلة والعبادات العملية',
    openSection: 'افتح الباب',
    backToHub: 'الأدعية والأذكار',
    backToList: 'قائمة الباب',
    homeBtn: 'الرئيسية',
    searchPlaceholder: 'ابحث في هذا الباب...',
    noResults: 'لا توجد نتائج مطابقة لبحثك في هذا الباب.',
    resetSearch: 'عرض جميع الأدعية',
    duasWord: 'دعاءً وباباً',
    prevDua: 'السابق',
    nextDua: 'التالي',
    copyText: 'نسخ الدعاء',
    copied: 'تم النسخ',
    exportRowLabel: 'حفظ وتصدير:',
    exportImage: 'كصورة',
    exportPdf: 'PDF',
    openStudio: 'الاستوديو',
    sourceLabel: 'المصدر والتخريج الموثّق',
    benefitLabel: 'الفائدة الشرعية وموضع الدعاء',
    openInMushaf: 'افتح في المصحف',
    lastReadBadge: 'آخر دعاء قرأته',
    jibrilAutoNote:
      'تلاوة الآيات القرآنية بصوت الشيخ محمد جبريل تلقائياً، والشرح والأدعية النبوية بصوت بشري واضح بلغتك.',
    authenticityTitle: 'منهج التوثيق الصارم في موسوعة الأدعية',
    authenticityDesc:
      'لا نعتمد في هذه الموسوعة إلا الأدعية القرآنية والأحاديث الصحيحة والحسنة من الصحيحين والسنن الموثّقة — خالية تماماً من الروايات الضعيفة أو الموضوعة.',
  },
  en: {
    hubHeading: 'Comprehensive Verified Duas & Adhkar Encyclopedia',
    hubSubheading:
      'Quranic supplications recited by Sheikh Muhammad Jibril, authentic Prophetic Jawami, Qunut prayers, doors and times of answered Dua, complete Funeral & Deceased Duas, and daily Adhkar & Ruqyah — strictly from the Quran and Sahih Sunnah.',
    flagshipLabel: 'Core Flagship Volumes',
    moreVolumesLabel: 'Supplications for Every Need',
    dailyToolsLabel: 'Daily Adhkar & Practical Worship',
    openSection: 'Open Volume',
    backToHub: 'Duas & Adhkar',
    backToList: 'Volume List',
    homeBtn: 'Home',
    searchPlaceholder: 'Search inside this volume...',
    noResults: 'No matching supplications found in this volume.',
    resetSearch: 'Show all entries',
    duasWord: 'entries',
    prevDua: 'Previous',
    nextDua: 'Next',
    copyText: 'Copy Dua',
    copied: 'Copied',
    exportRowLabel: 'Export:',
    exportImage: 'Image',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    sourceLabel: 'Verified Source & Citation',
    benefitLabel: 'Scholarly Note & Virtue',
    openInMushaf: 'Open in Mushaf',
    lastReadBadge: 'Last read',
    jibrilAutoNote:
      'Quranic supplications recite verbatim by Sheikh Muhammad Jibril; meanings and notes speak in your selected language.',
    authenticityTitle: 'Strict Authenticity Standard',
    authenticityDesc:
      'Every entry is strictly verified from the Holy Quran, Sahih al-Bukhari, Sahih Muslim, and authentic Sunan — zero weak or fabricated narrations.',
  },
  fr: {
    hubHeading: 'Encyclopédie complète des invocations (Duas) et Adhkar',
    hubSubheading:
      'Invocations coraniques, Jawami prophétiques, Qunut, moments d’exaucement, invocations pour le défunt et les funérailles, et Adhkar quotidiens authentiques.',
    flagshipLabel: 'Volumes principaux',
    moreVolumesLabel: 'Invocations pour chaque besoin',
    dailyToolsLabel: 'Adhkar quotidiens et pratique',
    openSection: 'Ouvrir',
    backToHub: 'Duas & Adhkar',
    backToList: 'Liste',
    homeBtn: 'Accueil',
    searchPlaceholder: 'Rechercher...',
    noResults: 'Aucun résultat.',
    resetSearch: 'Tout afficher',
    duasWord: 'entrées',
    prevDua: 'Précédent',
    nextDua: 'Suivant',
    copyText: 'Copier',
    copied: 'Copié',
    exportRowLabel: 'Exporter :',
    exportImage: 'Image',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    sourceLabel: 'Source vérifiée',
    benefitLabel: 'Note et mérite',
    openInMushaf: 'Ouvrir dans le Mushaf',
    lastReadBadge: 'Dernière lecture',
    jibrilAutoNote:
      'Versets récités par Cheikh Muhammad Jibril ; sens et notes lus en français.',
    authenticityTitle: 'Authenticité rigoureuse',
    authenticityDesc:
      'Uniquement le Saint Coran et la Sunna authentique — aucune narration faible.',
  },
  es: {
    hubHeading: 'Enciclopedia completa de súplicas (Duas) y Adhkar',
    hubSubheading:
      'Súplicas coránicas, Jawami proféticos, Qunut, momentos de respuesta, súplicas por el difunto y funerales, y Adhkar diarios auténticos.',
    flagshipLabel: 'Volúmenes principales',
    moreVolumesLabel: 'Súplicas para cada ocasión',
    dailyToolsLabel: 'Adhkar diarios y práctica',
    openSection: 'Abrir',
    backToHub: 'Duas y Adhkar',
    backToList: 'Lista',
    homeBtn: 'Inicio',
    searchPlaceholder: 'Buscar...',
    noResults: 'Sin resultados.',
    resetSearch: 'Mostrar todo',
    duasWord: 'entradas',
    prevDua: 'Anterior',
    nextDua: 'Siguiente',
    copyText: 'Copiar',
    copied: 'Copiado',
    exportRowLabel: 'Exportar:',
    exportImage: 'Imagen',
    exportPdf: 'PDF',
    openStudio: 'Estudio',
    sourceLabel: 'Fuente verificada',
    benefitLabel: 'Nota y beneficio',
    openInMushaf: 'Abrir en Mushaf',
    lastReadBadge: 'Última lectura',
    jibrilAutoNote:
      'Aleyas recitadas por el Sheij Muhammad Jibril; significados y notas en español.',
    authenticityTitle: 'Autenticidad estricta',
    authenticityDesc:
      'Solo Corán y Sunna auténtica, sin narraciones débiles.',
  },
  de: {
    hubHeading: 'Umfassende Enzyklopädie der Bittgebete (Duas) & Adhkar',
    hubSubheading:
      'Koranische Bittgebete, authentische prophetische Duas, Qunut, Zeiten der Gebetserhörung, Bittgebete für Verstorbene & Begräbnis sowie tägliche Adhkar.',
    flagshipLabel: 'Hauptbände',
    moreVolumesLabel: 'Bittgebete für jede Lebenslage',
    dailyToolsLabel: 'Tägliche Adhkar & Praxis',
    openSection: 'Öffnen',
    backToHub: 'Duas & Adhkar',
    backToList: 'Liste',
    homeBtn: 'Start',
    searchPlaceholder: 'Suchen...',
    noResults: 'Keine Ergebnisse.',
    resetSearch: 'Alle anzeigen',
    duasWord: 'Einträge',
    prevDua: 'Zurück',
    nextDua: 'Weiter',
    copyText: 'Kopieren',
    copied: 'Kopiert',
    exportRowLabel: 'Export:',
    exportImage: 'Bild',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    sourceLabel: 'Geprüfte Quelle',
    benefitLabel: 'Hinweis & Tugend',
    openInMushaf: 'Im Mushaf öffnen',
    lastReadBadge: 'Zuletzt gelesen',
    jibrilAutoNote:
      'Koranverse rezitiert von Scheich Muhammad Jibril; Bedeutungen auf Deutsch.',
    authenticityTitle: 'Strenge Authentizität',
    authenticityDesc:
      'Ausschließlich Koran und authentische Sunna — keine schwachen Überlieferungen.',
  },
  tr: {
    hubHeading: 'Kapsamlı Sahih Dualar ve Zikirler Ansiklopedisi',
    hubSubheading:
      'Kur’an duaları, sahih nebevi dualar, Kunut duaları, duanın kabul vakitleri, cenaze ve kabir duaları ile günlük zikirler.',
    flagshipLabel: 'Ana Bölümler',
    moreVolumesLabel: 'Her Hal İçin Dualar',
    dailyToolsLabel: 'Günlük Zikirler ve İbadet',
    openSection: 'Aç',
    backToHub: 'Dualar ve Zikirler',
    backToList: 'Liste',
    homeBtn: 'Ana Sayfa',
    searchPlaceholder: 'Ara...',
    noResults: 'Sonuç bulunamadı.',
    resetSearch: 'Tümünü göster',
    duasWord: 'dua',
    prevDua: 'Önceki',
    nextDua: 'Sonraki',
    copyText: 'Kopyala',
    copied: 'Kopyalandı',
    exportRowLabel: 'Dışa aktar:',
    exportImage: 'Görsel',
    exportPdf: 'PDF',
    openStudio: 'Stüdyo',
    sourceLabel: 'Doğrulanmış Kaynak',
    benefitLabel: 'Fayda ve Not',
    openInMushaf: 'Mushaf’ta Aç',
    lastReadBadge: 'Son okunan',
    jibrilAutoNote:
      'Kur’an ayetleri Şeyh Muhammed Cibril tilavetiyle; anlam ve notlar Türkçe okunur.',
    authenticityTitle: 'Sahih Kaynak Güvencesi',
    authenticityDesc:
      'Yalnızca Kur’an ve Sahih Sünnet — zayıf rivayet içermez.',
  },
  id: {
    hubHeading: 'Ensiklopedia Doa & Dzikir Shahih Lengkap',
    hubSubheading:
      'Doa Al-Qur’an, Jawami doa Nabi, doa Qunut, waktu mustajab, doa jenazah & kubur, serta dzikir pagi petang dan Ruqyah syar’iyyah.',
    flagshipLabel: 'Bab Utama',
    moreVolumesLabel: 'Doa untuk Setiap Kebutuhan',
    dailyToolsLabel: 'Dzikir Harian & Ibadah',
    openSection: 'Buka',
    backToHub: 'Doa & Dzikir',
    backToList: 'Daftar',
    homeBtn: 'Beranda',
    searchPlaceholder: 'Cari...',
    noResults: 'Tidak ditemukan.',
    resetSearch: 'Tampilkan semua',
    duasWord: 'doa',
    prevDua: 'Sebelumnya',
    nextDua: 'Berikutnya',
    copyText: 'Salin',
    copied: 'Tersalin',
    exportRowLabel: 'Ekspor:',
    exportImage: 'Gambar',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    sourceLabel: 'Sumber Shahih',
    benefitLabel: 'Faidah & Keutamaan',
    openInMushaf: 'Buka di Mushaf',
    lastReadBadge: 'Terakhir dibaca',
    jibrilAutoNote:
      'Ayat Al-Qur’an dibacakan Syekh Muhammad Jibril; makna dibacakan dalam bahasa Indonesia.',
    authenticityTitle: 'Standar Keshahihan Ketat',
    authenticityDesc:
      'Hanya Al-Qur’an dan Sunnah Shahih — bebas dari riwayat lemah.',
  },
  it: {
    hubHeading: 'Enciclopedia completa di Suppliche (Dua) e Adhkar',
    hubSubheading:
      'Suppliche coraniche, Dua profetiche autentiche, Qunut, momenti di accettazione, Dua per i defunti e Adhkar quotidiani.',
    flagshipLabel: 'Volumi principali',
    moreVolumesLabel: 'Suppliche per ogni bisogno',
    dailyToolsLabel: 'Adhkar quotidiani e pratica',
    openSection: 'Apri',
    backToHub: 'Dua e Adhkar',
    backToList: 'Elenco',
    homeBtn: 'Home',
    searchPlaceholder: 'Cerca...',
    noResults: 'Nessun risultato.',
    resetSearch: 'Mostra tutto',
    duasWord: 'voci',
    prevDua: 'Precedente',
    nextDua: 'Successivo',
    copyText: 'Copia',
    copied: 'Copiato',
    exportRowLabel: 'Esporta:',
    exportImage: 'Immagine',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    sourceLabel: 'Fonte verificata',
    benefitLabel: 'Nota e virtù',
    openInMushaf: 'Apri nel Mushaf',
    lastReadBadge: 'Ultima lettura',
    jibrilAutoNote:
      'Versetti recitati dallo Sceicco Muhammad Jibril; significati letti in italiano.',
    authenticityTitle: 'Autenticità rigorosa',
    authenticityDesc:
      'Solo Corano e Sunna autentica — nessuna narrazione debole.',
  },
  nl: {
    hubHeading: 'Uitgebreide Encyclopedie van Smeekbeden (Dua) & Adhkar',
    hubSubheading:
      'Koranische smeekbeden, authentieke profetische Duas, Qunut, tijden van verhoor, gebeden voor overledenen en dagelijkse Adhkar.',
    flagshipLabel: 'Hoofddelen',
    moreVolumesLabel: 'Smeekbeden voor elke situatie',
    dailyToolsLabel: 'Dagelijkse Adhkar & Praktijk',
    openSection: 'Openen',
    backToHub: 'Dua & Adhkar',
    backToList: 'Lijst',
    homeBtn: 'Home',
    searchPlaceholder: 'Zoeken...',
    noResults: 'Geen resultaten.',
    resetSearch: 'Alles tonen',
    duasWord: 'items',
    prevDua: 'Vorige',
    nextDua: 'Volgende',
    copyText: 'Kopiëren',
    copied: 'Gekopieerd',
    exportRowLabel: 'Exporteren:',
    exportImage: 'Beeld',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    sourceLabel: 'Geverifieerde bron',
    benefitLabel: 'Toelichting & Deugd',
    openInMushaf: 'Open in Mushaf',
    lastReadBadge: 'Laatst gelezen',
    jibrilAutoNote:
      'Koranverzen gereciteerd door Sjeik Muhammad Jibril; uitleg in het Nederlands.',
    authenticityTitle: 'Strikte Authenticiteit',
    authenticityDesc:
      'Uitsluitend Koran en authentieke Soenna — geen zwakke overleveringen.',
  },
};

const VALID_VOLUME_IDS: DuaVolumeId[] = [
  'quranic',
  'greatest_name',
  'futuhat_rabbaniyyah',
  'prophetic_jawami',
  'ruqyah_shariyyah',
  'qunut',
  'answered_dua_times',
  'deceased_janazah_grave',
  'distress_relief',
  'students_knowledge',
  'khatm_yasin',
  'rizq_barakah',
  'healing_wellbeing',
  'travel_home_weather',
  'marriage_offspring',
  'visiting_sick',
  'family_parents',
  'forgiveness_repentance',
  'salawat',
];

function resolveAdhkarView(branchId?: string): AdhkarViewState {
  if (!branchId || branchId === 'all' || branchId === 'duas') {
    return { kind: 'hub' };
  }
  if (branchId === 'shaarawi-duas') {
    return { kind: 'shaarawi_duas' };
  }
  if (branchId.startsWith('shaarawi-dua-')) {
    return { kind: 'shaarawi_duas', focusDuaId: branchId };
  }
  if (branchId === 'ruqyah') {
    return { kind: 'volume_list', volumeId: 'ruqyah_shariyyah' };
  }
  if (branchId === 'adhkar-daily' || branchId === 'adhkar-heart') {
    return { kind: 'live_tool', toolBranch: 'adhkar-daily' };
  }
  if (branchId === 'tasbih') return { kind: 'live_tool', toolBranch: 'tasbih' };
  if (branchId === 'prayer' || branchId === 'prayer-times') {
    return { kind: 'live_tool', toolBranch: 'prayer' };
  }
  if (branchId === 'qibla') {
    return { kind: 'live_tool', toolBranch: 'qibla' };
  }
  if (
    branchId === 'monthly-schedule' ||
    branchId === 'hijri' ||
    branchId === 'hijri-calendar' ||
    branchId === 'fasting'
  ) {
    return { kind: 'live_tool', toolBranch: 'monthly-schedule' };
  }
  if (branchId === 'saved-worship' || branchId === 'saved') {
    return { kind: 'live_tool', toolBranch: 'saved-worship' };
  }

  if (VALID_VOLUME_IDS.includes(branchId as DuaVolumeId)) {
    return { kind: 'volume_list', volumeId: branchId as DuaVolumeId };
  }

  const exactDua = COMPREHENSIVE_VERIFIED_DUAS.find((d) => d.id === branchId);
  if (exactDua) {
    return { kind: 'dua_reader', dua: exactDua };
  }

  return { kind: 'hub' };
}

function buildDuaSpeechSegments(dua: VerifiedDuaEntry, activeLocale: string): SpeechSegment[] {
  const isAr = activeLocale === 'ar';
  const segs: SpeechSegment[] = [];

  if (isAr) {
    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'scholar',
      text: `${dua.titleAr}.`,
    });
    if (dua.quranRef) {
      segs.push({ kind: 'quran', ref: dua.quranRef });
    } else {
      segs.push({
        kind: 'tts',
        lang: 'ar',
        style: 'dua',
        text: dua.textAr,
      });
    }
    segs.push({
      kind: 'tts',
      lang: 'ar',
      style: 'scholar',
      text: `المصدر: ${dua.sourceAr}. ${dua.noteAr}`,
    });
    return segs;
  }

  segs.push({
    kind: 'tts',
    lang: activeLocale,
    style: 'scholar',
    text: `${dua.titleEn}.`,
  });
  if (dua.quranRef) {
    segs.push({ kind: 'quran', ref: dua.quranRef });
  }
  segs.push({
    kind: 'tts',
    lang: activeLocale,
    style: 'dua',
    text: dua.textEn,
  });
  segs.push({
    kind: 'tts',
    lang: activeLocale,
    style: 'scholar',
    text: `Source: ${dua.sourceEn}. ${dua.noteEn}`,
  });
  return segs;
}

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function downloadDuaCardPng(dua: VerifiedDuaEntry, isAr: boolean): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
  grad.addColorStop(0, '#0D2F2D');
  grad.addColorStop(0.55, '#13423E');
  grad.addColorStop(1, '#081D1B');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.strokeStyle = 'rgba(202, 165, 92, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, 996, 1266);

  ctx.fillStyle = '#D9B66B';
  ctx.font = 'bold 28px "Tajawal", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    isAr ? 'موسوعة الزاهد · الأدعية والأذكار الجامعة' : 'Al-Zahid · Verified Duas & Adhkar',
    540,
    120
  );

  ctx.fillStyle = '#F7F3E8';
  ctx.font = 'bold 40px "Amiri", Georgia, serif';
  const titleLines = wrapCanvasLines(ctx, isAr ? dua.titleAr : dua.titleEn, 880);
  let y = 200;
  for (const ln of titleLines.slice(0, 2)) {
    ctx.fillText(ln, 540, y);
    y += 58;
  }

  ctx.fillStyle = '#F2D89B';
  ctx.font = isAr ? 'bold 36px "Amiri", Georgia, serif' : 'italic 28px Georgia, serif';
  const bodyLines = wrapCanvasLines(ctx, isAr ? dua.textAr : dua.textEn, 860);
  y += 50;
  for (const ln of bodyLines.slice(0, 10)) {
    ctx.fillText(ln, 540, y);
    y += 56;
  }

  ctx.fillStyle = 'rgba(247, 243, 232, 0.8)';
  ctx.font = '24px "Tajawal", sans-serif';
  ctx.fillText(isAr ? dua.sourceAr : dua.sourceEn, 540, 1185);

  ctx.fillStyle = '#D9B66B';
  ctx.font = 'bold 26px "Tajawal", sans-serif';
  ctx.fillText(
    isAr ? 'موسوعة الزاهد — المعرفة الإسلامية الموثّقة' : 'Al-Zahid — Verified Islamic Knowledge',
    540,
    1255
  );

  const link = document.createElement('a');
  link.download = `al-zahid-${dua.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function printDuaPdf(dua: VerifiedDuaEntry, isAr: boolean): void {
  const dir = isAr ? 'rtl' : 'ltr';
  const title = isAr ? dua.titleAr : dua.titleEn;
  const html = `<!doctype html>
<html lang="${isAr ? 'ar' : 'en'}" dir="${dir}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    body { font-family: "Amiri", "Tajawal", Georgia, serif; padding: 36px; color: #162422; line-height: 1.9; }
    h1 { color: #0D3532; margin: 0 0 12px; font-size: 26px; }
    .dua-box { background: #F7F4EC; border: 1px solid #DFD5BC; border-radius: 12px; padding: 20px; font-size: 22px; color: #0D3532; font-weight: bold; white-space: pre-line; }
    .en-box { margin-top: 14px; font-size: 16px; color: #364543; }
    .note-box { margin-top: 16px; background: #EEF7F5; border: 1px solid #C6DFDA; border-radius: 10px; padding: 14px; font-size: 15px; }
    .source { margin-top: 14px; font-size: 13px; color: #8A6A2B; font-weight: bold; }
    .footer { margin-top: 28px; font-size: 12px; color: #666; border-top: 1px solid #DDD; padding-top: 10px; text-align: center; }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="dua-box" dir="rtl">${escapeHtml(dua.textAr)}</div>
  ${!isAr ? `<div class="en-box">${escapeHtml(dua.textEn)}</div>` : ''}
  <div class="source">${escapeHtml(isAr ? `المصدر: ${dua.sourceAr}` : `Source: ${dua.sourceEn}`)}</div>
  <div class="note-box">${escapeHtml(isAr ? dua.noteAr : dua.noteEn)}</div>
  <div class="footer">${isAr ? 'موسوعة الزاهد — الأدعية والأذكار الجامعة الموثّقة' : 'Al-Zahid — Verified Duas & Adhkar Encyclopedia'}</div>
</body>
</html>`;

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);
  const doc = iframe.contentWindow?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }
  doc.open();
  doc.write(html);
  doc.close();
  window.setTimeout(() => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      window.setTimeout(() => {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 1500);
    }
  }, 250);
}

const VOLUME_DESC: Record<DuaVolumeId, { ar: string; en: string }> = {
  quranic: {
    ar: '٢٤ دعاءً قرآنياً جامعاً من أواخر البقرة وآل عمران وإبراهيم والكهف والقصص والحشر ونوح بتلاوة الشيخ محمد جبريل والتفسير.',
    en: '24 comprehensive Quranic supplications recited by Sheikh Muhammad Jibril with instant Meaning & Tafsir.',
  },
  greatest_name: {
    ar: 'الأحاديث الخمسة الصحيحة في اسم الله الأعظم: حديث بريدة، حديث أنس، حديث أسماء بنت يزيد، دعوة ذي النون، والاستغاثة بالحي القيوم.',
    en: 'The 5 authenticated Hadiths of Allah’s Greatest Name (Buraydah, Anas, Asma’, Prophet Yunus, and Al-Hayy Al-Qayyum).',
  },
  futuhat_rabbaniyyah: {
    ar: 'شروح العلامة ابن علان الصديقي لأعظم أبواب «الأذكار النووية» للإمام النووي: سيد الاستغفار، الباقيات الصالحات، الحوقلة، وحقيقة الذكر وآداب الدعاء.',
    en: 'Ibn Allan’s classic Al-Azhar commentary on Imam al-Nawawi’s Al-Adhkar: Sayyid al-Istighfar, Al-Baqiyat al-Salihat, Hawqalah, and etiquette of Dua.',
  },
  prophetic_jawami: {
    ar: '٢٥ دعاءً من أصح جوامع الكلم النبوي في الصحيحين والسنن تجمع خيري الدنيا والآخرة وحسن الخلق والنور واليقين.',
    en: '25 comprehensive Prophetic supplications from Sahih al-Bukhari, Muslim & Sunan encompassing every worldly and eternal good.',
  },
  ruqyah_shariyyah: {
    ar: 'الرقية الشرعية الكاملة بالقرآن الكريم (الفاتحة، آية الكرسي، المعوذات) ورقية جبريل والنبي ﷺ مع ضوابط الأزهر والتكامل الطبي.',
    en: 'Complete Quranic & Sahih Prophetic Ruqyah (Al-Fatihah, Ayat al-Kursi, Jibril’s Ruqyah) with Al-Azhar medical safeguards.',
  },
  qunut: {
    ar: 'قنوت الوتر النبوي الصحيح، ودعاء آخر الوتر، وقنوت عمر بن الخطاب رضي الله عنه، وقنوت النوازل والشدائد.',
    en: 'Authentic Witr Qunut taught to Al-Hasan, closing Witr supplication, Umar’s Qunut, and Qunut al-Nawazil.',
  },
  answered_dua_times: {
    ar: '٩ أبواب موثّقة بالأحاديث الصحيحة لأوقات وأسباب إجابة الدعاء: الثلث الأخير، السجود، بين الأذان والإقامة، ساعة الجمعة.',
    en: '9 verified Sahih gates of answered Dua: last third of the night, Sujud, between Adhan & Iqamah, and Friday’s special hour.',
  },
  deceased_janazah_grave: {
    ar: 'قسم مستقل كامل: أدعية صلاة الجنازة للرجل والمرأة والطفل، ما يقال عند الدفن، الدعاء فوق القبر بالتثبيت، وزيارة القبور والوالدين.',
    en: 'Complete dedicated volume: Janazah prayer for men, women & children, burial words, standing at the grave, and visiting graves.',
  },
  distress_relief: {
    ar: 'دعاء الكرب العظيم ودعاء الهم والحزن وسيد تفريج الكربات من الصحيحين.',
    en: 'Authentic supplications for easing acute distress, anxiety, sorrow, and overwhelming hardship.',
  },
  students_knowledge: {
    ar: 'أدعية طلب العلم النافع والفهم وتيسير الصعب والتوفيق في الدراسة والامتحانات.',
    en: 'Beneficial knowledge, focus, ease in difficulty, and composure for students and exams.',
  },
  khatm_yasin: {
    ar: 'دعاء ختم القرآن المأثور، ودعاء الاستخارة النبوي الصحيح، وفضائل قراءة القرآن.',
    en: 'Classical Khatm al-Quran prayers and the authentic Prophetic Istikharah supplication.',
  },
  rizq_barakah: {
    ar: 'أدعية الرزق الحلال والغنى بحلال الله وقضاء الدين والبركة في المال.',
    en: 'Authentic supplications for lawful provision, sufficiency, debt relief, and Barakah.',
  },
  healing_wellbeing: {
    ar: 'الرقية النبوية وأدعية الشفاء والعافية في البدن والسمع والبصر وتحصين النفس.',
    en: 'Prophetic healing prayers, bodily wellbeing, and daily spiritual protection.',
  },
  travel_home_weather: {
    ar: 'دعاء الركوب والسفر، وتوديع المسافر، ودخول المنزل والخروج منه، وأدعية المطر والريح والرعد والهلال والكسوف.',
    en: 'Boarding & travel prayer, entering/leaving home, rain, wind, thunder, new crescent moon, and eclipse supplications.',
  },
  marriage_offspring: {
    ar: 'أدعية التهنئة بالزواج وليلة البناء وتحصين الذرية ودعاء زكريا وعباد الرحمن وموسى عليه السلام.',
    en: 'Newlywed blessings, wedding-night prayer, protecting offspring, and Quranic prayers for righteous spouses and children.',
  },
  visiting_sick: {
    ar: 'آداب وأدعية عيادة المريض («لا بأس طهور»، «أسأل الله العظيم سبعاً»)، ودعاء أيوب، وتلقين المحتضر بلطف.',
    en: 'Bedside prayers when visiting the sick, Prophet Ayyub’s patience prayer, and gentle care for the dying.',
  },
  family_parents: {
    ar: 'أدعية بر الوالدين وصلاح الأزواج وتحصين الأبناء والسكينة الأسرية.',
    en: 'Supplications for honoring parents, marital harmony, and protecting children.',
  },
  forgiveness_repentance: {
    ar: 'سيد الاستغفار ودعاء أبي بكر الصديق والمغفرة الشاملة في السجود وحسن الخاتمة.',
    en: 'Sayyid al-Istighfar, Abu Bakr’s prayer, forgiveness in Sujud, and a noble ending.',
  },
  salawat: {
    ar: '١٠ صيغ صحيحة ثابتة للصلاة الإبراهيمية والصلاة على النبي ﷺ في الصحيحين والسنن وفضلها يوم الجمعة.',
    en: '10 authentic Sahih formulas of the Abrahamic Salawat and sending blessings upon the Prophet ﷺ.',
  },
};

export const AdhkarEncyclopediaWorkspace: React.FC<AdhkarEncyclopediaWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = ADHKAR_UI[locale] || ADHKAR_UI.en;

  const view = useMemo(() => resolveAdhkarView(initialBranchId), [initialBranchId]);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const lastProgress = useMemo(() => getSectionReadingProgress('adhkar'), [view]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setSearchQuery('');
  }, [initialBranchId]);

  useEffect(() => {
    if (view.kind === 'dua_reader') {
      const dua = view.dua;
      const vol = DUA_VOLUMES.find((v) => v.id === dua.volume);
      recordReadingProgress({
        sectionId: 'adhkar',
        titleAr: dua.titleAr,
        titleEn: dua.titleEn,
        subtitleAr: `الأدعية والأذكار · ${vol?.ar || 'الأدعية المأثورة'}`,
        subtitleEn: `Duas & Adhkar · ${vol?.en || 'Verified Duas'}`,
        routePath: `/adhkar?branch=${encodeURIComponent(dua.id)}`,
        itemId: dua.id,
      });
    } else if (view.kind === 'live_tool') {
      const toolTitles: Record<typeof view.toolBranch, { ar: string; en: string }> = {
        'adhkar-daily': { ar: 'أذكار المسلم اليومية (الصباح والمساء والنوم والاستيقاظ)', en: 'Daily Muslim Adhkar (Morning, Evening, Sleep & Wake-Up)' },
        tasbih: { ar: 'ورد التسابيح اليومي والسبحة التفاعلية (٣٣ خرزة)', en: 'Daily Tasbih Wird & Interactive 33-Bead Misbaha' },
        prayer: { ar: 'مواقيت الصلاة اليومية', en: 'Daily Prayer Times' },
        qibla: { ar: 'بوصلة اتجاه القبلة الدقيق', en: 'Accurate Qibla Compass' },
        'monthly-schedule': { ar: 'جدول مواقيت الصلاة الشهري والتقويم الهجري', en: 'Monthly Prayer Timetable & Hijri Seasons' },
        'saved-worship': { ar: 'المحفوظات (الأذكار والأدعية والتسابيح)', en: 'Saved Worship Bookmarks' },
        hijri: { ar: 'جدول الشهر والتقويم الهجري والمناسبات', en: 'Monthly Schedule & Hijri Seasons' },
      };
      const t = toolTitles[view.toolBranch];
      recordReadingProgress({
        sectionId: 'adhkar',
        titleAr: t.ar,
        titleEn: t.en,
        subtitleAr: 'الأدعية والأذكار الجامعة',
        subtitleEn: 'Duas & Adhkar',
        routePath: `/adhkar?branch=${encodeURIComponent(view.toolBranch)}`,
        itemId: view.toolBranch,
      });
    }
  }, [view]);

  const countsByVol = useMemo(() => {
    const map: Record<string, number> = {};
    for (const d of COMPREHENSIVE_VERIFIED_DUAS) {
      map[d.volume] = (map[d.volume] || 0) + 1;
    }
    return map;
  }, []);

  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const NextIcon = isAr ? ArrowLeft : ArrowRight;

  const goToHub = () => navigate({ view: 'encyclopedia', slug: 'adhkar' });
  const goToVolume = (volId: DuaVolumeId) =>
    navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: volId });

  const renderSecondarySubBar = (
    subTitle: string,
    extraBackBtn?: { label: string; onClick: () => void }
  ) => (
    <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
        <span className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-emerald-200 break-words leading-snug">
          {subTitle}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
        {extraBackBtn && (
          <button
            type="button"
            onClick={extraBackBtn.onClick}
            className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <BackIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{extraBackBtn.label}</span>
          </button>
        )}

        <button
          type="button"
          onClick={goToHub}
          className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer ${
            extraBackBtn
              ? 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
              : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
          }`}
        >
          {!extraBackBtn && <BackIcon className="w-3.5 h-3.5 shrink-0" />}
          <span>{ui.backToHub}</span>
        </button>

        <button
          type="button"
          onClick={() => navigate({ view: 'home' })}
          className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap hover:border-[var(--zahed-gold)] cursor-pointer"
        >
          <Home className="w-3.5 h-3.5 shrink-0" />
          <span>{ui.homeBtn}</span>
        </button>
      </div>
    </div>
  );

  // =========================================================================
  // LEVEL 1: CLEAN ADHKAR & DUAS HUB (ZERO CLUTTER, EVERY CARD OPENS AT TOP 0)
  // =========================================================================
  if (view.kind === 'hub') {
    const flagshipVolumes: Array<{
      id: DuaVolumeId;
      icon: React.ComponentType<{ className?: string }>;
    }> = [
      { id: 'quranic', icon: BookOpen },
      { id: 'greatest_name', icon: Award },
      { id: 'futuhat_rabbaniyyah', icon: BookOpen },
      { id: 'prophetic_jawami', icon: ShieldCheck },
      { id: 'ruqyah_shariyyah', icon: ShieldCheck },
      { id: 'qunut', icon: Moon },
      { id: 'answered_dua_times', icon: Clock },
      { id: 'deceased_janazah_grave', icon: Heart },
    ];

    const secondaryVolumes: Array<{
      id: DuaVolumeId;
      icon: React.ComponentType<{ className?: string }>;
    }> = [
      { id: 'distress_relief', icon: Sun },
      { id: 'students_knowledge', icon: GraduationCap },
      { id: 'khatm_yasin', icon: BookOpen },
      { id: 'rizq_barakah', icon: Compass },
      { id: 'healing_wellbeing', icon: ShieldCheck },
      { id: 'travel_home_weather', icon: Compass },
      { id: 'marriage_offspring', icon: Heart },
      { id: 'visiting_sick', icon: Heart },
      { id: 'family_parents', icon: Heart },
      { id: 'forgiveness_repentance', icon: Moon },
      { id: 'salawat', icon: Award },
    ];

    const dailyTools: Array<{
      branch:
        | 'prayer'
        | 'tasbih'
        | 'adhkar-daily'
        | 'monthly-schedule'
        | 'qibla'
        | 'saved-worship';
      titleAr: string;
      titleEn: string;
      descAr: string;
      descEn: string;
      icon: React.ComponentType<{ className?: string }>;
    }> = [
      {
        branch: 'prayer',
        titleAr: 'مواقيت الصلاة التفاعلية',
        titleEn: 'Interactive Prayer Times',
        descAr: 'قرص مواقيت الصلاة الدائري المذهّب، العد التنازلي للصلاة القادمة، وإعدادات المدينة والأذان.',
        descEn: 'Golden 6-segment radial prayer dial, live countdown, city search, and Adhan voices.',
        icon: Clock,
      },
      {
        branch: 'tasbih',
        titleAr: 'ورد التسابيح اليومي والسبحة التفاعلية',
        titleEn: 'Daily Tasbih Wird & 33-Bead Misbaha',
        descAr:
          'سبحة دائرية بـ ٣٣ خرزة بصوت خرز واقعي، وورد ما بعد الصلوات الخمس الموثّق مع متابعة الصلوات بالأخضر والأصفر وإضافة تسابيح خاصة.',
        descEn:
          'Interactive 33-bead Misbaha with authentic bead-clack audio, verified 5-section post-prayer wird, prayer completion tracker, and custom tasbihs.',
        icon: ShieldCheck,
      },
      {
        branch: 'adhkar-daily',
        titleAr: 'أذكار المسلم اليومية',
        titleEn: 'Daily Muslim Adhkar',
        descAr: 'أذكار الصباح والمساء والنوم والاستيقاظ والمسجد والسفر بعدّاد تفاعلي وصوت وحفظ فوري.',
        descEn: 'Morning, evening, sleep, wake-up, mosque & travel Adhkar with counter, audio, and bookmarks.',
        icon: Sun,
      },
      {
        branch: 'monthly-schedule',
        titleAr: 'جدول الشهر والمواسم الهجرية',
        titleEn: 'Monthly Timetable & Hijri Seasons',
        descAr: 'جدول مواقيت الشهر الكامل مع إبراز اليوم الحالي وتصدير الجدول ومواسم الطاعات والأيام البيض.',
        descEn: 'Full 30-day offline prayer timetable with today highlighted, CSV export, and Hijri seasons.',
        icon: Calendar,
      },
      {
        branch: 'qibla',
        titleAr: 'بوصلة اتجاه القبلة الدقيق',
        titleEn: 'Accurate Qibla Compass',
        descAr: 'بوصلة قبلة تفاعلية مذهّبة مع المسافة إلى الكعبة المشرفة والعمل بالمستشعر أو السحب اليدوي أو الشمس.',
        descEn: 'Interactive golden Qibla compass with distance to Kaaba, live sensor, manual dial, and sun mode.',
        icon: Compass,
      },
      {
        branch: 'saved-worship',
        titleAr: 'المحفوظات (الأذكار والأدعية والتسابيح)',
        titleEn: 'Saved Adhkar, Duas & Tasbih',
        descAr: 'مجموعتك الشخصية المحفوظة من الأذكار والأدعية والتسابيح مع النسخ والمشاركة والاستماع الفوري.',
        descEn: 'Your personal bookmarked Adhkar, Duas, and Tasbih with instant audio, copy, and share.',
        icon: Heart,
      },
    ];

    return (
      <div className="space-y-5">
        <ContinueReadingBanner sectionId="adhkar" />

        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-6">
          <div className="space-y-2 max-w-3xl">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
              {ui.hubHeading}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {ui.hubSubheading}
            </p>
          </div>

          {/* 1. Flagship Core Volumes */}
          <div className="space-y-3">
            <h3 className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
              {ui.flagshipLabel}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {flagshipVolumes.map(({ id, icon: IconComp }) => {
                const vol = DUA_VOLUMES.find((v) => v.id === id)!;
                const desc = VOLUME_DESC[id];
                const count = countsByVol[id] || 0;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => goToVolume(id)}
                    className="group text-start rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/80 hover:bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] p-5 transition-all cursor-pointer flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="w-10 h-10 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
                          <IconComp className="w-5 h-5" />
                        </span>
                        <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                          {formatDigits(count, isAr)} {ui.duasWord}
                        </span>
                      </div>

                      <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] leading-snug">
                        {isAr ? vol.ar : vol.en}
                      </h4>

                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {isAr ? desc.ar : desc.en}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      <span>{ui.openSection}</span>
                      <NextIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 1b. Sheikh Al-Shaarawi Supplications (Audio & Text) directly under Flagship Duas */}
          <div className="pt-2 border-t border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() =>
                navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'shaarawi-duas' })
              }
              className="w-full group text-start rounded-2xl border border-[var(--zahed-gold)]/70 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:opacity-95 p-5 sm:p-6 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="w-12 h-12 rounded-2xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] flex items-center justify-center shrink-0">
                  <Volume2 className="w-6 h-6" />
                </span>
                <div className="space-y-1 min-w-0">
                  <h4 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
                    {(SHAARAWI_UI[locale] || SHAARAWI_UI.en).sectionTitle}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 leading-relaxed max-w-2xl">
                    {(SHAARAWI_UI[locale] || SHAARAWI_UI.en).sectionSubtitle}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--zahed-gold)] shrink-0">
                <span>{ui.openSection}</span>
                <NextIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </div>
            </button>
          </div>

          {/* 2. Practical Daily Adhkar & Worship Tools */}
          <div className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
            <h3 className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
              {ui.dailyToolsLabel}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {dailyTools.map((tool) => {
                const IconComp = tool.icon;
                return (
                  <button
                    key={tool.branch}
                    type="button"
                    onClick={() =>
                      navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: tool.branch })
                    }
                    className="group text-start rounded-2xl border border-emerald-700/25 bg-emerald-950/5 dark:bg-emerald-950/20 hover:border-[var(--zahed-gold)] p-4 transition-all cursor-pointer flex items-start gap-3.5"
                  >
                    <span className="w-10 h-10 rounded-xl bg-emerald-800/15 dark:bg-emerald-800/40 text-[var(--zahed-petrol)] dark:text-emerald-300 flex items-center justify-center shrink-0">
                      <IconComp className="w-5 h-5" />
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="font-editorial text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)]">
                        {isAr ? tool.titleAr : tool.titleEn}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {isAr ? tool.descAr : tool.descEn}
                      </p>
                    </div>
                    <NextIcon className="w-4 h-4 text-[var(--accent-secondary)] shrink-0 mt-1" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Additional Specialized Dua Volumes */}
          <div className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
            <h3 className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
              {ui.moreVolumesLabel}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {secondaryVolumes.map(({ id }) => {
                const vol = DUA_VOLUMES.find((v) => v.id === id)!;
                const count = countsByVol[id] || 0;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => goToVolume(id)}
                    className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] p-4 transition-all cursor-pointer flex flex-col justify-between gap-2.5"
                  >
                    <div className="space-y-1">
                      <div className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                        {formatDigits(count, isAr)} {ui.duasWord}
                      </div>
                      <div className="font-editorial text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] leading-snug">
                        {isAr ? vol.ar : vol.en}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      <span>{ui.openSection}</span>
                      <NextIcon className="w-3.5 h-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Authenticity Charter */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                {ui.authenticityTitle}
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {ui.authenticityDesc}
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // SHEIKH AL-SHAARAWI DUAS (AUTHENTIC VOICE + FULL TEXT + STUDIO VIDEO/IMAGE)
  // =========================================================================
  if (view.kind === 'shaarawi_duas') {
    const shaarawiUi = SHAARAWI_UI[locale] || SHAARAWI_UI.en;
    return (
      <div className="space-y-4">
        {renderSecondarySubBar(shaarawiUi.sectionTitle)}
        <ShaarawiDuasView focusDuaId={view.focusDuaId} />
      </div>
    );
  }

  // =========================================================================
  // STANDALONE EMERALD-GOLD WORSHIP SANCTUARY SUITE (FULL REPLACEMENT)
  // =========================================================================
  if (view.kind === 'live_tool') {
    switch (view.toolBranch) {
      case 'tasbih':
        return <DailyTasbihWorkspace />;
      case 'prayer':
        return <PrayerTimesWorkspace />;
      case 'adhkar-daily':
        return <DailyAdhkarWorkspace />;
      case 'qibla':
        return <QiblaCompassWorkspace />;
      case 'monthly-schedule':
      case 'hijri':
        return <MonthlyScheduleWorkspace />;
      case 'saved-worship':
        return <WorshipSavedWorkspace />;
    }
  }

  // =========================================================================
  // LEVEL 2: DEDICATED VOLUME LIST PAGE (SCROLL TOP 0, ZERO CLUTTER)
  // =========================================================================
  if (view.kind === 'volume_list') {
    const volId = view.volumeId;
    const vol = DUA_VOLUMES.find((v) => v.id === volId)!;
    const volDesc = VOLUME_DESC[volId];
    const items = COMPREHENSIVE_VERIFIED_DUAS.filter((d) => d.volume === volId);
    const q = searchQuery.trim().toLowerCase();
    const filtered = !q
      ? items
      : items.filter((d) =>
          [d.titleAr, d.titleEn, d.textAr, d.textEn, d.sourceAr, d.noteAr]
            .join(' ')
            .toLowerCase()
            .includes(q)
        );

    return (
      <div className="space-y-4">
        {renderSecondarySubBar(isAr ? vol.ar : vol.en)}

        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                {formatDigits(items.length, isAr)} {ui.duasWord}
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                {isAr ? vol.ar : vol.en}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                {isAr ? volDesc.ar : volDesc.en}
              </p>
            </div>

            <div className="relative w-full sm:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="w-full min-h-[40px] ps-9 pe-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-8 text-center space-y-3">
              <p className="text-sm text-[var(--text-secondary)]">{ui.noResults}</p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
              >
                {ui.resetSearch}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((dua, idx) => {
                const isLast = lastProgress?.itemId === dua.id;
                return (
                  <button
                    key={dua.id}
                    type="button"
                    onClick={() =>
                      navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: dua.id })
                    }
                    className={`group text-start rounded-2xl border p-5 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                      isLast
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/10'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)]'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[var(--accent-secondary)] tabular-nums">
                          {formatDigits(idx + 1, isAr)}
                        </span>
                        {isLast && (
                          <span className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                            · {ui.lastReadBadge}
                          </span>
                        )}
                      </div>

                      <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] leading-snug">
                        {isAr ? dua.titleAr : dua.titleEn}
                      </h3>

                      <p
                        dir={isAr ? 'rtl' : 'ltr'}
                        className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug"
                      >
                        {isAr ? dua.textAr : dua.textEn}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2 text-xs">
                      <span className="text-[var(--text-muted)] break-words leading-snug max-w-[65%]">
                        {isAr ? dua.sourceAr : dua.sourceEn}
                      </span>
                      <span className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1 shrink-0">
                        <span>{isAr ? 'افتح الدعاء' : 'Open Dua'}</span>
                        <NextIcon className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 3: DEDICATED SINGLE DUA READER (FULL FOCUS, STANDARD 2-ROW TOOLBAR)
  // =========================================================================
  const dua = view.dua;
  const parentVol = DUA_VOLUMES.find((v) => v.id === dua.volume)!;
  const volItems = COMPREHENSIVE_VERIFIED_DUAS.filter((d) => d.volume === dua.volume);
  const currentIdx = volItems.findIndex((d) => d.id === dua.id);
  const prevDua = currentIdx > 0 ? volItems[currentIdx - 1] : null;
  const nextDua =
    currentIdx >= 0 && currentIdx < volItems.length - 1 ? volItems[currentIdx + 1] : null;

  const speechSegments = buildDuaSpeechSegments(dua, locale);
  const fullPlainText = isAr
    ? `${dua.titleAr}. ${dua.textAr}. ${dua.noteAr}`
    : `${dua.titleEn}. ${dua.textEn}. ${dua.noteEn}`;

  const handleCopy = async () => {
    const content = isAr
      ? `${dua.titleAr}\n\n${dua.textAr}\n\nالمصدر: ${dua.sourceAr}\n${dua.noteAr}\n— موسوعة الزاهد`
      : `${dua.titleEn}\n\n${dua.textAr}\n${dua.textEn}\n\nSource: ${dua.sourceEn}\n${dua.noteEn}\n— Al-Zahid Encyclopedia`;
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(dua.id);
      window.setTimeout(() => setCopiedId((cur) => (cur === dua.id ? null : cur)), 1800);
    } catch {
      // ignore
    }
  };

  const handleOpenStudio = () => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? `الأدعية والأذكار · ${parentVol.ar}` : `Duas & Adhkar · ${parentVol.en}`,
        mainText: isAr ? dua.textAr : dua.textEn,
        source: isAr ? dua.sourceAr : dua.sourceEn,
        isQuranText: Boolean(dua.quranRef),
        lockedContent: true,
      },
      navigate
    );
  };

  return (
    <div className="space-y-4">
      {renderSecondarySubBar(isAr ? parentVol.ar : parentVol.en, {
        label: ui.backToList,
        onClick: () => goToVolume(dua.volume),
      })}

      {/* Compact Prev/Next Navigation */}
      <nav className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2">
        <button
          type="button"
          disabled={!prevDua}
          onClick={() =>
            prevDua && navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: prevDua.id })
          }
          className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
        >
          <BackIcon className="w-3.5 h-3.5 shrink-0" />
          <span>{ui.prevDua}</span>
        </button>

        <span className="px-2 text-xs font-bold text-[var(--text-muted)] tabular-nums">
          {formatDigits(currentIdx + 1, isAr)} / {formatDigits(volItems.length, isAr)}
        </span>

        <button
          type="button"
          disabled={!nextDua}
          onClick={() =>
            nextDua && navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: nextDua.id })
          }
          className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
        >
          <span>{ui.nextDua}</span>
          <NextIcon className="w-3.5 h-3.5 shrink-0" />
        </button>
      </nav>

      {/* Dedicated Full-Focus Dua Reader */}
      <article className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6 shadow-xs">
        <EditorialActionToolbar
          speechId={`adhkar_dua_${dua.id}_${locale}`}
          speechText={fullPlainText}
          speechSegments={speechSegments}
          speechLang={locale}
          voiceStyle="dua"
          onCopy={handleCopy}
          copied={copiedId === dua.id}
          copyLabel={ui.copyText}
          copiedLabel={ui.copied}
          exportRowLabel={ui.exportRowLabel}
          onExportImage={() => downloadDuaCardPng(dua, isAr)}
          exportImageLabel={ui.exportImage}
          onExportPdf={() => printDuaPdf(dua, isAr)}
          exportPdfLabel={ui.exportPdf}
          onOpenStudio={handleOpenStudio}
          openStudioLabel={ui.openStudio}
          audioHint={ui.jibrilAutoNote}
        />

        <header className="space-y-2 border-b border-[var(--border-hairline)] pb-4">
          <div className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
            {isAr ? parentVol.ar : parentVol.en} · {formatDigits(currentIdx + 1, isAr)} /{' '}
            {formatDigits(volItems.length, isAr)}
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
            {isAr ? dua.titleAr : dua.titleEn}
          </h2>
        </header>

        {/* Verbatim Dua Text */}
        <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-4">
          <div
            dir="rtl"
            className="font-scripture text-xl sm:text-2xl leading-[2.15] text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] font-semibold whitespace-pre-line"
          >
            {dua.textAr}
          </div>

          {!isAr && (
            <p className="text-sm sm:text-base text-[var(--text-secondary)] italic leading-relaxed border-t border-[var(--border-hairline)] pt-3">
              “{dua.textEn}”
            </p>
          )}

          {dua.quranRef && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]">
              <QuranVerseTafsirButton
                surah={dua.quranRef.surah}
                ayah={dua.quranRef.fromAyah}
                endAyah={dua.quranRef.toAyah}
                arabicText={dua.textAr.replace(/[﴿﴾]/g, '')}
                fallbackTranslationEn={dua.textEn}
              />
              <button
                type="button"
                onClick={() => {
                  try {
                    sessionStorage.setItem(
                      'zahed_quran_jump_target',
                      JSON.stringify({
                        surah: dua.quranRef!.surah,
                        ayah: dua.quranRef!.fromAyah,
                        launchMode: 'read_only',
                      })
                    );
                  } catch {
                    // ignore
                  }
                  navigate({ view: 'encyclopedia', slug: 'quran' });
                }}
                className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
              >
                {ui.openInMushaf}
              </button>
            </div>
          )}
        </section>

        {/* Verified Source & Benefit */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="rounded-2xl border border-emerald-600/25 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-1.5">
            <div className="text-xs font-bold text-emerald-900 dark:text-emerald-300">
              {ui.sourceLabel}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-relaxed">
              {isAr ? dua.sourceAr : dua.sourceEn}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-1.5">
            <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {ui.benefitLabel}
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {isAr ? dua.noteAr : dua.noteEn}
            </p>
          </div>
        </section>

        {/* Bottom Prev / Next */}
        <footer className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            disabled={!prevDua}
            onClick={() =>
              prevDua && navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: prevDua.id })
            }
            className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
          >
            <BackIcon className="w-4 h-4 shrink-0" />
            <span>{prevDua ? (isAr ? prevDua.titleAr : prevDua.titleEn) : ui.prevDua}</span>
          </button>

          <button
            type="button"
            disabled={!nextDua}
            onClick={() =>
              nextDua && navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: nextDua.id })
            }
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span>{nextDua ? (isAr ? nextDua.titleAr : nextDua.titleEn) : ui.nextDua}</span>
            <NextIcon className="w-4 h-4 shrink-0" />
          </button>
        </footer>
      </article>
    </div>
  );
};
