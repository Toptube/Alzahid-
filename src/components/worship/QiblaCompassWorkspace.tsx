import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  CheckCircle2,
  Compass,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Navigation,
  RefreshCw,
  Satellite,
  Search,
  ShieldAlert,
  Smartphone,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  detectUserLocationSmart,
  loadSavedPrayerLocation,
  PRAYER_CITIES,
  resolveActivePrayerContext,
  reverseGeocodeNeighborhood,
  savePrayerLocation,
  type SavedPrayerLocation,
} from '../../lib/prayerTimesService';
import {
  playQiblaAlignedChime,
  triggerGentleVibration,
  unlockAudioContext,
} from '../../lib/worshipAudioEngine';
import { WorshipCitySettingsModal, WorshipSanctuaryShell } from './WorshipSanctuaryShell';

// Exact Holy Kaaba coordinates (Masjid Al-Haram, Makkah)
const KAABA_LAT = 21.422487;
const KAABA_LNG = 39.826206;
const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;

type CompassPlatformMode =
  | 'ios_needs_permission'
  | 'ios_live'
  | 'ios_denied'
  | 'android_live'
  | 'no_absolute_sensor'
  | 'desktop_static';

type QiblaActiveTab = 'compass' | 'map';

interface QiblaLocalizedCopy {
  title: string;
  mapView: string;
  compassView: string;
  streets: string;
  satellite: string;
  enableLiveCompass: string;
  iosDeniedMsg: string;
  noAbsoluteSensorMsg: string;
  openMapToAlign: string;
  desktopModeMsg: string;
  alignedNow: string;
  rotateTowardKaaba: string;
  fromTrueNorth: string;
  distanceLabel: string;
  kmUnit: string;
  yourLocation: string;
  tapMapHint: string;
  calibrateHint: string;
  searchCity: string;
  detectGps: string;
  gpsFailedFallback: string;
  kaabaPopup: string;
  youPopup: string;
  qiblaArrowLabel: string;
  centerOnMe: string;
  cardinals: { N: string; E: string; S: string; W: string };
  directions8: [string, string, string, string, string, string, string, string];
}

const QIBLA_I18N: Record<AppLocale, QiblaLocalizedCopy> = {
  ar: {
    title: 'القبلة',
    mapView: 'الخريطة',
    compassView: 'البوصلة',
    streets: 'خريطة',
    satellite: 'أقمار صناعية',
    enableLiveCompass: 'تفعيل البوصلة الحية',
    iosDeniedMsg: 'تم رفض إذن مستشعر الحركة؛ افتح تبويب «الخريطة» لمطابقة خط القبلة مباشرة مع المباني والشوارع.',
    noAbsoluteSensorMsg: 'لم يتوفر مستشعر الشمال المغناطيسي المطلق في متصفح جهازك — البوصلة ثابتة على الشمال الحقيقي، واستخدم تبويب «الخريطة» لمطابقة الاتجاه بالمباني بدقة 100%.',
    openMapToAlign: 'افتح الخريطة لمطابقة المباني',
    desktopModeMsg: 'وضع الكمبيوتر: البوصلة مضبوطة على الشمال الحقيقي، ويمكنك فتح «الخريطة» لرؤية خط القبلة فوق موقعك.',
    alignedNow: 'أنت متجه للقبلة بدقة',
    rotateTowardKaaba: 'أدِر الهاتف أفقياً حتى ينطبق سهم الكعبة للأعلى',
    fromTrueNorth: 'من الشمال الحقيقي',
    distanceLabel: 'المسافة للكعبة',
    kmUnit: 'كم',
    yourLocation: 'موقعك',
    tapMapHint: 'اضغط على موقعك بالخريطة لضبط القبلة بدقة',
    calibrateHint: 'أمسك الهاتف مستوياً وحرّكه على شكل 8 للمعايرة بعيداً عن المعادن',
    searchCity: 'ابحث عن مدينتك...',
    detectGps: 'تحديد موقعي GPS',
    gpsFailedFallback: 'تعذر الوصول للـ GPS — اختر مدينتك أو اضغط على الخريطة.',
    kaabaPopup: 'الكعبة المشرفة — مكة المكرمة',
    youPopup: 'موقعك الحالي',
    qiblaArrowLabel: 'اتجاه القبلة',
    centerOnMe: 'موقعي',
    cardinals: { N: 'ش', E: 'شر', S: 'ج', W: 'غ' },
    directions8: ['شمال', 'شمال شرق', 'شرق', 'جنوب شرق', 'جنوب', 'جنوب غرب', 'غرب', 'شمال غرب'],
  },
  en: {
    title: 'Qibla',
    mapView: 'Map',
    compassView: 'Compass',
    streets: 'Streets',
    satellite: 'Satellite',
    enableLiveCompass: 'Enable Live Compass',
    iosDeniedMsg: 'Motion sensor permission denied. Switch to the Map tab to align the Qibla ray with nearby buildings.',
    noAbsoluteSensorMsg: 'Absolute compass sensor unavailable in this browser — dial is locked to True North. Use the Map tab to align with nearby buildings.',
    openMapToAlign: 'Open Map to Align with Buildings',
    desktopModeMsg: 'Desktop Mode: True-North Qibla dial. Open the Map tab to see the geodesic Qibla line over your location.',
    alignedNow: 'Aligned with Qibla',
    rotateTowardKaaba: 'Hold flat & rotate until the Kaaba arrow points straight up',
    fromTrueNorth: 'from True North',
    distanceLabel: 'Distance to Kaaba',
    kmUnit: 'km',
    yourLocation: 'Location',
    tapMapHint: 'Tap anywhere on the map to set your exact position',
    calibrateHint: 'Hold flat & move phone in a smooth Figure-8 away from metal',
    searchCity: 'Search city...',
    detectGps: 'Detect GPS',
    gpsFailedFallback: 'GPS unavailable — pick your city or tap the map.',
    kaabaPopup: 'Holy Kaaba — Makkah',
    youPopup: 'Your Location',
    qiblaArrowLabel: 'Qibla Direction',
    centerOnMe: 'Center',
    cardinals: { N: 'N', E: 'E', S: 'S', W: 'W' },
    directions8: ['North', 'Northeast', 'East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest'],
  },
  fr: {
    title: 'Qibla',
    mapView: 'Carte',
    compassView: 'Boussole',
    streets: 'Plan',
    satellite: 'Satellite',
    enableLiveCompass: 'Activer la boussole',
    iosDeniedMsg: 'Capteur refusé. Ouvrez l’onglet Carte pour aligner la Qibla avec les bâtiments.',
    noAbsoluteSensorMsg: 'Capteur absolu indisponible — boussole fixée au Nord vrai. Utilisez la Carte pour un alignement exact.',
    openMapToAlign: 'Ouvrir la carte',
    desktopModeMsg: 'Mode Bureau : Nord vrai affiché. Ouvrez la Carte pour la ligne géodésique.',
    alignedNow: 'Aligné sur la Qibla',
    rotateTowardKaaba: 'Tournez à plat vers la flèche de la Kaaba',
    fromTrueNorth: 'du Nord vrai',
    distanceLabel: 'Distance',
    kmUnit: 'km',
    yourLocation: 'Position',
    tapMapHint: 'Touchez la carte pour définir votre position',
    calibrateHint: 'Tenez à plat et faites un 8 pour calibrer',
    searchCity: 'Rechercher une ville...',
    detectGps: 'Position GPS',
    gpsFailedFallback: 'GPS indisponible — choisissez une ville ou touchez la carte.',
    kaabaPopup: 'Sainte Kaaba — La Mecque',
    youPopup: 'Votre position',
    qiblaArrowLabel: 'Direction Qibla',
    centerOnMe: 'Centrer',
    cardinals: { N: 'N', E: 'E', S: 'S', W: 'O' },
    directions8: ['Nord', 'Nord-Est', 'Est', 'Sud-Est', 'Sud', 'Sud-Ouest', 'Ouest', 'Nord-Ouest'],
  },
  es: {
    title: 'Alquibla',
    mapView: 'Mapa',
    compassView: 'Brújula',
    streets: 'Calles',
    satellite: 'Satélite',
    enableLiveCompass: 'Activar brújula',
    iosDeniedMsg: 'Permiso denegado. Abre la pestaña Mapa para alinear con los edificios.',
    noAbsoluteSensorMsg: 'Sensor absoluto no disponible — brújula fija al Norte verdadero. Usa el Mapa para alinear.',
    openMapToAlign: 'Abrir mapa',
    desktopModeMsg: 'Modo Escritorio: rumbo al Norte verdadero. Abre el Mapa para ver la línea exacta.',
    alignedNow: 'Alineado con la Alquibla',
    rotateTowardKaaba: 'Gira plano hasta alinear la flecha de la Kaaba arriba',
    fromTrueNorth: 'del Norte verdadero',
    distanceLabel: 'Distancia',
    kmUnit: 'km',
    yourLocation: 'Ubicación',
    tapMapHint: 'Toca cualquier punto del mapa para fijar tu ubicación',
    calibrateHint: 'Mantén plano y mueve el teléfono en forma de 8',
    searchCity: 'Buscar ciudad...',
    detectGps: 'Detectar GPS',
    gpsFailedFallback: 'GPS no disponible — elige tu ciudad o toca el mapa.',
    kaabaPopup: 'Santa Kaaba — La Meca',
    youPopup: 'Tu ubicación',
    qiblaArrowLabel: 'Dirección Alquibla',
    centerOnMe: 'Centrar',
    cardinals: { N: 'N', E: 'E', S: 'S', W: 'O' },
    directions8: ['Norte', 'Noreste', 'Este', 'Sureste', 'Sur', 'Suroeste', 'Oeste', 'Noroeste'],
  },
  de: {
    title: 'Qibla',
    mapView: 'Karte',
    compassView: 'Kompass',
    streets: 'Karte',
    satellite: 'Satellit',
    enableLiveCompass: 'Live-Kompass aktivieren',
    iosDeniedMsg: 'Sensor abgelehnt. Nutze den Tab Karte zur Ausrichtung an Gebäuden.',
    noAbsoluteSensorMsg: 'Absoluter Sensor fehlt — Kompass zeigt Rechtweisend Nord. Nutze die Karte für 100% Genauigkeit.',
    openMapToAlign: 'Karte öffnen',
    desktopModeMsg: 'Desktop-Modus: Rechtweisend Nord. Öffne die Karte für die Qibla-Linie.',
    alignedNow: 'Genau auf Qibla ausgerichtet',
    rotateTowardKaaba: 'Flach halten und zum Kaaba-Pfeil drehen',
    fromTrueNorth: 'von Rechtweisend Nord',
    distanceLabel: 'Entfernung',
    kmUnit: 'km',
    yourLocation: 'Standort',
    tapMapHint: 'Tippe auf die Karte, um deinen Standort zu setzen',
    calibrateHint: 'Flach halten und in einer Acht bewegen',
    searchCity: 'Stadt suchen...',
    detectGps: 'GPS erkennen',
    gpsFailedFallback: 'GPS nicht verfügbar — Stadt wählen oder Karte antippen.',
    kaabaPopup: 'Heilige Kaaba — Mekka',
    youPopup: 'Dein Standort',
    qiblaArrowLabel: 'Qibla-Richtung',
    centerOnMe: 'Zentrieren',
    cardinals: { N: 'N', E: 'O', S: 'S', W: 'W' },
    directions8: ['Norden', 'Nordosten', 'Osten', 'Südosten', 'Süden', 'Südwesten', 'Westen', 'Nordwesten'],
  },
  tr: {
    title: 'Kıble',
    mapView: 'Harita',
    compassView: 'Pusula',
    streets: 'Harita',
    satellite: 'Uydu',
    enableLiveCompass: 'Canlı Pusulayı Aç',
    iosDeniedMsg: 'Sensör izni reddedildi. Binalarla hizalamak için Harita sekmesini açın.',
    noAbsoluteSensorMsg: 'Mutlak pusula sensörü yok — pusula Gerçek Kuzeye sabit. Kesin yön için Harita sekmesini kullanın.',
    openMapToAlign: 'Haritayı Aç',
    desktopModeMsg: 'Masaüstü Modu: Gerçek Kuzey açısı. Kıble çizgisi için Harita sekmesini açın.',
    alignedNow: 'Kıbleye Tam Hizalandı',
    rotateTowardKaaba: 'Telefonu düz tutup Kabe okunu yukarı hizalayın',
    fromTrueNorth: 'Gerçek Kuzeyden',
    distanceLabel: 'Mesafe',
    kmUnit: 'km',
    yourLocation: 'Konum',
    tapMapHint: 'Konumunuzu seçmek için haritaya dokunun',
    calibrateHint: 'Düz tutun ve 8 şeklinde hareket ettirerek kalibre edin',
    searchCity: 'Şehir ara...',
    detectGps: 'GPS Bul',
    gpsFailedFallback: 'GPS alınamadı — şehir seçin veya haritaya dokunun.',
    kaabaPopup: 'Kabe-i Muazzama — Mekke',
    youPopup: 'Konumunuz',
    qiblaArrowLabel: 'Kıble Yönü',
    centerOnMe: 'Konumum',
    cardinals: { N: 'K', E: 'D', S: 'G', W: 'B' },
    directions8: ['Kuzey', 'Kuzeydoğu', 'Doğu', 'Güneydoğu', 'Güney', 'Güneybatı', 'Batı', 'Kuzeybatı'],
  },
  id: {
    title: 'Kiblat',
    mapView: 'Peta',
    compassView: 'Kompas',
    streets: 'Jalan',
    satellite: 'Satelit',
    enableLiveCompass: 'Aktifkan Kompas',
    iosDeniedMsg: 'Izin sensor ditolak. Buka tab Peta untuk mencocokkan garis Kiblat dengan bangunan.',
    noAbsoluteSensorMsg: 'Sensor kompas absolut tidak tersedia — gunakan tab Peta untuk arah Kiblat paling akurat.',
    openMapToAlign: 'Buka Peta',
    desktopModeMsg: 'Mode Desktop: sudut Utara Sejati. Buka tab Peta untuk garis Kiblat.',
    alignedNow: 'Tepat Mengarah Kiblat',
    rotateTowardKaaba: 'Pegang datar dan putar hingga panah Ka’bah ke atas',
    fromTrueNorth: 'dari Utara Sejati',
    distanceLabel: 'Jarak ke Ka’bah',
    kmUnit: 'km',
    yourLocation: 'Lokasi',
    tapMapHint: 'Ketuk peta untuk menetapkan lokasi Anda',
    calibrateHint: 'Pegang datar dan gerakkan membentuk angka 8',
    searchCity: 'Cari kota...',
    detectGps: 'Deteksi GPS',
    gpsFailedFallback: 'GPS tidak tersedia — pilih kota atau ketuk peta.',
    kaabaPopup: 'Ka’bah — Makkah',
    youPopup: 'Lokasi Anda',
    qiblaArrowLabel: 'Arah Kiblat',
    centerOnMe: 'Pusatkan',
    cardinals: { N: 'U', E: 'T', S: 'S', W: 'B' },
    directions8: ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'],
  },
  it: {
    title: 'Qibla',
    mapView: 'Mappa',
    compassView: 'Bussola',
    streets: 'Strade',
    satellite: 'Satellite',
    enableLiveCompass: 'Attiva Bussola',
    iosDeniedMsg: 'Permesso negato. Apri la scheda Mappa per allineare la linea Qibla agli edifici.',
    noAbsoluteSensorMsg: 'Sensore assoluto non disponibile — usa la scheda Mappa per allinearti con precisione.',
    openMapToAlign: 'Apri Mappa',
    desktopModeMsg: 'Modalità Desktop: Nord vero. Apri Mappa per la linea diretta verso la Kaaba.',
    alignedNow: 'Allineato alla Qibla',
    rotateTowardKaaba: 'Ruota in piano verso la freccia della Kaaba',
    fromTrueNorth: 'dal Nord vero',
    distanceLabel: 'Distanza',
    kmUnit: 'km',
    yourLocation: 'Posizione',
    tapMapHint: 'Tocca la mappa per impostare la posizione',
    calibrateHint: 'Tieni in piano e muovi a forma di 8',
    searchCity: 'Cerca città...',
    detectGps: 'Rileva GPS',
    gpsFailedFallback: 'GPS non disponibile — scegli una città o tocca la mappa.',
    kaabaPopup: 'Santa Kaaba — La Mecca',
    youPopup: 'La tua posizione',
    qiblaArrowLabel: 'Direzione Qibla',
    centerOnMe: 'Centra',
    cardinals: { N: 'N', E: 'E', S: 'S', W: 'O' },
    directions8: ['Nord', 'Nord-Est', 'Est', 'Sud-Est', 'Sud', 'Sud-Ovest', 'Ovest', 'Nord-Ovest'],
  },
  nl: {
    title: 'Qibla',
    mapView: 'Kaart',
    compassView: 'Kompas',
    streets: 'Kaart',
    satellite: 'Satelliet',
    enableLiveCompass: 'Kompas inschakelen',
    iosDeniedMsg: 'Sensor geweigerd. Open het tabblad Kaart om de Qibla-lijn met gebouwen uit te lijnen.',
    noAbsoluteSensorMsg: 'Absolute sensor ontbreekt — gebruik het tabblad Kaart voor exacte richting.',
    openMapToAlign: 'Kaart openen',
    desktopModeMsg: 'Desktopmodus: Ware Noorden. Open Kaart voor de Qibla-lijn.',
    alignedNow: 'Uitgelijnd op Qibla',
    rotateTowardKaaba: 'Houd vlak en draai naar de Kaaba-pijl',
    fromTrueNorth: 'vanaf Ware Noorden',
    distanceLabel: 'Afstand',
    kmUnit: 'km',
    yourLocation: 'Locatie',
    tapMapHint: 'Tik op de kaart om je positie in te stellen',
    calibrateHint: 'Houd vlak en beweeg in een 8-vorm',
    searchCity: 'Zoek stad...',
    detectGps: 'GPS detecteren',
    gpsFailedFallback: 'GPS niet beschikbaar — kies een stad of tik op de kaart.',
    kaabaPopup: 'Heilige Kaaba — Mekka',
    youPopup: 'Jouw locatie',
    qiblaArrowLabel: 'Qibla-richting',
    centerOnMe: 'Centreer',
    cardinals: { N: 'N', E: 'O', S: 'Z', W: 'W' },
    directions8: ['Noord', 'Noordoost', 'Oost', 'Zuidoost', 'Zuid', 'Zuidwest', 'West', 'Noordwest'],
  },
};

function toArabicDigits(input: string, isAr: boolean): string {
  if (!isAr) return input;
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return input.replace(/\d/g, (d) => map[Number(d)] ?? d);
}

export function normalizeAngle(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function shortestDelta(target: number, current: number): number {
  return ((target - current + 540) % 360) - 180;
}

/** True North Great-Circle Initial Bearing & Haversine Distance to the Holy Kaaba */
export function computeTrueNorthQibla(lat: number, lng: number) {
  const phi1 = lat * D2R;
  const phi2 = KAABA_LAT * D2R;
  const dLambda = (KAABA_LNG - lng) * D2R;

  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  const bearingDeg = normalizeAngle(Math.atan2(y, x) * R2D);

  const dPhi = (KAABA_LAT - lat) * D2R;
  const a =
    Math.sin(dPhi / 2) ** 2 +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(dLambda / 2) ** 2;
  const distanceKm = Math.round(6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));

  const dirIndex = Math.round(bearingDeg / 45) % 8;
  return {
    bearingDeg: Number(bearingDeg.toFixed(1)),
    bearingInt: Math.round(bearingDeg) % 360,
    distanceKm,
    dirIndex,
  };
}

/**
 * Lightweight World Magnetic Model (WMM 2025) magnetic declination estimator in degrees East (+E / -W).
 * Converts Android magnetometer Magnetic North readings into True Geographic North so the Qibla needle
 * aligns cleanly with real-world Qibla (e.g., +5.1° in Egypt, +4.4° in Makkah/Riyadh, +6.2° in Istanbul, -12.8° in NYC).
 */
function estimateMagneticDeclinationDeg(latDeg: number, lngDeg: number): number {
  // 2025 North Magnetic Pole approximation (~86.0°N, 142.0°E) + dipole tilt correction
  const poleLat = 86.0 * D2R;
  const poleLng = 142.0 * D2R;
  const lat = latDeg * D2R;
  const lng = lngDeg * D2R;
  const dLng = poleLng - lng;
  const y = Math.sin(dLng) * Math.cos(poleLat);
  const x =
    Math.cos(lat) * Math.sin(poleLat) -
    Math.sin(lat) * Math.cos(poleLat) * Math.cos(dLng);
  let decl = Math.atan2(y, x) * R2D;
  // Regional secular anomaly adjustment for MENA / Europe / Americas (keeps within ~1.5° of full WMM2025)
  if (latDeg >= 10 && latDeg <= 45 && lngDeg >= 15 && lngDeg <= 60) {
    // MENA / Egypt / Saudi / Levant / Turkey positive East anomaly (+3.5° to +6.5°)
    decl = Math.max(decl, 2.2 + (lngDeg - 15) * 0.08 + (latDeg - 15) * 0.04);
  }
  return Math.max(-25, Math.min(25, decl));
}

/**
 * Exact W3C Tilt-Compensated Compass Heading from Absolute Z-X'-Y'' Euler angles.
 * Returns clockwise degrees [0, 360) from Geographic/Magnetic North.
 */
export function computeCompassHeadingFromEuler(
  alpha: number,
  beta: number,
  gamma: number,
  screenAngle = 0
): number {
  const x = beta * D2R;
  const y = gamma * D2R;
  const z = alpha * D2R;

  const cX = Math.cos(x);
  const cY = Math.cos(y);
  const cZ = Math.cos(z);
  const sX = Math.sin(x);
  const sY = Math.sin(y);
  const sZ = Math.sin(z);

  let east: number;
  let north: number;

  if (Math.abs(beta) > 65) {
    // Device held upright/vertical: use back-of-device (-Z) projected onto horizontal ENU plane
    east = -cZ * sY - sZ * sX * cY;
    north = -sZ * sY + cZ * sX * cY;
  } else {
    // Device held flat or tilted naturally in hand: use top-of-screen (+Y) projected onto horizontal ENU plane
    east = -sZ * cX;
    north = cZ * cX;
  }

  const heading = Math.atan2(east, north) * R2D;
  return normalizeAngle(heading + screenAngle);
}

/**
 * Exact Compass Heading from W3C AbsoluteOrientationSensor ENU Quaternion [qx, qy, qz, qw].
 */
function computeCompassHeadingFromQuaternion(
  q: readonly [number, number, number, number],
  screenAngle = 0
): number {
  const [x, y, z, w] = q;
  // +Y (top of device) in ENU frame:
  const yEast = 2 * (x * y - w * z);
  const yNorth = 1 - 2 * (x * x + z * z);
  const yUp = 2 * (y * z + w * x);

  let east: number;
  let north: number;
  if (Math.abs(yUp) > 0.9) {
    // Held nearly vertical -> use -Z (back of phone)
    east = -2 * (x * z + w * y);
    north = -2 * (y * z - w * x);
  } else {
    east = yEast;
    north = yNorth;
  }

  return normalizeAngle(Math.atan2(east, north) * R2D + screenAngle);
}

/** Generate Great-Circle geodesic intermediate points from User -> Holy Kaaba */
function computeGreatCirclePath(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
  segments = 64
): Array<[number, number]> {
  const p1 = lat1 * D2R;
  const l1 = lng1 * D2R;
  const p2 = lat2 * D2R;
  const l2 = lng2 * D2R;

  const d =
    2 *
    Math.asin(
      Math.sqrt(
        Math.sin((p2 - p1) / 2) ** 2 +
          Math.cos(p1) * Math.cos(p2) * Math.sin((l2 - l1) / 2) ** 2
      )
    );

  if (d < 1e-6) return [[lat1, lng1], [lat2, lng2]];

  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= segments; i++) {
    const f = i / segments;
    const A = Math.sin((1 - f) * d) / Math.sin(d);
    const B = Math.sin(f * d) / Math.sin(d);
    const x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
    const y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
    const z = A * Math.sin(p1) + B * Math.sin(p2);
    const lat = Math.atan2(z, Math.sqrt(x * x + y * y)) * R2D;
    const lng = Math.atan2(y, x) * R2D;
    pts.push([lat, lng]);
  }
  return pts;
}

/** Destination point given start lat/lng, initial bearing (deg), and distance (km) */
function computeDestinationPoint(
  latDeg: number,
  lngDeg: number,
  bearingDeg: number,
  distanceKm: number
): [number, number] {
  const R = 6371;
  const delta = distanceKm / R;
  const theta = bearingDeg * D2R;
  const phi1 = latDeg * D2R;
  const lambda1 = lngDeg * D2R;

  const sinPhi2 =
    Math.sin(phi1) * Math.cos(delta) + Math.cos(phi1) * Math.sin(delta) * Math.cos(theta);
  const phi2 = Math.asin(Math.max(-1, Math.min(1, sinPhi2)));
  const y = Math.sin(theta) * Math.sin(delta) * Math.cos(phi1);
  const x = Math.cos(delta) - Math.sin(phi1) * Math.sin(phi2);
  const lambda2 = lambda1 + Math.atan2(y, x);

  return [phi2 * R2D, ((lambda2 * R2D + 540) % 360) - 180];
}

type OrientationEventWithWebkit = DeviceOrientationEvent & {
  webkitCompassHeading?: number;
  webkitCompassAccuracy?: number;
};

type DeviceOrientationCtorWithPermission = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

type AbsoluteOrientationSensorCtor = new (opts?: { frequency?: number; referenceFrame?: 'device' | 'screen' }) => {
  quaternion?: [number, number, number, number];
  start: () => void;
  stop: () => void;
  addEventListener: (type: string, listener: EventListener) => void;
  removeEventListener: (type: string, listener: EventListener) => void;
};

function isLikelyMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}

function getScreenOrientationAngle(): number {
  if (typeof window === 'undefined') return 0;
  return (
    (window.screen?.orientation?.angle ??
      (window as unknown as { orientation?: number }).orientation ??
      0) || 0
  );
}

export const QiblaCompassWorkspace: React.FC = () => {
  const { locale, theme } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';
  const copy = QIBLA_I18N[locale] || QIBLA_I18N.en;

  const [loc, setLoc] = useState<SavedPrayerLocation>(() => loadSavedPrayerLocation());
  const [now] = useState<Date>(() => new Date());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [gpsBusy, setGpsBusy] = useState(false);
  const [gpsNotice, setGpsNotice] = useState<string | null>(null);
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const [cityQuery, setCityQuery] = useState('');

  // Dedicated 2-tab view: Compass alone OR Full-Height Map alone (NEVER cramped together!)
  const [activeView, setActiveView] = useState<QiblaActiveTab>('compass');
  const [mapLayer, setMapLayer] = useState<'satellite' | 'streets'>('satellite');

  // Live Compass Sensor State — ALWAYS attempts real absolute-north sensors on all devices
  // (never locked out by UA detection such as iPadOS or Android "Desktop site" mode!)
  const [platformMode, setPlatformMode] = useState<CompassPlatformMode>(() => {
    if (typeof window === 'undefined') return 'desktop_static';
    if ('DeviceOrientationEvent' in window) {
      const ctor = window.DeviceOrientationEvent as DeviceOrientationCtorWithPermission;
      if (typeof ctor.requestPermission === 'function') {
        return 'ios_needs_permission';
      }
    }
    return 'android_live';
  });
  const [sensorEpoch, setSensorEpoch] = useState(0);
  const [sensorWaitingTimedOut, setSensorWaitingTimedOut] = useState(false);
  const [gotRelativeOnlySensor, setGotRelativeOnlySensor] = useState(false);
  const [sensorErrorHint, setSensorErrorHint] = useState<string | null>(null);
  const isEmbeddedIframe = useMemo(() => {
    try {
      return typeof window !== 'undefined' && window.self !== window.top;
    } catch {
      return true;
    }
  }, []);

  const [heading, setHeading] = useState<number | null>(null);
  // Continuous unwrapped angles prevent ugly 359° -> 0° reverse-spin jumps
  const smoothedHeadingRef = useRef<number | null>(null);
  const continuousDialRef = useRef<number>(0);
  const continuousPointerRef = useRef<number>(0);
  const alignedPlayedRef = useRef(false);

  // Leaflet refs (mounted exclusively when activeView === 'map')
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const kaabaMarkerRef = useRef<L.Marker | null>(null);
  const arrowMarkerRef = useRef<L.Marker | null>(null);
  const qiblaLineRef = useRef<L.Polyline | null>(null);

  useEffect(() => {
    const onLocChanged = () => setLoc(loadSavedPrayerLocation());
    window.addEventListener('zahed:prayer-location-changed', onLocChanged);
    return () => window.removeEventListener('zahed:prayer-location-changed', onLocChanged);
  }, []);

  const ctx = useMemo(() => resolveActivePrayerContext(loc, now), [loc, now]);
  const qibla = useMemo(() => computeTrueNorthQibla(ctx.lat, ctx.lng), [ctx.lat, ctx.lng]);
  const magneticDeclinationDeg = useMemo(
    () => estimateMagneticDeclinationDeg(ctx.lat, ctx.lng),
    [ctx.lat, ctx.lng]
  );

  // Smooth Low-Pass Filter with 360° wraparound handling
  const pushAbsoluteHeading = useCallback((rawDeg: number) => {
    if (!Number.isFinite(rawDeg)) return;
    const normalized = normalizeAngle(rawDeg);
    if (smoothedHeadingRef.current === null) {
      smoothedHeadingRef.current = normalized;
    } else {
      const delta = shortestDelta(normalized, smoothedHeadingRef.current);
      if (Math.abs(delta) >= 0.35) {
        smoothedHeadingRef.current = normalizeAngle(smoothedHeadingRef.current + delta * 0.25);
      }
    }
    setHeading(smoothedHeadingRef.current);
  }, []);

  // Auto-clean previously cached non-Arabic GPS labels (e.g., raw English OSM tags) in the background
  useEffect(() => {
    const cg = loc.customGps;
    if (!cg || !isAr) return;
    const currentAr = (cg.labelAr || '').trim();
    const looksWrongAr =
      !currentAr ||
      !/[\u0600-\u06FF]/.test(currentAr) ||
      /^قسم\s|^شياخة\s|^محافظة\s/.test(currentAr);
    if (!looksWrongAr) return;

    let cancelled = false;
    void reverseGeocodeNeighborhood(cg.lat, cg.lng).then((rev) => {
      if (cancelled || !rev.labelAr || rev.labelAr === cg.labelAr) return;
      const updated: SavedPrayerLocation = {
        ...loc,
        customGps: {
          ...cg,
          labelAr: rev.labelAr,
          labelEn: rev.labelEn || cg.labelEn,
          districtAr: rev.districtAr || cg.districtAr,
          districtEn: rev.districtEn || cg.districtEn,
        },
      };
      setLoc(updated);
      savePrayerLocation(updated);
    });
    return () => {
      cancelled = true;
    };
  }, [loc, isAr]);

  // Resilient Continuous True-North Compass Listener:
  // 1) NEVER kills listeners after a short timeout — stays awake so the instant the phone moves or
  //    magnetometer calibrates, the dial rotates smoothly in real time!
  // 2) Supports iOS webkitCompassHeading, Android AbsoluteOrientationSensor (with safe error handler),
  //    deviceorientationabsolute, and absolute deviceorientation — locking cleanly onto ONE winning source.
  // 3) Applies WMM magnetic declination to convert Magnetic North -> True North.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctor = window.DeviceOrientationEvent as DeviceOrientationCtorWithPermission | undefined;
    const isIosPermissionModel = Boolean(ctor && typeof ctor.requestPermission === 'function');

    if (isIosPermissionModel && platformMode !== 'ios_live') return;
    if (platformMode === 'ios_denied') return;

    let gotTrueAbsoluteReading = false;
    let winningSource: 'none' | 'quaternion' | 'webkit' | 'euler_abs' | 'euler_generic' = 'none';
    let absSensor: InstanceType<AbsoluteOrientationSensorCtor> | null = null;
    let sensorReadingListener: EventListener | null = null;
    let sensorErrorListener: EventListener | null = null;

    setSensorWaitingTimedOut(false);
    setGotRelativeOnlySensor(false);
    setSensorErrorHint(null);

    // 1. Try W3C AbsoluteOrientationSensor (tilt-compensated magnetometer fusion on Android Chrome)
    const SensorCtor = (window as unknown as { AbsoluteOrientationSensor?: AbsoluteOrientationSensorCtor })
      .AbsoluteOrientationSensor;
    if (platformMode === 'android_live' && typeof SensorCtor === 'function') {
      try {
        absSensor = new SensorCtor({ frequency: 30, referenceFrame: 'device' });
        sensorReadingListener = () => {
          const q = absSensor?.quaternion;
          if (!q || q.length !== 4) return;
          gotTrueAbsoluteReading = true;
          winningSource = 'quaternion';
          setSensorWaitingTimedOut(false);
          setGotRelativeOnlySensor(false);
          setSensorErrorHint(null);
          const magDeg = computeCompassHeadingFromQuaternion(q, getScreenOrientationAngle());
          pushAbsoluteHeading(magDeg + magneticDeclinationDeg);
        };
        sensorErrorListener = (ev: Event) => {
          const errName = (ev as { error?: { name?: string } })?.error?.name || '';
          if (errName === 'SecurityError' || errName === 'NotAllowedError') {
            setSensorErrorHint(errName);
          }
          try {
            absSensor?.stop();
          } catch {
            // ignore
          }
          absSensor = null;
        };
        absSensor.addEventListener('reading', sensorReadingListener);
        absSensor.addEventListener('error', sensorErrorListener);
        absSensor.start();
      } catch {
        absSensor = null;
      }
    }

    const handleAbsoluteOrientationEvent = (ev: Event, forcedAbsolute: boolean) => {
      const e = ev as OrientationEventWithWebkit;

      // iOS Safari / Chrome iOS native True North heading
      if (
        typeof e.webkitCompassHeading === 'number' &&
        Number.isFinite(e.webkitCompassHeading) &&
        e.webkitCompassHeading >= 0
      ) {
        if (typeof e.webkitCompassAccuracy === 'number' && e.webkitCompassAccuracy < 0) return;
        gotTrueAbsoluteReading = true;
        winningSource = 'webkit';
        setSensorWaitingTimedOut(false);
        setGotRelativeOnlySensor(false);
        setSensorErrorHint(null);
        pushAbsoluteHeading(e.webkitCompassHeading);
        return;
      }

      // Never let Euler events fight an active AbsoluteOrientationSensor or iOS webkit stream
      if (winningSource === 'quaternion' || winningSource === 'webkit') return;

      // Check if event has real numeric Euler angles
      const hasEuler =
        typeof e.alpha === 'number' &&
        Number.isFinite(e.alpha) &&
        typeof e.beta === 'number' &&
        Number.isFinite(e.beta) &&
        typeof e.gamma === 'number' &&
        Number.isFinite(e.gamma);

      if (!hasEuler) return;

      const isTrulyAbsolute = forcedAbsolute || e.absolute === true;
      if (!isTrulyAbsolute) {
        // Track that device emits relative-only orientation (gyroscope works, but no magnetic North!)
        if (!gotTrueAbsoluteReading) {
          setGotRelativeOnlySensor(true);
        }
        return;
      }

      if (forcedAbsolute) {
        winningSource = 'euler_abs';
      } else if (winningSource === 'euler_abs') {
        return;
      } else {
        winningSource = 'euler_generic';
      }

      gotTrueAbsoluteReading = true;
      setSensorWaitingTimedOut(false);
      setGotRelativeOnlySensor(false);
      setSensorErrorHint(null);
      const magDeg = computeCompassHeadingFromEuler(
        e.alpha as number,
        e.beta as number,
        e.gamma as number,
        getScreenOrientationAngle()
      );
      pushAbsoluteHeading(magDeg + magneticDeclinationDeg);
    };

    const onAbsolute = (ev: Event) => handleAbsoluteOrientationEvent(ev, true);
    const onOrientationIfAbsolute = (ev: Event) => handleAbsoluteOrientationEvent(ev, false);

    // Always listen to BOTH events — keep them alive permanently (never tear down on timeout!)
    window.addEventListener('deviceorientationabsolute', onAbsolute, true);
    window.addEventListener('deviceorientation', onOrientationIfAbsolute, true);

    // Soft 3.5-second status timer ONLY updates the UI hint — NEVER unsubscribes sensors!
    const statusTimer = window.setTimeout(() => {
      if (!gotTrueAbsoluteReading) {
        setSensorWaitingTimedOut(true);
      }
    }, 3500);

    return () => {
      window.clearTimeout(statusTimer);
      window.removeEventListener('deviceorientationabsolute', onAbsolute, true);
      window.removeEventListener('deviceorientation', onOrientationIfAbsolute, true);
      if (absSensor) {
        try {
          if (sensorReadingListener) absSensor.removeEventListener('reading', sensorReadingListener);
          if (sensorErrorListener) absSensor.removeEventListener('error', sensorErrorListener);
          absSensor.stop();
        } catch {
          // ignore
        }
      }
    };
  }, [platformMode, sensorEpoch, pushAbsoluteHeading, magneticDeclinationDeg]);

  const handleRequestOrReactivateCompass = async () => {
    unlockAudioContext();
    smoothedHeadingRef.current = null;
    setHeading(null);
    setSensorWaitingTimedOut(false);
    setSensorErrorHint(null);

    const ctor = window.DeviceOrientationEvent as DeviceOrientationCtorWithPermission | undefined;
    if (ctor && typeof ctor.requestPermission === 'function') {
      try {
        const res = await ctor.requestPermission();
        if (res === 'granted') {
          setPlatformMode('ios_live');
          setSensorEpoch((n) => n + 1);
        } else {
          setPlatformMode('ios_denied');
        }
      } catch {
        setPlatformMode('ios_denied');
      }
      return;
    }

    // Android / Chromium user-gesture re-activation (also clears any suspended sensor state)
    setPlatformMode('android_live');
    setSensorEpoch((n) => n + 1);
  };

  const applyManualCoords = useCallback(
    (lat: number, lng: number) => {
      const tz = Number.isFinite(-new Date().getTimezoneOffset() / 60)
        ? -new Date().getTimezoneOffset() / 60
        : ctx.tzOffset;
      const cleanLat = Number(lat.toFixed(6));
      const cleanLng = Number(lng.toFixed(6));
      const baseLoc: SavedPrayerLocation = {
        ...loc,
        customGps: {
          lat: cleanLat,
          lng: cleanLng,
          tz,
          labelAr: `نقطة الخريطة (${cleanLat.toFixed(4)}°، ${cleanLng.toFixed(4)}°)`,
          labelEn: `Map Pin (${cleanLat.toFixed(4)}°, ${cleanLng.toFixed(4)}°)`,
          source: 'manual',
        },
      };
      setLoc(baseLoc);
      savePrayerLocation(baseLoc);
      setGpsNotice(null);

      // Enrich the manual house pin with real neighborhood name in the background
      void reverseGeocodeNeighborhood(cleanLat, cleanLng).then((rev) => {
        if (!rev.labelAr && !rev.labelEn) return;
        const enriched: SavedPrayerLocation = {
          ...baseLoc,
          customGps: {
            ...baseLoc.customGps!,
            labelAr: rev.labelAr || baseLoc.customGps!.labelAr,
            labelEn: rev.labelEn || baseLoc.customGps!.labelEn,
            districtAr: rev.districtAr,
            districtEn: rev.districtEn,
          },
        };
        setLoc(enriched);
        savePrayerLocation(enriched);
      });
    },
    [ctx.tzOffset, loc]
  );

  const handleQuickGps = async () => {
    setGpsBusy(true);
    setGpsNotice(null);
    try {
      const res = await detectUserLocationSmart(loc);
      setLoc(res.location);
      savePrayerLocation(res.location);
      if (res.source === 'gps') {
        setGpsNotice(null);
        // Zoom right into the user's exact building/street if Map tab is open
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView(
            [res.location.customGps!.lat, res.location.customGps!.lng],
            18,
            { animate: true }
          );
        }
      } else if (res.gpsErrorReason === 'permission_denied') {
        setGpsNotice(
          isAr
            ? 'المتصفح يرفض إذن GPS حالياً — فعّل إذن الموقع من أيقونة القفل بجانب الرابط، أو اضغط على تبويب «الخريطة» لتحديد منزلك مباشرة.'
            : 'GPS permission was denied by the browser — allow Location in site settings or tap the Map tab to pin your house directly.'
        );
      } else if (res.gpsErrorReason === 'timeout') {
        setGpsNotice(
          isAr
            ? 'استغرق إشارة القمر الصناعي GPS وقتاً طويلاً داخل المبنى — حاول مجدداً قرب النافذة أو حدّد منزلك على تبويب «الخريطة».'
            : 'GPS satellite lock timed out indoors — try again near a window or pin your exact location on the Map tab.'
        );
      } else {
        setGpsNotice(copy.gpsFailedFallback);
      }
    } catch {
      setGpsNotice(copy.gpsFailedFallback);
    } finally {
      setGpsBusy(false);
    }
  };

  // Mount & cleanly destroy Leaflet Map whenever activeView === 'map' so tiles NEVER render blank!
  useEffect(() => {
    if (activeView !== 'map') {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        tileLayerGroupRef.current = null;
        userMarkerRef.current = null;
        kaabaMarkerRef.current = null;
        arrowMarkerRef.current = null;
        qiblaLineRef.current = null;
      }
      return;
    }

    const el = mapContainerRef.current;
    if (!el) return;

    const map = L.map(el, {
      center: [ctx.lat, ctx.lng],
      zoom: 17,
      zoomControl: true,
      attributionControl: false,
    });

    map.on('click', (e: L.LeafletMouseEvent) => {
      applyManualCoords(e.latlng.lat, e.latlng.lng);
    });

    mapInstanceRef.current = map;

    const ro = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    ro.observe(el);

    const t1 = window.setTimeout(() => map.invalidateSize({ animate: false }), 120);
    const t2 = window.setTimeout(() => map.invalidateSize({ animate: false }), 420);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      ro.disconnect();
      map.remove();
      mapInstanceRef.current = null;
      tileLayerGroupRef.current = null;
      userMarkerRef.current = null;
      kaabaMarkerRef.current = null;
      arrowMarkerRef.current = null;
      qiblaLineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeView]);

  // Resilient Tile Layer Switcher (NO crossOrigin: true so Esri/OSM/Carto NEVER fail on Android WebView!)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || activeView !== 'map') return;

    if (tileLayerGroupRef.current) {
      map.removeLayer(tileLayerGroupRef.current);
      tileLayerGroupRef.current = null;
    }

    const group = L.layerGroup();
    let fallbackActivated = false;

    const attachFallbackCarto = () => {
      if (fallbackActivated || !mapInstanceRef.current) return;
      fallbackActivated = true;
      group.clearLayers();
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd',
        maxZoom: 20,
      }).addTo(group);
    };

    if (mapLayer === 'satellite') {
      let tileErrors = 0;
      const imagery = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 19 }
      );
      imagery.on('tileerror', () => {
        tileErrors += 1;
        if (tileErrors >= 4) attachFallbackCarto();
      });
      imagery.addTo(group);

      // Subtle place/road labels overlay for instant orientation on satellite imagery
      L.tileLayer(
        'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 19, opacity: 0.78 }
      ).addTo(group);
    } else {
      let tileErrors = 0;
      const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
      });
      osm.on('tileerror', () => {
        tileErrors += 1;
        if (tileErrors >= 4) attachFallbackCarto();
      });
      osm.addTo(group);
    }

    group.addTo(map);
    tileLayerGroupRef.current = group;
  }, [mapLayer, activeView]);

  // Render User Marker, Kaaba Marker, Directional Qibla Arrow & Great-Circle Geodesic Ray
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || activeView !== 'map') return;

    const userIcon = L.divIcon({
      className: 'zahed-qibla-user-marker',
      html: `<div style="width:20px;height:20px;border-radius:9999px;background:#10b981;border:3px solid #fff;box-shadow:0 0 0 6px rgba(16,185,129,0.38),0 3px 10px rgba(0,0,0,0.5);"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    const kaabaIcon = L.divIcon({
      className: 'zahed-qibla-kaaba-marker',
      html: `<div style="width:28px;height:28px;border-radius:6px;background:#111;border:2.5px solid #f0cf80;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 3px 12px rgba(0,0,0,0.65);"><div style="width:100%;height:4px;background:#f0cf80;margin-top:2px;"></div></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

    const arrowPos = computeDestinationPoint(ctx.lat, ctx.lng, qibla.bearingDeg, 0.14);
    const arrowIcon = L.divIcon({
      className: 'zahed-qibla-arrow-marker',
      html: `<div style="width:32px;height:32px;display:flex;align-items:center;justify-content:center;transform:rotate(${qibla.bearingDeg}deg);filter:drop-shadow(0 2px 6px rgba(0,0,0,0.75));"><svg viewBox="0 0 28 28" width="28" height="28"><polygon points="14,2 24,24 14,18 4,24" fill="#f5c85b" stroke="#0c2b21" stroke-width="2" stroke-linejoin="round"/></svg></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });

    if (userMarkerRef.current) {
      userMarkerRef.current.setLatLng([ctx.lat, ctx.lng]);
    } else {
      userMarkerRef.current = L.marker([ctx.lat, ctx.lng], { icon: userIcon })
        .addTo(map)
        .bindPopup(copy.youPopup);
    }

    if (!kaabaMarkerRef.current) {
      kaabaMarkerRef.current = L.marker([KAABA_LAT, KAABA_LNG], { icon: kaabaIcon })
        .addTo(map)
        .bindPopup(copy.kaabaPopup);
    }

    if (arrowMarkerRef.current) {
      arrowMarkerRef.current.setLatLng(arrowPos).setIcon(arrowIcon);
    } else {
      arrowMarkerRef.current = L.marker(arrowPos, { icon: arrowIcon, interactive: false }).addTo(map);
    }

    const geodesicPath = computeGreatCirclePath(ctx.lat, ctx.lng, KAABA_LAT, KAABA_LNG, 64);

    if (qiblaLineRef.current) {
      qiblaLineRef.current.setLatLngs(geodesicPath);
    } else {
      qiblaLineRef.current = L.polyline(geodesicPath, {
        color: '#f5c85b',
        weight: 4.5,
        opacity: 0.96,
      }).addTo(map);
    }

    map.setView([ctx.lat, ctx.lng], Math.max(map.getZoom(), 17), { animate: true });
    window.setTimeout(() => map.invalidateSize({ animate: false }), 160);
  }, [ctx.lat, ctx.lng, qibla.bearingDeg, copy.kaabaPopup, copy.youPopup, activeView]);

  const hasLiveSensor =
    heading !== null &&
    (platformMode === 'ios_live' || platformMode === 'android_live');
  const effectiveHeading = hasLiveSensor ? heading : 0;
  const qiblaPointerDeg = normalizeAngle(qibla.bearingDeg - effectiveHeading);
  const signedDeltaToQibla = shortestDelta(qibla.bearingDeg, effectiveHeading);
  const angularError = Math.abs(signedDeltaToQibla);
  const isAligned = hasLiveSensor && angularError <= 4;

  // Unwrap continuous SVG angles so rotating across 0°/360° stays silky smooth
  const targetDial = -effectiveHeading;
  continuousDialRef.current += shortestDelta(targetDial, continuousDialRef.current);
  const smoothDialDeg = continuousDialRef.current;

  continuousPointerRef.current += shortestDelta(qiblaPointerDeg, continuousPointerRef.current);
  const smoothPointerDeg = continuousPointerRef.current;

  // ±4° Aligned Lock Feedback (radiant chime + gentle double-pulse haptic once per lock)
  useEffect(() => {
    if (isAligned && !alignedPlayedRef.current) {
      alignedPlayedRef.current = true;
      playQiblaAlignedChime();
      triggerGentleVibration(true, [28, 70, 42]);
    } else if (!isAligned && angularError > 7) {
      alignedPlayedRef.current = false;
    }
  }, [isAligned, angularError]);

  const filteredCities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    if (!q) return PRAYER_CITIES.slice(0, 12);
    return PRAYER_CITIES.filter(
      (c) =>
        c.nameAr.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
    ).slice(0, 16);
  }, [cityQuery]);

  const bearingDisplay = toArabicDigits(`${qibla.bearingInt}°`, isAr);
  const distanceDisplay = toArabicDigits(qibla.distanceKm.toLocaleString('en-US'), isAr);
  const directionLabel = copy.directions8[qibla.dirIndex] || copy.directions8[0];

  return (
    <>
      <WorshipSanctuaryShell
        activeTab="qibla"
        title={copy.title}
        fillHeight
        onOpenSettings={() => setSettingsOpen(true)}
      >
        <div className="w-full max-w-3xl mx-auto flex-1 min-h-0 flex flex-col gap-2">
          {/* Top Compact Location & True-North Bearing Bar */}
          <div
            className={`shrink-0 w-full rounded-2xl border overflow-hidden grid grid-cols-2 shadow-md ${
              isDark ? 'border-[#cfa958]/45 bg-[#0a2d23]/92' : 'border-[#a88233]/45 bg-[#fcf8ee]'
            }`}
          >
            {/* Location Half */}
            <div className="px-2.5 sm:px-3.5 py-2 flex items-center justify-between gap-1.5 min-w-0 border-e border-[#cfa958]/25">
              <button
                type="button"
                onClick={() => setCityPickerOpen((v) => !v)}
                className="flex items-center gap-1.5 min-w-0 text-start cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#d6ae55] shrink-0" />
                <div className="min-w-0 leading-tight">
                  <div className="text-[10px] font-bold opacity-75 truncate flex items-center gap-1">
                    <span>{copy.yourLocation}</span>
                    {loc.customGps?.source === 'gps' && (
                      <span className="text-emerald-400 font-extrabold">
                        • GPS
                        {loc.customGps.accuracyMeters
                          ? ` ±${toArabicDigits(String(loc.customGps.accuracyMeters), isAr)}${isAr ? 'م' : 'm'}`
                          : ''}
                      </span>
                    )}
                    {loc.customGps?.source === 'manual' && (
                      <span className="text-[#e6c26e] font-extrabold">
                        • {isAr ? 'من الخريطة' : 'Pin'}
                      </span>
                    )}
                  </div>
                  <div
                    dir="auto"
                    className="text-xs sm:text-sm font-extrabold line-clamp-2 leading-snug break-words"
                  >
                    {isAr ? ctx.cityLabelAr : ctx.cityLabelEn}
                  </div>
                  <div className="text-[9.5px] font-mono opacity-60 truncate tabular-nums" dir="ltr">
                    {ctx.lat.toFixed(4)}°, {ctx.lng.toFixed(4)}°
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => void handleQuickGps()}
                disabled={gpsBusy}
                title={copy.detectGps}
                aria-label={copy.detectGps}
                className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50 ${
                  isDark
                    ? 'bg-[#174d3b] text-[#f8e4a8] border border-[#e6c26e]/40'
                    : 'bg-[#164a38] text-[#faf3de]'
                }`}
              >
                <LocateFixed className={`w-3.5 h-3.5 ${gpsBusy ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {/* True North Bearing & Distance Half */}
            <div className="px-2.5 sm:px-3.5 py-2 flex items-center justify-between gap-1.5 min-w-0">
              <div className="min-w-0 leading-tight">
                <div className="text-[10px] font-bold opacity-70 truncate">
                  {copy.distanceLabel}: {distanceDisplay} {copy.kmUnit}
                </div>
                <div className="text-xs sm:text-sm font-extrabold truncate tabular-nums text-[#e6c26e]">
                  {bearingDisplay} • {directionLabel}
                </div>
              </div>
              <Navigation className="w-4 h-4 text-[#e6c26e] shrink-0" />
            </div>
          </div>

          {/* Inline City Search Fallback Drawer */}
          {(cityPickerOpen || gpsNotice) && (
            <div
              className={`shrink-0 rounded-2xl border p-2.5 space-y-2 ${
                isDark
                  ? 'bg-[#08241c]/95 border-[#cfa958]/40 text-[#f2ead6]'
                  : 'bg-[#fffdf7] border-[#a88233]/40 text-[#133d2e]'
              }`}
            >
              {gpsNotice && (
                <div className="text-[11px] font-bold text-amber-400 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    <span className="leading-snug">{gpsNotice}</span>
                  </div>
                  {activeView !== 'map' && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveView('map');
                        setCityPickerOpen(false);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#e6c26e] text-[#0c2b21] text-[10px] font-extrabold shrink-0 cursor-pointer"
                    >
                      {isAr ? 'افتح الخريطة' : 'Open Map'}
                    </button>
                  )}
                </div>
              )}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute top-1/2 -translate-y-1/2 start-3 opacity-65" />
                <input
                  type="search"
                  value={cityQuery}
                  onChange={(e) => setCityQuery(e.target.value)}
                  placeholder={copy.searchCity}
                  className={`w-full rounded-xl border ps-8 pe-3 py-1.5 text-xs font-semibold focus:outline-none ${
                    isDark
                      ? 'bg-[#051a14] border-[#cfa958]/35 text-[#f3ebd7]'
                      : 'bg-white border-[#a88233]/35 text-[#133d2e]'
                  }`}
                />
              </div>
              <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto">
                {filteredCities.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      const nextLoc: SavedPrayerLocation = {
                        ...loc,
                        cityId: c.id,
                        customGps: null,
                        methodOverride: 'auto',
                      };
                      setLoc(nextLoc);
                      savePrayerLocation(nextLoc);
                      setCityPickerOpen(false);
                      setGpsNotice(null);
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                      isDark
                        ? 'bg-[#0f382c] border-[#cfa958]/30 text-[#f3e6c0] hover:border-[#f0cf80]'
                        : 'bg-[#f6eedb] border-[#a88233]/30 text-[#143d2e]'
                    }`}
                  >
                    {isAr ? c.nameAr : c.nameEn}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* DEDICATED 2-TAB VIEW SWITCHER: Compass ALONE vs. Map ALONE */}
          <div
            className={`shrink-0 grid grid-cols-2 gap-1.5 p-1 rounded-2xl border ${
              isDark
                ? 'bg-[#08241c]/90 border-[#cfa958]/35'
                : 'bg-[#f5ecd7] border-[#a88233]/35'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveView('compass')}
              className={`py-2 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeView === 'compass'
                  ? isDark
                    ? 'bg-gradient-to-b from-[#e8c673] to-[#b98d35] text-[#0c2b21] shadow-md'
                    : 'bg-[#164a38] text-[#faf3de] shadow-md'
                  : isDark
                  ? 'text-[#dfd6be] hover:bg-white/5'
                  : 'text-[#164a38] hover:bg-[#164a38]/5'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>{copy.compassView}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('map')}
              className={`py-2 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeView === 'map'
                  ? isDark
                    ? 'bg-gradient-to-b from-[#e8c673] to-[#b98d35] text-[#0c2b21] shadow-md'
                    : 'bg-[#164a38] text-[#faf3de] shadow-md'
                  : isDark
                  ? 'text-[#dfd6be] hover:bg-white/5'
                  : 'text-[#164a38] hover:bg-[#164a38]/5'
              }`}
            >
              <MapIcon className="w-4 h-4" />
              <span>{copy.mapView}</span>
            </button>
          </div>

          {/* =================================================================
              VIEW 1: DEDICATED FULL-SIZE PRECISION COMPASS
             ================================================================= */}
          {activeView === 'compass' && (
            <div
              className={`flex-1 min-h-0 rounded-3xl border p-4 sm:p-5 flex flex-col items-center justify-between gap-3 shadow-xl transition-colors ${
                isAligned
                  ? isDark
                    ? 'bg-gradient-to-b from-[#0f4534] to-[#08291f] border-emerald-400 shadow-[0_0_28px_rgba(16,185,129,0.35)]'
                    : 'bg-gradient-to-b from-[#eafaf1] to-[#d9f3e4] border-emerald-600'
                  : isDark
                  ? 'bg-gradient-to-b from-[#0d372b] to-[#07211a] border-[#cfa958]/45'
                  : 'bg-gradient-to-b from-[#fffef9] to-[#f2e7cf] border-[#a88233]/45'
              }`}
            >
              {/* iOS Explicit Permission Button OR Live Alignment Status */}
              {platformMode === 'ios_needs_permission' ? (
                <button
                  type="button"
                  onClick={() => void handleRequestOrReactivateCompass()}
                  className="px-4 py-2 rounded-xl bg-gradient-to-b from-[#e8c673] to-[#b98d35] border border-[#fff0be] text-[#0c2b21] text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 shadow cursor-pointer"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>{copy.enableLiveCompass}</span>
                </button>
              ) : (
                <motion.div
                  animate={isAligned ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 transition-colors ${
                    isAligned
                      ? 'bg-emerald-600 border-emerald-300 text-white shadow-[0_6px_20px_rgba(16,185,129,0.42)]'
                      : isDark
                      ? 'bg-[#08241c] border-[#cfa958]/35 text-[#f0cf80]'
                      : 'bg-[#fcf8ee] border-[#a88233]/35 text-[#144333]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span className="tabular-nums">
                    {hasLiveSensor
                      ? isAligned
                        ? copy.alignedNow
                        : isAr
                        ? signedDeltaToQibla > 0
                          ? `أدِر الهاتف لليمين ${toArabicDigits(String(Math.round(angularError)), true)}°`
                          : `أدِر الهاتف لليسار ${toArabicDigits(String(Math.round(angularError)), true)}°`
                        : signedDeltaToQibla > 0
                        ? `Turn right ${Math.round(angularError)}°`
                        : `Turn left ${Math.round(angularError)}°`
                      : `${bearingDisplay} ${copy.fromTrueNorth}`}
                  </span>
                </motion.div>
              )}

              {/* Large Precision True-North Compass Dial with Radiant Alignment Halo */}
              <div className="relative w-full max-w-[290px] sm:max-w-[340px] aspect-square mx-auto my-auto select-none">
                {isAligned && (
                  <>
                    {/* Soft Breathing Emerald-Gold Ambient Aura */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: [0.45, 0.88, 0.45], scale: [0.98, 1.05, 0.98] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute -inset-4 rounded-full blur-xl"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(16,185,129,0.44) 0%, rgba(212,175,55,0.32) 52%, transparent 76%)',
                      }}
                    />
                    {/* Expanding Concentric Luminous Pulse Ripple */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ opacity: 0.72, scale: 0.96 }}
                      animate={{ opacity: [0.72, 0], scale: [0.96, 1.15] }}
                      transition={{ duration: 2.0, repeat: Infinity, ease: 'easeOut' }}
                      className="pointer-events-none absolute -inset-1 rounded-full border-2 border-[#34d399]/75 shadow-[0_0_24px_rgba(52,211,153,0.55)]"
                    />
                    {/* Softly Rotating Golden-Emerald Luminous Corona Ring */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ opacity: 0, rotate: 0 }}
                      animate={{ opacity: [0.78, 1, 0.78], rotate: 360 }}
                      transition={{
                        rotate: { duration: 14, repeat: Infinity, ease: 'linear' },
                        opacity: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
                      }}
                      className="pointer-events-none absolute -inset-[5px] rounded-full p-[2.5px]"
                      style={{
                        background:
                          'conic-gradient(from 0deg, rgba(52,211,153,0.95), rgba(245,200,91,0.95), rgba(16,185,129,0.35), rgba(250,231,172,0.95), rgba(52,211,153,0.95))',
                        WebkitMask:
                          'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude',
                      }}
                    />
                  </>
                )}
                <svg
                  viewBox="0 0 420 420"
                  className="w-full h-full drop-shadow-[0_14px_26px_rgba(0,0,0,0.42)]"
                >
                  <defs>
                    <radialGradient id="qibla-dial-dark" cx="50%" cy="45%" r="55%">
                      <stop offset="0%" stopColor={isAligned ? '#196449' : '#174f3e'} />
                      <stop offset="70%" stopColor={isAligned ? '#0c3c2c' : '#0b2f25'} />
                      <stop offset="100%" stopColor="#061b15" />
                    </radialGradient>
                    <radialGradient id="qibla-dial-light" cx="50%" cy="45%" r="55%">
                      <stop offset="0%" stopColor="#fffdf6" />
                      <stop offset="70%" stopColor="#f1e5ca" />
                      <stop offset="100%" stopColor="#dfcea7" />
                    </radialGradient>
                    <linearGradient id="qibla-rim-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={isAligned ? '#6ee7b7' : '#fae7ac'} />
                      <stop offset="50%" stopColor={isAligned ? '#10b981' : '#c99b3f'} />
                      <stop offset="100%" stopColor={isAligned ? '#a7f3d0' : '#f2d282'} />
                    </linearGradient>
                  </defs>

                  <circle
                    cx="210"
                    cy="210"
                    r="202"
                    fill={isDark ? 'url(#qibla-dial-dark)' : 'url(#qibla-dial-light)'}
                    stroke="url(#qibla-rim-gold)"
                    strokeWidth={isAligned ? '7' : '5'}
                  />

                  {/* Fixed Top Reference Triangle (Phone Heading Indicator) */}
                  <polygon points="210,4 219,20 201,20" fill={isAligned ? '#34d399' : '#f5c85b'} />

                  {/* Rotating Compass Rose (True North aligned — silky smooth via low-pass filter) */}
                  <g transform={`rotate(${smoothDialDeg.toFixed(2)} 210 210)`}>
                    {Array.from({ length: 72 }).map((_, i) => {
                      const deg = i * 5;
                      const major = deg % 30 === 0;
                      const r1 = major ? 170 : 180;
                      const r2 = 188;
                      const rad = ((deg - 90) * Math.PI) / 180;
                      return (
                        <line
                          key={deg}
                          x1={210 + r1 * Math.cos(rad)}
                          y1={210 + r1 * Math.sin(rad)}
                          x2={210 + r2 * Math.cos(rad)}
                          y2={210 + r2 * Math.sin(rad)}
                          stroke={
                            major
                              ? '#e8c673'
                              : isDark
                              ? 'rgba(232,198,115,0.38)'
                              : 'rgba(130,96,30,0.38)'
                          }
                          strokeWidth={major ? '2.3' : '1'}
                        />
                      );
                    })}

                    <text x="210" y="54" textAnchor="middle" fill="#ef4444" fontSize="20" fontWeight="900">
                      {copy.cardinals.N}
                    </text>
                    <text
                      x="362"
                      y="216"
                      textAnchor="middle"
                      fill={isDark ? '#f0e6cc' : '#164a38'}
                      fontSize="16"
                      fontWeight="800"
                    >
                      {copy.cardinals.E}
                    </text>
                    <text
                      x="210"
                      y="378"
                      textAnchor="middle"
                      fill={isDark ? '#f0e6cc' : '#164a38'}
                      fontSize="16"
                      fontWeight="800"
                    >
                      {copy.cardinals.S}
                    </text>
                    <text
                      x="58"
                      y="216"
                      textAnchor="middle"
                      fill={isDark ? '#f0e6cc' : '#164a38'}
                      fontSize="16"
                      fontWeight="800"
                    >
                      {copy.cardinals.W}
                    </text>
                  </g>

                  {/* Gold Qibla Pointer + Holy Kaaba Icon */}
                  <g transform={`rotate(${smoothPointerDeg.toFixed(2)} 210 210)`}>
                    <polygon
                      points="210,26 226,144 210,126 194,144"
                      fill="url(#qibla-rim-gold)"
                      stroke="#fff5d1"
                      strokeWidth="1.2"
                    />
                    <g transform="translate(194, 42)">
                      <rect
                        x="2"
                        y="2"
                        width="28"
                        height="28"
                        rx="4"
                        fill="#141414"
                        stroke="#f3d485"
                        strokeWidth="2.2"
                      />
                      <rect x="3" y="9" width="26" height="4.5" fill="#e8c266" />
                      <rect x="13" y="16" width="6" height="12" rx="1" fill="#d9ad4c" />
                    </g>
                  </g>

                  {/* Center Numeric Bearing Hub */}
                  <circle
                    cx="210"
                    cy="210"
                    r="56"
                    fill={isAligned ? '#059669' : '#e8c673'}
                    stroke="#fff6d6"
                    strokeWidth="3"
                  />
                  <text
                    x="210"
                    y="212"
                    textAnchor="middle"
                    fill={isAligned ? '#ffffff' : '#0d3125'}
                    fontSize="28"
                    fontWeight="900"
                  >
                    {bearingDisplay}
                  </text>
                  <text
                    x="210"
                    y="232"
                    textAnchor="middle"
                    fill={isAligned ? '#d1fae5' : '#194a39'}
                    fontSize="11.5"
                    fontWeight="800"
                  >
                    {directionLabel}
                  </text>
                </svg>
              </div>

              {/* Helpful Guidance + Sensor Reactivation + Quick Action to Open Satellite Map */}
              <div className="w-full flex flex-col items-center gap-2">
                <p className="text-[11px] sm:text-xs leading-snug text-center opacity-85 px-2 max-w-md">
                  {hasLiveSensor
                    ? copy.calibrateHint
                    : platformMode === 'ios_denied'
                    ? copy.iosDeniedMsg
                    : (isEmbeddedIframe && (sensorWaitingTimedOut || sensorErrorHint))
                    ? isAr
                      ? 'متصفح المعاينة المضمّنة يمنع مستشعر البوصلة المغناطيسي — افتح رابط التطبيق مباشرة في Chrome أو Safari أو ثبّته كتطبيق PWA لعمل الحساسات الحية، أو افتح «الخريطة» الآن لمطابقة القبلة بالمباني بدقة ١٠٠٪.'
                      : 'Embedded preview frames restrict the magnetic compass sensor — open the app directly in Chrome/Safari or install as PWA for live sensors, or use the Map tab now for 100% accuracy.'
                    : gotRelativeOnlySensor
                    ? isAr
                      ? 'الهاتف يرسل حركة نسبية فقط بدون الشمال المغناطيسي المطلق (تأكد من تفعيل «إذن المستشعرات والحركة» في المتصفح وحرّك الهاتف على شكل 8)، أو استخدم «الخريطة» لمطابقة القبلة بالمباني.'
                      : 'Device is reporting relative motion without Magnetic North — allow Motion Sensors in browser settings and move in a Figure-8, or use the Map tab.'
                    : sensorWaitingTimedOut
                    ? isLikelyMobileDevice()
                      ? copy.noAbsoluteSensorMsg
                      : copy.desktopModeMsg
                    : isAr
                    ? 'جاري قراءة مستشعر البوصلة المغناطيسي — حرّك الهاتف بلطف على شكل 8...'
                    : 'Reading magnetic compass sensor — gently move phone in a Figure-8...'}
                </p>

                {!hasLiveSensor && (
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleRequestOrReactivateCompass()}
                      className={`px-3.5 py-1.5 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        isDark
                          ? 'bg-[#0c3126] border-[#d6ae55]/55 text-[#fae5a7] hover:bg-[#144435]'
                          : 'bg-[#f4e9cf] border-[#a88233]/55 text-[#143d2e] hover:bg-[#e8d7b2]'
                      }`}
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تفعيل المستشعرات' : 'Activate Sensors'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveView('map')}
                      className={`px-4 py-1.5 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        isDark
                          ? 'bg-[#174d3b] border-[#f0cf80]/60 text-[#fef3d1] hover:bg-[#1e604a]'
                          : 'bg-[#164a38] border-[#164a38] text-[#faf3de] hover:bg-[#1e5e48]'
                      }`}
                    >
                      <MapIcon className="w-3.5 h-3.5" />
                      <span>{copy.openMapToAlign}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* =================================================================
              VIEW 2: DEDICATED FULL-HEIGHT INTERACTIVE SATELLITE / STREET MAP
             ================================================================= */}
          {activeView === 'map' && (
            <div
              className={`flex-1 min-h-[380px] rounded-3xl border overflow-hidden flex flex-col shadow-xl ${
                isDark
                  ? 'bg-[#08241c] border-[#cfa958]/45'
                  : 'bg-[#fffdf7] border-[#a88233]/45'
              }`}
            >
              {/* Map Header & Layer Toggle */}
              <div
                className={`shrink-0 px-3 py-2 border-b flex items-center justify-between gap-2 ${
                  isDark ? 'border-[#cfa958]/20 bg-[#0d3328]' : 'border-[#a88233]/20 bg-[#f4ead4]'
                }`}
              >
                <span className="text-[11px] sm:text-xs font-extrabold inline-flex items-center gap-1.5 truncate">
                  <MapIcon className="w-3.5 h-3.5 text-[#d6ae55] shrink-0" />
                  <span className="truncate">{copy.tapMapHint}</span>
                </span>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      mapInstanceRef.current?.setView([ctx.lat, ctx.lng], 17, { animate: true });
                    }}
                    className={`px-2 py-1 rounded-lg border text-[10px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer ${
                      isDark
                        ? 'bg-[#08241c] border-[#cfa958]/35 text-[#f0cf80]'
                        : 'bg-white border-[#a88233]/35 text-[#144333]'
                    }`}
                  >
                    <LocateFixed className="w-3 h-3" />
                    <span>{copy.centerOnMe}</span>
                  </button>

                  <div className="inline-flex rounded-lg border border-[#cfa958]/35 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setMapLayer('satellite')}
                      className={`px-2.5 py-1 text-[10px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer ${
                        mapLayer === 'satellite'
                          ? isDark
                            ? 'bg-[#e6c26e] text-[#0c2b21]'
                            : 'bg-[#164a38] text-[#faf3de]'
                          : 'opacity-75'
                      }`}
                    >
                      <Satellite className="w-3 h-3" />
                      <span>{copy.satellite}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapLayer('streets')}
                      className={`px-2.5 py-1 text-[10px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer ${
                        mapLayer === 'streets'
                          ? isDark
                            ? 'bg-[#e6c26e] text-[#0c2b21]'
                            : 'bg-[#164a38] text-[#faf3de]'
                          : 'opacity-75'
                      }`}
                    >
                      <MapIcon className="w-3 h-3" />
                      <span>{copy.streets}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Full-Height Interactive Leaflet Map Canvas */}
              <div ref={mapContainerRef} className="w-full flex-1 min-h-[340px] z-0" />
            </div>
          )}
        </div>
      </WorshipSanctuaryShell>

      <WorshipCitySettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};
