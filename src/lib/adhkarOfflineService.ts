import type { AppLocale } from '../i18n/languages';
import { HIJRI_OCCASIONS, getHijriDateInfo } from './hijriCalendarService';
import { cacheAdhanVoiceOffline, type AdhanVoiceId } from './worshipAudioEngine';

export const ADHKAR_OFFLINE_CACHE_NAME = 'zahed-adhkar-offline-v1';
export const ADHKAR_OFFLINE_PACK_KEY = 'zahed_adhkar_offline_pack_v1';

export interface AdhkarOfflinePackStatus {
  savedAt: number;
  bytes: number;
  adhkarCount: number;
  seasonsCount: number;
  adhanCached: boolean;
  adhanVoiceId: AdhanVoiceId;
}

export interface AdhkarOfflineUiCopy {
  title: string;
  subtitle: string;
  saveBtn: string;
  savingBtn: string;
  refreshBtn: string;
  savedToast: string;
  clearBtn: string;
  readySummary: (adhkarCount: number, seasonsCount: number, kb: number, adhanOk: boolean) => string;
}

export const ADHKAR_OFFLINE_UI_COPY: Record<AppLocale, AdhkarOfflineUiCopy> = {
  ar: {
    title: 'باقة الأوفلاين للأذكار والمواسم والأذان',
    subtitle: 'احفظ حصن المسلم والأدعية والمواسم الهجرية وصوت الأذان المختار بضغطة واحدة للعمل بلا إنترنت.',
    saveBtn: 'حفظ الأذكار والمواسم أوفلاين',
    savingBtn: 'جاري الحفظ...',
    refreshBtn: 'تحديث الباقة',
    savedToast: 'تم الحفظ ✓',
    clearBtn: 'مسح',
    readySummary: (a, s, kb, adhanOk) =>
      `محفوظ أوفلاين: ${a} ذكراً ودعاءً · ${s} موسماً هجرياً${adhanOk ? ' · صوت الأذان جاهز' : ''} (${kb} KB)`,
  },
  en: {
    title: 'Offline Bundle: Adhkar, Hijri Seasons & Adhan',
    subtitle: 'Save verified Adhkar, Duas, 12 Hijri seasons, and your selected Adhan voice locally with one tap.',
    saveBtn: 'Save Adhkar & Seasons Offline',
    savingBtn: 'Saving...',
    refreshBtn: 'Refresh Pack',
    savedToast: 'Saved ✓',
    clearBtn: 'Clear',
    readySummary: (a, s, kb, adhanOk) =>
      `Saved offline: ${a} Adhkar & Duas · ${s} Hijri Seasons${adhanOk ? ' · Adhan ready' : ''} (${kb} KB)`,
  },
  es: {
    title: 'Paquete sin conexión: Adhkar, Estaciones Hégira y Adhan',
    subtitle: 'Guarda Adhkar verificados, súplicas, 12 estaciones Hégira y tu voz de Adhan en un toque.',
    saveBtn: 'Guardar Adhkar sin conexión',
    savingBtn: 'Guardando...',
    refreshBtn: 'Actualizar paquete',
    savedToast: 'Guardado ✓',
    clearBtn: 'Borrar',
    readySummary: (a, s, kb, adhanOk) =>
      `Guardado sin conexión: ${a} Adhkar · ${s} estaciones${adhanOk ? ' · Adhan listo' : ''} (${kb} KB)`,
  },
  fr: {
    title: 'Pack Hors-Ligne : Adhkar, Saisons Hégiriennes & Adhan',
    subtitle: 'Enregistrez les invocations, le calendrier hégirien et la voix de l’Adhan en un clic.',
    saveBtn: 'Enregistrer hors-ligne',
    savingBtn: 'Enregistrement...',
    refreshBtn: 'Actualiser',
    savedToast: 'Enregistré ✓',
    clearBtn: 'Effacer',
    readySummary: (a, s, kb, adhanOk) =>
      `Hors-ligne : ${a} Adhkar · ${s} saisons${adhanOk ? ' · Adhan prêt' : ''} (${kb} Ko)`,
  },
  nl: {
    title: 'Offline Pakket: Adhkar, Hijri Seizoenen & Adhan',
    subtitle: 'Sla geverifieerde Adhkar, smeekbeden, Hijri-seizoenen en Adhan met één tik offline op.',
    saveBtn: 'Offline opslaan',
    savingBtn: 'Opslaan...',
    refreshBtn: 'Vernieuwen',
    savedToast: 'Opgeslagen ✓',
    clearBtn: 'Wissen',
    readySummary: (a, s, kb, adhanOk) =>
      `Offline gereed: ${a} Adhkar · ${s} seizoenen${adhanOk ? ' · Adhan klaar' : ''} (${kb} KB)`,
  },
  de: {
    title: 'Offline-Paket: Adhkar, Hidschri-Anlässe & Adhan',
    subtitle: 'Speichere geprüfte Adhkar, Bittgebete, Hidschri-Termine und den Adhan mit einem Tipp offline.',
    saveBtn: 'Offline speichern',
    savingBtn: 'Speichert...',
    refreshBtn: 'Aktualisieren',
    savedToast: 'Gespeichert ✓',
    clearBtn: 'Löschen',
    readySummary: (a, s, kb, adhanOk) =>
      `Offline bereit: ${a} Adhkar · ${s} Anlässe${adhanOk ? ' · Adhan bereit' : ''} (${kb} KB)`,
  },
  tr: {
    title: 'Çevrimdışı Paket: Zikirler, Hicrî Günler ve Ezan',
    subtitle: 'Doğrulanmış zikirleri, duaları, Hicrî mübarek günleri ve seçili ezan sesini tek dokunuşla kaydedin.',
    saveBtn: 'Çevrimdışı Kaydet',
    savingBtn: 'Kaydediliyor...',
    refreshBtn: 'Güncelle',
    savedToast: 'Kaydedildi ✓',
    clearBtn: 'Temizle',
    readySummary: (a, s, kb, adhanOk) =>
      `Çevrimdışı hazır: ${a} zikir · ${s} mübarek gün${adhanOk ? ' · Ezan hazır' : ''} (${kb} KB)`,
  },
  id: {
    title: 'Paket Offline: Dzikir, Musim Hijriah & Adzan',
    subtitle: 'Simpan dzikir shahih, doa, kalender Hijriah, dan suara adzan pilihan sekali ketuk untuk mode offline.',
    saveBtn: 'Simpan Offline',
    savingBtn: 'Menyimpan...',
    refreshBtn: 'Perbarui',
    savedToast: 'Tersimpan ✓',
    clearBtn: 'Hapus',
    readySummary: (a, s, kb, adhanOk) =>
      `Siap offline: ${a} Dzikir · ${s} Musim Hijriah${adhanOk ? ' · Adzan siap' : ''} (${kb} KB)`,
  },
  it: {
    title: 'Pacchetto Offline: Adhkar, Stagioni Egira & Adhan',
    subtitle: 'Salva Adhkar verificati, suppliche, ricorrenze islamiche e voce dell’Adhan con un tocco.',
    saveBtn: 'Salva Offline',
    savingBtn: 'Salvataggio...',
    refreshBtn: 'Aggiorna',
    savedToast: 'Salvato ✓',
    clearBtn: 'Cancella',
    readySummary: (a, s, kb, adhanOk) =>
      `Pronto offline: ${a} Adhkar · ${s} ricorrenze${adhanOk ? ' · Adhan pronto' : ''} (${kb} KB)`,
  },
};

export function loadAdhkarOfflinePackStatus(): AdhkarOfflinePackStatus | null {
  try {
    const raw = localStorage.getItem(ADHKAR_OFFLINE_PACK_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AdhkarOfflinePackStatus>;
    if (typeof parsed.savedAt !== 'number') return null;
    return {
      savedAt: parsed.savedAt,
      bytes: typeof parsed.bytes === 'number' ? parsed.bytes : 0,
      adhkarCount: typeof parsed.adhkarCount === 'number' ? parsed.adhkarCount : 0,
      seasonsCount: typeof parsed.seasonsCount === 'number' ? parsed.seasonsCount : HIJRI_OCCASIONS.length,
      adhanCached: Boolean(parsed.adhanCached),
      adhanVoiceId: (parsed.adhanVoiceId as AdhanVoiceId) || 'egypt_refaat',
    };
  } catch {
    return null;
  }
}

export async function saveAdhkarAndSeasonsOfflineBundle(
  adhkarItems: unknown[],
  adhanVoiceId: AdhanVoiceId
): Promise<AdhkarOfflinePackStatus> {
  const payload = {
    version: 1,
    savedAt: Date.now(),
    hijriSnapshot: getHijriDateInfo(new Date()),
    adhkar: adhkarItems,
    seasons: HIJRI_OCCASIONS,
  };

  const json = JSON.stringify(payload);
  const bytes =
    typeof TextEncoder !== 'undefined'
      ? new TextEncoder().encode(json).length
      : json.length * 2;

  // Store full verified bundle into Browser Cache API for instant offline resilience
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const cache = await caches.open(ADHKAR_OFFLINE_CACHE_NAME);
      const response = new Response(json, {
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'X-Zahed-Offline-Pack': 'adhkar-seasons-v1',
        },
      });
      await cache.put('/offline-packs/adhkar-seasons-v1.json', response);
    } catch {
      // Cache API unavailable in restricted contexts — localStorage metadata still records bundle
    }
  }

  // Also attempt to cache the user's selected Egyptian Adhan MP3 voice
  let adhanCached = false;
  try {
    adhanCached = await cacheAdhanVoiceOffline(adhanVoiceId);
  } catch {
    adhanCached = false;
  }

  const status: AdhkarOfflinePackStatus = {
    savedAt: Date.now(),
    bytes,
    adhkarCount: adhkarItems.length,
    seasonsCount: HIJRI_OCCASIONS.length,
    adhanCached,
    adhanVoiceId,
  };

  try {
    localStorage.setItem(ADHKAR_OFFLINE_PACK_KEY, JSON.stringify(status));
  } catch {
    // ignore quota errors
  }

  return status;
}

export async function clearAdhkarOfflinePack(): Promise<void> {
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      await caches.delete(ADHKAR_OFFLINE_CACHE_NAME);
    } catch {
      // ignore
    }
  }
  try {
    localStorage.removeItem(ADHKAR_OFFLINE_PACK_KEY);
  } catch {
    // ignore
  }
}
