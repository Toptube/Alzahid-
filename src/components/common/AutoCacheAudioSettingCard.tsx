import React, { useEffect, useState } from 'react';
import { CheckCircle2, HardDriveDownload, Trash2, WifiOff } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  clearAutoCachedAudio,
  getAutoCachedAudioStats,
  isAutoCacheAudioEnabled,
  setAutoCacheAudioEnabled,
} from '../../lib/audioAutoCacheService';

const COPY: Record<
  AppLocale,
  {
    title: string;
    subtitle: string;
    onLabel: string;
    offLabel: string;
    onDesc: string;
    offDesc: string;
    savedCount: (n: number) => string;
    clearBtn: string;
    clearedMsg: string;
  }
> = {
  ar: {
    title: 'الحفظ التلقائي للصوتيات عند الاستماع (أوفلاين)',
    subtitle: 'وفّر باقة الإنترنت: بمجرّد استماعك لأي تلاوة أو ابتهال أو دعاء، يُحفظ تلقائياً على جهازك لتسمعه لاحقاً بدون إنترنت.',
    onLabel: 'مُفعّل — حفظ تلقائي عند الاستماع',
    offLabel: 'مُوقف — استماع أونلاين فقط (توفير مساحة الجهاز)',
    onDesc: 'أي تلاوة أو ابتهال تسمعه سيُحفظ على جهازك تلقائياً دون الحاجة لتحميله مرة أخرى.',
    offDesc: 'مناسب للأجهزة ذات المساحة المحدودة: سيتم تشغيل الصوت عبر الإنترنت فقط دون تخزين ملفات إضافية.',
    savedCount: (n) => `عدد الصوتيات المحفوظة أوفلاين على جهازك: ${n}`,
    clearBtn: 'مسح الصوتيات المحفوظة',
    clearedMsg: 'تم تفريغ ذاكرة الصوتيات المحفوظة بنجاح.',
  },
  en: {
    title: 'Auto-Save Audio on Listen (Offline Playback)',
    subtitle: 'Save mobile data: once you listen to any Quran recitation, rare concert, or Ibtihal, it automatically saves to your device for offline replay.',
    onLabel: 'Enabled — Auto-Save While Listening',
    offLabel: 'Disabled — Stream Online Only (Save Device Space)',
    onDesc: 'Every audio track you listen to is saved quietly on your device so you never spend data twice.',
    offDesc: 'Ideal for low-storage devices: audio streams online only without keeping local copies.',
    savedCount: (n) => `Audio files saved offline on this device: ${n}`,
    clearBtn: 'Clear Saved Audio',
    clearedMsg: 'Cached audio storage cleared successfully.',
  },
  es: {
    title: 'Guardado automático de audio al escuchar (Sin conexión)',
    subtitle: 'Ahorra datos: cada recitación o súplica que escuches se guarda automáticamente para reproducirla sin conexión.',
    onLabel: 'Activado — Guardar automáticamente al escuchar',
    offLabel: 'Desactivado — Solo reproducción en línea',
    onDesc: 'Cada audio que escuches queda guardado en tu dispositivo para no gastar datos dos veces.',
    offDesc: 'Ideal para dispositivos con poco espacio: reproduce solo en línea sin guardar copias.',
    savedCount: (n) => `Archivos de audio guardados sin conexión: ${n}`,
    clearBtn: 'Borrar audios guardados',
    clearedMsg: 'Caché de audio borrada correctamente.',
  },
  fr: {
    title: 'Sauvegarde audio automatique à l’écoute (Hors ligne)',
    subtitle: 'Économisez vos données : chaque récitation ou invocation écoutée est automatiquement enregistrée pour être réécoutée hors ligne.',
    onLabel: 'Activé — Sauvegarde automatique',
    offLabel: 'Désactivé — Écoute en ligne uniquement',
    onDesc: 'Chaque audio écouté est stocké localement afin de ne jamais le télécharger deux fois.',
    offDesc: 'Idéal si l’espace de votre appareil est limité : écoute en streaming uniquement.',
    savedCount: (n) => `Fichiers audio enregistrés hors ligne : ${n}`,
    clearBtn: 'Vider le cache audio',
    clearedMsg: 'Le cache audio a été vidé avec succès.',
  },
  nl: {
    title: 'Audio automatisch opslaan bij luisteren (Offline)',
    subtitle: 'Bespaar data: elke recitatie of smeekbede die je beluistert wordt automatisch opgeslagen voor offline herhaling.',
    onLabel: 'Ingeschakeld — Automatisch opslaan',
    offLabel: 'Uitgeschakeld — Alleen online luisteren',
    onDesc: 'Beluisterde audio blijft op je apparaat staan zodat je niet twee keer data verbruikt.',
    offDesc: 'Handig bij weinig opslagruimte: audio wordt alleen online gestreamd.',
    savedCount: (n) => `Offline opgeslagen audiobestanden: ${n}`,
    clearBtn: 'Opgeslagen audio wissen',
    clearedMsg: 'Opgeslagen audio is gewist.',
  },
  de: {
    title: 'Audio beim Hören automatisch speichern (Offline)',
    subtitle: 'Datenvolumen sparen: Jede gehörte Rezitation oder Bittgebet wird automatisch offline gespeichert.',
    onLabel: 'Aktiviert — Automatisches Speichern',
    offLabel: 'Deaktiviert — Nur Online-Streaming',
    onDesc: 'Einmal angehörte Audios stehen dir danach jederzeit ohne Internet zur Verfügung.',
    offDesc: 'Ideal für Geräte mit wenig Speicher: Audio wird nur online abgespielt.',
    savedCount: (n) => `Offline gespeicherte Audiodateien: ${n}`,
    clearBtn: 'Gespeicherte Audios löschen',
    clearedMsg: 'Audio-Cache wurde erfolgreich geleert.',
  },
  tr: {
    title: 'Dinlerken Sesi Otomatik Kaydet (Çevrimdışı)',
    subtitle: 'İnternet tasarrufu: Dinlediğiniz her tilavet veya dua, tekrar internet harcamadan dinleyebilmeniz için otomatik kaydedilir.',
    onLabel: 'Açık — Dinlerken Otomatik Kaydet',
    offLabel: 'Kapalı — Sadece Çevrimiçi Dinle (Depolama Tasarrufu)',
    onDesc: 'Dinlediğiniz ses dosyaları cihazınızda saklanır ve çevrimdışı çalışır.',
    offDesc: 'Depolama alanı az cihazlar için uygundur: sadece internet üzerinden çalar.',
    savedCount: (n) => `Cihazda çevrimdışı kayıtlı ses sayısı: ${n}`,
    clearBtn: 'Kayıtlı Sesleri Temizle',
    clearedMsg: 'Kayıtlı ses önbelleği temizlendi.',
  },
  id: {
    title: 'Simpan Audio Otomatis Saat Mendengar (Offline)',
    subtitle: 'Hemat kuota: setiap tilawah atau doa yang Anda dengarkan otomatis tersimpan di perangkat untuk diputar offline.',
    onLabel: 'Aktif — Simpan Otomatis Saat Diputar',
    offLabel: 'Nonaktif — Streaming Online Saja (Hemat Memori)',
    onDesc: 'Audio yang sudah didengar tersimpan otomatis agar tidak perlu diunduh ulang.',
    offDesc: 'Cocok untuk perangkat dengan penyimpanan terbatas: hanya memutar secara online.',
    savedCount: (n) => `File audio tersimpan offline di perangkat ini: ${n}`,
    clearBtn: 'Hapus Audio Tersimpan',
    clearedMsg: 'Cache audio berhasil dibersihkan.',
  },
  it: {
    title: 'Salvataggio audio automatico all’ascolto (Offline)',
    subtitle: 'Risparmia dati: ogni recitazione o invocazione ascoltata viene salvata automaticamente per l’ascolto offline.',
    onLabel: 'Attivo — Salvataggio automatico',
    offLabel: 'Disattivato — Solo streaming online',
    onDesc: 'Ogni traccia ascoltata resta disponibile sul dispositivo senza scaricarla di nuovo.',
    offDesc: 'Ideale per dispositivi con poca memoria: riproduzione solo online.',
    savedCount: (n) => `File audio salvati offline: ${n}`,
    clearBtn: 'Svuota cache audio',
    clearedMsg: 'Cache audio svuotata con successo.',
  },
};

export const AutoCacheAudioSettingCard: React.FC = () => {
  const { locale } = useApp();
  const copy = COPY[locale] || COPY.en;
  const [enabled, setEnabled] = useState<boolean>(() => isAutoCacheAudioEnabled());
  const [savedCount, setSavedCount] = useState<number>(0);
  const [clearedNotice, setClearedNotice] = useState<boolean>(false);

  const refreshCount = async () => {
    const stats = await getAutoCachedAudioStats();
    setSavedCount(stats.count);
  };

  useEffect(() => {
    void refreshCount();
  }, []);

  const handleToggle = () => {
    const next = !enabled;
    setEnabled(next);
    setAutoCacheAudioEnabled(next);
  };

  const handleClear = async () => {
    await clearAutoCachedAudio();
    setSavedCount(0);
    setClearedNotice(true);
    window.setTimeout(() => setClearedNotice(false), 3000);
  };

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
            <HardDriveDownload className="w-4 h-4 shrink-0" />
            <span>{copy.title}</span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={handleToggle}
          className={`relative w-12 h-7 rounded-full transition-colors shrink-0 cursor-pointer ${
            enabled ? 'bg-emerald-600' : 'bg-[var(--border-hairline)]'
          }`}
        >
          <span
            className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
              enabled ? 'start-6' : 'start-1'
            }`}
          />
        </button>
      </div>

      <div
        className={`rounded-xl px-3.5 py-2.5 border text-xs leading-relaxed flex items-start gap-2 ${
          enabled
            ? 'border-emerald-500/35 bg-emerald-500/10 text-[var(--text-primary)]'
            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
        }`}
      >
        {enabled ? (
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
        ) : (
          <WifiOff className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" />
        )}
        <div className="space-y-0.5">
          <div className="font-bold">{enabled ? copy.onLabel : copy.offLabel}</div>
          <div>{enabled ? copy.onDesc : copy.offDesc}</div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <span className="text-xs font-semibold text-[var(--text-muted)] tabular-nums">
          {copy.savedCount(savedCount)}
        </span>
        {savedCount > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="min-h-[34px] px-3 rounded-lg border border-rose-500/40 text-rose-600 dark:text-rose-400 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-rose-500/10 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{copy.clearBtn}</span>
          </button>
        )}
      </div>

      {clearedNotice && (
        <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{copy.clearedMsg}</p>
      )}
    </section>
  );
};
