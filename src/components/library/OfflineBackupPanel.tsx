import React, { useRef, useState } from 'react';
import { Check, Download, FileJson, ShieldCheck, Upload, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  applyOfflineBackupPayload,
  countLocalBackupableItems,
  downloadOfflineBackupFile,
  parseAndValidateBackupJson,
  type OfflineBackupPayload,
} from '../../lib/backupRestoreService';

interface BackupCopy {
  badge: string;
  title: string;
  subtitle: string;
  itemsReady: (n: number) => string;
  exportBtn: string;
  exportedToast: (n: number) => string;
  importBtn: string;
  previewHeading: (n: number, dateStr: string) => string;
  confirmRestoreBtn: string;
  cancelBtn: string;
  restoredToast: (n: number) => string;
  errorInvalid: string;
  errorEmpty: string;
  privacyHint: string;
}

const BACKUP_COPY: Record<AppLocale, BackupCopy> = {
  ar: {
    badge: 'النسخ الاحتياطي ونقل التقدم · أوفلاين ١٠٠٪',
    title: 'تصدير واستعادة إنجازاتك بملف واحد',
    subtitle: 'احفظ نسخة احتياطية من ختمة القرآن، الصيام ورمضان، الحج والعمرة، الأذكار، أسماء الله، مسارات التزكية، ونجوم البراعم في ملف واحد لتنقلها لأي جهاز.',
    itemsReady: (n) => `${n} سجلاً من إنجازاتك وإعداداتك جاهز للتصدير`,
    exportBtn: 'تنزيل نسخة احتياطية (JSON)',
    exportedToast: (n) => `تم تنزيل النسخة الاحتياطية (${n} سجل) ✓`,
    importBtn: 'استعادة من ملف نسخة احتياطية',
    previewHeading: (n, d) => `ملف صالح للزاهد — يحتوي على ${n} سجل (بتاريخ ${d})`,
    confirmRestoreBtn: 'تأكيد الاستعادة الآن ✓',
    cancelBtn: 'إلغاء',
    restoredToast: (n) => `تمت استعادة ${n} سجل بنجاح وتحديث لوحتك ✓`,
    errorInvalid: 'الملف المختار غير صالح أو ليس نسخة احتياطية من تطبيق الزاهد.',
    errorEmpty: 'الملف لا يحتوي على سجلات محفوظة للاستعادة.',
    privacyHint: 'الملف يُحفظ على جهازك مباشرة دون رفعه لأي خادم خارجي.',
  },
  en: {
    badge: 'Offline Backup & Transfer · 100% Local',
    title: 'Export & Restore Progress in One File',
    subtitle: 'Save your Quran Khatmah, Fasting & Ramadan log, Hajj & Umrah steps, Adhkar, 99 Names, Tazkiyah tracks, and Buds stars into a single JSON file.',
    itemsReady: (n) => `${n} progress & preference records ready to export`,
    exportBtn: 'Download Backup File (JSON)',
    exportedToast: (n) => `Backup downloaded (${n} records) ✓`,
    importBtn: 'Restore From Backup File',
    previewHeading: (n, d) => `Valid Al-Zahid backup — ${n} records (from ${d})`,
    confirmRestoreBtn: 'Confirm Restore Now ✓',
    cancelBtn: 'Cancel',
    restoredToast: (n) => `Successfully restored ${n} records ✓`,
    errorInvalid: 'The selected file is not a valid Al-Zahid backup file.',
    errorEmpty: 'This backup file contains no saved progress records.',
    privacyHint: 'Exported directly to your device with zero external uploads.',
  },
  es: {
    badge: 'Copia de seguridad y transferencia · 100% Local',
    title: 'Exportar y restaurar progreso en un archivo',
    subtitle: 'Guarda tu Khatmah del Corán, registro de ayuno, pasos de Hayy y Umrah, Adhkar, 99 Nombres, Tazkiyah y estrellas infantiles en un archivo JSON.',
    itemsReady: (n) => `${n} registros listos para exportar`,
    exportBtn: 'Descargar copia de seguridad (JSON)',
    exportedToast: (n) => `Copia descargada (${n} registros) ✓`,
    importBtn: 'Restaurar desde archivo',
    previewHeading: (n, d) => `Copia válida de Al-Zahid — ${n} registros (${d})`,
    confirmRestoreBtn: 'Confirmar restauración ✓',
    cancelBtn: 'Cancelar',
    restoredToast: (n) => `${n} registros restaurados correctamente ✓`,
    errorInvalid: 'El archivo seleccionado no es una copia válida de Al-Zahid.',
    errorEmpty: 'Este archivo no contiene registros guardados.',
    privacyHint: 'Guardado directamente en tu dispositivo sin subir datos externos.',
  },
  fr: {
    badge: 'Sauvegarde Hors-Ligne · 100% Locale',
    title: 'Exporter & Restaurer en un seul fichier',
    subtitle: 'Sauvegardez votre Khatma, suivi du jeûne, Hajj & Omra, Adhkar, Noms d’Allah et parcours Tazkiyah dans un fichier JSON.',
    itemsReady: (n) => `${n} éléments prêts à être exportés`,
    exportBtn: 'Télécharger la sauvegarde (JSON)',
    exportedToast: (n) => `Sauvegarde téléchargée (${n} éléments) ✓`,
    importBtn: 'Restaurer un fichier',
    previewHeading: (n, d) => `Sauvegarde valide — ${n} éléments (${d})`,
    confirmRestoreBtn: 'Confirmer la restauration ✓',
    cancelBtn: 'Annuler',
    restoredToast: (n) => `${n} éléments restaurés avec succès ✓`,
    errorInvalid: 'Fichier invalide ou non reconnu par Al-Zahid.',
    errorEmpty: 'Aucune donnée enregistrée dans ce fichier.',
    privacyHint: 'Enregistré localement sur votre appareil sans aucun envoi externe.',
  },
  nl: {
    badge: 'Offline Back-up & Overdracht · 100% Lokaal',
    title: 'Voortgang Exporteren & Herstellen',
    subtitle: 'Bewaar je Koran Khatma, vastenschema, Hadj & Oemrah, Adhkar, Namen van Allah en Tazkiyah in één JSON-bestand.',
    itemsReady: (n) => `${n} voortgangsrecords gereed voor export`,
    exportBtn: 'Back-up downloaden (JSON)',
    exportedToast: (n) => `Back-up gedownload (${n} records) ✓`,
    importBtn: 'Herstellen uit bestand',
    previewHeading: (n, d) => `Geldige Al-Zahid back-up — ${n} records (${d})`,
    confirmRestoreBtn: 'Nu herstellen ✓',
    cancelBtn: 'Annuleren',
    restoredToast: (n) => `${n} records succesvol hersteld ✓`,
    errorInvalid: 'Ongeldig bestand of geen Al-Zahid back-up.',
    errorEmpty: 'Dit bestand bevat geen opgeslagen gegevens.',
    privacyHint: 'Direct op je apparaat opgeslagen zonder externe servers.',
  },
  de: {
    badge: 'Offline-Backup & Übertragung · 100% Lokal',
    title: 'Fortschritt in einer Datei sichern & wiederherstellen',
    subtitle: 'Sichere Koran-Khatma, Fasten-Tracker, Hadsch & Umrah, Adhkar, Namen Allahs und Tazkiyah in einer JSON-Datei.',
    itemsReady: (n) => `${n} Einträge zum Export bereit`,
    exportBtn: 'Backup herunterladen (JSON)',
    exportedToast: (n) => `Backup gespeichert (${n} Einträge) ✓`,
    importBtn: 'Aus Backup wiederherstellen',
    previewHeading: (n, d) => `Gültiges Al-Zahid Backup — ${n} Einträge (${d})`,
    confirmRestoreBtn: 'Jetzt wiederherstellen ✓',
    cancelBtn: 'Abbrechen',
    restoredToast: (n) => `${n} Einträge erfolgreich wiederhergestellt ✓`,
    errorInvalid: 'Ungültige Datei oder kein Al-Zahid Backup.',
    errorEmpty: 'Die Backup-Datei enthält keine Einträge.',
    privacyHint: 'Wird direkt lokal auf deinem Gerät gespeichert.',
  },
  tr: {
    badge: 'Çevrimdışı Yedekleme · %100 Yerel',
    title: 'İlerlemeni Tek Dosyada Yedekle ve Geri Yükle',
    subtitle: 'Kur’an hatmini, oruç takibini, Hac & Umre adımlarını, zikirlerini, Esmâü’l-Hüsnâ ve tezkiye verilerini tek JSON dosyasında sakla.',
    itemsReady: (n) => `${n} ilerleme kaydı dışa aktarılmaya hazır`,
    exportBtn: 'Yedek Dosyasını İndir (JSON)',
    exportedToast: (n) => `Yedek indirildi (${n} kayıt) ✓`,
    importBtn: 'Yedek Dosyasından Geri Yükle',
    previewHeading: (n, d) => `Geçerli Al-Zahid yedeği — ${n} kayıt (${d})`,
    confirmRestoreBtn: 'Geri Yüklemeyi Onayla ✓',
    cancelBtn: 'İptal',
    restoredToast: (n) => `${n} kayıt başarıyla geri yüklendi ✓`,
    errorInvalid: 'Seçilen dosya geçerli bir Al-Zahid yedeği değil.',
    errorEmpty: 'Bu yedek dosyasında kayıtlı veri bulunamadı.',
    privacyHint: 'Dosya doğrudan cihazına kaydedilir, dış sunucuya gönderilmez.',
  },
  id: {
    badge: 'Cadangan Offline · 100% Lokal',
    title: 'Ekspor & Pulihkan Progres dalam Satu File',
    subtitle: 'Simpan Khatam Al-Qur’an, catatan Puasa & Ramadan, Haji & Umrah, Dzikir, Asmaul Husna, dan Tazkiyah dalam satu file JSON.',
    itemsReady: (n) => `${n} data progres siap diekspor`,
    exportBtn: 'Unduh File Cadangan (JSON)',
    exportedToast: (n) => `Cadangan diunduh (${n} data) ✓`,
    importBtn: 'Pulihkan dari File Cadangan',
    previewHeading: (n, d) => `Cadangan Al-Zahid valid — ${n} data (${d})`,
    confirmRestoreBtn: 'Konfirmasi Pemulihan ✓',
    cancelBtn: 'Batal',
    restoredToast: (n) => `Berhasil memulihkan ${n} data ✓`,
    errorInvalid: 'File tidak valid atau bukan cadangan Al-Zahid.',
    errorEmpty: 'File cadangan ini tidak berisi data progres.',
    privacyHint: 'Disimpan langsung di perangkat Anda tanpa unggahan eksternal.',
  },
  it: {
    badge: 'Backup Offline · 100% Locale',
    title: 'Esporta e Ripristina in un Unico File',
    subtitle: 'Salva Khatma del Corano, Digiuno e Ramadan, Hajj e Umrah, Adhkar, Nomi di Allah e percorsi Tazkiyah in un file JSON.',
    itemsReady: (n) => `${n} elementi pronti per l’esportazione`,
    exportBtn: 'Scarica Backup (JSON)',
    exportedToast: (n) => `Backup scaricato (${n} elementi) ✓`,
    importBtn: 'Ripristina da File',
    previewHeading: (n, d) => `Backup Al-Zahid valido — ${n} elementi (${d})`,
    confirmRestoreBtn: 'Conferma Ripristino ✓',
    cancelBtn: 'Annulla',
    restoredToast: (n) => `${n} elementi ripristinati con successo ✓`,
    errorInvalid: 'File non valido o non riconosciuto da Al-Zahid.',
    errorEmpty: 'Il file non contiene dati da ripristinare.',
    privacyHint: 'Salvato direttamente sul tuo dispositivo senza invii esterni.',
  },
};

export const OfflineBackupPanel: React.FC = () => {
  const { locale, setLocale } = useApp();
  const copy = BACKUP_COPY[locale] || BACKUP_COPY.ar;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [itemCount, setItemCount] = useState<number>(() => countLocalBackupableItems());
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pendingPayload, setPendingPayload] = useState<OfflineBackupPayload | null>(null);

  const handleExport = () => {
    setErrorMessage(null);
    const res = downloadOfflineBackupFile();
    setItemCount(countLocalBackupableItems());
    setStatusMessage(copy.exportedToast(res.itemCount));
    window.setTimeout(() => setStatusMessage(null), 3500);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const text = await file.text();
      const result = parseAndValidateBackupJson(text);
      if (!result.ok || !result.payload) {
        setPendingPayload(null);
        setErrorMessage(
          result.errorCode === 'empty_backup' ? copy.errorEmpty : copy.errorInvalid
        );
        return;
      }
      setPendingPayload(result.payload);
    } catch {
      setPendingPayload(null);
      setErrorMessage(copy.errorInvalid);
    }
  };

  const handleConfirmRestore = () => {
    if (!pendingPayload) return;
    const restoredCount = applyOfflineBackupPayload(pendingPayload);
    const restoredLocale = pendingPayload.data['zahed_locale_v1'] as AppLocale | undefined;
    if (restoredLocale && restoredLocale !== locale) {
      setLocale(restoredLocale);
    }
    setPendingPayload(null);
    setItemCount(countLocalBackupableItems());
    setStatusMessage(copy.restoredToast(restoredCount));
    window.setTimeout(() => setStatusMessage(null), 4000);
  };

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
            <FileJson className="w-4 h-4" />
            <span>{copy.badge}</span>
          </div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {copy.title}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        <span className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
          {copy.itemsReady(itemCount)}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleExport}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer hover:opacity-95"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>{copy.exportBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <Upload className="w-4 h-4 shrink-0 text-[var(--accent-secondary)]" />
          <span>{copy.importBtn}</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFileChange}
          className="sr-only"
          aria-label={copy.importBtn}
        />
      </div>

      {/* Validation Preview Before Overwriting */}
      {pendingPayload && (
        <div className="rounded-xl border border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/10 p-4 space-y-3">
          <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] tabular-nums">
            {copy.previewHeading(
              pendingPayload.itemCount,
              pendingPayload.exportedAt.slice(0, 10)
            )}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleConfirmRestore}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{copy.confirmRestoreBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => setPendingPayload(null)}
              className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>{copy.cancelBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* Status / Error Feedback */}
      {statusMessage && (
        <div className="rounded-xl border border-emerald-500/50 bg-emerald-600 text-white px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300 px-4 py-2.5 text-xs sm:text-sm font-semibold">
          {errorMessage}
        </div>
      )}

      <div className="pt-2 border-t border-[var(--border-hairline)] inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
        <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
        <span>{copy.privacyHint}</span>
      </div>
    </section>
  );
};
