import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Bookmark,
  CalendarClock,
  Check,
  Cloud,
  CloudUpload,
  Edit3,
  Globe,
  Info,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { ENCYCLOPEDIAS, ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import { LOCALE_MAP, SUPPORTED_LOCALES, type AppLocale } from '../i18n/languages';
import { EncyclopediaIcon } from '../components/EncyclopediaIcon';
import { DailyWorshipSummary } from '../components/library/DailyWorshipSummary';
import { FiveHabitsTrackerPanel } from '../components/library/FiveHabitsTrackerPanel';
import { MonthlyHarvestCardPanel } from '../components/library/MonthlyHarvestCardPanel';
import { WeeklyHarvestPanel } from '../components/library/WeeklyHarvestPanel';
import { TadabburJournalPanel } from '../components/library/TadabburJournalPanel';
import { OfflineBackupPanel } from '../components/library/OfflineBackupPanel';

export const MyLibraryPage: React.FC = () => {
  const {
    lang,
    locale,
    setLocale,
    theme,
    setTheme,
    readingScale,
    setReadingScale,
    t,
    navigate,
    bookmarks,
    isCloudSynced,
    pendingLocalMigrationCount,
    migrateLocalToCloud,
    toggleBookmark,
    clearBookmarks,
    reminders,
    addReminder,
    updateReminder,
    toggleReminderCompleted,
    deleteReminder,
  } = useApp();
  const { user } = useAuth();

  const isAr = lang === 'ar';
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  // Library clear & migration states
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearedFeedback, setClearedFeedback] = useState(false);
  const [migrating, setMigrating] = useState(false);
  const [migrationResult, setMigrationResult] = useState<string | null>(null);

  // Personal Reminders form & filter states
  const [reminderFilter, setReminderFilter] = useState<'all' | 'upcoming' | 'completed'>('all');
  const [remTitle, setRemTitle] = useState('');
  const [remNotes, setRemNotes] = useState('');
  const [remDueAt, setRemDueAt] = useState('');
  const [remEncId, setRemEncId] = useState('');
  const [remSaving, setRemSaving] = useState(false);

  // Inline edit state for an existing reminder
  const [editingRemId, setEditingRemId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editDueAt, setEditDueAt] = useState('');
  const [editEncId, setEditEncId] = useState('');

  const savedEncyclopedias = useMemo(
    () =>
      bookmarks
        .filter((b) => b.type === 'encyclopedia')
        .map((b) => ({ bookmark: b, enc: ENCYCLOPEDIA_MAP[b.encyclopediaId] }))
        .filter((item) => Boolean(item.enc)),
    [bookmarks]
  );

  const savedBranches = useMemo(
    () =>
      bookmarks
        .filter((b) => b.type === 'branch' && b.branchId)
        .map((b) => {
          const enc = ENCYCLOPEDIA_MAP[b.encyclopediaId];
          const branch = enc?.branches.find((br) => br.id === b.branchId);
          return { bookmark: b, enc, branch };
        })
        .filter((item) => Boolean(item.enc && item.branch)),
    [bookmarks]
  );

  const filteredReminders = useMemo(() => {
    if (reminderFilter === 'upcoming') return reminders.filter((r) => !r.completed);
    if (reminderFilter === 'completed') return reminders.filter((r) => r.completed);
    return reminders;
  }, [reminders, reminderFilter]);

  const handleConfirmClear = async () => {
    await clearBookmarks();
    setConfirmClear(false);
    setClearedFeedback(true);
    setTimeout(() => setClearedFeedback(false), 3500);
  };

  const handleMigrate = async () => {
    setMigrating(true);
    setMigrationResult(null);
    try {
      const count = await migrateLocalToCloud();
      setMigrationResult(
        isAr
          ? `تم نقل ${count} عنصر من محفوظات الزائر إلى حسابك السحابي بنجاح.`
          : `Successfully synced ${count} local item(s) to your cloud account.`
      );
    } finally {
      setMigrating(false);
    }
  };

  const handleCreateReminder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!remTitle.trim()) return;
    setRemSaving(true);
    try {
      await addReminder({
        title: remTitle,
        notes: remNotes,
        dueAt: remDueAt,
        encyclopediaId: remEncId,
      });
      setRemTitle('');
      setRemNotes('');
      setRemDueAt('');
      setRemEncId('');
    } finally {
      setRemSaving(false);
    }
  };

  const startEditReminder = (id: string) => {
    const target = reminders.find((r) => r.id === id);
    if (!target) return;
    setEditingRemId(id);
    setEditTitle(target.title);
    setEditNotes(target.notes || '');
    setEditDueAt(target.dueAt || '');
    setEditEncId(target.encyclopediaId || '');
  };

  const handleSaveEditReminder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRemId || !editTitle.trim()) return;
    await updateReminder(editingRemId, {
      title: editTitle,
      notes: editNotes,
      dueAt: editDueAt,
      encyclopediaId: editEncId,
    });
    setEditingRemId(null);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      {/* Header */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-secondary)]">
            <Bookmark className="w-4 h-4" />
            <span>{t.groups.tools.title}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
            <Cloud className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
            <span>
              {isCloudSynced
                ? isAr
                  ? 'متصل بحسابك السحابي (Firestore)'
                  : 'Synced to your cloud account (Firestore)'
                : isAr
                  ? 'محفوظ محلياً كزائر'
                  : 'Saved locally as guest'}
            </span>
          </div>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
          {t.myLibrary.title}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
          {t.myLibrary.subtitle}
        </p>
      </section>

      {/* Unified Daily Worship & Achievements Dashboard */}
      <DailyWorshipSummary />

      {/* Proposal #3: Five Daily Worship Habits Tracker */}
      <FiveHabitsTrackerPanel />

      {/* Shareable Monthly Faith Harvest Card */}
      <MonthlyHarvestCardPanel />

      {/* Weekly Achievement Statistics & Harvest Card */}
      <WeeklyHarvestPanel />

      {/* Personal Tadabbur & Reflection Journal */}
      <TadabburJournalPanel />

      {/* Single-File Offline Backup & Restore */}
      <OfflineBackupPanel />

      {/* Cloud Sync / Guest Storage Status Banner */}
      {!isCloudSynced ? (
        <section className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)]/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info
              className="w-5 h-5 text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                {user
                  ? isAr
                    ? 'يرجى تأكيد بريدك الإلكتروني لتفعيل المزامنة السحابية'
                    : 'Verify your email to enable cloud sync'
                  : isAr
                    ? 'محفوظاتك وتذكيراتك محفوظة حالياً على هذا الجهاز فقط'
                    : 'Your library & reminders are currently saved on this device only'}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {isAr
                  ? 'سجّل الدخول بحسابك لتنتقل مكتبتك وتذكيراتك تلقائياً إلى السحابة وتصل إليها من أي جهاز، مع بقاء بيانات الزائر محلياً دون فقدان.'
                  : 'Sign in to sync your bookmarks and personal reminders securely across devices while keeping guest data intact.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate({ view: 'account' })}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
          >
            {user
              ? isAr
                ? 'فتح حسابي'
                : 'Open Account'
              : isAr
                ? 'تسجيل الدخول / حساب جديد'
                : 'Sign In / Sign Up'}
          </button>
        </section>
      ) : pendingLocalMigrationCount > 0 ? (
        <section className="rounded-xl border border-[var(--accent-gold)] bg-[var(--bg-surface-subtle)]/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CloudUpload className="w-5 h-5 text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                {isAr
                  ? `لديك ${pendingLocalMigrationCount} عنصر محفوظ محلياً قبل تسجيل الدخول`
                  : `You have ${pendingLocalMigrationCount} local item(s) saved before signing in`}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {isAr
                  ? 'يمكنك نقلها الآن بنقرة واحدة إلى حسابك السحابي.'
                  : 'Sync them to your cloud account with one click.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={migrating}
            onClick={handleMigrate}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            {migrating
              ? isAr
                ? 'جاري النقل...'
                : 'Syncing...'
              : isAr
                ? 'نقل إلى حسابي السحابي'
                : 'Sync to Cloud'}
          </button>
        </section>
      ) : null}

      {migrationResult && (
        <div
          role="status"
          className="rounded-xl border border-[var(--status-approved)]/40 bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--status-approved)]"
        >
          {migrationResult}
        </div>
      )}

      {clearedFeedback && (
        <div
          role="status"
          className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--status-approved)]"
        >
          {t.myLibrary.dataClearedMessage}
        </div>
      )}

      {/* =====================================================================
          PERSONAL REMINDERS & TASKS (PHASE 2 FULL CRUD)
          ===================================================================== */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1">
            <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Bell className="w-5 h-5 text-[var(--accent-secondary)]" />
              <span>{isAr ? 'التذكيرات والمهام الشخصية' : 'Personal Reminders & Tasks'}</span>
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              {isAr
                ? 'نظّم وردك اليومي ومواعيد القراءة والتدبّر مع تاريخ ووقت تنبيه واضح.'
                : 'Track your reading goals, reflections, and scheduled study reminders.'}
            </p>
          </div>

          <div
            role="tablist"
            className="inline-flex items-center gap-1 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] self-start"
          >
            {(
              [
                { id: 'all', label: isAr ? 'الكل' : 'All' },
                { id: 'upcoming', label: isAr ? 'القادمة' : 'Upcoming' },
                { id: 'completed', label: isAr ? 'المكتملة' : 'Completed' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={reminderFilter === tab.id}
                onClick={() => setReminderFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  reminderFilter === tab.id
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Add Reminder Form */}
        <form
          onSubmit={handleCreateReminder}
          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label
                htmlFor="rem-title"
                className="block text-xs font-semibold text-[var(--text-secondary)]"
              >
                {isAr ? 'عنوان التذكير أو المهمة *' : 'Reminder or task title *'}
              </label>
              <input
                id="rem-title"
                type="text"
                required
                maxLength={160}
                value={remTitle}
                onChange={(e) => setRemTitle(e.target.value)}
                placeholder={
                  isAr
                    ? 'مثال: قراءة سورة الكهف أو مراجعة قسم القوامة'
                    : 'e.g., Friday Surah Al-Kahf reading or study notes'
                }
                className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="rem-due"
                className="block text-xs font-semibold text-[var(--text-secondary)]"
              >
                {isAr ? 'تاريخ ووقت التنبيه (اختياري)' : 'Reminder date & time (optional)'}
              </label>
              <input
                id="rem-due"
                type="datetime-local"
                value={remDueAt}
                onChange={(e) => setRemDueAt(e.target.value)}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label
                htmlFor="rem-notes"
                className="block text-xs font-semibold text-[var(--text-secondary)]"
              >
                {isAr ? 'ملاحظات إضافية (اختياري)' : 'Notes (optional)'}
              </label>
              <input
                id="rem-notes"
                type="text"
                maxLength={600}
                value={remNotes}
                onChange={(e) => setRemNotes(e.target.value)}
                placeholder={isAr ? 'تفاصيل مختصرة تساعدك...' : 'Short note or page reference...'}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="rem-enc"
                className="block text-xs font-semibold text-[var(--text-secondary)]"
              >
                {isAr ? 'ربط بموسوعة (اختياري)' : 'Link to encyclopedia (optional)'}
              </label>
              <select
                id="rem-enc"
                value={remEncId}
                onChange={(e) => setRemEncId(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
              >
                <option value="">{isAr ? 'بدون ربط محدد' : 'No specific encyclopedia'}</option>
                {ENCYCLOPEDIAS.map((enc) => (
                  <option key={enc.id} value={enc.id}>
                    {enc.title[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={remSaving || !remTitle.trim()}
              className="min-h-[42px] px-5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:bg-[var(--zahed-petrol-hover)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
              <span>{isAr ? 'إضافة التذكير' : 'Add Reminder'}</span>
            </button>
          </div>
        </form>

        {/* Reminders List */}
        {filteredReminders.length === 0 ? (
          <p className="text-sm text-[var(--text-secondary)] py-2">
            {isAr
              ? 'لا توجد تذكيرات في هذا القسم بعد. أضف أول تذكير أو مهمة قراءة من النموذج أعلاه.'
              : 'No reminders in this view yet. Add your first study reminder above.'}
          </p>
        ) : (
          <div className="space-y-3">
            {filteredReminders.map((rem) => {
              const linkedEnc = rem.encyclopediaId ? ENCYCLOPEDIA_MAP[rem.encyclopediaId] : null;
              const isEditing = editingRemId === rem.id;

              if (isEditing) {
                return (
                  <form
                    key={rem.id}
                    onSubmit={handleSaveEditReminder}
                    className="p-4 rounded-xl border border-[var(--accent-gold)] bg-[var(--bg-canvas)] space-y-3"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        maxLength={160}
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                      />
                      <input
                        type="datetime-local"
                        value={editDueAt}
                        onChange={(e) => setEditDueAt(e.target.value)}
                        className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        maxLength={600}
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        placeholder={isAr ? 'ملاحظات...' : 'Notes...'}
                        className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                      />
                      <select
                        value={editEncId}
                        onChange={(e) => setEditEncId(e.target.value)}
                        className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                      >
                        <option value="">{isAr ? 'بدون ربط محدد' : 'No encyclopedia link'}</option>
                        {ENCYCLOPEDIAS.map((enc) => (
                          <option key={enc.id} value={enc.id}>
                            {enc.title[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-center gap-2 justify-end">
                      <button
                        type="button"
                        onClick={() => setEditingRemId(null)}
                        className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>{t.myLibrary.cancel}</span>
                      </button>
                      <button
                        type="submit"
                        className="min-h-[36px] px-4 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold cursor-pointer"
                      >
                        {isAr ? 'حفظ التعديل' : 'Save'}
                      </button>
                    </div>
                  </form>
                );
              }

              return (
                <div
                  key={rem.id}
                  className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => toggleReminderCompleted(rem.id)}
                      aria-label={
                        rem.completed
                          ? isAr
                            ? 'تعيين كغير مكتمل'
                            : 'Mark as incomplete'
                          : isAr
                            ? 'تعيين كمكتمل'
                            : 'Mark as completed'
                      }
                      className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        rem.completed
                          ? 'bg-[var(--accent-secondary)] border-[var(--accent-secondary)] text-white'
                          : 'border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)]'
                      }`}
                    >
                      {rem.completed && <Check className="w-3.5 h-3.5" />}
                    </button>

                    <div className="min-w-0 space-y-1">
                      <h3
                        className={`text-sm sm:text-base font-bold ${
                          rem.completed
                            ? 'line-through text-[var(--text-muted)]'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {rem.title}
                      </h3>
                      {rem.notes && (
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                          {rem.notes}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                        {rem.dueAt && (
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <CalendarClock className="w-3.5 h-3.5 text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)]" />
                            <span>
                              {new Date(rem.dueAt).toLocaleString(
                                isAr ? 'ar-EG' : 'en-US',
                                { dateStyle: 'medium', timeStyle: 'short' }
                              )}
                            </span>
                          </span>
                        )}
                        {linkedEnc && (
                          <>
                            {rem.dueAt && <span aria-hidden="true">·</span>}
                            <button
                              type="button"
                              onClick={() =>
                                navigate({ view: 'encyclopedia', slug: linkedEnc.id })
                              }
                              className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
                            >
                              {linkedEnc.shortTitle[lang]}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0 self-end sm:self-start">
                    <button
                      type="button"
                      onClick={() => startEditReminder(rem.id)}
                      aria-label={isAr ? 'تعديل التذكير' : 'Edit reminder'}
                      className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)] cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteReminder(rem.id)}
                      aria-label={isAr ? 'حذف التذكير' : 'Delete reminder'}
                      className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--status-alert)] hover:bg-[var(--bg-surface-subtle)] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Saved Encyclopedias */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
            {t.myLibrary.savedEncyclopediasTitle}
          </h2>
          <span className="text-xs text-[var(--text-muted)] tabular-nums">
            {savedEncyclopedias.length}
          </span>
        </div>

        {savedEncyclopedias.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-3">
            <p className="text-sm text-[var(--text-secondary)]">
              {t.myLibrary.emptyEncyclopedias}
            </p>
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
            >
              <span>{t.myLibrary.browseEncyclopedias}</span>
              <DirArrow className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedEncyclopedias.map(({ enc }) => (
              <div
                key={enc.id}
                className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[var(--accent-secondary)]">
                    <EncyclopediaIcon iconKey={enc.iconKey} className="w-4 h-4" />
                    <span>{t.groups[enc.group].title}</span>
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                    {enc.title[lang]}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] line-clamp-2">
                    {enc.subtitle[lang]}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--border-hairline)] text-xs">
                  <button
                    type="button"
                    onClick={() => navigate({ view: 'encyclopedia', slug: enc.id })}
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
                  >
                    <span>{t.search.openPage}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(enc.id)}
                    className="text-[var(--text-muted)] hover:text-[var(--status-alert)] cursor-pointer"
                  >
                    {t.myLibrary.removeBookmark}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Saved Branches */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
            {t.myLibrary.savedBranchesTitle}
          </h2>
          <span className="text-xs text-[var(--text-muted)] tabular-nums">
            {savedBranches.length}
          </span>
        </div>

        {savedBranches.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <p className="text-sm text-[var(--text-secondary)]">
              {t.myLibrary.emptyBranches}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {savedBranches.map(({ bookmark, enc, branch }) => (
              <div
                key={bookmark.id}
                className="p-4 sm:p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="text-xs text-[var(--text-muted)]">
                    {enc.title[lang]}
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                    {branch!.title[lang]}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {branch!.summary[lang]}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      navigate({
                        view: 'encyclopedia',
                        slug: enc.id,
                        branchId: branch!.id,
                      })
                    }
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
                  >
                    <span>{t.search.openPage}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(enc.id, branch!.id)}
                    className="text-[var(--text-muted)] hover:text-[var(--status-alert)] cursor-pointer"
                  >
                    {t.myLibrary.removeBookmark}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Reading & Privacy Settings */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
            {t.myLibrary.readingPreferencesTitle}
          </h2>

          {/* Font Scale & Senior Easy Reading Mode */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[var(--text-muted)]">
              {t.myLibrary.fontSizeLabel}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setReadingScale('normal')}
                className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  readingScale === 'normal'
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                }`}
              >
                {t.myLibrary.fontNormal}
              </button>
              <button
                type="button"
                onClick={() => setReadingScale('large')}
                className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  readingScale === 'large'
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                }`}
              >
                {t.myLibrary.fontLarge}
              </button>
              <button
                type="button"
                onClick={() => setReadingScale('senior')}
                className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  readingScale === 'senior'
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                }`}
              >
                {isAr ? 'مريح لكبار السن (تباين عالٍ)' : 'Senior Mode (High Contrast)'}
              </button>
            </div>
          </div>

          {/* Theme */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[var(--text-muted)]">
              {t.myLibrary.themeLabel}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  theme === 'light'
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                }`}
              >
                {t.nav.lightMode}
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                }`}
              >
                {t.nav.darkMode}
              </button>
            </div>
          </div>

          {/* Language (All 8 Certified Languages) */}
          <div className="space-y-2">
            <label
              htmlFor="zahed-library-locale-select"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]"
            >
              <Globe className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
              <span>{t.myLibrary.languageLabel}</span>
            </label>
            <select
              id="zahed-library-locale-select"
              value={locale}
              onChange={(e) => setLocale(e.target.value as AppLocale)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              {SUPPORTED_LOCALES.map((loc) => (
                <option key={loc.code} value={loc.code}>
                  {loc.flag} {loc.nativeName} — {loc.arabicName} ({loc.dir.toUpperCase()})
                </option>
              ))}
            </select>
            <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
              {isAr
                ? LOCALE_MAP[locale].quranTranslatorAr
                : LOCALE_MAP[locale].quranTranslatorNative}
            </p>
          </div>
        </div>

        {/* Privacy Controls */}
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              {t.myLibrary.privacyTitle}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {isCloudSynced
                ? isAr
                  ? 'بيانات مكتبتك وتذكيراتك محفوظة بشكل خاص داخل حسابك ولا يطلع عليها أي عضو آخر. يمكنك مسح العلامات المرجعية في أي لحظة.'
                  : 'Your library and reminders are stored privately under your verified account. You can clear saved bookmarks at any time.'
                : t.myLibrary.privacyBody}
            </p>
          </div>

          <div className="pt-4 border-t border-[var(--border-hairline)]">
            {!confirmClear ? (
              <button
                type="button"
                disabled={bookmarks.length === 0}
                onClick={() => setConfirmClear(true)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-strong)] text-xs sm:text-sm font-semibold text-[var(--status-alert)] hover:bg-[var(--bg-surface-subtle)] disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>{t.myLibrary.clearLocalData}</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleConfirmClear}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--status-alert)] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  {t.myLibrary.confirmClearData}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-strong)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
                >
                  {t.myLibrary.cancel}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
