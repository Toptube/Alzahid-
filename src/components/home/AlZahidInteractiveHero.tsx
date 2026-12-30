import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Gamepad2,
  Headphones,
  Heart,
  Home,
  LayoutGrid,
  MessageCircle,
  Moon,
  MoonStar,
  Music,
  Scale,
  Search,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useCms } from '../../context/CmsContext';
import { ENCYCLOPEDIAS } from '../../data/encyclopedias';
import { CATALOG_STATS } from '../../data/catalogStats';
import type { AppLocale } from '../../i18n/languages';
import type { AppRoute } from '../../types/zahed';
import { resolvePublicAssetUrl } from '../../lib/publicAssetUrl';
const openFounderLetterModal = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('zahed:open-founder-letter'));
  }
};
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { formatDigits } from '../../lib/arabicDigits';

const TOTAL_ENCYCLOPEDIAS_COUNT = CATALOG_STATS.totalEncyclopedias;
const TOTAL_BOOKS_COUNT = CATALOG_STATS.totalBooks;
const TOTAL_COUNT_AR = TOTAL_ENCYCLOPEDIAS_COUNT.toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
const TOTAL_BOOKS_AR = TOTAL_BOOKS_COUNT.toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

/** Playful, kid-friendly illustrated icon for "عالم الحواديت" in Al-Zahid green, warm beige & gold */
const StoriesWorldKidsIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Soft warm cream-beige glow behind storybook */}
    <circle cx="20" cy="18" r="16" fill="#F5EEDB" fillOpacity="0.8" />
    {/* Smiling Golden Crescent Moon peeking above the book */}
    <path
      d="M22.2 5.2C17.8 5.8 14.8 9.6 15.3 13.8C15.8 18 19.6 20.9 23.8 20.4C25.9 20.1 27.7 19 28.9 17.4C26.4 17.6 24.1 16 23.6 13.4C23.1 10.8 24.5 8.1 26.8 7C25.5 5.6 23.9 5 22.2 5.2Z"
      fill="#EAB308"
      stroke="#B47B1B"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    {/* Friendly eye & gentle warm smile on the crescent */}
    <circle cx="19.5" cy="12.2" r="0.9" fill="#0D3B38" />
    <path d="M19.8 14.4C20.5 15 21.4 15 22 14.4" stroke="#92400E" strokeWidth="1" strokeLinecap="round" />
    {/* Twinkling Gold & Emerald Stars */}
    <path
      d="M9.5 8.5L10.3 10.4L12.2 11.2L10.3 12L9.5 13.9L8.7 12L6.8 11.2L8.7 10.4L9.5 8.5Z"
      fill="#D99B26"
    />
    <path
      d="M32 9.2L32.6 10.6L34 11.2L32.6 11.8L32 13.2L31.4 11.8L30 11.2L31.4 10.6L32 9.2Z"
      fill="#10B981"
    />
    <circle cx="13.8" cy="7.5" r="1.1" fill="#15803D" />
    {/* Open Warm Beige Kids Storybook */}
    <path
      d="M5.5 22.2C5.5 21.1 6.4 20.2 7.5 20.3C11.8 20.7 15.8 21.8 19.5 24.1V34.6C15.7 32.5 11.7 31.6 7.3 31.3C6.3 31.2 5.5 30.4 5.5 29.4V22.2Z"
      fill="#FFFDF5"
      stroke="#0F5146"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M34.5 22.2C34.5 21.1 33.6 20.2 32.5 20.3C28.2 20.7 24.2 21.8 20.5 24.1V34.6C24.3 32.5 28.3 31.6 32.7 31.3C33.7 31.2 34.5 30.4 34.5 29.4V22.2Z"
      fill="#F7F1DF"
      stroke="#0F5146"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Rich Forest-Green Book Cover Rim & Spine */}
    <path
      d="M4.2 24.4V31.4C4.2 32.5 5 33.3 6.1 33.4C10.9 33.8 15.3 34.8 19.5 36.8C20 37 20 37 20.5 36.8C24.7 34.8 29.1 33.8 33.9 33.4C35 33.3 35.8 32.5 35.8 31.4V24.4"
      stroke="#2D5A27"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Story Page Lines */}
    <path d="M9.2 24.4H15.5M9.2 27.5H15.2" stroke="#15803D" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M24.5 24.4H30.8M24.8 27.5H30.8" stroke="#C9962B" strokeWidth="1.4" strokeLinecap="round" />
    {/* Warm Golden Spark in Book Center */}
    <circle cx="20" cy="22.3" r="1.6" fill="#D99B26" />
  </svg>
);

/** Chic illuminated parchment & golden quill icon for "حِكَم وأقوال مأثورة" */
const WisdomQuillScrollIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Soft warm gold glow */}
    <circle cx="20" cy="20" r="16" fill="#F5EEDB" fillOpacity="0.85" />
    {/* Royal Parchment Scroll */}
    <path
      d="M11 9.5C11 7.8 12.3 6.5 14 6.5H26.5C28.2 6.5 29.5 7.8 29.5 9.5V28.5C29.5 30.2 28.2 31.5 26.5 31.5H12.5C10.8 31.5 9.5 30.2 9.5 28.5V11C9.5 10.2 10.2 9.5 11 9.5Z"
      fill="#FFFDF5"
      stroke="#0F5146"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Top & Bottom Scroll Gold Accents */}
    <rect x="9" y="6" width="21" height="3.2" rx="1.6" fill="#D9A441" stroke="#8C6214" strokeWidth="1" />
    <rect x="8" y="30" width="20" height="3.2" rx="1.6" fill="#D9A441" stroke="#8C6214" strokeWidth="1" />
    {/* Delicate Arabic Calligraphy Lines */}
    <path d="M14 14.5H24.5M14 18.5H23M14 22.5H20" stroke="#0F5146" strokeWidth="1.4" strokeLinecap="round" />
    {/* Golden Calligraphy Feather Quill */}
    <path
      d="M32.5 8.5C28 10 24.2 14.2 22.2 19.6L20.5 24.4L25.3 22.7C30.4 20.6 33.8 15.8 34.4 10.6C34.5 9.4 33.6 8.1 32.5 8.5Z"
      fill="#EAB308"
      stroke="#0D3B38"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path d="M21 24L31.5 11.5" stroke="#8C6214" strokeWidth="1.1" strokeLinecap="round" />
    {/* Subtle Emerald Sparkle */}
    <path
      d="M32 25.5L32.7 27.1L34.3 27.8L32.7 28.5L32 30.1L31.3 28.5L29.7 27.8L31.3 27.1L32 25.5Z"
      fill="#0F766E"
    />
  </svg>
);

const FOUNDER_LETTER_TRIGGER_LABELS: Record<AppLocale, string> = {
  ar: 'رسالتي — رسالة من قلب أب',
  en: 'My Letter — A Father’s Message',
  es: 'Mi carta — Mensaje de un padre',
  fr: 'Ma lettre — Message d’un père',
  nl: 'Mijn brief — Boodschap van een vader',
  de: 'Mein Brief — Botschaft eines Vaters',
  tr: 'Mesajım — Bir Babanın Mektubu',
  id: 'Pesan Saya — Pesan Seorang Ayah',
  it: 'La mia lettera — Messaggio di un padre',
};

const PRAYER_POPUP_LABELS: Record<
  AppLocale,
  {
    triggerAria: string;
    title: string;
    nextPrayerLabel: string;
    openFullBtn: string;
    closeLabel: string;
    todayPrefix: string;
    prayers: Record<'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha', string>;
  }
> = {
  ar: {
    triggerAria: 'عرض مواقيت الصلاة لليوم',
    title: 'مواقيت الصلاة اليوم',
    nextPrayerLabel: 'الصلاة القادمة',
    openFullBtn: 'مواقيت الصلاة وبوصلة القبلة كاملة',
    closeLabel: 'إغلاق',
    todayPrefix: 'اليوم',
    prayers: {
      fajr: 'الفجر',
      sunrise: 'الشروق',
      dhuhr: 'الظهر',
      asr: 'العصر',
      maghrib: 'المغرب',
      isha: 'العشاء',
    },
  },
  en: {
    triggerAria: 'Show today’s prayer times',
    title: 'Today’s Prayer Times',
    nextPrayerLabel: 'Next Prayer',
    openFullBtn: 'Full Prayer Times & Qibla Compass',
    closeLabel: 'Close',
    todayPrefix: '',
    prayers: {
      fajr: 'Fajr',
      sunrise: 'Sunrise',
      dhuhr: 'Dhuhr',
      asr: 'Asr',
      maghrib: 'Maghrib',
      isha: 'Isha',
    },
  },
  es: {
    triggerAria: 'Ver horarios de oración de hoy',
    title: 'Horarios de oración de hoy',
    nextPrayerLabel: 'Próxima oración',
    openFullBtn: 'Horarios completos y brújula Qibla',
    closeLabel: 'Cerrar',
    todayPrefix: '',
    prayers: {
      fajr: 'Fajr',
      sunrise: 'Amanecer',
      dhuhr: 'Dhuhr',
      asr: 'Asr',
      maghrib: 'Maghrib',
      isha: 'Isha',
    },
  },
  fr: {
    triggerAria: 'Voir les horaires de prière du jour',
    title: 'Horaires de prière du jour',
    nextPrayerLabel: 'Prochaine prière',
    openFullBtn: 'Horaires complets et boussole Qibla',
    closeLabel: 'Fermer',
    todayPrefix: '',
    prayers: {
      fajr: 'Fajr',
      sunrise: 'Lever du soleil',
      dhuhr: 'Dhuhr',
      asr: 'Asr',
      maghrib: 'Maghrib',
      isha: 'Isha',
    },
  },
  nl: {
    triggerAria: 'Gebedstijden van vandaag tonen',
    title: 'Gebedstijden van vandaag',
    nextPrayerLabel: 'Volgende gebed',
    openFullBtn: 'Volledige gebedstijden & Qibla',
    closeLabel: 'Sluiten',
    todayPrefix: '',
    prayers: {
      fajr: 'Fajr',
      sunrise: 'Zonsopgang',
      dhuhr: 'Dhuhr',
      asr: 'Asr',
      maghrib: 'Maghrib',
      isha: 'Isha',
    },
  },
  de: {
    triggerAria: 'Heutige Gebetszeiten anzeigen',
    title: 'Heutige Gebetszeiten',
    nextPrayerLabel: 'Nächstes Gebet',
    openFullBtn: 'Alle Gebetszeiten & Qibla-Kompass',
    closeLabel: 'Schließen',
    todayPrefix: '',
    prayers: {
      fajr: 'Fadschr',
      sunrise: 'Sonnenaufgang',
      dhuhr: 'Dhuhr',
      asr: 'Asr',
      maghrib: 'Maghrib',
      isha: 'Ischa',
    },
  },
  tr: {
    triggerAria: 'Bugünün namaz vakitlerini göster',
    title: 'Bugünün Namaz Vakitleri',
    nextPrayerLabel: 'Sıradaki Namaz',
    openFullBtn: 'Tüm Vakitler ve Kıble Pusulası',
    closeLabel: 'Kapat',
    todayPrefix: '',
    prayers: {
      fajr: 'İmsak / Sabah',
      sunrise: 'Güneş',
      dhuhr: 'Öğle',
      asr: 'İkindi',
      maghrib: 'Akşam',
      isha: 'Yatsı',
    },
  },
  id: {
    triggerAria: 'Tampilkan jadwal salat hari ini',
    title: 'Jadwal Salat Hari Ini',
    nextPrayerLabel: 'Salat Berikutnya',
    openFullBtn: 'Jadwal Lengkap & Kompas Kiblat',
    closeLabel: 'Tutup',
    todayPrefix: '',
    prayers: {
      fajr: 'Subuh',
      sunrise: 'Terbit',
      dhuhr: 'Zuhur',
      asr: 'Asar',
      maghrib: 'Magrib',
      isha: 'Isya',
    },
  },
  it: {
    triggerAria: 'Mostra gli orari di preghiera di oggi',
    title: 'Orari di preghiera di oggi',
    nextPrayerLabel: 'Prossima preghiera',
    openFullBtn: 'Orari completi e bussola Qibla',
    closeLabel: 'Chiudi',
    todayPrefix: '',
    prayers: {
      fajr: 'Fajr',
      sunrise: 'Alba',
      dhuhr: 'Dhuhr',
      asr: 'Asr',
      maghrib: 'Maghrib',
      isha: 'Isha',
    },
  },
};

/** Compact White Envelope with a Small Emerald-Green Heart perched on top */
const WhiteEnvelopeGreenHeartIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 28 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* White envelope body */}
    <rect
      x="2.2"
      y="7.2"
      width="23.6"
      height="16.4"
      rx="3.2"
      fill="#FFFFFF"
      stroke="#123B46"
      strokeWidth="1.5"
    />
    {/* Envelope inner fold lines */}
    <path
      d="M3.4 8.6L14 16.4L24.6 8.6"
      stroke="#C6A15B"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3.6 22.2L10.2 15.8M24.4 22.2L17.8 15.8"
      stroke="#123B46"
      strokeOpacity="0.28"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Small emerald-green heart perched on top of the white envelope */}
    <path
      d="M14 11.4C13.8 11.2 9.4 8.3 9.4 5.5C9.4 3.85 10.7 2.6 12.25 2.6C13.15 2.6 13.75 3.08 14 3.62C14.25 3.08 14.85 2.6 15.75 2.6C17.3 2.6 18.6 3.85 18.6 5.5C18.6 8.3 14.2 11.2 14 11.4Z"
      fill="#16A34A"
      stroke="#FFFFFF"
      strokeWidth="1.35"
      strokeLinejoin="round"
    />
  </svg>
);

/** Luxurious 3D Embossed Mosque Icon — Golden-beige on dark emerald, olive-emerald on light beige */
const EmbossedMosque3DIcon: React.FC<{ className?: string }> = ({
  className = 'w-11 h-11 sm:w-12 sm:h-12',
}) => {
  return (
    <span className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <img
        src={resolvePublicAssetUrl('assets/icons/mosque-3d-gold.webp')}
        alt=""
        aria-hidden="true"
        width={48}
        height={48}
        loading="eager"
        decoding="async"
        className="hidden dark:block w-full h-full object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.52)]"
      />
      <img
        src={resolvePublicAssetUrl('assets/icons/mosque-3d-emerald.webp')}
        alt=""
        aria-hidden="true"
        width={48}
        height={48}
        loading="eager"
        decoding="async"
        className="block dark:hidden w-full h-full object-contain drop-shadow-[0_4px_7px_rgba(20,66,51,0.34)]"
      />
    </span>
  );
};

/** 3D Embossed Antique Gold Medallion Icon for Daily Faith / Wird — matching EmbossedMosque3DIcon craft */
const EmbossedWirdMedallionIcon: React.FC<{ className?: string }> = ({
  className = 'w-11 h-11 sm:w-12 sm:h-12',
}) => {
  return (
    <span className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          {/* Soft ambient grounding shadow — matte antique craft, no glossy glare */}
          <filter id="zwm-drop" x="-14%" y="-12%" width="128%" height="132%">
            <feDropShadow dx="0" dy="2.8" stdDeviation="2.4" floodColor="#071A14" floodOpacity="0.42" />
          </filter>

          {/* Outer sculpted emerald disc bevel */}
          <linearGradient id="zwm-outer-rim" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2F8A6C" />
            <stop offset="32%" stopColor="#17604A" />
            <stop offset="72%" stopColor="#0B3A2C" />
            <stop offset="100%" stopColor="#06251B" />
          </linearGradient>

          {/* Secondary raised inner bevel collar */}
          <linearGradient id="zwm-bevel-ring" x1="14" y1="12" x2="50" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3A9B7A" />
            <stop offset="48%" stopColor="#1C6B52" />
            <stop offset="100%" stopColor="#0D4030" />
          </linearGradient>

          {/* Recessed dark emerald interior cavity */}
          <linearGradient id="zwm-cavity-bg" x1="16" y1="14" x2="48" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#062119" />
            <stop offset="45%" stopColor="#0B3528" />
            <stop offset="100%" stopColor="#144B39" />
          </linearGradient>

          {/* Recessed cavity rim edge (darker top-left for depth, warm gold catch bottom-right) */}
          <linearGradient id="zwm-cavity-edge" x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B2708" />
            <stop offset="50%" stopColor="#7D5819" />
            <stop offset="100%" stopColor="#DEC070" />
          </linearGradient>

          {/* Embossed matte antique gold crescent */}
          <linearGradient id="zwm-crescent-gold" x1="25" y1="14" x2="39" y2="27" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EBD085" />
            <stop offset="52%" stopColor="#C99B3F" />
            <stop offset="100%" stopColor="#8A5F1A" />
          </linearGradient>

          {/* Embossed open 2-page book: left illuminated page & right shaded page */}
          <linearGradient id="zwm-book-left" x1="18" y1="30" x2="32" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EAD084" />
            <stop offset="55%" stopColor="#CFA147" />
            <stop offset="100%" stopColor="#9A6E22" />
          </linearGradient>
          <linearGradient id="zwm-book-right" x1="32" y1="30" x2="46" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D7AD56" />
            <stop offset="58%" stopColor="#B4842E" />
            <stop offset="100%" stopColor="#7F5817" />
          </linearGradient>
          <linearGradient id="zwm-book-base" x1="18" y1="43" x2="46" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A97B29" />
            <stop offset="50%" stopColor="#7B5515" />
            <stop offset="100%" stopColor="#52370B" />
          </linearGradient>
        </defs>

        {/* Rounded-edge emerald medallion disc with raised bevel & soft shadow */}
        <g filter="url(#zwm-drop)">
          {/* Outer rounded-edge medallion body */}
          <rect
            x="5"
            y="5"
            width="54"
            height="54"
            rx="19"
            fill="url(#zwm-outer-rim)"
          />
          {/* Raised top-left warm gold edge & inner bevel */}
          <rect
            x="6.2"
            y="6.2"
            width="51.6"
            height="51.6"
            rx="17.8"
            fill="none"
            stroke="#E7CA7E"
            strokeOpacity="0.95"
            strokeWidth="1.5"
          />
          <rect
            x="7.8"
            y="7.8"
            width="48.4"
            height="48.4"
            rx="16.2"
            fill="url(#zwm-bevel-ring)"
            stroke="#C9A24A"
            strokeOpacity="0.5"
            strokeWidth="0.9"
          />

          {/* Recessed dark emerald interior cavity */}
          <rect
            x="11.5"
            y="11.5"
            width="41"
            height="41"
            rx="13"
            fill="url(#zwm-cavity-bg)"
            stroke="url(#zwm-cavity-edge)"
            strokeWidth="1.6"
          />
          {/* Subtle inner cavity top-left inset depth shadow */}
          <path
            d="M13 24.5 C13 17.6 17.6 13 24.5 13 L40 13"
            stroke="#03140E"
            strokeOpacity="0.72"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Small golden crescent accent at top-right of cavity */}
          <path
            d="M32.4 16.4 C29.3 16.8 27.1 19.5 27.5 22.6 C27.9 25.6 30.7 27.7 33.8 27.2 C35.1 27 36.2 26.3 37 25.3 C35.2 25.5 33.5 24.4 33.1 22.6 C32.7 20.8 33.6 19.1 35.1 18.2 C34.3 17 33.4 16.3 32.4 16.4 Z"
            transform="translate(24.46 6.12) scale(0.6)"
            fill="#041812"
            fillOpacity="0.58"
          />
          <path
            d="M32.4 16.4 C29.3 16.8 27.1 19.5 27.5 22.6 C27.9 25.6 30.7 27.7 33.8 27.2 C35.1 27 36.2 26.3 37 25.3 C35.2 25.5 33.5 24.4 33.1 22.6 C32.7 20.8 33.6 19.1 35.1 18.2 C34.3 17 33.4 16.3 32.4 16.4 Z"
            transform="translate(23.56 4.92) scale(0.6)"
            fill="url(#zwm-crescent-gold)"
            stroke="#7B5516"
            strokeWidth="0.5"
            strokeLinejoin="round"
          />

          {/* Open 2-page book centered prominently in cavity */}
          <g transform="translate(-5.76 -6.75) scale(1.18)">
            {/* Recessed book shadow */}
            <path
              d="M17.5 34.4 C21.8 32.2 27.6 32.3 32 34.8 C36.4 32.3 42.2 32.2 46.5 34.4 L46.5 45.2 C42.1 43.3 36.4 43.4 32 45.8 C27.6 43.4 21.9 43.3 17.5 45.2 Z"
              transform="translate(0.8 1.5)"
              fill="#031510"
              fillOpacity="0.62"
            />
            {/* Book lower cover rim */}
            <path
              d="M17.2 44.3 C21.7 42.6 27.5 42.8 32 45.2 C36.5 42.8 42.3 42.6 46.8 44.3 L46.2 46.5 C41.9 44.9 36.5 45.1 32 47.4 C27.5 45.1 22.1 44.9 17.8 46.5 Z"
              fill="url(#zwm-book-base)"
            />
            {/* Left sculpted page */}
            <path
              d="M17.8 33.2 C22.1 31.1 27.8 31.3 31.8 33.9 L31.8 44.6 C27.6 42.4 22.1 42.2 17.8 44.1 Z"
              fill="url(#zwm-book-left)"
              stroke="#785315"
              strokeWidth="0.7"
              strokeLinejoin="round"
            />
            {/* Right sculpted page */}
            <path
              d="M46.2 33.2 C41.9 31.1 36.2 31.3 32.2 33.9 L32.2 44.6 C36.4 42.4 41.9 42.2 46.2 44.1 Z"
              fill="url(#zwm-book-right)"
              stroke="#6C4911"
              strokeWidth="0.7"
              strokeLinejoin="round"
            />
            {/* Center book spine groove */}
            <line
              x1="32"
              y1="33.8"
              x2="32"
              y2="45"
              stroke="#5D3E0D"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Subtle carved text lines on both pages */}
            <path
              d="M21 36.2 C23.6 35.4 26.8 35.6 29.2 36.6 M21 39.2 C23.6 38.4 26.8 38.6 29.2 39.6"
              stroke="#6F4C13"
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path
              d="M34.8 36.6 C37.2 35.6 40.4 35.4 43 36.2 M34.8 39.6 C37.2 38.6 40.4 38.4 43 39.2"
              stroke="#5F3F0E"
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </span>
  );
};

interface HeroShellCopy {
  welcomeTitle: string;
  manifestoLeadLine1: string;
  manifestoLeadLine2: string;
  manifestoParagraphs: [string, string, string];
  manifestoClosing: string;
  tourHeading: string;
  tourHint: string;
  prevBtn: string;
  nextBtn: string;
  backBtn: string;
  homeBtn: string;
  exploreAllBtn: string;
  methodologyBtn: string;
  includedLabel: string;
  prayerBtn: string;
  fastingBtn: string;
  nextPrayerPrefix: string;
}

const HERO_SHELL_COPY: Record<AppLocale, HeroShellCopy> = {
  ar: {
    welcomeTitle: 'مرحبًا بك في عالم الزاهد',
    manifestoLeadLine1: 'هنا لا نبني مجرد معرفة دينية...',
    manifestoLeadLine2: 'بل نسعى لبناء كيان.. أوله أنت كإنسان',
    manifestoParagraphs: [
      'إنسان لا يكتفي بأن يعرف دينه، بل يجعل الناس ترى أثره في أخلاقه. لا يتحدث عن الأمانة، بل يكون أمينًا. ولا يدعو إلى الرحمة، بل يكون رحيمًا بمن حوله.',
      'فالدين ليس عبارات تُردَّد، بل إيمان يظهر في السلوك، وأخلاق فرسان تُترجمها الأفعال قبل الأقوال.',
      'نؤمن أن بناء المجتمع يبدأ ببناء الإنسان؛ إنسان يعرف حق الله، ويحسن معاملة خلقه، ويكون في بيته قدوة، وفي عمله أمينًا، وفي حياته نافعًا. أبًا يصنع الأمان، وأمًا تمنح الحنان، وأسرةً تتربى على الحب والاحترام، وأجيالًا تحمل الخير لمن حولها.',
    ],
    manifestoClosing:
      'فالزهد ليس فراغ اليد من الدنيا… ولكن فراغ القلب منها؛ أن تعيش فيها بقلبٍ عامر بالإيمان، ويدٍ تنفع، وخُلُقٍ يترك أثرًا طيبًا.',
    tourHeading: 'جولة تفاعلية في كل أقسام عالم الزاهد',
    tourHint: 'اضغط على أي قسم لفتحه مباشرة في صفحة كاملة مع التنقّل بين الأقسام',
    prevBtn: 'السابق',
    nextBtn: 'التالي',
    backBtn: 'رجوع للجولة',
    homeBtn: 'الرئيسية',
    exploreAllBtn: `تصفّح كل الموسوعات والكتب (${TOTAL_COUNT_AR} موسوعة · ${TOTAL_BOOKS_AR}+ كتاب)`,
    methodologyBtn: 'منهجية التوثيق والأمانة',
    includedLabel: 'الأقسام المرتبطة في هذه المحطة:',
    prayerBtn: 'المواقيت والقبلة',
    fastingBtn: 'متابع الصيام ورمضان',
    nextPrayerPrefix: 'الصلاة القادمة:',
  },
  en: {
    welcomeTitle: 'Welcome to the World of Al-Zahid',
    manifestoLeadLine1: 'Here, we do not merely build religious knowledge…',
    manifestoLeadLine2: 'We strive to build a living edifice… beginning with you as a human being.',
    manifestoParagraphs: [
      'A person who is not content merely knowing their faith, but lets others see its light in their character—who does not just speak of trustworthiness, but is trustworthy; and does not merely preach mercy, but is merciful to everyone around them.',
      'For faith is not phrases repeated on the tongue, but conviction lived through conduct, and noble chivalry translated into deeds before words.',
      'We believe that building society begins with building the human being: one who honors the rights of Allah, treats His creation with excellence, leads by example at home, remains honest at work, and brings benefit through life—a father who builds safety, a mother who gives tenderness, a family raised on love and respect, and generations carrying goodness to the world.',
    ],
    manifestoClosing:
      'For true asceticism (Zuhd) is not an empty hand from the world… but a heart free from attachment to it—living in this world with a heart full of faith, a hand that serves, and character that leaves a lasting, gentle mark.',
    tourHeading: 'Interactive Tour of Every World in Al-Zahid',
    tourHint: 'Tap any section to open its full focused guide with Previous / Next navigation',
    prevBtn: 'Previous',
    nextBtn: 'Next',
    backBtn: 'Back to Tour',
    homeBtn: 'Home',
    exploreAllBtn: `Browse All ${TOTAL_ENCYCLOPEDIAS_COUNT} Encyclopedias & ${TOTAL_BOOKS_COUNT}+ Books`,
    methodologyBtn: 'Verification Methodology',
    includedLabel: 'Encyclopedias in this world:',
    prayerBtn: 'Prayer & Qibla',
    fastingBtn: 'Fasting & Ramadan',
    nextPrayerPrefix: 'Next Prayer:',
  },
  es: {
    welcomeTitle: 'Bienvenido al mundo de Al-Zahid',
    manifestoLeadLine1: 'Aquí no construimos solo conocimiento religioso…',
    manifestoLeadLine2: 'Buscamos edificar un legado vivo… que comienza por ti como ser humano.',
    manifestoParagraphs: [
      'Una persona que no se conforma con conocer su fe, sino que hace visible su huella en su carácter. No habla de la honestidad, sino que es honesta; no solo predica la misericordia, sino que es misericordiosa con quienes la rodean.',
      'Porque la religión no son frases que se repiten, sino fe que se manifiesta en la conducta y nobleza de espíritu que se traduce en hechos antes que en palabras.',
      'Creemos que construir la sociedad comienza por construir a la persona: alguien que conoce el derecho de Dios, trata bien a Su creación, es ejemplo en su hogar, íntegro en su trabajo y útil en su vida; un padre que brinda seguridad, una madre que regala ternura, una familia criada en el amor y el respeto, y generaciones que llevan el bien a su alrededor.',
    ],
    manifestoClosing:
      'Porque el verdadero desapego (Zuhd) no significa tener las manos vacías del mundo… sino el corazón libre de apego a él: vivir en él con un corazón lleno de fe, una mano que ayuda y una ética que deja una huella noble.',
    tourHeading: 'Recorrido interactivo por cada sección de Al-Zahid',
    tourHint: 'Toca cualquier sección para abrir su guía completa con navegación Anterior / Siguiente',
    prevBtn: 'Anterior',
    nextBtn: 'Siguiente',
    backBtn: 'Volver al recorrido',
    homeBtn: 'Inicio',
    exploreAllBtn: `Explorar ${TOTAL_ENCYCLOPEDIAS_COUNT} enciclopedias y ${TOTAL_BOOKS_COUNT}+ libros`,
    methodologyBtn: 'Metodología verificada',
    includedLabel: 'Enciclopedias en esta sección:',
    prayerBtn: 'Oración y Qibla',
    fastingBtn: 'Ayuno y Ramadán',
    nextPrayerPrefix: 'Próxima oración:',
  },
  fr: {
    welcomeTitle: 'Bienvenue dans l’univers d’Al-Zahid',
    manifestoLeadLine1: 'Ici, nous ne bâtissons pas un simple savoir religieux…',
    manifestoLeadLine2: 'Nous œuvrons à bâtir un édifice vivant… qui commence par toi en tant qu’être humain.',
    manifestoParagraphs: [
      'Un être qui ne se contente pas de connaître sa foi, mais qui en laisse rayonner l’effet dans son caractère. Il ne parle pas d’honnêteté, il est honnête ; il n’appelle pas seulement à la miséricorde, il est miséricordieux envers ceux qui l’entourent.',
      'Car la religion n’est pas faite de paroles répétées, mais d’une foi qui se révèle dans le comportement, et d’une noblesse d’âme qui s’exprime par les actes avant les mots.',
      'Nous croyons que bâtir la société commence par bâtir l’être humain : celui qui connaît le droit de Dieu, traite avec bonté Sa création, est un modèle dans son foyer, loyal dans son travail et utile dans sa vie — un père qui offre la sécurité, une mère qui donne la tendresse, une famille élevée dans l’amour et le respect, et des générations porteuses de bien.',
    ],
    manifestoClosing:
      'Car le véritable détachement (Zuhd) n’est pas d’avoir les mains vides de ce monde… mais d’en avoir le cœur libre : y vivre avec un cœur habité par la foi, une main qui sert et un caractère qui laisse une belle empreinte.',
    tourHeading: 'Visite interactive de tous les espaces d’Al-Zahid',
    tourHint: 'Touchez une rubrique pour ouvrir son aperçu complet avec navigation Précédent / Suivant',
    prevBtn: 'Précédent',
    nextBtn: 'Suivant',
    backBtn: 'Retour',
    homeBtn: 'Accueil',
    exploreAllBtn: `Explorer ${TOTAL_ENCYCLOPEDIAS_COUNT} encyclopédies & ${TOTAL_BOOKS_COUNT}+ livres`,
    methodologyBtn: 'Méthodologie vérifiée',
    includedLabel: 'Sections incluses :',
    prayerBtn: 'Prières & Qibla',
    fastingBtn: 'Jeûne & Ramadan',
    nextPrayerPrefix: 'Prochaine prière :',
  },
  nl: {
    welcomeTitle: 'Welkom in de wereld van Al-Zahid',
    manifestoLeadLine1: 'Hier bouwen wij niet alleen religieuze kennis op…',
    manifestoLeadLine2: 'Wij bouwen aan een levend fundament… dat begint bij jou als mens.',
    manifestoParagraphs: [
      'Een mens die niet enkel zijn geloof kent, maar anderen de vrucht ervan laat zien in zijn karakter. Hij praat niet over betrouwbaarheid, maar is betrouwbaar; en roept niet alleen op tot barmhartigheid, maar is barmhartig voor iedereen om zich heen.',
      'Want geloof bestaat niet uit herhaalde woorden, maar uit overtuiging die zichtbaar wordt in gedrag, en edele ridderlijkheid die zich toont in daden vóór woorden.',
      'Wij geloven dat het opbouwen van de samenleving begint bij het opbouwen van de mens: iemand die het recht van Allah kent, Zijn schepping goed behandelt, thuis een voorbeeld is, eerlijk is in zijn werk en van nut is in zijn leven — een vader die veiligheid biedt, een moeder die tederheid schenkt, een gezin opgevoed in liefde en respect, en generaties die goedheid brengen.',
    ],
    manifestoClosing:
      'Want ware onthechting (Zuhd) betekent niet lege handen van de wereld… maar een hart dat er vrij van is: leven met een hart vol geloof, een helpende hand en een karakter dat een blijvende goede indruk achterlaat.',
    tourHeading: 'Interactieve rondleiding door alle onderdelen van Al-Zahid',
    tourHint: 'Tik op een onderdeel om direct het volledige overzicht te openen',
    prevBtn: 'Vorige',
    nextBtn: 'Volgende',
    backBtn: 'Terug',
    homeBtn: 'Start',
    exploreAllBtn: `Bekijk alle ${TOTAL_ENCYCLOPEDIAS_COUNT} encyclopedieën & ${TOTAL_BOOKS_COUNT}+ boeken`,
    methodologyBtn: 'Verificatiemethodologie',
    includedLabel: 'Onderdelen in dit gedeelte:',
    prayerBtn: 'Gebed & Qibla',
    fastingBtn: 'Vasten & Ramadan',
    nextPrayerPrefix: 'Volgend gebed:',
  },
  de: {
    welcomeTitle: 'Willkommen in der Welt von Al-Zahid',
    manifestoLeadLine1: 'Hier vermitteln wir nicht bloß religiöses Wissen…',
    manifestoLeadLine2: 'Wir streben danach, ein lebendiges Fundament zu bauen… beginnend bei dir als Mensch.',
    manifestoParagraphs: [
      'Einen Menschen, dem es nicht genügt, seinen Glauben zu kennen, sondern der dessen Wirkung in seinem Charakter sichtbar macht. Er redet nicht über Aufrichtigkeit, sondern ist aufrichtig; er ruft nicht nur zur Barmherzigkeit auf, sondern ist barmherzig zu allen um ihn herum.',
      'Denn Religion besteht nicht aus wiederholten Phrasen, sondern aus Glauben, der sich im Verhalten zeigt, und edler Ritterlichkeit, die Taten vor Worte stellt.',
      'Wir glauben, dass der Aufbau der Gesellschaft beim Menschen beginnt: einem Menschen, der das Recht Gottes kennt, Seine Schöpfung gut behandelt, zu Hause ein Vorbild ist, in seiner Arbeit ehrlich und in seinem Leben nützlich bleibt — ein Vater, der Geborgenheit schenkt, eine Mutter, die Wärme gibt, eine Familie, die in Liebe und Respekt wächst, und Generationen, die Gutes in die Welt tragen.',
    ],
    manifestoClosing:
      'Denn wahre Genügsamkeit (Zuhd) bedeutet nicht leere Hände von der Welt… sondern ein Herz, das frei von ihr ist: in ihr zu leben mit einem Herzen voller Glauben, einer helfenden Hand und einem Charakter, der eine gute Spur hinterlässt.',
    tourHeading: 'Interaktive Tour durch alle Bereiche von Al-Zahid',
    tourHint: 'Tippen Sie auf einen Bereich, um die vollständige Übersicht direkt zu öffnen',
    prevBtn: 'Zurück',
    nextBtn: 'Weiter',
    backBtn: 'Zurück',
    homeBtn: 'Startseite',
    exploreAllBtn: `Alle ${TOTAL_ENCYCLOPEDIAS_COUNT} Enzyklopädien & ${TOTAL_BOOKS_COUNT}+ Bücher`,
    methodologyBtn: 'Prüfmethodik',
    includedLabel: 'Enthaltene Bereiche:',
    prayerBtn: 'Gebet & Qibla',
    fastingBtn: 'Fasten & Ramadan',
    nextPrayerPrefix: 'Nächstes Gebet:',
  },
  tr: {
    welcomeTitle: 'Al-Zahid Dünyasına Hoş Geldiniz',
    manifestoLeadLine1: 'Burada yalnızca dinî bilgi inşa etmiyoruz…',
    manifestoLeadLine2: 'Önce insan olarak seninle başlayan yaşayan bir yapı inşa ediyoruz.',
    manifestoParagraphs: [
      'Dinini sadece bilmekle yetinmeyen, onun izini ahlakında insanlara gösteren bir insan. Emanetten söz etmekle kalmayıp emin olan; merhamete yalnızca çağırmayıp çevresine merhametle yaklaşan bir insan.',
      'Çünkü din, dilde tekrarlanan cümleler değil; davranışa yansıyan iman ve sözden önce eylemle tercüme edilen asil bir ahlaktır.',
      'İnanıyoruz ki toplumu inşa etmek insanı inşa etmekle başlar: Allah’ın hakkını bilen, yaratılmışlara güzel davranan, evinde örnek, işinde dürüst, hayatında faydalı olan bir insan; güven veren bir baba, şefkat sunan bir anne, sevgi ve saygıyla büyüyen bir aile ve çevresine iyilik taşıyan nesiller.',
    ],
    manifestoClosing:
      'Çünkü gerçek zühd, elin dünyadan boş olması değil… kalbin dünyadan arınmış olmasıdır: imanla dolu bir kalp, fayda sunan bir el ve güzel iz bırakan bir ahlakla bu dünyada yaşamak.',
    tourHeading: 'Al-Zahid’in Tüm Bölümlerinde Etkileşimli Tur',
    tourHint: 'Tam sayfa rehberini açmak için herhangi bir bölüme dokunun',
    prevBtn: 'Önceki',
    nextBtn: 'Sonraki',
    backBtn: 'Geri',
    homeBtn: 'Ana Sayfa',
    exploreAllBtn: `Tüm ${TOTAL_ENCYCLOPEDIAS_COUNT} Ansiklopedi ve ${TOTAL_BOOKS_COUNT}+ Kitap`,
    methodologyBtn: 'Doğrulama Metodolojisi',
    includedLabel: 'Bu bölümdeki ansiklopediler:',
    prayerBtn: 'Namaz & Kıble',
    fastingBtn: 'Oruç & Ramazan',
    nextPrayerPrefix: 'Sonraki Vakit:',
  },
  id: {
    welcomeTitle: 'Selamat Datang di Dunia Al-Zahid',
    manifestoLeadLine1: 'Di sini kami tidak sekadar membangun pengetahuan agama…',
    manifestoLeadLine2: 'Kami berupaya membangun peradaban hidup… yang berawal dari dirimu sebagai manusia.',
    manifestoParagraphs: [
      'Manusia yang tidak cukup hanya mengetahui agamanya, melainkan membuat orang lain melihat pengaruhnya dalam akhlaknya. Tidak sekadar berbicara tentang amanah, tetapi menjadi pribadi yang amanah; tidak sekadar menyeru pada kasih sayang, tetapi menjadi penyayang bagi sesama.',
      'Sebab agama bukanlah ungkapan yang sekadar diulang, melainkan iman yang tampak dalam perilaku, dan akhlak kesatria yang diwujudkan melalui perbuatan sebelum perkataan.',
      'Kami percaya membangun masyarakat dimulai dari membangun manusia: pribadi yang mengenal hak Allah, berbuat baik kepada makhluk-Nya, menjadi teladan di rumah, jujur dalam pekerjaan, dan bermanfaat dalam hidupnya — ayah yang menghadirkan rasa aman, ibu yang mencurahkan kasih sayang, keluarga yang tumbuh atas cinta dan hormat, serta generasi yang membawa kebaikan bagi sekitar.',
    ],
    manifestoClosing:
      'Sebab zuhud bukanlah kosongnya tangan dari dunia… melainkan kosongnya hati dari keterikatan padanya: hidup di dalamnya dengan hati penuh iman, tangan yang memberi manfaat, dan akhlak yang meninggalkan jejak kebaikan.',
    tourHeading: 'Tur Interaktif Lengkap di Dunia Al-Zahid',
    tourHint: 'Ketuk bagian mana saja untuk membuka tampilan penuh dengan tombol Sebelumnya / Berikutnya',
    prevBtn: 'Sebelumnya',
    nextBtn: 'Berikutnya',
    backBtn: 'Kembali',
    homeBtn: 'Beranda',
    exploreAllBtn: `Jelajahi ${TOTAL_ENCYCLOPEDIAS_COUNT} Ensiklopedia & ${TOTAL_BOOKS_COUNT}+ Buku`,
    methodologyBtn: 'Metodologi Verifikasi',
    includedLabel: 'Bagian terkait:',
    prayerBtn: 'Shalat & Kiblat',
    fastingBtn: 'Puasa & Ramadan',
    nextPrayerPrefix: 'Shalat Berikutnya:',
  },
  it: {
    welcomeTitle: 'Benvenuto nel mondo di Al-Zahid',
    manifestoLeadLine1: 'Qui non costruiamo soltanto conoscenza religiosa…',
    manifestoLeadLine2: 'Costruiamo un edificio vivo… che inizia da te come essere umano.',
    manifestoParagraphs: [
      'Una persona che non si accontenta di conoscere la propria fede, ma ne lascia vedere il frutto nel proprio carattere. Non parla di lealtà, ma è leale; non predica soltanto la misericordia, ma è misericordiosa verso chi le sta accanto.',
      'Perché la religione non è fatta di frasi ripetute, ma di una fede che si rivela nella condotta e di una nobiltà d’animo espressa nei fatti prima che nelle parole.',
      'Crediamo che costruire la società inizi dal costruire la persona: chi conosce il diritto di Dio, tratta bene la Sua creazione, è d’esempio in casa, onesto nel lavoro e utile nella vita — un padre che dona sicurezza, una madre che offre tenerezza, una famiglia cresciuta nell’amore e nel rispetto, e generazioni che portano il bene intorno a sé.',
    ],
    manifestoClosing:
      'Poiché il vero distacco (Zuhd) non significa avere le mani vuote dal mondo… ma avere il cuore libero da esso: viverci con un cuore colmo di fede, una mano che aiuta e un carattere che lascia un’impronta buona.',
    tourHeading: 'Tour interattivo di tutti i mondi di Al-Zahid',
    tourHint: 'Tocca una sezione per aprirla a schermo intero con navigazione Indietro / Avanti',
    prevBtn: 'Indietro',
    nextBtn: 'Avanti',
    backBtn: 'Torna al Tour',
    homeBtn: 'Home',
    exploreAllBtn: `Esplora ${TOTAL_ENCYCLOPEDIAS_COUNT} enciclopedie e ${TOTAL_BOOKS_COUNT}+ libri`,
    methodologyBtn: 'Metodologia di verifica',
    includedLabel: 'Sezioni incluse:',
    prayerBtn: 'Preghiera & Qibla',
    fastingBtn: 'Digiuno & Ramadan',
    nextPrayerPrefix: 'Prossima Preghiera:',
  },
};

export const STATION_SHORT_LOCALE: Record<string, Record<AppLocale, string>> = {
  quran: {
    ar: 'المصحف الشريف',
    en: 'Holy Mushaf',
    es: 'Sagrado Corán',
    fr: 'Saint Coran',
    nl: 'Edele Koran',
    de: 'Edler Koran',
    tr: 'Mushaf-ı Şerif',
    id: 'Mushaf Al-Qur’an',
    it: 'Sacro Corano',
  },
  radio: {
    ar: 'راديو الزاهد',
    en: 'Al-Zahid Radio',
    es: 'Radio Al-Zahid',
    fr: 'Radio Al-Zahid',
    nl: 'Al-Zahid Radio',
    de: 'Al-Zahid Radio',
    tr: 'Ez-Zâhid Radyo',
    id: 'Radio Al-Zahid',
    it: 'Radio Al-Zahid',
  },
  khatmah: {
    ar: 'ختمة القرآن',
    en: 'Quran Khatmah',
    es: 'Plan Khatmah',
    fr: 'Plan Khatmah',
    nl: 'Koran Khatmah',
    de: 'Koran-Khatmah',
    tr: 'Kur’an Hatmi',
    id: 'Khatam Al-Qur’an',
    it: 'Piano Khatmah',
  },
  memorization: {
    ar: 'مدرّب الحفظ والتسميع',
    en: 'Memorization & Voice',
    es: 'Memorización',
    fr: 'Mémorisation',
    nl: 'Memorisatie',
    de: 'Auswendiglernen',
    tr: 'Ezber Eğitmeni',
    id: 'Pelatih Hafalan',
    it: 'Memorizzazione',
  },
  inheritance: {
    ar: 'حاسبة المواريث',
    en: 'Inheritance Calc',
    es: 'Herencia Islámica',
    fr: 'Calcul Héritage',
    nl: 'Erfenis Calculator',
    de: 'Erbrechtsrechner',
    tr: 'Miras Hesaplayıcı',
    id: 'Kalkulator Waris',
    it: 'Calcolo Eredità',
  },
  zakah: {
    ar: 'حاسبة الزكاة',
    en: 'Zakah Calculator',
    es: 'Calculadora Zakah',
    fr: 'Calcul Zakat',
    nl: 'Zakaat Calculator',
    de: 'Zakah-Rechner',
    tr: 'Zekat Hesaplayıcı',
    id: 'Kalkulator Zakat',
    it: 'Calcolo Zakah',
  },
  'scholars-compare': {
    ar: 'مقارنة كبار العلماء',
    en: 'Compare Scholars',
    es: 'Comparar Sabios',
    fr: 'Comparer Savants',
    nl: 'Geleerden Vergelijk',
    de: 'Gelehrte Vergl.',
    tr: 'Alimler Kıyaslama',
    id: 'Bandingkan Ulama',
    it: 'Confronta Sapienti',
  },
  'yaqeen-tracks': {
    ar: 'اليقين والشهادات',
    en: 'Yaqeen & Certificates',
    es: 'Yaqeen y Certif.',
    fr: 'Yaqeen & Certificats',
    nl: 'Yaqeen & Certif.',
    de: 'Yaqeen & Zertif.',
    tr: 'Yakin & Sertifika',
    id: 'Yaqin & Sertifikat',
    it: 'Yaqeen & Certificati',
  },
  'rare-audio': {
    ar: 'النوادر والتواشيح',
    en: 'Rare & Ibtihalat',
    es: 'Recitaciones Raras',
    fr: 'Récitations rares',
    nl: 'Zeldzame Audio',
    de: 'Seltene Rezitation',
    tr: 'Nadir & İbtihaller',
    id: 'Tilawah Langka',
    it: 'Recitazioni Rare',
  },
  'hadith-qudsi': {
    ar: 'الأحاديث القدسية',
    en: 'Hadith Qudsi',
    es: 'Hadiz Qudsi',
    fr: 'Hadith Qudsi',
    nl: 'Hadith Qudsi',
    de: 'Hadith Qudsi',
    tr: 'Kudsî Hadisler',
    id: 'Hadis Qudsi',
    it: 'Hadith Qudsi',
  },
  hadith: {
    ar: 'السنة النبوية والحديث',
    en: 'Prophetic Sunnah',
    es: 'Sunnah y Hadiz',
    fr: 'Sunnah & Hadith',
    nl: 'Sunnah & Hadith',
    de: 'Sunnah & Hadith',
    tr: 'Nebevi Sünnet',
    id: 'Sunnah & Hadis',
    it: 'Sunnah & Hadith',
  },
  fatwas: {
    ar: 'الفتاوى والأحكام',
    en: 'Verified Fatwas',
    es: 'Fatwas Verificadas',
    fr: 'Fatwas Vérifiées',
    nl: 'Geverifieerde Fatwa’s',
    de: 'Geprüfte Fatwas',
    tr: 'Onaylı Fetvalar',
    id: 'Fatwa Terpercaya',
    it: 'Fatwa Verificate',
  },
  fiqh: {
    ar: 'فقه السنّة والمغترب',
    en: 'Fiqh & Traveler',
    es: 'Fiqh y Viajero',
    fr: 'Fiqh & Voyageur',
    nl: 'Fiqh & Reiziger',
    de: 'Fiqh & Reisende',
    tr: 'Fıkıh & Yolcu',
    id: 'Fikih & Musafir',
    it: 'Fiqh & Viaggiatore',
  },
  aqidah: {
    ar: 'أسماء الله الحسنى والعقيدة',
    en: '99 Names & Pure Creed',
    es: '99 Nombres y Credo',
    fr: '99 Noms & Croyance',
    nl: '99 Namen & Geloof',
    de: '99 Namen & Glaube',
    tr: 'Esmaül Hüsna ve Akide',
    id: 'Asmaul Husna & Akidah',
    it: '99 Nomi e Fede',
  },
  prophets: {
    ar: 'الأنبياء وشجرة النبوة',
    en: 'Prophets & Tree',
    es: 'Profetas y Árbol',
    fr: 'Prophètes & Arbre',
    nl: 'Profetenstamboom',
    de: 'Propheten & Baum',
    tr: 'Peygamberler Şeceresi',
    id: 'Para Nabi & Silsilah',
    it: 'Profeti & Albero',
  },
  seerah: {
    ar: 'السيرة والشمائل والصحابة',
    en: 'Seerah & Companions',
    es: 'Sira y Compañeros',
    fr: 'Sîra & Compagnons',
    nl: 'Sira & Metgezellen',
    de: 'Sira & Gefährten',
    tr: 'Siyer & Sahabe',
    id: 'Sirah & Sahabat',
    it: 'Sira & Compagni',
  },
  'duas-mustajab': {
    ar: 'الدعاء المستجاب',
    en: 'Authentic Duas',
    es: 'Súplicas Auténticas',
    fr: 'Invocations Authentiques',
    nl: 'Authentieke Smeekbeden',
    de: 'Authentische Bittgebete',
    tr: 'Sahih Dualar',
    id: 'Doa Mustajab',
    it: 'Suppliche Autentiche',
  },
  'tasbih-wird': {
    ar: 'ورد التسابيح والسبحة',
    en: 'Tasbih & 33-Bead Wird',
    es: 'Tasbih y Cuentas',
    fr: 'Tasbih & Chapelet',
    nl: 'Tasbih & Wird',
    de: 'Tasbih & Gebetskette',
    tr: 'Tesbih & Zikir',
    id: 'Tasbih & Wirid',
    it: 'Tasbih & Rosario',
  },
  adhkar: {
    ar: 'الأذكار والمواقيت',
    en: 'Adhkar & Prayer',
    es: 'Adhkar y Oración',
    fr: 'Adhkar & Prières',
    nl: 'Adhkar & Gebed',
    de: 'Adhkar & Gebet',
    tr: 'Zikir & Vakitler',
    id: 'Dzikir & Shalat',
    it: 'Adhkar & Preghiera',
  },
  tazkiyah: {
    ar: 'التزكية والأخلاق',
    en: 'Tazkiyah & Ethics',
    es: 'Tazkiyah y Ética',
    fr: 'Tazkiyah & Éthique',
    nl: 'Tazkiyah & Ethiek',
    de: 'Tazkiyah & Ethik',
    tr: 'Tezkiye & Ahlak',
    id: 'Tazkiyah & Akhlak',
    it: 'Tazkiyah & Etica',
  },
  'wisdom-sayings': {
    ar: 'حِكَم وأقوال مأثورة',
    en: 'Wisdom & Sayings',
    es: 'Sabiduría y Dichos',
    fr: 'Sagesses & Paroles',
    nl: 'Wijsheid & Uitspraken',
    de: 'Weisheit & Sprüche',
    tr: 'Hikmet ve Özdeyişler',
    id: 'Hikmah & Kata Bijak',
    it: 'Saggezza e Detti',
  },
  kids: {
    ar: 'براعم الزاهد',
    en: 'Al-Zahid Buds',
    es: 'Brotes Al-Zahid',
    fr: 'Enfants Al-Zahid',
    nl: 'Al-Zahid Kinderen',
    de: 'Al-Zahid Kinder',
    tr: 'Al-Zahid Çocuklar',
    id: 'Tunas Al-Zahid',
    it: 'Bambini Al-Zahid',
  },
  'stories-world': {
    ar: 'عالم الحواديت',
    en: 'World of Tales',
    es: 'Mundo de Cuentos',
    fr: 'Monde des Contes',
    nl: 'Verhalenwereld',
    de: 'Geschichtenwelt',
    tr: 'Masallar Dünyası',
    id: 'Dunia Dongeng',
    it: 'Mondo delle Storie',
  },
  'yalla-nalab': {
    ar: 'يلا نلعب',
    en: "Let's Play",
    es: '¡A Jugar!',
    fr: 'Jouons !',
    nl: 'Spelen!',
    de: 'Spielen!',
    tr: 'Oynayalım!',
    id: 'Ayo Main!',
    it: 'Giochiamo!',
  },
  'school-radio': {
    ar: 'الإذاعة المدرسية',
    en: 'School Radio',
    es: 'Radio Escolar',
    fr: 'Radio Scolaire',
    nl: 'Schoolradio',
    de: 'Schulradio',
    tr: 'Okul Radyosu',
    id: 'Radio Sekolah',
    it: 'Radio Scolastica',
  },
  'family-community': {
    ar: 'الأسرة والمجتمع',
    en: 'Family & Community',
    es: 'Familia y Comunidad',
    fr: 'Famille & Communauté',
    nl: 'Familie & Gemeenschap',
    de: 'Familie & Gemeinschaft',
    tr: 'Aile & Topluluk',
    id: 'Keluarga & Komunitas',
    it: 'Famiglia & Comunità',
  },
  'library-studio': {
    ar: 'مكتبتي والاستوديو',
    en: 'Library & Studio',
    es: 'Biblioteca y Estudio',
    fr: 'Bibliothèque & Studio',
    nl: 'Bibliotheek & Studio',
    de: 'Bibliothek & Studio',
    tr: 'Kütüphane & Stüdyo',
    id: 'Perpustakaan & Studio',
    it: 'Libreria & Studio',
  },
  rafiqi: {
    ar: 'رفيقي والتنقل',
    en: 'Rafiqi & Navigation',
    es: 'Rafiqi y Navegación',
    fr: 'Rafiqi & Navigation',
    nl: 'Rafiqi & Navigatie',
    de: 'Rafiqi & Navigation',
    tr: 'Rafiqi & Gezinme',
    id: 'Rafiqi & Navigasi',
    it: 'Rafiqi & Navigazione',
  },
};

const STATION_CTA_LOCALE: Record<string, Record<AppLocale, string>> = {
  quran: {
    ar: 'افتح المصحف الشريف',
    en: 'Open Holy Mushaf',
    es: 'Abrir el Sagrado Corán',
    fr: 'Ouvrir le Saint Coran',
    nl: 'Open de Edele Koran',
    de: 'Edlen Koran öffnen',
    tr: 'Mushaf-ı Şerif’i Aç',
    id: 'Buka Mushaf Al-Qur’an',
    it: 'Apri il Sacro Corano',
  },
  radio: {
    ar: 'افتح الراديو الإسلامي المباشر',
    en: 'Open Live Islamic Radio',
    es: 'Abrir Radio Islámica en vivo',
    fr: 'Ouvrir la Radio Islamique',
    nl: 'Open Islamitische Radio',
    de: 'Islamisches Radio öffnen',
    tr: 'İslami Radyoyu Aç',
    id: 'Buka Radio Islami',
    it: 'Apri Radio Islamica',
  },
  khatmah: {
    ar: 'ابدأ خطة ختم القرآن',
    en: 'Start Quran Khatmah Plan',
    es: 'Iniciar Plan Khatmah',
    fr: 'Démarrer le Plan Khatmah',
    nl: 'Start Koran Khatmah',
    de: 'Khatmah-Plan starten',
    tr: 'Hatim Planını Başlat',
    id: 'Mulai Rencana Khatam',
    it: 'Avvia Piano Khatmah',
  },
  memorization: {
    ar: 'افتح مدرّب الحفظ والتسميع',
    en: 'Open Memorization & Voice Check',
    es: 'Abrir Entrenador de Memorización',
    fr: 'Ouvrir l’Entraîneur de Mémorisation',
    nl: 'Open Memorisatie Trainer',
    de: 'Auswendiglern-Trainer öffnen',
    tr: 'Ezber Eğitmenini Aç',
    id: 'Buka Pelatih Hafalan',
    it: 'Apri Allenatore Memorizzazione',
  },
  inheritance: {
    ar: 'افتح حاسبة المواريث الشرعية',
    en: 'Open Inheritance Calculator',
    es: 'Abrir Calculadora de Herencia',
    fr: 'Ouvrir le Calculateur d’Héritage',
    nl: 'Open Erfenis Calculator',
    de: 'Erbrechtsrechner öffnen',
    tr: 'Miras Hesaplayıcıyı Aç',
    id: 'Buka Kalkulator Waris',
    it: 'Apri Calcolatore Eredità',
  },
  zakah: {
    ar: 'افتح حاسبة الزكاة الشرعية',
    en: 'Open Zakah Calculator',
    es: 'Abrir Calculadora de Zakah',
    fr: 'Ouvrir le Calculateur de Zakat',
    nl: 'Open Zakaat Calculator',
    de: 'Zakah-Rechner öffnen',
    tr: 'Zekat Hesaplayıcıyı Aç',
    id: 'Buka Kalkulator Zakat',
    it: 'Apri Calcolatore Zakah',
  },
  'scholars-compare': {
    ar: 'افتح مقارنة كبار العلماء',
    en: 'Open Scholars Comparison',
    es: 'Abrir Comparación de Sabios',
    fr: 'Ouvrir Comparaison des Savants',
    nl: 'Open Geleerden Vergelijker',
    de: 'Gelehrten-Vergleich öffnen',
    tr: 'Alimler Kıyaslamayı Aç',
    id: 'Buka Perbandingan Ulama',
    it: 'Apri Confronto Sapienti',
  },
  'yaqeen-tracks': {
    ar: 'افتح مسارات اليقين والشهادات',
    en: 'Open Yaqeen Tracks & Certificates',
    es: 'Abrir Rutas Yaqeen y Certificados',
    fr: 'Ouvrir Parcours Yaqeen & Certificats',
    nl: 'Open Yaqeen & Certificaten',
    de: 'Yaqeen-Pfade & Zertifikate öffnen',
    tr: 'Yakin Yolları ve Sertifikaları Aç',
    id: 'Buka Jalur Yaqin & Sertifikat',
    it: 'Apri Percorsi Yaqeen e Certificati',
  },
  'rare-audio': {
    ar: 'ادخل النوادر والابتهالات',
    en: 'Open Rare Audio & Ibtihalat',
    es: 'Abrir Recitaciones Raras',
    fr: 'Ouvrir les récitations rares',
    nl: 'Open Zeldzame Audio',
    de: 'Seltene Rezitationen öffnen',
    tr: 'Nadir Tilavetleri Aç',
    id: 'Buka Tilawah Langka',
    it: 'Apri Recitazioni Rare',
  },
  'hadith-qudsi': {
    ar: 'اقرأ واستمع للأحاديث القدسية الصحيحة',
    en: 'Open Authentic Hadith Qudsi',
    es: 'Abrir Hadiz Qudsi Auténtico',
    fr: 'Ouvrir les Hadiths Qudsi',
    nl: 'Open Authentieke Hadith Qudsi',
    de: 'Authentische Hadith Qudsi öffnen',
    tr: 'Sahih Kudsî Hadisleri Aç',
    id: 'Buka Hadis Qudsi Shahih',
    it: 'Apri Hadith Qudsi Autentici',
  },
  hadith: {
    ar: 'تصفّح موسوعة السنة والحديث',
    en: 'Open Hadith Encyclopedia',
    es: 'Abrir Enciclopedia de Hadiz',
    fr: 'Ouvrir l’Encyclopédie Hadith',
    nl: 'Open Hadith Encyclopedie',
    de: 'Hadith-Enzyklopädie öffnen',
    tr: 'Hadis Ansiklopedisini Aç',
    id: 'Buka Ensiklopedia Hadis',
    it: 'Apri Enciclopedia Hadith',
  },
  fatwas: {
    ar: 'افتح باب الفتاوى والأحكام وفقه الصيام',
    en: 'Open Verified Fatwas & Fasting Fiqh',
    es: 'Abrir Fatwas Verificadas',
    fr: 'Ouvrir Fatwas Vérifiées',
    nl: 'Open Geverifieerde Fatwa’s',
    de: 'Geprüfte Fatwas öffnen',
    tr: 'Onaylı Fetvaları Aç',
    id: 'Buka Fatwa Terpercaya',
    it: 'Apri Fatwa Verificate',
  },
  fiqh: {
    ar: 'ادخل الفقه والشريعة',
    en: 'Open Fiqh & Shariah',
    es: 'Abrir Fiqh y Shariah',
    fr: 'Ouvrir Fiqh & Charia',
    nl: 'Open Fiqh & Shariah',
    de: 'Fiqh & Scharia öffnen',
    tr: 'Fıkıh & Şeriat’ı Aç',
    id: 'Buka Fikih & Syariah',
    it: 'Apri Fiqh & Shariah',
  },
  aqidah: {
    ar: 'افتح العقيدة وأسماء الله الحسنى',
    en: 'Open 99 Names, Creed & 40 Nawawi',
    es: 'Abrir 99 Nombres y Credo',
    fr: 'Ouvrir 99 Noms & Croyance',
    nl: 'Open 99 Namen & Geloofsleer',
    de: '99 Namen & Glaube öffnen',
    tr: 'Esmaül Hüsna ve Akide’yi Aç',
    id: 'Buka Asmaul Husna & Akidah',
    it: 'Apri 99 Nomi e Credo',
  },
  prophets: {
    ar: 'افتح شجرة النبوة وموسوعة الأنبياء',
    en: 'Open Prophets & Interactive Tree',
    es: 'Abrir Árbol Profético y Profetas',
    fr: 'Ouvrir l’Arbre des Prophètes',
    nl: 'Open Profetenstamboom',
    de: 'Prophetenstammbaum öffnen',
    tr: 'Peygamberler Şeceresini Aç',
    id: 'Buka Pohon Silsilah Nabi',
    it: 'Apri l’Albero dei Profeti',
  },
  seerah: {
    ar: 'تصفّح السيرة والشمائل والصحابة',
    en: 'Explore Seerah, Shama’il & Companions',
    es: 'Explorar Sira y Compañeros',
    fr: 'Explorer Sîra & Compagnons',
    nl: 'Verken Sira & Metgezellen',
    de: 'Sira & Gefährten öffnen',
    tr: 'Siyer ve Sahabeyi Aç',
    id: 'Jelajahi Sirah & Sahabat',
    it: 'Esplora Sira & Compagni',
  },
  'duas-mustajab': {
    ar: 'افتح مجلدات الدعاء المستجاب',
    en: 'Open Authentic Duas Volumes',
    es: 'Abrir Súplicas Auténticas',
    fr: 'Ouvrir les Invocations',
    nl: 'Open Authentieke Smeekbeden',
    de: 'Authentische Bittgebete öffnen',
    tr: 'Sahih Duaları Aç',
    id: 'Buka Kumpulan Doa Mustajab',
    it: 'Apri Suppliche Autentiche',
  },
  'tasbih-wird': {
    ar: 'افتح ورد التسابيح والسبحة التفاعلية',
    en: 'Open Daily Tasbih & 33-Bead Misbaha',
    es: 'Abrir Tasbih Diario',
    fr: 'Ouvrir le Tasbih Quotidien',
    nl: 'Open Dagelijkse Tasbih',
    de: 'Täglichen Tasbih öffnen',
    tr: 'Günlük Tesbihi Aç',
    id: 'Buka Tasbih Harian',
    it: 'Apri Tasbih Quotidiano',
  },
  adhkar: {
    ar: 'افتح الأذكار والمواقيت والقبلة',
    en: 'Open Adhkar, Prayer & Qibla',
    es: 'Abrir Adhkar y Horarios',
    fr: 'Ouvrir Adhkar & Prières',
    nl: 'Open Adhkar & Gebedstijden',
    de: 'Adhkar & Gebetszeiten öffnen',
    tr: 'Zikir & Vakitleri Aç',
    id: 'Buka Dzikir & Waktu Shalat',
    it: 'Apri Adhkar & Preghiere',
  },
  tazkiyah: {
    ar: 'ابدأ مسار التزكية',
    en: 'Start Tazkiyah Track',
    es: 'Iniciar Ruta de Tazkiyah',
    fr: 'Commencer Tazkiyah',
    nl: 'Start Tazkiyah-pad',
    de: 'Tazkiyah-Pfad starten',
    tr: 'Tezkiye Yolculuğuna Başla',
    id: 'Mulai Jalur Tazkiyah',
    it: 'Inizia Percorso Tazkiyah',
  },
  'wisdom-sayings': {
    ar: 'تصفّح حِكَم وأقوال مأثورة',
    en: 'Open Wisdom & Memorable Sayings',
    es: 'Abrir Sabiduría y Dichos',
    fr: 'Ouvrir Sagesses & Paroles',
    nl: 'Open Wijsheid & Uitspraken',
    de: 'Weisheit & Sprüche öffnen',
    tr: 'Hikmet ve Özdeyişleri Aç',
    id: 'Buka Hikmah & Kata Bijak',
    it: 'Apri Saggezza e Detti',
  },
  kids: {
    ar: 'افتح عالم براعم الزاهد',
    en: 'Launch Al-Zahid Buds',
    es: 'Abrir Mundo Infantil',
    fr: 'Ouvrir l’Espace Enfants',
    nl: 'Open Kinderwereld',
    de: 'Kinderwelt öffnen',
    tr: 'Çocuk Dünyasını Aç',
    id: 'Buka Dunia Anak',
    it: 'Apri Mondo Bambini',
  },
  'stories-world': {
    ar: 'ادخل عالم الحواديت المصوّرة',
    en: 'Open World of Illustrated Tales',
    es: 'Abrir Mundo de Cuentos',
    fr: 'Ouvrir le Monde des Contes',
    nl: 'Open Verhalenwereld',
    de: 'Geschichtenwelt öffnen',
    tr: 'Resimli Masalları Aç',
    id: 'Buka Dunia Dongeng Bergambar',
    it: 'Apri il Mondo delle Storie',
  },
  'yalla-nalab': {
    ar: 'افتح عالم يلا نلعب الآن',
    en: 'Play Interactive Kids Games',
    es: 'Jugar juegos con niveles',
    fr: 'Jouer aux jeux par niveaux',
    nl: 'Speel kinderspellen',
    de: 'Kinderspiele spielen',
    tr: 'Seviyeli Oyunları Oyna',
    id: 'Mainkan Game Edukasi',
    it: 'Gioca ai giochi a livelli',
  },
  'school-radio': {
    ar: 'افتح الإذاعة المدرسية في رفيقي',
    en: 'Open School Radio in Rafiqi',
    es: 'Abrir Radio Escolar en Rafiqi',
    fr: 'Ouvrir Radio Scolaire dans Rafiqi',
    nl: 'Open Schoolradio in Rafiqi',
    de: 'Schulradio in Rafiqi öffnen',
    tr: 'Okul Radyosunu Rafiqi’de Aç',
    id: 'Buka Radio Sekolah di Rafiqi',
    it: 'Apri Radio Scolastica in Rafiqi',
  },
  'family-community': {
    ar: 'افتح الأسرة والمجتمع',
    en: 'Open Family & Community',
    es: 'Abrir Familia y Comunidad',
    fr: 'Ouvrir Famille & Communauté',
    nl: 'Open Familie & Gemeenschap',
    de: 'Familie & Gemeinschaft öffnen',
    tr: 'Aile & Topluluğu Aç',
    id: 'Buka Keluarga & Komunitas',
    it: 'Apri Famiglia & Comunità',
  },
  'library-studio': {
    ar: 'افتح مكتبتي والاستوديو',
    en: 'Open My Library & Studio',
    es: 'Abrir Biblioteca y Estudio',
    fr: 'Ouvrir Bibliothèque & Studio',
    nl: 'Open Bibliotheek & Studio',
    de: 'Bibliothek & Studio öffnen',
    tr: 'Kütüphane & Stüdyoyu Aç',
    id: 'Buka Perpustakaan & Studio',
    it: 'Apri Libreria & Studio',
  },
  rafiqi: {
    ar: 'تحدّث مع «رفيقي» الآن',
    en: 'Chat With Rafiqi Now',
    es: 'Hablar con Rafiqi ahora',
    fr: 'Parler avec Rafiqi',
    nl: 'Praat met Rafiqi',
    de: 'Mit Rafiqi sprechen',
    tr: 'Rafiqi ile Konuş',
    id: 'Bicara dengan Rafiqi',
    it: 'Parla con Rafiqi',
  },
};

interface TourStation {
  id: string;
  emoji: string;
  titleAr: string;
  titleEn: string;
  storyAr: string;
  storyEn: string;
  highlightsAr: [string, string, string];
  highlightsEn: [string, string, string];
  route?: AppRoute;
  openRafiqi?: boolean;
  slugs: string[];
}

export const ALL_WORLD_STATIONS: TourStation[] = [
  {
    id: 'quran',
    emoji: '📖',
    titleAr: 'المصحف الشريف، التفسير بـ ٩ لغات، والترديد خلف القارئ',
    titleEn: 'Holy Mushaf, 9-Language Tafsir & Echo Repeat Recitation',
    storyAr: 'اقرأ المصحف بأوراق مريحة للعين، واستمع لأكثر من ٢٧٠ قارئاً مع ميزة الترديد خلف القارئ (تأخير تلقائي مساوٍ لطول الآية) والحفظ التلقائي أوفلاين وتفسير الشعراوي والميسّر.',
    storyEn: 'Read the Mushaf on warm sepia pages, listen to 270+ reciters with automatic Echo Repeat-After-Reciter pause, auto-offline caching, sleep timer, and 9-language Tafsir.',
    highlightsAr: ['المصحف والتفسير بـ ٩ لغات', 'تأخير للترديد خلف القارئ', 'حفظ صوتي تلقائي أوفلاين'],
    highlightsEn: ['Certified Tafsir in 9 languages', 'Echo Repeat-After-Reciter Pause', 'Auto-save audio offline'],
    route: { view: 'encyclopedia', slug: 'quran' },
    slugs: ['quran', 'tafsir'],
  },
  {
    id: 'hadith-qudsi',
    emoji: '📜',
    titleAr: 'الأحاديث القدسية الصحيحة — كلام الله عز وجل على لسان رسوله ﷺ',
    titleEn: 'Authentic Hadith Qudsi — Sacred Words of Allah via His Messenger ﷺ',
    storyAr: 'مختارات موثّقة من الأحاديث القدسية الصحيحة المنتقاة بدقة من صحيح البخاري وصحيح مسلم فقط، مع الشرح الميسّر والاستماع الصوتي البشري وبطاقات الاستوديو.',
    storyEn: 'Strictly authenticated Hadith Qudsi curated exclusively from Sahih al-Bukhari & Sahih Muslim with accessible commentary, human audio narration, and Studio cards.',
    highlightsAr: ['منتقاة من صحيح البخاري ومسلم فقط', 'أبواب الرحمة والمغفرة والتوحيد والقرب', 'قراءة صوتية وشرح وبطاقات للمشاركة'],
    highlightsEn: ['Sahih al-Bukhari & Muslim only', 'Mercy, Sincerity, Nearness & Justice', 'Human narration, explanation & cards'],
    route: { view: 'encyclopedia', slug: 'hadith', branchId: 'qudsi' },
    slugs: ['hadith'],
  },
  {
    id: 'hadith',
    emoji: '📚',
    titleAr: 'موسوعة السنة النبوية والحديث الشريف والدواوين التسعة الموثّقة',
    titleEn: 'Authentic Hadith Encyclopedia & Nine Major Collections',
    storyAr: 'تصفّح صحيح البخاري ومسلم وسنن أبي داود والترمذي والنسائي وابن ماجه والموطأ مع الشرح والتخريج وغريب الحديث ومختارات حديث اليوم.',
    storyEn: 'Browse Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, Tirmidhi, Nasai, Ibn Majah, and Muwatta with verification grades, glossary, and daily curated Hadith.',
    highlightsAr: ['دواوين السنة النبوية التسعة', 'درجة الصحة ومعجم الغريب', 'بحث فوري ونسخ موثّق'],
    highlightsEn: ['Nine classic Hadith collections', 'Authenticity grades & glossary', 'Instant search & verified copy'],
    route: { view: 'encyclopedia', slug: 'hadith', branchId: 'books' },
    slugs: ['hadith'],
  },
  {
    id: 'khatmah',
    emoji: '🌙',
    titleAr: 'خطة ختم القرآن — قراءة فقط أو قراءة واستماع مع الترديد',
    titleEn: 'Quran Khatmah Planner — Calm Reading or Read & Listen with Echo',
    storyAr: 'حدّد مدة ختمتك (١٥ أو ٣٠ أو ٦٠ يوماً) وتابع الأجزاء الثلاثين، مع زر «اقرأ وردك اليومي» للقراءة الهادئة بلا صوتيات وزر «اقرأ واستمع» مع التوقف للترديد خلف القارئ.',
    storyEn: 'Customize your 15, 30, or 60-day Khatmah across all 30 Juz with dedicated Pure Reading Wird mode or Read & Listen mode with Echo Repeat-After-Reciter pauses.',
    highlightsAr: ['اقرأ وردك اليومي (قراءة هادئة فقط)', 'اقرأ واستمع مع الترديد خلف القارئ', 'حفظ موضع توقّفك تلقائياً'],
    highlightsEn: ['Pure Reading Daily Wird mode', 'Read & Listen with Echo Pause', 'Automatic stopping-point tracking'],
    route: { view: 'encyclopedia', slug: 'quran', branchId: 'khatmah' },
    slugs: ['quran'],
  },
  {
    id: 'memorization',
    emoji: '🎙️',
    titleAr: 'مدرّب الحفظ والتكرار والتسميع الصوتي المجاني',
    titleEn: 'Standalone Memorization Trainer & Free Voice Check',
    storyAr: 'صفحة مستقلة لحفظ القرآن: سمّع بصوتك مجاناً ١٠٠٪ لتحصل على تقييم الكلمات والمخارج وأحكام التجويد، أو تدرّب بإخفاء الكلمات وتحدّي الاختيارات وتكرار الآية (×٣، ×٥، ×٧).',
    storyEn: 'A dedicated memorization workspace: recite aloud for 100% free word, articulation & Tajweed scoring, or drill with word-hide, 4-choice quiz, and audio repetition loops.',
    highlightsAr: ['تسميع صوتي مجاني بتقييم التجويد', 'إخفاء الكلمات وتحدّي الاختيارات', 'مراجعة متباعدة ذكية (١·٣·٧·١٤·٣٠ ي)'],
    highlightsEn: ['Free voice check with Tajweed score', 'Word-hide & 4-choice drills', 'Spaced repetition review schedule'],
    route: { view: 'memorization' },
    slugs: ['quran'],
  },
  {
    id: 'radio',
    emoji: '📻',
    titleAr: 'راديو الزاهد الكلاسيكي — ١٥٣+ محطة ونوادر التلاوات والابتهالات والأدعية في جهاز واحد',
    titleEn: 'Classic Al-Zahid Radio — 153+ Live Stations, Rare Concerts, Ibtihalat & Duas',
    storyAr: 'راديو خشبي كلاسيكي أصيل يجمع البث المباشر لإذاعة القرآن من القاهرة ومكة والمدينة مع التلاوات النادرة والابتهالات والأدعية. يمكنك تدوير بكرة الصوت والموجة، واختيار محطاتك ومشايخك المفضّلين من أيقونة الترس (⚙️)، مع ٦ أنواع خشب فاخرة وتسجيل MP3 وتفريغ نصي وتشغيل مستمر في الخلفية.',
    storyEn: 'An authentic wooden vintage radio unifying live Cairo, Makkah & Madinah broadcasts with Rare Recitations, Ibtihalat, and Quranic Duas. Turn the physical Volume & Wave knobs, pin your favorite stations or sheikhs from the Gear icon (⚙️), pick from 6 wood finishes, record MP3s, read live captions, and keep playing in the background.',
    highlightsAr: ['بكرات الصوت والموجة + تخصيص المحطات من الترس ⚙️', '٦ ألوان خشبية كلاسيكية + تسجيل وتفريغ نصي', 'تشغيل مستمر في الخلفية مع شاشة القفل'],
    highlightsEn: ['Rotary Volume & Wave knobs + Gear (⚙️) customizer', '6 vintage wood finishes + MP3 recording & captions', 'Background & lock-screen playback support'],
    route: { view: 'radio' },
    slugs: ['audio'],
  },
  {
    id: 'scholars-compare',
    emoji: '📚',
    titleAr: `مقارنة الآراء والمنهج بين ${formatDigits(CATALOG_STATS.scholarEncyclopedias, true)} من كبار العلماء الأزهريين`,
    titleEn: `Side-by-Side Comparison Across ${CATALOG_STATS.scholarEncyclopedias} Al-Azhar Grand Scholars`,
    storyAr: 'اختر ٢ أو ٣ من كبار العلماء (الشعراوي، الغزالي، متولي، القرضاوي، زغلول النجار، حسنين مخلوف، علي جمعة وغيرهم) وقارن آراءهم وأدلتهم جنباً إلى جنب في ٦ محاور علمية.',
    storyEn: `Compare 2–3 of our ${CATALOG_STATS.scholarEncyclopedias} Al-Azhar Grand Scholars side by side across 6 scholarly themes with Quran/Hadith proofs and direct links to full volumes.`,
    highlightsAr: [`${formatDigits(CATALOG_STATS.scholarEncyclopedias, true)} موسوعة كاملة لكبار العلماء`, 'مقارنة ٢–٣ علماء جنباً إلى جنب', 'توثيق أزهري معتمد بـ ٩ لغات'],
    highlightsEn: [`${CATALOG_STATS.scholarEncyclopedias} complete Grand Scholar volumes`, 'Compare 2–3 scholars side by side', 'Al-Azhar verified in 9 languages'],
    route: { view: 'encyclopedia', slug: 'library', branchId: 'compare' },
    slugs: ['library'],
  },
  {
    id: 'fatwas',
    emoji: '🏛️',
    titleAr: 'الفتاوى والأحكام الموثّقة — دار الإفتاء والأزهر وفقه الصيام والمعاملات',
    titleEn: 'Verified Fatwas & Rulings — Dar al-Ifta, Al-Azhar & Fasting Fiqh',
    storyAr: 'إجابات شرعية موثّقة من دار الإفتاء المصرية ومركز الأزهر العالمي للفتوى الإلكترونية وكبار العلماء في العبادات وفقه الصيام والاعتكاف والمعاملات والأسرة والنوازل المعاصرة.',
    storyEn: 'Verified legal rulings from Dar al-Ifta al-Misriyyah, Al-Azhar Global Fatwa Center & Grand Scholars covering worship, fasting, transactions, family, and contemporary issues.',
    highlightsAr: ['دار الإفتاء ومركز الأزهر للفتوى', 'فقه الصيام والاعتكاف والمعاملات', 'بحث وتصفية وقراءة صوتية موثّقة'],
    highlightsEn: ['Dar al-Ifta & Al-Azhar Fatwa Center', 'Fasting, I’tikaf & modern rulings', 'Searchable with human narration'],
    route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fatwas' },
    slugs: ['fiqh', 'fatwa'],
  },
  {
    id: 'fiqh',
    emoji: '⚖️',
    titleAr: 'موسوعة فقه السنّة (٣ مجلدات)، الزكاة والمواريث، ودليل الحج والمغترب',
    titleEn: '3-Volume Fiqh al-Sunnah, Zakah/Inheritance & Hajj/Traveler Guide',
    storyAr: 'اقرأ كتاب «فقه السنّة» كاملاً بفهرس منسدل واختبار فقهي تفاعلي، واحسب زكاتك حسب بلدك والمواريث الشرعية ودليل الحج والعمرة، وارجع لدليل المسافر والمغترب.',
    storyEn: 'Read all 3 volumes of Fiqh al-Sunnah with collapsible menus and quiz, calculate country-linked Zakah & Inheritance, follow Hajj/Umrah steps, and consult the Traveler & Abroad Guide.',
    highlightsAr: ['فقه السنّة الكاملة + اختبار', 'حاسبة الزكاة والمواريث والحج', 'دليل المسافر والمغترب'],
    highlightsEn: ['Complete Fiqh al-Sunnah + Quiz', 'Zakah, Inheritance & Hajj tools', 'Traveler & Muslims Abroad Guide'],
    route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-sunnah' },
    slugs: ['fiqh', 'fatwa'],
  },
  {
    id: 'inheritance',
    emoji: '⚖️',
    titleAr: 'حاسبة المواريث الشرعية — أنصبة دقيقة مع الحجب والعول والرد',
    titleEn: 'Islamic Inheritance Calculator — Accurate Quranic Shares',
    storyAr: 'احسب أنصبة الورثة الشرعية وفق الكتاب والسنة بضغطة واحدة مع توضيح أسباب الحجب والعول والرد والأسهم لكل وارث ورابط مباشر سهل المشاركة.',
    storyEn: 'Compute exact Islamic heir shares with full explanations of Hijab (exclusion), Awl, and Radd, in a standalone clean-URL page ready to share.',
    highlightsAr: ['توزيع الأنصبة بدقة شرعية', 'بيان الحجب والعول والرد', 'رابط مستقل قابل للمشاركة المباشرة'],
    highlightsEn: ['Exact Quranic heir shares', 'Hijab, Awl & Radd breakdown', 'Standalone direct shareable URL'],
    route: { view: 'inheritance' },
    slugs: ['fiqh'],
  },
  {
    id: 'zakah',
    emoji: '🪙',
    titleAr: 'حاسبة الزكاة الشرعية — مربوطة بنصاب الذهب وعملة بلدك',
    titleEn: 'Islamic Zakah Calculator — Synced to Your Country’s Nisab',
    storyAr: 'احسب زكاة المال والذهب والفضة والتجارة والزروع وفق نصاب بلدك المعتمد والجهة الإفتائية الرسمية مع رابط مباشر مستقل وسهل المشاركة.',
    storyEn: 'Calculate Zakah on cash, gold, silver, and business assets tailored to your country’s Nisab standard in a dedicated standalone shareable page.',
    highlightsAr: ['مربوطة بعملة ونصاب بلدك', 'زكاة المال والذهب والتجارة', 'رابط مستقل قابل للمشاركة المباشرة'],
    highlightsEn: ['Synced to local Nisab & currency', 'Cash, gold & business Zakah', 'Standalone direct shareable URL'],
    route: { view: 'zakah' },
    slugs: ['fiqh'],
  },
  {
    id: 'rare-audio',
    emoji: '🎙️',
    titleAr: 'تلاوات نادرة وابتهالات وراديو — حفلات الزمن الجميل وأدعية الخاتمة',
    titleEn: 'Rare Recitations, Ibtihalat & Radio — Golden-Age Masters & Audio Duas',
    storyAr: 'تنقّل داخل راديو الزاهد الكلاسيكي بين 4 موجات متكاملة: الراديو المباشر، وحفلات التلاوات النادرة للشيخ عبد الباسط والمنشاوي ومصطفى إسماعيل ومحمد رفعت، وابتهالات النقشبندي وطوبار، والأدعية القرآنية — مع تخصيص مشايخك المفضّلين على مؤشر الراديو من أيقونة الترس (⚙️).',
    storyEn: 'Switch inside Classic Al-Zahid Radio across 4 integrated bands: Live Radio, Golden-Age Rare Recitations (Abdul Basit, Al-Minshawi, Mustafa Ismail, Rifaat), Naqshbandi & Tobar Ibtihalat, and Quranic Audio Duas — and pin your favorite masters onto the dial via the Gear icon (⚙️).',
    highlightsAr: ['حفلات الزمن الجميل النادرة بتبويب موحّد', 'ابتهالات النقشبندي وطوبار وأدعية قرآنية', 'تخصيص المشايخ على مؤشر الراديو من الترس ⚙️'],
    highlightsEn: ['Golden-age rare concerts in one unified radio', 'Naqshbandi & Tobar Ibtihalat + Quranic Duas', 'Pin favorite reciters on the dial via Gear ⚙️'],
    route: { view: 'encyclopedia', slug: 'audio', branchId: 'audio-recitations' },
    slugs: ['audio'],
  },
  {
    id: 'aqidah',
    emoji: '☀️',
    titleAr: 'أسماء الله الحسنى والعقيدة الوسطية الأزهرية والأربعون النووية',
    titleEn: '99 Names of Allah, Balanced Al-Azhar Creed & 40 Nawawi Hadith',
    storyAr: 'موسوعة العقيدة الوسطية الكاملة: أركان الإيمان الستة بالدليل النقلي والعقلي، متون العقيدة الأزهرية الميسّرة (الطحاوية، جوهرة التوحيد، شلتوت، الغزالي، الإمام الطيب)، القدر والابتلاء والأنس بالله، أسماء الله الحسنى الـ ٩٩، والأربعون النووية مشروحة.',
    storyEn: 'Complete balanced Al-Azhar Creed encyclopedia: the Six Pillars of Iman with scriptural & rational proofs, foundational Sunni creed texts, Destiny & Nearness to God, all 99 Beautiful Names of Allah, and the explained 40 Nawawi Hadith.',
    highlightsAr: [
      'أركان الإيمان الستة بالدليل النقلي والعقلي والأثر الإيماني',
      'متون العقيدة الوسطية الأزهرية + القدر والابتلاء والأنس بالله',
      'أسماء الله الحسنى الـ ٩٩ + الأربعون النووية مشروحة بالكامل',
    ],
    highlightsEn: [
      'Six Pillars of Iman with scriptural & rational proofs',
      'Al-Azhar balanced creed texts & Destiny / Nearness to God',
      'All 99 Beautiful Names & Explained 40 Nawawi Hadith',
    ],
    route: { view: 'encyclopedia', slug: 'aqidah' },
    slugs: ['aqidah', 'yaqeen'],
  },
  {
    id: 'prophets',
    emoji: '🌳',
    titleAr: 'موسوعة الأنبياء والرسل الكرام وشجرة النبوة التفاعلية (٢٥ نبياً)',
    titleEn: 'Encyclopedia of the 25 Quranic Prophets & Interactive Tree of Prophethood',
    storyAr: 'استكشف شجرة النبوة التفاعلية الموثّقة من آدم ونوح وإبراهيم حتى فرعي إسماعيل وإسحاق وخاتم الأنبياء محمد ﷺ، مع ملفات شاملة لأولي العزم الخمسة، والمعجزات ومواطن البعثة، وتلاوة الآيات بصوت الشيخ محمد جبريل.',
    storyEn: 'Explore the interactive lineage tree tracing all 25 Quranic Prophets from Adam and Ibrahim through Ismail and Ishaq to Muhammad ﷺ—complete with the Five Ulul-Azm, miracles, geography, and Sheikh Muhammad Jibril recitation.',
    highlightsAr: ['شجرة النبوة التفاعلية للـ ٢٥ نبياً', 'أولو العزم الخمسة والمعجزات ومواطن البعثة', 'تلاوة الآيات بصوت الشيخ محمد جبريل'],
    highlightsEn: ['Interactive 25-Prophet lineage tree', 'Five Ulul-Azm, miracles & regions', 'Sheikh Muhammad Jibril verse audio'],
    route: { view: 'encyclopedia', slug: 'prophets', branchId: 'tree' },
    slugs: ['prophets'],
  },
  {
    id: 'seerah',
    emoji: '🕌',
    titleAr: 'السيرة النبوية ٦٣ عاماً، الشمائل للترمذي، والبطاقات التعريفية لـ ٤٠ من الصحابة والخلفاء وأمهات المؤمنين',
    titleEn: '63-Year Seerah, 12 Shama’il Chapters & 40 Official Dossiers of Caliphs, Companions & Mothers',
    storyAr: 'موسوعة السيرة الكاملة في ٦ أقسام مستقلة: ١- كتاب السيرة النبوية (٢٠ فصلاً وبطاقة النبي ﷺ)، ٢- الشمائل المحمدية للترمذي (١٢ باباً)، ٣- ٢٤ سيرة فردية بالبطاقة التعريفية للصحابة والعشرة المبشرين وأبي ذر وبلال وخالد، ٤- الخلفاء الراشدون، ٥- أمهات المؤمنين الـ ١١ والصحابيات الجليلات، ٦- الغزوات والمشاهد الكبرى.',
    storyEn: 'Complete 6-part Seerah library: 1) 63-Year Seerah Book (20 chapters + Prophet’s ﷺ Dossier), 2) 12 Shama’il chapters by Imam al-Tirmidhi, 3) 24 Noble Companions with Official Identity Cards, 4) The Rightly-Guided Caliphs, 5) All 11 Mothers of Believers & Noble Sahabiyyat, 6) 7 Major Ghazawat.',
    highlightsAr: [
      '٤٠ سيرة فردية بالبطاقة التعريفية الرسمية',
      '١٢ باباً للشمائل المحمدية و٢٠ فصلاً للسيرة',
      'الخلفاء والصحابة وأمهات المؤمنين والصحابيات والغزوات',
    ],
    highlightsEn: [
      '40 individual biographies with Official Identity Cards',
      '12 Shama’il chapters & 20 chronological Seerah chapters',
      'Caliphs, Companions, Mothers, Sahabiyyat & Ghazawat',
    ],
    route: { view: 'encyclopedia', slug: 'seerah' },
    slugs: ['seerah', 'history', 'civilization'],
  },
  {
    id: 'duas-mustajab',
    emoji: '🤲',
    titleAr: 'مجلدات الدعاء المستجاب — أدعية القرآن والسنة الصحيحة فقط',
    titleEn: 'Authentic Duas Volumes — 100% Verified Quran & Sahih Sunnah',
    storyAr: 'مجلدات شاملة لأدعية الرزق، الشفاء، تفريج الكرب، الهداية، الاستخارة، الأبناء، وجوامع الدعاء — ١٠٠٪ من القرآن الكريم والسنة الصحيحة بلا أدعية موضوعة، بتلاوة الشيخ محمد جبريل للآيات.',
    storyEn: 'Organized volumes of authentic Duas for provision, healing, relief from distress, guidance, Istikharah & family — 100% Quran & Sahih Sunnah with Sheikh Muhammad Jibril reciting Quranic verses.',
    highlightsAr: ['من القرآن والسنة الصحيحة فقط', 'تلاوة محمد جبريل للآيات القرآنية', 'مجلدات الرزق والشفاء والكرب والأسرة'],
    highlightsEn: ['100% Quran & Sahih Sunnah only', 'Sheikh Jibril recites Quranic verses', 'Healing, Relief, Provision & Family'],
    route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'duas' },
    slugs: ['adhkar'],
  },
  {
    id: 'tasbih-wird',
    emoji: '📿',
    titleAr: 'ورد التسابيح اليومي والسبحة التفاعلية (٣٣ خرزة)',
    titleEn: 'Daily Tasbih Wird & Interactive 33-Bead Misbaha',
    storyAr: 'سبحة زمردية مذهّبة بـ ٣٣ خرزة بصوت خبطة خرز واقعي تضم ورد ما بعد الصلوات الخمس في ٥ أبواب موثّقة (ما بعد السلام، التسبيح المائة، الباقيات الصالحات والصلاة الإبراهيمية ٣ مرات، آية الكرسي والمعوذات، وإضافات الفجر والمغرب) مع انتقال تلقائي، متابعة الصلوات بالأخضر والأصفر، وإضافة تسابيح خاصة — وتعمل أوفلاين بالكامل وبـ ٩ لغات.',
    storyEn: 'Emerald-gold interactive 33-bead Misbaha with authentic bead-clack audio organizing the complete 5-section post-prayer Wird, automatic dhikr advance, 5-prayer Green/Yellow completion tracker, and custom tasbih creation — 100% offline in 9 languages.',
    highlightsAr: ['سبحة ٣٣ خرزة بصوت خرز واقعي', 'ورد ما بعد الصلوات الخمس + انتقال تلقائي', 'متابعة الصلوات + إضافة تسابيح خاصة'],
    highlightsEn: ['33-bead Misbaha with real bead sound', 'Complete 5-section post-prayer Wird', '5-prayer tracker + custom tasbihs'],
    route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' },
    slugs: ['adhkar'],
  },
  {
    id: 'adhkar',
    emoji: '🕌',
    titleAr: 'واحة العبادة: مواقيت الصلاة، الأذكار، جدول الشهر، اتجاه القبلة، والمحفوظات',
    titleEn: 'Worship Sanctuary: Prayer Times, Daily Adhkar, Monthly Schedule, Qibla & Saved',
    storyAr: 'منظومة عبادة متكاملة بـ ٦ شاشات مترابطة تعمل أوفلاين بالكامل: قرص مواقيت الصلاة الدائري المذهّب مع العد التنازلي وإعدادات المدينة والأذان، أذكار الصباح والمساء والنوم والاستيقاظ، جدول الشهر الكامل مع حفظ الجدول والمواسم الهجرية، بوصلة القبلة الدقيق مع المسافة للكعبة، وقسم المحفوظات الشخصي.',
    storyEn: 'A unified 6-screen offline Worship Sanctuary: circular golden Prayer Times dial with live countdown & Adhan voices, Daily Adhkar cards, 30-day Monthly Schedule with export & Hijri seasons, precision Qibla compass with Kaaba distance, and personal Saved Bookmarks.',
    highlightsAr: ['قرص مواقيت الصلاة + جدول الشهر الكامل', 'أذكار الصباح والمساء والنوم والمحفوظات', 'بوصلة القبلة الدقيق + المسافة للكعبة'],
    highlightsEn: ['Radial Prayer Dial + 30-Day Schedule', 'Morning/Evening/Sleep Adhkar & Saved', 'Precision Qibla Compass + Kaaba Distance'],
    route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' },
    slugs: ['adhkar', 'ramadan'],
  },
  {
    id: 'tazkiyah',
    emoji: '🌿',
    titleAr: 'التزكية والأخلاق — الزهد الحقيقي، التوكل، مراتب النفس السبع، وبطاقات علاج القلوب',
    titleEn: 'Tazkiyah & Ethics — True Zuhd, Active Tawakkul, 7 Soul Levels & Heart Cards',
    storyAr: 'موسوعة مستقلة من ٣ مستويات تجسّد روح «الزاهد» (فراغ القلب لا فراغ اليد)، وتجمع الفرق بين التوكل والتواكل، وأخلاق النبي ﷺ والفرسان والصحابة، وخريطة مراتب النفس السبع، و١٠ بطاقات علاج قلبي (PNG/PDF)، و٥ مسارات ٧ أيام، واختباراً تفاعلياً.',
    storyEn: 'A 3-level standalone encyclopedia embodying Al-Zahid’s philosophy of true Zuhd, Tawakkul vs. Tawakul, Prophetic & Chivalry ethics, the 7 Levels of the Soul, 10 downloadable Heart Healing Cards, 7-day practical tracks, and an interactive quiz.',
    highlightsAr: ['الزهد الحقيقي والتوكّل مقابل التواكل', 'مراتب النفس السبع وأخلاق الفرسان', 'بطاقات علاج قلبي + اختبار تفاعلي'],
    highlightsEn: ['True Zuhd & Active Tawakkul', '7 Soul Levels & Chivalry Ethics', 'Heart Healing Cards + Mastery Quiz'],
    route: { view: 'encyclopedia', slug: 'tazkiyah' },
    slugs: ['tazkiyah', 'ethics'],
  },
  {
    id: 'wisdom-sayings',
    emoji: '🪶',
    titleAr: 'حِكَم وأقوال مأثورة — جواهر الخلفاء والصحابة والأئمة والشيخ الشعراوي',
    titleEn: 'Wisdom & Memorable Sayings — Caliphs, Companions, Imams & Sheikh Al-Shaarawi',
    storyAr: 'باقة مختارة وموثّقة من روائع الحِكم والأقوال المأثورة في الزهد والرضا والرزق والصبر وجبر الخواطر وحسن الخلق، مع حكمة اليوم المتجددة، والاستماع الهادئ، وحفظ البطاقة بجودة عالية، والمشاركة والربط المباشر بالاستوديو.',
    storyEn: 'A curated anthology of timeless Islamic wisdom on Zuhd, contentment, sustenance, patience, and noble character—with Daily Wisdom, calm audio, HD card saving, instant sharing, and direct Studio design.',
    highlightsAr: ['حكمة اليوم المتجددة والمفضلة الخاصة بك', 'أبواب موضوعية موثّقة بالصوت والشرح', 'حفظ البطاقة والمشاركة والربط المباشر بالاستوديو'],
    highlightsEn: ['Daily Wisdom & personal favorites', 'Thematic verified chapters with audio', 'HD Card save, share & direct Studio'],
    route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'wisdom-sayings' },
    slugs: ['tazkiyah'],
  },
  {
    id: 'family-community',
    emoji: '🏡',
    titleAr: 'شجرة العائلة التفاعلية، التواصل العائلي الخاص، والأسرة والمجتمع',
    titleEn: 'Interactive Family Tree, Private Family Chat & Community',
    storyAr: 'أنشئ شجرة عائلتك داخل حسابك، أرسل روابط دعوة ذكية حسب العمر، تواصل في مجموعة عائلتك الخاصة، وتابع نجوم أطفالك وحلقات الختمة العائلية ومجتمع الزاهد.',
    storyEn: 'Build your interactive Family Tree inside your profile, send age-smart invite links, chat privately with family, track your kids’ stars, and join Family Khatmah Circles.',
    highlightsAr: ['شجرة العائلة + دعوات ذكية بالعمر', 'التواصل العائلي الخاص', 'حِلَق الختمة العائلية والمجتمع'],
    highlightsEn: ['Family Tree & age-smart invites', 'Private family group chat', 'Family Khatmah & Community'],
    route: { view: 'encyclopedia', slug: 'community' },
    slugs: ['family', 'community', 'dawah', 'economics', 'science'],
  },
  {
    id: 'yaqeen-tracks',
    emoji: '🏆',
    titleAr: 'اليقين والرد على الشبهات — ٢٢ دليلاً وبطاقة حاسمة واختبار وشهادات',
    titleEn: 'Yaqeen & Answering Doubts — 22 Proof Cards, Quiz & HD Certificates',
    storyAr: 'موسوعة مستقلة من ٣ مستويات تضم ٢٢ دليلاً موثّقاً، وبطاقة الشبهة والجواب الحاسم القابلة للحفظ كصورة وPDF، واختبار ترسيخ اليقين (١٢ سؤالاً)، و٣ مسارات قراءة بشهادة إتمام رسمية باسمك.',
    storyEn: 'A 3-level standalone encyclopedia uniting 22 verified dossiers, Official Doubt & Answer Cards (HD PNG/PDF), a 12-question Mastery Quiz, and 3 Guided Tracks with personalized HD certificates.',
    highlightsAr: ['٢٢ بطاقة «الشبهة والجواب الحاسم»', 'اختبار ترسيخ اليقين (١٢ سؤالاً)', '٣ مسارات قراءة وشهادة إتمام HD'],
    highlightsEn: ['22 Official Doubt & Answer Cards', '12-question Yaqeen Mastery Quiz', '3 Guided Tracks + HD Certificate'],
    route: { view: 'encyclopedia', slug: 'yaqeen' },
    slugs: ['yaqeen'],
  },
  {
    id: 'kids',
    emoji: '🌱',
    titleAr: 'براعم الزاهد — سينما قصص الأنبياء والقصص التربوية والألعاب',
    titleEn: 'Al-Zahid Buds — Prophet Cartoons, Stories & Safe Learning',
    storyAr: 'عالم آمن ودافئ للأطفال يجمع ٢٣ فيديو كرتونياً لقصص الأنبياء مرتّبة بالأسماء، ومكتبة قصص مصوّرة، مع بوابة ولي الأمر وألعاب يلا نلعب التعليمية.',
    storyEn: 'A safe, warm kids world bringing together 23 chronological Prophet story cartoons, illustrated stories, guardian controls, and Yalla Nalab educational games.',
    highlightsAr: ['٢٣ فيديو كرتوني لقصص الأنبياء', 'قصص مصوّرة وبوابة ولي الأمر', 'أوسمة وشهادة تقدير للطفل'],
    highlightsEn: ['23 Prophet story cartoons', 'Illustrated stories & guardian gate', 'Badges & printable certificate'],
    route: { view: 'encyclopedia', slug: 'buds' },
    slugs: ['buds'],
  },
  {
    id: 'stories-world',
    emoji: '📖',
    titleAr: 'عالم الحواديت — حواديت جدّو حسام الزاهد وقصص قبل النوم المصوّرة!',
    titleEn: 'World of Tales — Grandpa Hussam’s Stories & Illustrated Bedtime Tales!',
    storyAr: 'مكتبة حواديت دافئة وممتعة للأطفال تجمع حواديت جدّو حسام المصوّرة و٣٦ حدوتة تربوية قبل النوم مع تقليب الصفحات التفاعلي، والراوي الصوتي الدافئ، والحفظ أوفلاين بدون إنترنت.',
    storyEn: 'A cozy illustrated storybook library uniting Grandpa Hussam’s tales and 36 bedtime moral stories with interactive page flipping, warm human narration, and offline reading.',
    highlightsAr: ['حواديت جدّو حسام و٣٦ حدوتة مصوّرة', 'تقليب صفحات تفاعلي وصوت راوٍ دافئ', 'تعمل أوفلاين بدون استهلاك باقة'],
    highlightsEn: ['Grandpa Hussam + 36 illustrated tales', 'Interactive pages & warm narration', 'Works offline with zero repeat data'],
    route: { view: 'encyclopedia', slug: 'buds', branchId: 'bedtime' },
    slugs: ['buds'],
  },
  {
    id: 'yalla-nalab',
    emoji: '🎮',
    titleAr: '«يلا نلعب» — ألعاب إسلامية تفاعلية بالمستويات والمراحل والأوسمة!',
    titleEn: '“Let’s Play” — Interactive Multi-Stage Islamic Games & Badges!',
    storyAr: 'سباق النور السريع، حارس التجويد، ميدان المتشابهات المربوط بمحفوظات طفلك، محقق الفقه الأزهري، التاجر الأمين، متاهة السيرة، مدينة الوقف، وسفينة الأذكار — بنظام المستويات والمراحل!',
    storyEn: 'Light Speed Racer, Tajweed Guardian, Hifz-linked Mutashabihat Arena, Al-Azhar Fiqh Detective, Honest Merchant, Seerah Maze, Waqf City & Letter Ship — with XP levels and progressive stages!',
    highlightsAr: ['ألعاب تفاعلية بـ ٣ مراحل لكل لعبة', 'نظام مستويات وأوسمة إنجاز', 'مربوطة بمدرب الحفظ والموسوعات'],
    highlightsEn: ['Multi-stage progressive games', 'XP levels & achievement badges', 'Connected to Hifz & Encyclopedias'],
    route: { view: 'encyclopedia', slug: 'buds', branchId: 'yalla-nalab' },
    slugs: ['buds'],
  },
  {
    id: 'school-radio',
    emoji: '🎙️',
    titleAr: 'الإذاعة المدرسية المتجددة — لجميع المراحل الدراسية جاهزة للطباعة!',
    titleEn: 'Fresh Daily School Radio — Primary, Prep & Secondary Printable Scripts!',
    storyAr: 'يجهّز لك «رفيقي» إذاعة مدرسية متكاملة ومتجددة يومياً (مقدمة، قرآن، حديث، حكمة، هل تعلم، أنشودة، وخاتمة) مخصّصة للمرحلة الابتدائية أو الإعدادية أو الثانوية، مع المعاينة والنسخ والتحميل بصيغة PDF أو صورة JPG.',
    storyEn: 'Rafiqi prepares a complete, fresh daily School Radio script tailored for Primary, Preparatory, or Secondary school—ready to preview, copy, or download as a printable PDF or JPG.',
    highlightsAr: ['مخصّصة للابتدائي والإعدادي والثانوي', 'معاينة فورية ونسخ النص بضغطة', 'تحميل مباشر بصيغة PDF وصورة JPG'],
    highlightsEn: ['Tailored for Primary, Prep & Secondary', 'Instant preview & 1-click copy', 'Direct printable PDF & JPG download'],
    openRafiqi: true,
    slugs: ['buds'],
  },
  {
    id: 'library-studio',
    emoji: '🎨',
    titleAr: 'العادات الخمس، حصاد الشهر، استوديو البطاقات، وحالات واتساب 9:16',
    titleEn: '5 Habits, Monthly Harvest, Card Studio & 9:16 WhatsApp Status',
    storyAr: 'تابع عاداتك الإيمانية الخمس لمدة ٣٠ يوماً، اكتب تأملاتك في دفتر التدبّر، اصنع بطاقات قرآنية وحديثية عالية الدقة، وشارك بطاقة حصاد شهرك بضغطة واحدة.',
    storyEn: 'Track 5 daily habits across 30 days, keep your Tadabbur journal, design HD Islamic cards & 9:16 WhatsApp statuses, and share your Monthly Harvest card.',
    highlightsAr: ['متتبع العادات الخمس + حصاد الشهر', 'استوديو البطاقات وحالات 9:16', 'نسخ احتياطي أوفلاين بملف واحد'],
    highlightsEn: ['5 Daily Habits + Monthly Harvest', 'HD Card & 9:16 Status Studio', '1-file Offline Backup & Restore'],
    route: { view: 'encyclopedia', slug: 'my-library' },
    slugs: ['my-library', 'studio'],
  },
  {
    id: 'rafiqi',
    emoji: '🧭',
    titleAr: 'رفيقك الذكي القابل للسحب لأي مكان + تنقّل سهل في كل الصفحات',
    titleEn: 'Draggable Smart Companion Rafiqi + Smooth Page Navigation',
    storyAr: 'اسحب أيقونة «رفيقي» بحرية لأي ركن في الشاشة عشان ما تغطيش على أي كلمة، واسأله حتى لو فيه أخطاء إملائية أو موقف إنساني — وبيرد عليك من داخل الموسوعات بالـ ٩ لغات مع شريط رجوع وللأمام في كل صفحة.',
    storyEn: 'Drag Rafiqi freely to any corner of the screen, ask even with typos or life feelings for instant verified answers in 9 languages, and move smoothly with Back/Forward/Home on every page.',
    highlightsAr: ['اسحب رفيقي بحرية في أي مكان', 'يفهم المشاعر والأخطاء الإملائية', 'أزرار رجوع وللأمام بكل صفحة'],
    highlightsEn: ['Freely draggable Rafiqi icon', 'Understands typos & life feelings', 'Back, Forward & Home everywhere'],
    openRafiqi: true,
    slugs: [],
  },
];

interface DailyPrayerItem {
  key: 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
  labelAr: string;
  labelEn: string;
  formatted: string;
}

interface AlZahidInteractiveHeroProps {
  searchInput: string;
  onSearchChange: (val: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  searchPlaceholder: string;
  searchButtonLabel: string;
  livePrayer: {
    cityLabel: string;
    nextKey?: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
    nextName: string;
    nextTime: string;
    countdown: string;
    times?: DailyPrayerItem[];
  };
  hijriFormatted: string;
  dateInfo?: {
    weekdayAr: string;
    weekdayEn: string;
    hijriDay: number;
    hijriMonthAr: string;
    hijriMonthEn: string;
    hijriYear: number;
    nowDate: Date;
  };
  extraHeroButtons?: React.ReactNode;
}

export const AlZahidInteractiveHero: React.FC<AlZahidInteractiveHeroProps> = ({
  searchInput,
  onSearchChange,
  onSearchSubmit,
  searchPlaceholder,
  searchButtonLabel,
  livePrayer,
  hijriFormatted,
  dateInfo,
  extraHeroButtons,
}) => {
  const { lang, locale, navigate } = useApp();
  const { settings, resolvedHeroManifestoBgUrl } = useCms();
  const isAr = lang === 'ar';
  const copy = HERO_SHELL_COPY[locale] || HERO_SHELL_COPY.ar;
  const prayerUi = PRAYER_POPUP_LABELS[locale] || PRAYER_POPUP_LABELS.ar;

  const formattedDateParts = useMemo(() => {
    const now = dateInfo?.nowDate || new Date();
    if (isAr) {
      const weekday = dateInfo?.weekdayAr
        ? `${prayerUi.todayPrefix} ${dateInfo.weekdayAr}`
        : `${prayerUi.todayPrefix} ${new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(now)}`;
      const hijriPart = dateInfo
        ? `${formatDigits(dateInfo.hijriDay, true)} ${dateInfo.hijriMonthAr} ${formatDigits(dateInfo.hijriYear, true)} هـ`
        : hijriFormatted;
      let gregPart = '';
      try {
        gregPart = new Intl.DateTimeFormat('ar-EG', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(now);
      } catch {
        gregPart = formatDigits(now.toLocaleDateString('en-GB'), true);
      }
      return { weekday, hijriPart, gregPart };
    }

    let weekday = dateInfo?.weekdayEn || '';
    let gregPart = '';
    try {
      weekday = new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(now);
      gregPart = new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(now);
    } catch {
      weekday = dateInfo?.weekdayEn || 'Today';
      gregPart = now.toDateString();
    }
    const hijriPart = dateInfo
      ? `${dateInfo.hijriDay} ${dateInfo.hijriMonthEn} ${dateInfo.hijriYear} AH`
      : hijriFormatted;
    return { weekday, hijriPart, gregPart };
  }, [dateInfo, hijriFormatted, isAr, locale, prayerUi.todayPrefix]);

  useEffect(() => {
    const onOpenPrayer = () => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' });
    const onCloseAny = () => {
      setFocusedStationIdx(null);
    };
    window.addEventListener('zahed:open-prayer-popup', onOpenPrayer);
    window.addEventListener('zahed:close-active-modal', onCloseAny);
    return () => {
      window.removeEventListener('zahed:open-prayer-popup', onOpenPrayer);
      window.removeEventListener('zahed:close-active-modal', onCloseAny);
    };
  }, [navigate]);

  const showHeroManifestoBg =
    settings.theme.heroManifestoBgVisible !== false &&
    Boolean(resolvedHeroManifestoBgUrl?.trim());
  const heroManifestoBgOpacity = Math.min(
    0.75,
    Math.max(
      0.04,
      typeof settings.theme.heroManifestoBgOpacity === 'number'
        ? settings.theme.heroManifestoBgOpacity
        : 0.14
    )
  );

  const orderedStations = useMemo(() => {
    const hidden = new Set(settings.menu.hiddenTourIds || []);
    const customOrder = Array.isArray(settings.menu.tourOrder) ? settings.menu.tourOrder : [];
    const baseOrder = [...customOrder];

    // Ensure newly introduced canonical stations always land in their true canonical slots
    // even when a user has an older saved tourOrder in Firestore.
    const canonicalAnchors: Array<{ id: string; before?: string; after?: string }> = [
      { id: 'hadith-qudsi', after: 'quran', before: 'hadith' },
      { id: 'prophets', after: 'hadith' },
      { id: 'seerah', after: 'prophets' },
      { id: 'fatwas', before: 'fiqh' },
      { id: 'duas-mustajab', before: 'adhkar' },
      { id: 'tasbih-wird', after: 'duas-mustajab', before: 'adhkar' },
      { id: 'wisdom-sayings', after: 'tazkiyah' },
      { id: 'stories-world', after: 'kids', before: 'yalla-nalab' },
    ];
    for (const anchor of canonicalAnchors) {
      if (baseOrder.length > 0 && !baseOrder.includes(anchor.id)) {
        const afterIdx = anchor.after ? baseOrder.indexOf(anchor.after) : -1;
        const beforeIdx = anchor.before ? baseOrder.indexOf(anchor.before) : -1;
        if (afterIdx >= 0) {
          baseOrder.splice(afterIdx + 1, 0, anchor.id);
        } else if (beforeIdx >= 0) {
          baseOrder.splice(beforeIdx, 0, anchor.id);
        } else {
          baseOrder.push(anchor.id);
        }
      }
    }

    // Guarantee Hadith Qudsi is always immediately before Prophetic Hadith when both exist
    const qIdx = baseOrder.indexOf('hadith-qudsi');
    const hIdx = baseOrder.indexOf('hadith');
    if (qIdx >= 0 && hIdx >= 0 && qIdx > hIdx) {
      baseOrder.splice(qIdx, 1);
      baseOrder.splice(hIdx, 0, 'hadith-qudsi');
    }

    // Guarantee Prophets Tree -> Seerah & History sit immediately after Hadith (matching Sidebar!)
    const hadithPos = baseOrder.indexOf('hadith');
    if (hadithPos >= 0) {
      const cleaned = baseOrder.filter((id) => id !== 'prophets' && id !== 'seerah');
      const newHadithPos = cleaned.indexOf('hadith');
      cleaned.splice(newHadithPos + 1, 0, 'prophets', 'seerah');
      baseOrder.length = 0;
      baseOrder.push(...cleaned);
    }

    // Guarantee Wisdom & Memorable Sayings sits immediately after Tazkiyah & Ethics
    const tazkiyahPos = baseOrder.indexOf('tazkiyah');
    if (tazkiyahPos >= 0) {
      const cleanedTazkiyah = baseOrder.filter((id) => id !== 'wisdom-sayings');
      const newTazkiyahPos = cleanedTazkiyah.indexOf('tazkiyah');
      cleanedTazkiyah.splice(newTazkiyahPos + 1, 0, 'wisdom-sayings');
      baseOrder.length = 0;
      baseOrder.push(...cleanedTazkiyah);
    }

    // Guarantee Buds Trio always sit together in exact order:
    // براعم الزاهد (kids) -> عالم الحواديت (stories-world) -> يلا نلعب (yalla-nalab)
    const kidsPos = baseOrder.indexOf('kids');
    if (kidsPos >= 0) {
      const cleanedKids = baseOrder.filter((id) => id !== 'stories-world' && id !== 'yalla-nalab');
      const newKidsPos = cleanedKids.indexOf('kids');
      cleanedKids.splice(newKidsPos + 1, 0, 'stories-world', 'yalla-nalab');
      baseOrder.length = 0;
      baseOrder.push(...cleanedKids);
    }

    const rankMap = new Map<string, number>();
    baseOrder.forEach((id, i) => rankMap.set(id, i));

    return ALL_WORLD_STATIONS.filter((st) => !hidden.has(st.id)).sort((a, b) => {
      const ra = rankMap.has(a.id) ? rankMap.get(a.id)! : 999;
      const rb = rankMap.has(b.id) ? rankMap.get(b.id)! : 999;
      if (ra !== rb) return ra - rb;
      return 0;
    });
  }, [settings.menu.tourOrder, settings.menu.hiddenTourIds]);

  const [focusedStationIdx, setFocusedStationIdx] = useState<number | null>(null);
  useBodyScrollLock(focusedStationIdx !== null);
  const station =
    focusedStationIdx !== null
      ? orderedStations[focusedStationIdx] || orderedStations[0]
      : null;

  const DirArrow = isAr ? ArrowLeft : ArrowRight;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  // Close station full-page sheet on Escape key
  useEffect(() => {
    if (focusedStationIdx === null) return;
    const total = Math.max(1, orderedStations.length);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocusedStationIdx(null);
      else if (e.key === 'ArrowRight') {
        setFocusedStationIdx((i) =>
          i === null ? 0 : isAr ? (i - 1 + total) % total : (i + 1) % total
        );
      } else if (e.key === 'ArrowLeft') {
        setFocusedStationIdx((i) =>
          i === null ? 0 : isAr ? (i + 1) % total : (i - 1 + total) % total
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focusedStationIdx, isAr, orderedStations.length]);

  const linkedEncyclopedias = useMemo(() => {
    if (!station || !station.slugs.length) return [];
    return station.slugs
      .map((s) => ENCYCLOPEDIAS.find((e) => e.id === s))
      .filter((e): e is NonNullable<typeof e> => Boolean(e));
  }, [station]);

  const getShortLabel = (id: string) => {
    const override = settings.menu.tourLabels?.[id];
    if (isAr && override?.ar?.trim()) return override.ar.trim();
    if (!isAr && override?.en?.trim()) return override.en.trim();
    return STATION_SHORT_LOCALE[id]?.[locale] || STATION_SHORT_LOCALE[id]?.en || id;
  };

  const getCtaLabel = (id: string) =>
    STATION_CTA_LOCALE[id]?.[locale] || STATION_CTA_LOCALE[id]?.en || copy.exploreAllBtn;

  const renderAnimatedStage = (stationId: string, st: TourStation) => {
    if (stationId === 'quran') {
      return (
        <div className="rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-5 border border-[var(--zahed-gold)]/40 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isAr ? 'سورة الفاتحة · ٩ لغات' : 'Surah Al-Fatihah · 9 Languages'}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <Headphones className="w-3.5 h-3.5" />
              <span>270+</span>
            </span>
          </div>
          <p className="font-scripture text-xl sm:text-2xl text-center leading-loose py-1" dir="rtl">
            ﴿ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴾
          </p>
          <div className="flex items-center justify-center gap-1.5 pt-1">
            {[16, 26, 20, 30, 18, 28, 14, 24].map((h, i) => (
              <span
                key={i}
                className="w-1.5 rounded-full bg-[var(--zahed-gold)]/85"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
        </div>
      );
    }

    if (stationId === 'rare-audio') {
      return (
        <div className="rounded-2xl bg-gradient-to-br from-[#13353d] to-[#0a1f24] text-white p-4 sm:p-5 border border-[var(--zahed-gold)]/45 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
            <span className="inline-flex items-center gap-1.5">
              <Music className="w-3.5 h-3.5" />
              <span>{getShortLabel('rare-audio')}</span>
            </span>
            <span>80+</span>
          </div>
          <div className="space-y-1.5 text-xs">
            {[
              isAr ? '🎙️ حفلات عبد الباسط ومصطفى إسماعيل ورفعت' : '🎙️ Abdul Basit, Mustafa Ismail & Rifaat Concerts',
              isAr ? '🌙 ٣٠ ابتهال وتوشيح رمضاني للنقشبندي وطوبار' : '🌙 30 Ramadan Ibtihalat (Naqshbandi & Toubar)',
              isAr ? '🚗 قائمتي المفضّلة + وضع الاستماع في السيارة' : '🚗 My Custom Playlist + Car Driving Mode',
            ].map((row, idx) => (
              <div key={idx} className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 font-semibold">
                {row}
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stationId === 'stories-world') {
      return (
        <div className="rounded-2xl bg-gradient-to-br from-[#0d3b38] via-[#13534a] to-[#1d6b5b] text-[#faf6ec] p-4 sm:p-5 border border-[var(--zahed-gold)]/55 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#f4d78b]">
            <span className="inline-flex items-center gap-1.5">
              <StoriesWorldKidsIcon className="w-5 h-5" />
              <span>{getShortLabel('stories-world')}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <MoonStar className="w-3.5 h-3.5 fill-[#f4d78b] text-[#f4d78b]" />
              <span>{isAr ? '٣٦+ حدوتة' : '36+ Tales'}</span>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-[#faf6ec]/12 border border-[#f4d78b]/30 p-2.5 flex flex-col items-center justify-center gap-1.5">
              <img
                src={resolvePublicAssetUrl('assets/buds/grandpa_hussam_icon.webp')}
                alt={isAr ? 'جدّو حسام الزاهد' : 'Grandpa Hussam Al-Zahid'}
                className="w-11 h-11 rounded-full object-cover border-2 border-[#f4d78b] bg-[#f6f1e3] shadow-sm"
              />
              <div className="text-[11px] font-bold leading-snug">
                {isAr ? 'حواديت جدّو حسام' : 'Grandpa Tales'}
              </div>
            </div>
            <div className="rounded-xl bg-[#faf6ec]/12 border border-[#f4d78b]/25 p-2.5 flex flex-col items-center justify-center gap-1.5">
              <span className="w-11 h-11 rounded-full bg-[#faf6ec]/15 border border-[#f4d78b]/35 inline-flex items-center justify-center text-[#f4d78b]">
                <Moon className="w-5 h-5 fill-[#f4d78b]/30" />
              </span>
              <div className="text-[11px] font-bold leading-snug">
                {isAr ? 'حواديت قبل النوم' : 'Bedtime Tales'}
              </div>
            </div>
            <div className="rounded-xl bg-[#faf6ec]/12 border border-[#f4d78b]/25 p-2.5 flex flex-col items-center justify-center gap-1.5">
              <span className="w-11 h-11 rounded-full bg-[#faf6ec]/15 border border-[#f4d78b]/35 inline-flex items-center justify-center text-[#f4d78b]">
                <Headphones className="w-5 h-5" />
              </span>
              <div className="text-[11px] font-bold leading-snug">
                {isAr ? 'راوي صوتي دافئ' : 'Warm Narrator'}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (stationId === 'kids') {
      return (
        <div className="rounded-2xl bg-gradient-to-br from-[#0f4c45] via-[#135c52] to-[#1a6e60] text-white p-4 sm:p-5 border border-[var(--zahed-gold)]/50 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-amber-300">
            <span className="inline-flex items-center gap-1.5">
              <Gamepad2 className="w-4 h-4" />
              <span>{getShortLabel('kids')}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <MoonStar className="w-3.5 h-3.5 fill-amber-300" />
              <span>7</span>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { emoji: '🕌', label: isAr ? 'يلا نصلي' : 'Let’s Pray' },
              { emoji: '🎬', label: isAr ? 'فيديو الأنبياء' : 'Videos' },
              { emoji: '🏆', label: isAr ? 'شهادة البطل' : 'Certificate' },
            ].map((card, i) => (
              <div key={i} className="rounded-xl bg-white/15 border border-white/20 p-2.5 space-y-1">
                <div className="text-2xl">{card.emoji}</div>
                <div className="text-[11px] font-bold">{card.label}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stationId === 'fiqh') {
      return (
        <div className="rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-5 border border-[var(--zahed-gold)]/40 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
            <span className="inline-flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5" />
              <span>{getShortLabel('fiqh')}</span>
            </span>
            <span>12 {isAr ? 'كتاباً' : 'Books'}</span>
          </div>
          <div className="space-y-1.5 text-xs">
            {(isAr ? st.highlightsAr : st.highlightsEn).map((row, idx) => (
              <div key={idx} className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 flex items-center justify-between gap-2">
                <span className="font-semibold">{row}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stationId === 'library-studio') {
      return (
        <div className="rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-5 border border-[var(--zahed-gold)]/40 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5" />
              <span>{getShortLabel('library-studio')}</span>
            </span>
            <span>5/5 ✓</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {['🕌', '🌙', '📖', '📿', '❤️'].map((icon, i) => (
              <div key={i} className="h-11 rounded-xl bg-emerald-500/25 border border-emerald-400/50 flex items-center justify-center text-lg">
                {icon}
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stationId === 'rafiqi') {
      return (
        <div className="rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-5 border border-[var(--zahed-gold)]/40 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
            <span className="inline-flex items-center gap-1.5">
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{getShortLabel('rafiqi')}</span>
            </span>
            <MessageCircle className="w-3.5 h-3.5" />
          </div>
          <div className="space-y-2 text-xs">
            <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-start">
              {isAr ? '«حاسس بضيق وقلق ومحتاج آية ودعاء يطمّن قلبي...»' : '“I feel anxious and need a comforting verse and dua...”'}
            </div>
            <div className="rounded-xl bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/40 px-3 py-2 text-start text-[var(--zahed-ivory)]">
              {isAr
                ? 'رفيقي: «هوّن على قلبك 🤍 إليك آيات السكينة وأذكار الكرب من داخل الموسوعة...»'
                : 'Rafiqi: “Take heart 🤍 Here are verified verses of calm and calming Adhkar...”'}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-5 border border-[var(--zahed-gold)]/40 space-y-3">
        <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
          <span className="inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5" />
            <span>{getShortLabel(stationId)}</span>
          </span>
          <span className="text-lg">{st.emoji}</span>
        </div>
        <div className="space-y-1.5 text-xs">
          {(isAr ? st.highlightsAr : st.highlightsEn).map((h, i) => (
            <div key={i} className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 flex items-center justify-between gap-2">
              <span className="font-semibold">{h}</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="space-y-6 sm:space-y-8">
      {/* 1. Open Editorial Manifesto — Zero Nested Frames, Seamless Canvas Breathing Room */}
      <div className="relative overflow-hidden rounded-2xl px-1.5 py-2 sm:px-4 sm:py-4">
        {showHeroManifestoBg && (
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden rounded-2xl"
          >
            <img
              src={resolvedHeroManifestoBgUrl}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_22%]"
              style={{ opacity: heroManifestoBgOpacity }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-canvas)]/55 via-transparent to-[var(--bg-canvas)]/80" />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-canvas)]/40 via-transparent to-[var(--bg-canvas)]/40" />
          </div>
        )}

        <div className="relative z-10 space-y-3.5 sm:space-y-4">
          {/* Header Block: Row 1 (Single-Line Welcome + Frameless White Envelope w/ Green Heart right beside it) + Row 2 (Single-Line 3-Color Date + Frameless Breeze-Animated Prayer Rug right beside it) */}
          <div className="space-y-2 pb-3 border-b border-[var(--accent-gold-line)]/55">
            {/* ROW 1: Guaranteed Single Line — Envelope right next to the title, ZERO background box */}
            <div className="flex flex-nowrap items-center justify-start gap-2">
              <h1 className="font-editorial text-[18px] sm:text-2xl lg:text-[28px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-tight whitespace-nowrap min-w-0 break-words leading-snug">
                {copy.welcomeTitle}
              </h1>
              <button
                type="button"
                onClick={openFounderLetterModal}
                aria-label={FOUNDER_LETTER_TRIGGER_LABELS[locale] || FOUNDER_LETTER_TRIGGER_LABELS.ar}
                title={FOUNDER_LETTER_TRIGGER_LABELS[locale] || FOUNDER_LETTER_TRIGGER_LABELS.ar}
                className="p-0.5 m-0 bg-transparent border-0 rounded-none shadow-none hover:scale-110 active:scale-95 inline-flex items-center justify-center shrink-0 cursor-pointer transition-transform focus-visible:outline-2"
              >
                <WhiteEnvelopeGreenHeartIcon className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-xs" />
              </button>
              <button
                type="button"
                onClick={() => {
                  (window as unknown as { __zahedPendingDailyFaithOpen?: boolean }).__zahedPendingDailyFaithOpen = true;
                  window.dispatchEvent(new Event('zahed:open-daily-faith'));
                }}
                aria-label={locale === 'ar' ? 'بطاقة يومك الإيماني' : 'Your Daily Faith Card'}
                title={locale === 'ar' ? 'بطاقة يومك الإيماني' : 'Your Daily Faith Card'}
                className="p-0 m-0 bg-transparent border-0 rounded-none shadow-none hover:scale-110 active:scale-95 inline-flex items-center justify-center shrink-0 cursor-pointer transition-transform focus-visible:outline-2"
              >
                <EmbossedWirdMedallionIcon className="w-11 h-11 sm:w-12 sm:h-12" />
              </button>
            </div>

            {/* ROW 2: Single-Line Colored Weekday + Hijri + Gregorian + Frameless Animated Prayer Rug right beside them */}
            <div className="flex flex-nowrap items-center justify-start gap-2">
              <div className="flex flex-nowrap items-center gap-1.5 min-w-0 overflow-x-auto no-scrollbar whitespace-nowrap text-[11px] sm:text-[13px] font-bold leading-snug">
                <span className="text-[var(--date-weekday)]">
                  {formattedDateParts.weekday}
                </span>
                <span aria-hidden="true" className="text-[var(--text-muted)]/60 font-normal">
                  ·
                </span>
                <span className="text-[var(--date-hijri)]">
                  {formattedDateParts.hijriPart}
                </span>
                <span aria-hidden="true" className="text-[var(--text-muted)]/60 font-normal">
                  ·
                </span>
                <span className="text-[var(--date-gregorian)]">
                  {formattedDateParts.gregPart}
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' })}
                aria-label={prayerUi.triggerAria}
                title={`${prayerUi.title} — ${livePrayer.nextName} ${livePrayer.nextTime}`}
                className="p-0 m-0 bg-transparent border-0 rounded-none shadow-none hover:scale-110 active:scale-95 inline-flex items-center justify-center shrink-0 cursor-pointer transition-transform focus-visible:outline-2"
              >
                <EmbossedMosque3DIcon className="w-11 h-11 sm:w-12 sm:h-12" />
              </button>
            </div>
          </div>

          {/* Exact 2-Line Editorial Headline */}
          <div className="space-y-1 max-w-3xl">
            <p className="font-editorial text-[15.5px] sm:text-xl lg:text-2xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-snug whitespace-nowrap overflow-x-auto no-scrollbar">
              {copy.manifestoLeadLine1}
            </p>
            <p className="font-editorial text-[16px] sm:text-xl lg:text-2xl font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
              {copy.manifestoLeadLine2}
            </p>
          </div>

          <div className="space-y-2.5 max-w-3xl text-sm sm:text-[15px] text-[var(--text-primary)]/92 dark:text-[var(--zahed-ivory)]/92 leading-relaxed">
            {copy.manifestoParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <p className="pt-3 border-t border-[var(--accent-gold-line)]/60 font-editorial text-sm sm:text-base font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] max-w-3xl leading-relaxed">
            {copy.manifestoClosing}
          </p>
        </div>
      </div>

      {/* 2. Open Full-Width Grid for All Interactive Worlds (Zero Outer Box-in-Box!) */}
      <div className="pt-4 border-t border-[var(--border-hairline)] space-y-3.5">
        <div className="space-y-1">
          <div className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
            <Compass className="w-4 h-4 shrink-0" />
            <span>{copy.tourHeading}</span>
          </div>
          <p className="text-[11px] sm:text-xs text-[var(--text-muted)]">
            {copy.tourHint}
          </p>
        </div>

        {/* 2 columns side-by-side on mobile, 3 on tablet, 4 on desktop — full complete labels, zero truncation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-2.5">
          {orderedStations.map((st, idx) => {
            if (st.id === 'wisdom-sayings') {
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => navigate({ view: 'encyclopedia', slug: 'tazkiyah', branchId: 'wisdom-sayings' })}
                  className="group relative overflow-hidden min-h-[44px] px-2.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-extrabold border border-[var(--zahed-gold)]/80 bg-gradient-to-r from-[#fcf8ec] via-[#f5ecd4] to-[#eef5f0] dark:from-[#0e322e] dark:via-[#143f3a] dark:to-[#1a4942] text-[#0d3b38] dark:text-[#f6e2ab] shadow-xs hover:shadow-md hover:border-[var(--zahed-gold)] hover:scale-[1.02] active:scale-[0.98] transition-all inline-flex items-center justify-start gap-1.5 text-start leading-snug cursor-pointer"
                >
                  <WisdomQuillScrollIcon className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 group-hover:rotate-[-4deg] group-hover:scale-110 transition-transform" />
                  <span className="min-w-0">{getShortLabel(st.id)}</span>
                </button>
              );
            }
            if (st.id === 'stories-world') {
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setFocusedStationIdx(idx)}
                  className="group relative overflow-hidden min-h-[44px] px-2.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-extrabold border border-[#c9a34e]/75 bg-gradient-to-r from-[#f7f2e4] via-[#edf5ee] to-[#e2f0e6] dark:from-[#0f3834] dark:via-[#144a42] dark:to-[#1a5c50] text-[#0d3b38] dark:text-[#f5dfa3] shadow-xs hover:shadow-md hover:border-[#2D5A27] dark:hover:border-[var(--zahed-gold)] hover:scale-[1.02] active:scale-[0.98] transition-all inline-flex items-center justify-start gap-1.5 text-start leading-snug cursor-pointer"
                >
                  <StoriesWorldKidsIcon className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 group-hover:rotate-[-6deg] group-hover:scale-110 transition-transform" />
                  <span className="min-w-0">{getShortLabel(st.id)}</span>
                </button>
              );
            }
            if (st.id === 'yalla-nalab') {
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => navigate({ view: 'encyclopedia', slug: 'buds', branchId: 'yalla-nalab' })}
                  className="group relative overflow-hidden min-h-[44px] px-2.5 py-2 rounded-xl text-[11px] sm:text-xs font-extrabold border border-[#C8A24A] bg-[#F7F2E4] bg-gradient-to-r from-[#F7F2E4] via-[#E9F5EE] to-[#F8EBD0] text-[#1F3A2E] dark:border-amber-400/80 dark:bg-[#0F3D30] dark:bg-gradient-to-r dark:from-emerald-800 dark:via-teal-800 dark:to-amber-700 dark:text-[#FAF6EE] shadow-xs hover:shadow-md hover:border-[#2D5A27] dark:hover:border-[var(--zahed-gold)] hover:scale-[1.02] active:scale-[0.98] transition-all inline-flex items-center justify-start gap-1.5 text-start leading-snug cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="text-sm sm:text-base shrink-0 animate-bounce"
                  >
                    🎮
                  </span>
                  <span className="min-w-0">{getShortLabel(st.id)}</span>
                </button>
              );
            }
            if (st.id === 'school-radio') {
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent('zahed:open-rafiqi-school-radio'))}
                  className="min-h-[44px] px-2.5 py-2 rounded-xl text-[11px] sm:text-xs font-bold border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)] hover:bg-[var(--zahed-petrol)] hover:text-[var(--zahed-ivory)] dark:hover:bg-[var(--zahed-gold)] dark:hover:text-[var(--zahed-midnight)] transition-colors inline-flex items-center justify-start gap-1.5 text-start leading-snug cursor-pointer"
                >
                  <span aria-hidden="true" className="text-sm sm:text-base shrink-0">
                    🎙️
                  </span>
                  <span className="min-w-0">{getShortLabel(st.id)}</span>
                </button>
              );
            }
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setFocusedStationIdx(idx)}
                className="min-h-[44px] px-2.5 py-2 rounded-xl text-[11px] sm:text-xs font-bold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)] hover:bg-[var(--zahed-petrol)] hover:text-[var(--zahed-ivory)] dark:hover:bg-[var(--zahed-gold)] dark:hover:text-[var(--zahed-midnight)] transition-colors inline-flex items-center justify-start gap-1.5 text-start leading-snug cursor-pointer"
              >
                <span aria-hidden="true" className="text-sm sm:text-base shrink-0">
                  {st.emoji}
                </span>
                <span className="min-w-0">{getShortLabel(st.id)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Prayer Rug icon navigates directly to the full-screen Prayer Times Sanctuary */}

      {/* 3. Global Instant Search Bar + Quick Links */}
      <div className="space-y-3">
        <form onSubmit={onSearchSubmit} className="max-w-3xl">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full min-h-[44px] ps-10 pe-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
              />
            </div>
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:bg-[var(--zahed-petrol-hover)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              {searchButtonLabel}
            </button>
          </div>
        </form>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm">
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('encyclopedias-gateway')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center gap-1.5 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
          >
            <span>{copy.exploreAllBtn}</span>
            <DirArrow className="w-3.5 h-3.5" />
          </button>
          <span aria-hidden="true" className="text-[var(--border-strong)]">
            |
          </span>
          <button
            type="button"
            onClick={() => navigate({ view: 'methodology', tab: 'layers' })}
            className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[var(--accent-secondary)]" />
            <span>{copy.methodologyBtn}</span>
          </button>
        </div>

        {extraHeroButtons}
      </div>

      {/* 4. Live Prayer Countdown & Hijri Date Strip (Guaranteed Single-Line Prayer Countdown on Mobile!) */}
      <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1.5 min-w-0 w-full sm:w-auto">
          <div className="inline-flex items-center gap-1.5 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] text-[11px] sm:text-sm tabular-nums whitespace-nowrap max-w-full overflow-x-auto no-scrollbar">
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>
              {copy.nextPrayerPrefix} {livePrayer.nextName} ({livePrayer.nextTime}) ·{' '}
              <span className="whitespace-nowrap">{livePrayer.countdown}</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[var(--text-secondary)] tabular-nums">
            <Moon className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
            <span className="break-words leading-snug">
              {hijriFormatted} · {livePrayer.cityLabel}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' })}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)] whitespace-nowrap cursor-pointer"
          >
            {copy.prayerBtn}
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'monthly-schedule' })}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)] whitespace-nowrap cursor-pointer"
          >
            {copy.fastingBtn}
          </button>
        </div>
      </div>

      {/* FULL-PAGE FOCUSED STATION VIEW (Opens immediately on tap — Back / Home / Prev / Next!) */}
      {station && focusedStationIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={getShortLabel(station.id)}
          className="fixed inset-0 z-50 bg-[var(--bg-canvas)] overflow-hidden overscroll-contain flex flex-col"
        >
          {/* Fixed Focused Top Navigation Bar */}
          <div className="shrink-0 z-10 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md px-4 py-3">
            <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFocusedStationIdx(null)}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
                >
                  <PrevIcon className="w-4 h-4 shrink-0" />
                  <span>{copy.backBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFocusedStationIdx(null)}
                  className="min-h-[40px] px-2.5 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 cursor-pointer hover:text-[var(--text-primary)]"
                >
                  <Home className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">{copy.homeBtn}</span>
                </button>
              </div>

              <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                {formatDigits(focusedStationIdx + 1, isAr)} / {formatDigits(orderedStations.length, isAr)}
              </div>

              <button
                type="button"
                onClick={() => setFocusedStationIdx(null)}
                aria-label={copy.backBtn}
                className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] inline-flex items-center justify-center text-[var(--text-primary)] cursor-pointer hover:border-[var(--zahed-gold)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Focused Full-Page Station Body */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
          <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--accent-secondary)]">
                {station.id === 'stories-world' ? (
                  <StoriesWorldKidsIcon className="w-7 h-7 shrink-0" />
                ) : (
                  <span className="text-xl" aria-hidden="true">
                    {station.emoji}
                  </span>
                )}
                <span>{getShortLabel(station.id)}</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
                {isAr ? station.titleAr : station.titleEn}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {isAr ? station.storyAr : station.storyEn}
              </p>
            </div>

            {renderAnimatedStage(station.id, station)}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(isAr ? station.highlightsAr : station.highlightsEn).map((item, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] inline-flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {linkedEncyclopedias.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-[var(--text-muted)]">
                  {copy.includedLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  {linkedEncyclopedias.map((enc) => (
                    <button
                      key={enc.id}
                      type="button"
                      onClick={() => {
                        setFocusedStationIdx(null);
                        navigate({ view: 'encyclopedia', slug: enc.id });
                      }}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[var(--zahed-gold)]/12 border border-[var(--zahed-gold)]/40 text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--zahed-gold)]/20 cursor-pointer"
                    >
                      {enc.title[lang]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Primary CTA + Prev / Next Station Bar */}
            <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const target = station;
                  setFocusedStationIdx(null);
                  if (target.id === 'school-radio') {
                    window.dispatchEvent(new CustomEvent('zahed:open-rafiqi-school-radio'));
                  } else if (target.openRafiqi) {
                    window.dispatchEvent(new CustomEvent('zahed:open-rafiqi'));
                  } else if (target.route) {
                    navigate(target.route);
                  }
                }}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer shadow-sm"
              >
                <span>{getCtaLabel(station.id)}</span>
                <DirArrow className="w-4 h-4 shrink-0" />
              </button>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setFocusedStationIdx(
                      (focusedStationIdx - 1 + orderedStations.length) % orderedStations.length
                    )
                  }
                  className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
                >
                  <PrevIcon className="w-4 h-4 shrink-0" />
                  <span>{copy.prevBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFocusedStationIdx((focusedStationIdx + 1) % orderedStations.length)
                  }
                  className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
                >
                  <span>{copy.nextBtn}</span>
                  <NextIcon className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>
          </div>
        </div>
      )}
    </section>
  );
};
