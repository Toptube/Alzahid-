import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  CheckCircle2,
  Compass,
  Layers,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Navigation,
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
  | 'android_absolute'
  | 'android_relative_fallback'
  | 'desktop_static';

interface QiblaLocalizedCopy {
  title: string;
  mapView: string;
  compassView: string;
  streets: string;
  satellite: string;
  enableLiveCompass: string;
  iosDeniedMsg: string;
  androidFallbackMsg: string;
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
    iosDeniedMsg: 'تم رفض إذن مستشعر الحركة؛ يمكنك الاعتماد بدقة عالية على خط القبلة المباشر في الخريطة التفاعلية ومطابقته مع المباني والشوارع.',
    androidFallbackMsg: 'مستشعر الشمال المطلق غير متاح في جهازك؛ يُنصح بتأكيد الاتجاه بمقارنة خط القبلة مع المباني في الخريطة.',
    desktopModeMsg: 'وضع الكمبيوتر: يعرض خط القبلة الحقيقي على الخريطة مع زاوية الكعبة الدقيقة من الشمال الحقيقي.',
    alignedNow: 'أنت متجه للقبلة بدقة',
    rotateTowardKaaba: 'أدِر الهاتف أفقياً نحو سهم الكعبة',
    fromTrueNorth: 'من الشمال الحقيقي',
    distanceLabel: 'المسافة للكعبة',
    kmUnit: 'كم',
    yourLocation: 'موقعك',
    tapMapHint: 'اضغط على أي نقطة بالخريطة لتحديد موقعك يدوياً بدقة',
    calibrateHint: 'لمعايرة المستشعر: حرّك الهاتف على شكل رقم 8 بعيداً عن المعادن',
    searchCity: 'ابحث عن مدينتك...',
    detectGps: 'تحديد موقعي GPS',
    gpsFailedFallback: 'تعذر الوصول للـ GPS — اضغط على الخريطة أو اختر مدينتك من القائمة.',
    kaabaPopup: 'الكعبة المشرفة — مكة المكرمة',
    youPopup: 'موقعك الحالي',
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
    iosDeniedMsg: 'Motion sensor permission was denied. Use the interactive Satellite/Street map line to align precisely with nearby buildings.',
    androidFallbackMsg: 'Absolute orientation sensor unavailable; confirm Qibla direction using buildings on the interactive map.',
    desktopModeMsg: 'Desktop Mode: True-North Qibla geodesic line on map with exact bearing dial.',
    alignedNow: 'Aligned with Qibla',
    rotateTowardKaaba: 'Hold flat & rotate toward the Kaaba arrow',
    fromTrueNorth: 'from True North',
    distanceLabel: 'Distance to Kaaba',
    kmUnit: 'km',
    yourLocation: 'Location',
    tapMapHint: 'Tap anywhere on the map to set your exact position manually',
    calibrateHint: 'Calibrate sensor: move phone in a smooth Figure-8 away from metal',
    searchCity: 'Search city...',
    detectGps: 'Detect GPS',
    gpsFailedFallback: 'GPS unavailable — tap the map or pick your city below.',
    kaabaPopup: 'Holy Kaaba — Makkah',
    youPopup: 'Your Location',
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
    iosDeniedMsg: 'Capteur refusé. Utilisez la ligne directe vers la Kaaba sur la carte satellite.',
    androidFallbackMsg: 'Capteur absolu indisponible ; vérifiez la direction avec la carte.',
    desktopModeMsg: 'Mode Bureau : ligne géodésique vers la Kaaba et cap Nord vrai.',
    alignedNow: 'Aligné sur la Qibla',
    rotateTowardKaaba: 'Tournez à plat vers la flèche de la Kaaba',
    fromTrueNorth: 'du Nord vrai',
    distanceLabel: 'Distance',
    kmUnit: 'km',
    yourLocation: 'Position',
    tapMapHint: 'Touchez la carte pour définir votre position manuellement',
    calibrateHint: 'Calibration : déplacez le téléphone en forme de 8',
    searchCity: 'Rechercher une ville...',
    detectGps: 'Position GPS',
    gpsFailedFallback: 'GPS indisponible — touchez la carte ou choisissez une ville.',
    kaabaPopup: 'Sainte Kaaba — La Mecque',
    youPopup: 'Votre position',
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
    iosDeniedMsg: 'Permiso denegado. Usa la línea directa en el mapa satelital.',
    androidFallbackMsg: 'Sensor absoluto no disponible; confirma con los edificios en el mapa.',
    desktopModeMsg: 'Modo Escritorio: línea exacta en el mapa y rumbo Norte verdadero.',
    alignedNow: 'Alineado con la Alquibla',
    rotateTowardKaaba: 'Gira el dispositivo plano hacia la flecha de la Kaaba',
    fromTrueNorth: 'del Norte verdadero',
    distanceLabel: 'Distancia',
    kmUnit: 'km',
    yourLocation: 'Ubicación',
    tapMapHint: 'Toca cualquier punto del mapa para fijar tu ubicación',
    calibrateHint: 'Calibrar: mueve el teléfono en forma de 8',
    searchCity: 'Buscar ciudad...',
    detectGps: 'Detectar GPS',
    gpsFailedFallback: 'GPS no disponible — toca el mapa o elige tu ciudad.',
    kaabaPopup: 'Santa Kaaba — La Meca',
    youPopup: 'Tu ubicación',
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
    iosDeniedMsg: 'Sensor abgelehnt. Nutze die direkte Qibla-Linie auf der Satellitenkarte.',
    androidFallbackMsg: 'Absoluter Sensor fehlt; bitte über die Karte bestätigen.',
    desktopModeMsg: 'Desktop-Modus: Qibla-Linie auf der Karte & geographischer Nordkurs.',
    alignedNow: 'Genau auf Qibla ausgerichtet',
    rotateTowardKaaba: 'Flach halten und zum Kaaba-Pfeil drehen',
    fromTrueNorth: 'von Rechtweisend Nord',
    distanceLabel: 'Entfernung',
    kmUnit: 'km',
    yourLocation: 'Standort',
    tapMapHint: 'Tippe auf die Karte, um deinen Standort manuell zu setzen',
    calibrateHint: 'Kalibrierung: Smartphone in einer Acht bewegen',
    searchCity: 'Stadt suchen...',
    detectGps: 'GPS erkennen',
    gpsFailedFallback: 'GPS nicht verfügbar — Karte antippen oder Stadt wählen.',
    kaabaPopup: 'Heilige Kaaba — Mekka',
    youPopup: 'Dein Standort',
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
    iosDeniedMsg: 'Sensör izni reddedildi. Uydu haritasındaki Kıble çizgisini kullanın.',
    androidFallbackMsg: 'Mutlak pusula sensörü yok; haritadaki binalarla doğrulayın.',
    desktopModeMsg: 'Masaüstü Modu: Haritada gerçek Kıble çizgisi ve Gerçek Kuzey açısı.',
    alignedNow: 'Kıbleye Tam Hizalandı',
    rotateTowardKaaba: 'Telefonu düz tutup Kabe okuna çevirin',
    fromTrueNorth: 'Gerçek Kuzeyden',
    distanceLabel: 'Mesafe',
    kmUnit: 'km',
    yourLocation: 'Konum',
    tapMapHint: 'Konumunuzu elle seçmek için haritaya dokunun',
    calibrateHint: 'Kalibrasyon: telefonu 8 şeklinde hareket ettirin',
    searchCity: 'Şehir ara...',
    detectGps: 'GPS Bul',
    gpsFailedFallback: 'GPS alınamadı — haritaya dokunun veya şehir seçin.',
    kaabaPopup: 'Kabe-i Muazzama — Mekke',
    youPopup: 'Konumunuz',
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
    iosDeniedMsg: 'Izin sensor ditolak. Gunakan garis Kiblat pada peta satelit.',
    androidFallbackMsg: 'Sensor absolut tidak tersedia; pastikan arah lewat peta.',
    desktopModeMsg: 'Mode Desktop: garis Kiblat akurat di peta & sudut Utara Sejati.',
    alignedNow: 'Tepat Mengarah Kiblat',
    rotateTowardKaaba: 'Pegang datar dan putar ke arah panah Ka’bah',
    fromTrueNorth: 'dari Utara Sejati',
    distanceLabel: 'Jarak ke Ka’bah',
    kmUnit: 'km',
    yourLocation: 'Lokasi',
    tapMapHint: 'Ketuk peta untuk menetapkan lokasi Anda secara manual',
    calibrateHint: 'Kalibrasi: gerakkan ponsel membentuk angka 8',
    searchCity: 'Cari kota...',
    detectGps: 'Deteksi GPS',
    gpsFailedFallback: 'GPS tidak tersedia — ketuk peta atau pilih kota.',
    kaabaPopup: 'Ka’bah — Makkah',
    youPopup: 'Lokasi Anda',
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
    iosDeniedMsg: 'Permesso sensore negato. Usa la linea diretta sulla mappa satellitare.',
    androidFallbackMsg: 'Sensore assoluto assente; conferma la direzione sulla mappa.',
    desktopModeMsg: 'Modalità Desktop: linea geodesica verso la Kaaba e rotta Nord vero.',
    alignedNow: 'Allineato alla Qibla',
    rotateTowardKaaba: 'Ruota il telefono in piano verso la freccia della Kaaba',
    fromTrueNorth: 'dal Nord vero',
    distanceLabel: 'Distanza',
    kmUnit: 'km',
    yourLocation: 'Posizione',
    tapMapHint: 'Tocca la mappa per impostare manualmente la posizione',
    calibrateHint: 'Calibrazione: muovi il telefono a forma di 8',
    searchCity: 'Cerca città...',
    detectGps: 'Rileva GPS',
    gpsFailedFallback: 'GPS non disponibile — tocca la mappa o scegli una città.',
    kaabaPopup: 'Santa Kaaba — La Mecca',
    youPopup: 'La tua posizione',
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
    iosDeniedMsg: 'Sensor geweigerd. Gebruik de Qibla-lijn op de satellietkaart.',
    androidFallbackMsg: 'Absolute sensor ontbreekt; controleer met de kaart.',
    desktopModeMsg: 'Desktopmodus: exacte Qibla-lijn op de kaart & Ware Noorden.',
    alignedNow: 'Uitgelijnd op Qibla',
    rotateTowardKaaba: 'Houd vlak en draai naar de Kaaba-pijl',
    fromTrueNorth: 'vanaf Ware Noorden',
    distanceLabel: 'Afstand',
    kmUnit: 'km',
    yourLocation: 'Locatie',
    tapMapHint: 'Tik op de kaart om je positie handmatig in te stellen',
    calibrateHint: 'Kalibratie: beweeg de telefoon in een 8-vorm',
    searchCity: 'Zoek stad...',
    detectGps: 'GPS detecteren',
    gpsFailedFallback: 'GPS niet beschikbaar — tik op de kaart of kies een stad.',
    kaabaPopup: 'Heilige Kaaba — Mekka',
    youPopup: 'Jouw locatie',
    cardinals: { N: 'N', E: 'O', S: 'Z', W: 'W' },
    directions8: ['Noord', 'Noordoost', 'Oost', 'Zuidoost', 'Zuid', 'Zuidwest', 'West', 'Noordwest'],
  },
};

function toArabicDigits(input: string, isAr: boolean): string {
  if (!isAr) return input;
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return input.replace(/\d/g, (d) => map[Number(d)] ?? d);
}

function normalizeAngle(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function shortestDelta(target: number, current: number): number {
  return ((target - current + 540) % 360) - 180;
}

/** True North Great-Circle Initial Bearing & Haversine Distance to the Holy Kaaba */
function computeTrueNorthQibla(lat: number, lng: number) {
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

/** Generate Great-Circle geodesic intermediate points from User -> Holy Kaaba */
function computeGreatCirclePath(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
  segments = 48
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

type OrientationEventWithWebkit = DeviceOrientationEvent & {
  webkitCompassHeading?: number;
  webkitCompassAccuracy?: number;
};

type DeviceOrientationCtorWithPermission = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

function isLikelyMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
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

  // Map & Compass view controls (Satellite default on mobile/desktop for clear building alignment!)
  const [mapLayer, setMapLayer] = useState<'satellite' | 'streets'>('satellite');
  const [mobileFocus, setMobileFocus] = useState<'both' | 'map' | 'compass'>('both');

  // Hybrid True-North Live Sensor State
  const [platformMode, setPlatformMode] = useState<CompassPlatformMode>(() => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      return 'desktop_static';
    }
    const ctor = window.DeviceOrientationEvent as DeviceOrientationCtorWithPermission;
    if (typeof ctor.requestPermission === 'function') {
      return 'ios_needs_permission';
    }
    return isLikelyMobileDevice() ? 'android_absolute' : 'desktop_static';
  });

  const [heading, setHeading] = useState<number | null>(null);
  const smoothedHeadingRef = useRef<number | null>(null);
  const alignedPlayedRef = useRef(false);

  // Leaflet refs
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const kaabaMarkerRef = useRef<L.Marker | null>(null);
  const qiblaLineRef = useRef<L.Polyline | null>(null);

  useEffect(() => {
    const onLocChanged = () => setLoc(loadSavedPrayerLocation());
    window.addEventListener('zahed:prayer-location-changed', onLocChanged);
    return () => window.removeEventListener('zahed:prayer-location-changed', onLocChanged);
  }, []);

  const ctx = useMemo(() => resolveActivePrayerContext(loc, now), [loc, now]);
  const qibla = useMemo(() => computeTrueNorthQibla(ctx.lat, ctx.lng), [ctx.lat, ctx.lng]);

  // Apply Low-Pass Filter smoothing with proper 360° wraparound handling
  const pushSensorHeading = useCallback((rawDeg: number) => {
    const normalized = normalizeAngle(rawDeg);
    if (smoothedHeadingRef.current === null) {
      smoothedHeadingRef.current = normalized;
    } else {
      const delta = shortestDelta(normalized, smoothedHeadingRef.current);
      // Ignore micro-jitter < 0.25 deg, smooth with alpha = 0.20
      if (Math.abs(delta) >= 0.25) {
        smoothedHeadingRef.current = normalizeAngle(smoothedHeadingRef.current + delta * 0.2);
      }
    }
    setHeading(smoothedHeadingRef.current);
  }, []);

  // Smart OS/Device Orientation Listeners (iOS / Android Absolute -> 2s Fallback / Desktop Static)
  useEffect(() => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setPlatformMode('desktop_static');
      return;
    }

    const ctor = window.DeviceOrientationEvent as DeviceOrientationCtorWithPermission;
    const isIosPermissionModel = typeof ctor.requestPermission === 'function';

    if (isIosPermissionModel && platformMode !== 'ios_live') {
      return;
    }

    if (platformMode === 'desktop_static' && !isLikelyMobileDevice()) {
      return;
    }

    let gotAbsoluteEvent = false;
    let gotAnySensorEvent = false;
    let relativeAttached = false;

    const handleOrientation = (ev: Event, isAbsoluteEvent: boolean) => {
      const e = ev as OrientationEventWithWebkit;
      let raw: number | null = null;

      if (typeof e.webkitCompassHeading === 'number' && Number.isFinite(e.webkitCompassHeading)) {
        raw = e.webkitCompassHeading;
      } else if (typeof e.alpha === 'number' && Number.isFinite(e.alpha)) {
        // Screen orientation compensation
        const screenAngle =
          (window.screen?.orientation?.angle ??
            (window as unknown as { orientation?: number }).orientation ??
            0) || 0;
        raw = normalizeAngle(360 - e.alpha + screenAngle);
      }

      if (raw === null) return;
      gotAnySensorEvent = true;
      if (isAbsoluteEvent || e.absolute === true) {
        gotAbsoluteEvent = true;
      }
      pushSensorHeading(raw);
    };

    const onAbsolute = (ev: Event) => handleOrientation(ev, true);
    const onRelative = (ev: Event) => handleOrientation(ev, false);

    if (platformMode === 'ios_live') {
      window.addEventListener('deviceorientation', onRelative, true);
      return () => window.removeEventListener('deviceorientation', onRelative, true);
    }

    // Android / Generic Mobile: try deviceorientationabsolute FIRST
    window.addEventListener('deviceorientationabsolute', onAbsolute, true);

    // 2-second watchdog: fallback cleanly to deviceorientation OR Desktop Mode
    const watchdog = window.setTimeout(() => {
      if (!gotAbsoluteEvent) {
        window.addEventListener('deviceorientation', onRelative, true);
        relativeAttached = true;

        window.setTimeout(() => {
          if (!gotAnySensorEvent) {
            setPlatformMode('desktop_static');
          } else if (!gotAbsoluteEvent) {
            setPlatformMode('android_relative_fallback');
          }
        }, 1400);
      }
    }, 2000);

    return () => {
      window.clearTimeout(watchdog);
      window.removeEventListener('deviceorientationabsolute', onAbsolute, true);
      if (relativeAttached) {
        window.removeEventListener('deviceorientation', onRelative, true);
      }
    };
  }, [platformMode, pushSensorHeading]);

  const handleRequestIosCompass = async () => {
    unlockAudioContext();
    const ctor = window.DeviceOrientationEvent as DeviceOrientationCtorWithPermission | undefined;
    if (!ctor || typeof ctor.requestPermission !== 'function') {
      setPlatformMode(isLikelyMobileDevice() ? 'android_absolute' : 'desktop_static');
      return;
    }
    try {
      const res = await ctor.requestPermission();
      if (res === 'granted') {
        setPlatformMode('ios_live');
      } else {
        setPlatformMode('ios_denied');
      }
    } catch {
      setPlatformMode('ios_denied');
    }
  };

  const applyManualCoords = useCallback(
    (lat: number, lng: number) => {
      const tz = Number.isFinite(-new Date().getTimezoneOffset() / 60)
        ? -new Date().getTimezoneOffset() / 60
        : ctx.tzOffset;
      const nextLoc: SavedPrayerLocation = {
        ...loc,
        customGps: {
          lat: Number(lat.toFixed(5)),
          lng: Number(lng.toFixed(5)),
          tz,
          labelAr: `${lat.toFixed(3)}°، ${lng.toFixed(3)}°`,
          labelEn: `${lat.toFixed(3)}°, ${lng.toFixed(3)}°`,
        },
      };
      setLoc(nextLoc);
      savePrayerLocation(nextLoc);
      setGpsNotice(null);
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
      if (res.source !== 'gps') {
        setGpsNotice(copy.gpsFailedFallback);
      }
    } catch {
      setGpsNotice(copy.gpsFailedFallback);
    } finally {
      setGpsBusy(false);
    }
  };

  // Initialize Leaflet Interactive Map once
  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || mapInstanceRef.current) return;

    const map = L.map(el, {
      center: [ctx.lat, ctx.lng],
      zoom: 16,
      zoomControl: true,
      attributionControl: false,
    });

    map.on('click', (e: L.LeafletMouseEvent) => {
      applyManualCoords(e.latlng.lat, e.latlng.lng);
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      tileLayerRef.current = null;
      userMarkerRef.current = null;
      kaabaMarkerRef.current = null;
      qiblaLineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch between Free Esri World Imagery Satellite & OpenStreetMap Streets
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    const tileUrl =
      mapLayer === 'satellite'
        ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    const layer = L.tileLayer(tileUrl, {
      maxZoom: 19,
      crossOrigin: true,
    });
    layer.addTo(map);
    tileLayerRef.current = layer;
  }, [mapLayer]);

  // Update User Marker, Kaaba Marker & Great-Circle Qibla Polyline whenever coordinates change
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const userIcon = L.divIcon({
      className: 'zahed-qibla-user-marker',
      html: `<div style="width:18px;height:18px;border-radius:9999px;background:#10b981;border:3px solid #fff;box-shadow:0 0 0 5px rgba(16,185,129,0.35),0 3px 8px rgba(0,0,0,0.45);"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
    });

    const kaabaIcon = L.divIcon({
      className: 'zahed-qibla-kaaba-marker',
      html: `<div style="width:26px;height:26px;border-radius:6px;background:#111;border:2.5px solid #f0cf80;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.6);"><div style="width:100%;height:4px;background:#f0cf80;margin-top:2px;"></div></div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 13],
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

    const geodesicPath = computeGreatCirclePath(ctx.lat, ctx.lng, KAABA_LAT, KAABA_LNG, 64);

    if (qiblaLineRef.current) {
      qiblaLineRef.current.setLatLngs(geodesicPath);
    } else {
      qiblaLineRef.current = L.polyline(geodesicPath, {
        color: '#f5c85b',
        weight: 4,
        opacity: 0.95,
        dashArray: '8 6',
      }).addTo(map);
    }

    map.setView([ctx.lat, ctx.lng], Math.max(map.getZoom(), 15), { animate: true });
    window.setTimeout(() => map.invalidateSize(), 180);
  }, [ctx.lat, ctx.lng, copy.kaabaPopup, copy.youPopup, mobileFocus]);

  const hasLiveSensor = heading !== null && platformMode !== 'desktop_static';
  const effectiveHeading = hasLiveSensor ? heading : 0;
  const qiblaPointerDeg = normalizeAngle(qibla.bearingDeg - effectiveHeading);
  const angularError = Math.abs(shortestDelta(effectiveHeading, qibla.bearingDeg));
  const isAligned = hasLiveSensor && angularError <= 3;

  // ±3° Aligned Lock Feedback (Emerald Glow + 50ms Vibration + Subtle Chime)
  useEffect(() => {
    if (isAligned && !alignedPlayedRef.current) {
      alignedPlayedRef.current = true;
      playQiblaAlignedChime();
      triggerGentleVibration(true, 50);
    } else if (!isAligned) {
      alignedPlayedRef.current = false;
    }
  }, [isAligned]);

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

  const dialRotation = -effectiveHeading;
  const bearingDisplay = toArabicDigits(`${qibla.bearingInt}°`, isAr);
  const distanceDisplay = toArabicDigits(qibla.distanceKm.toLocaleString('en-US'), isAr);
  const directionLabel = copy.directions8[qibla.dirIndex] || copy.directions8[0];

  return (
    <>
      <WorshipSanctuaryShell
        activeTab="qibla"
        title={copy.title}
        onOpenSettings={() => setSettingsOpen(true)}
      >
        <div className="w-full max-w-4xl mx-auto flex flex-col gap-2">
          {/* Top Compact Location & True-North Bearing Bar */}
          <div
            className={`w-full rounded-2xl border overflow-hidden grid grid-cols-2 shadow-md ${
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
                  <div className="text-[10px] font-bold opacity-70 truncate">{copy.yourLocation}</div>
                  <div className="text-xs sm:text-sm font-extrabold truncate">
                    {isAr ? ctx.cityLabelAr : ctx.cityLabelEn}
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

          {/* Inline City Search Fallback Drawer (triggered on tap or GPS denial) */}
          {(cityPickerOpen || gpsNotice) && (
            <div
              className={`rounded-2xl border p-2.5 space-y-2 ${
                isDark
                  ? 'bg-[#08241c]/95 border-[#cfa958]/40 text-[#f2ead6]'
                  : 'bg-[#fffdf7] border-[#a88233]/40 text-[#133d2e]'
              }`}
            >
              {gpsNotice && (
                <div className="text-[11px] font-bold text-amber-400 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>{gpsNotice}</span>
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

          {/* Mobile Quick Switcher (Both / Map Focus / Compass Focus) */}
          <div className="flex sm:hidden items-center justify-center gap-1.5">
            {(
              [
                { id: 'both', label: isAr ? 'الخريطة + البوصلة' : 'Hybrid', icon: Layers },
                { id: 'map', label: copy.mapView, icon: MapIcon },
                { id: 'compass', label: copy.compassView, icon: Compass },
              ] as const
            ).map((btn) => {
              const Icon = btn.icon;
              const active = mobileFocus === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setMobileFocus(btn.id)}
                  className={`px-2.5 py-1 rounded-xl border text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer ${
                    active
                      ? isDark
                        ? 'bg-gradient-to-b from-[#e8c673] to-[#b98d35] border-[#fff0be] text-[#0c2b21]'
                        : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                      : isDark
                      ? 'bg-[#0a2c22]/85 border-[#cfa958]/30 text-[#dfd6be]'
                      : 'bg-[#fcf8ee] border-[#a88233]/30 text-[#164a38]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </div>

          {/* Main Hybrid Grid: Interactive Leaflet Satellite/Street Map + True-North Precision Compass */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-stretch">
            {/* PANEL 1: Interactive Leaflet.js Map (OSM Streets + Esri Satellite) */}
            <div
              className={`rounded-2xl border overflow-hidden flex flex-col shadow-xl ${
                mobileFocus === 'compass' ? 'hidden sm:flex' : 'flex'
              } ${
                isDark
                  ? 'bg-[#08241c] border-[#cfa958]/45'
                  : 'bg-[#fffdf7] border-[#a88233]/45'
              }`}
            >
              {/* Map Header & Layer Toggle */}
              <div
                className={`px-2.5 py-1.5 border-b flex items-center justify-between gap-2 ${
                  isDark ? 'border-[#cfa958]/20 bg-[#0d3328]' : 'border-[#a88233]/20 bg-[#f4ead4]'
                }`}
              >
                <span className="text-[11px] font-extrabold inline-flex items-center gap-1.5 truncate">
                  <MapIcon className="w-3.5 h-3.5 text-[#d6ae55] shrink-0" />
                  <span className="truncate">{copy.tapMapHint}</span>
                </span>

                <div className="inline-flex rounded-lg border border-[#cfa958]/35 overflow-hidden shrink-0">
                  <button
                    type="button"
                    onClick={() => setMapLayer('satellite')}
                    className={`px-2 py-0.5 text-[10px] font-extrabold inline-flex items-center gap-1 cursor-pointer ${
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
                    className={`px-2 py-0.5 text-[10px] font-extrabold inline-flex items-center gap-1 cursor-pointer ${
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

              {/* Leaflet Map Viewport */}
              <div
                ref={mapContainerRef}
                className={`w-full z-0 ${
                  mobileFocus === 'map' ? 'h-[320px]' : 'h-[195px] sm:h-[290px]'
                }`}
              />
            </div>

            {/* PANEL 2: True-North Precision Compass Dial + Smart OS Sensor Handler */}
            <div
              className={`rounded-2xl border p-3 flex flex-col items-center justify-between gap-2 shadow-xl transition-colors ${
                mobileFocus === 'map' ? 'hidden sm:flex' : 'flex'
              } ${
                isAligned
                  ? isDark
                    ? 'bg-gradient-to-b from-[#0f4534] to-[#08291f] border-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.35)]'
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
                  onClick={() => void handleRequestIosCompass()}
                  className="px-4 py-1.5 rounded-xl bg-gradient-to-b from-[#e8c673] to-[#b98d35] border border-[#fff0be] text-[#0c2b21] text-xs font-extrabold inline-flex items-center gap-1.5 shadow cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>{copy.enableLiveCompass}</span>
                </button>
              ) : (
                <div
                  className={`px-3 py-1 rounded-xl border text-[11px] font-extrabold inline-flex items-center gap-1.5 ${
                    isAligned
                      ? 'bg-emerald-600 border-emerald-300 text-white'
                      : isDark
                      ? 'bg-[#08241c] border-[#cfa958]/35 text-[#f0cf80]'
                      : 'bg-[#fcf8ee] border-[#a88233]/35 text-[#144333]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {hasLiveSensor
                      ? isAligned
                        ? copy.alignedNow
                        : copy.rotateTowardKaaba
                      : `${bearingDisplay} ${copy.fromTrueNorth}`}
                  </span>
                </div>
              )}

              {/* True-North 16-Point Compass SVG */}
              <div className="relative w-full max-w-[195px] sm:max-w-[228px] aspect-square mx-auto select-none">
                <svg
                  viewBox="0 0 420 420"
                  className="w-full h-full drop-shadow-[0_10px_22px_rgba(0,0,0,0.38)]"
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

                  {/* Fixed Top Reference Triangle (Device Heading Indicator) */}
                  <polygon points="210,4 218,18 202,18" fill={isAligned ? '#34d399' : '#f5c85b'} />

                  {/* Rotating Compass Rose (True North aligned) */}
                  <g
                    transform={`rotate(${dialRotation.toFixed(2)} 210 210)`}
                    style={{ transition: 'transform 120ms linear' }}
                  >
                    {Array.from({ length: 72 }).map((_, i) => {
                      const deg = i * 5;
                      const major = deg % 30 === 0;
                      const r1 = major ? 172 : 181;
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
                          strokeWidth={major ? '2.2' : '1'}
                        />
                      );
                    })}

                    <text x="210" y="52" textAnchor="middle" fill="#ef4444" fontSize="18" fontWeight="900">
                      {copy.cardinals.N}
                    </text>
                    <text
                      x="364"
                      y="216"
                      textAnchor="middle"
                      fill={isDark ? '#f0e6cc' : '#164a38'}
                      fontSize="15"
                      fontWeight="800"
                    >
                      {copy.cardinals.E}
                    </text>
                    <text
                      x="210"
                      y="380"
                      textAnchor="middle"
                      fill={isDark ? '#f0e6cc' : '#164a38'}
                      fontSize="15"
                      fontWeight="800"
                    >
                      {copy.cardinals.S}
                    </text>
                    <text
                      x="56"
                      y="216"
                      textAnchor="middle"
                      fill={isDark ? '#f0e6cc' : '#164a38'}
                      fontSize="15"
                      fontWeight="800"
                    >
                      {copy.cardinals.W}
                    </text>
                  </g>

                  {/* Gold Qibla Pointer + Holy Kaaba Icon */}
                  <g
                    transform={`rotate(${qiblaPointerDeg.toFixed(2)} 210 210)`}
                    style={{ transition: 'transform 120ms linear' }}
                  >
                    <polygon
                      points="210,30 225,142 210,126 195,142"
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
                    fontSize="11"
                    fontWeight="800"
                  >
                    {directionLabel}
                  </text>
                </svg>
              </div>

              {/* Clean Platform-Aware Hint (NO ugly white patch!) */}
              <p className="text-[11px] leading-snug text-center opacity-85 px-1">
                {platformMode === 'ios_denied'
                  ? copy.iosDeniedMsg
                  : platformMode === 'android_relative_fallback'
                  ? copy.androidFallbackMsg
                  : platformMode === 'desktop_static'
                  ? copy.desktopModeMsg
                  : copy.calibrateHint}
              </p>
            </div>
          </div>
        </div>
      </WorshipSanctuaryShell>

      <WorshipCitySettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};
