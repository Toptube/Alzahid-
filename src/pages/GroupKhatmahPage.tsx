import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Heart,
  Link2,
  Loader2,
  MessageCircle,
  Plus,
  RotateCcw,
  Share2,
  UserCheck,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { buildAbsoluteShareUrl } from '../lib/cleanRoutes';
import {
  createGroupKhatmah,
  JUZ_START_LIST,
  loadRecentKhatmahs,
  loadSavedReaderName,
  sanitizeKhatmahCode,
  saveReaderName,
  subscribeGroupKhatmah,
  updateJuzClaimInKhatmah,
  type GroupKhatmahRecord,
  type RecentKhatmahSummary,
} from '../lib/groupKhatmahService';
import {
  copyPlainText,
  openQuickShareSheet,
} from '../components/common/QuickShareControls';
import { ShareDirectLinkButton } from '../components/common/ShareDirectLinkButton';

const QUICK_DEDICATIONS_AR = [
  'صدقة جارية عن روح والديّ وجميع موتى المسلمين',
  'ختمة أسرتنا المباركة — اللهم اجمعنا على كتابك الكريم',
  'ختمة بنية الشفاء وتفريج الكرب والبركة في الرزق',
  'ختمة أسبوعية بين الأهل والأصدقاء على نية الخير',
];

interface GroupKhatmahPageProps {
  code?: string;
}

export const GroupKhatmahPage: React.FC<GroupKhatmahPageProps> = ({ code }) => {
  const { lang, navigate } = useApp();
  const { profile, user } = useAuth();
  const isAr = lang === 'ar';
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  // Create Form State (Hub View)
  const [titleInput, setTitleInput] = useState('');
  const [dedicationInput, setDedicationInput] = useState('');
  const [creatorInput, setCreatorInput] = useState(
    () => loadSavedReaderName() || profile?.displayName || user?.displayName || ''
  );
  const [targetDays, setTargetDays] = useState<number>(7);
  const [creating, setCreating] = useState(false);
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [recentList, setRecentList] = useState<RecentKhatmahSummary[]>(() =>
    loadRecentKhatmahs()
  );

  // Active Khatmah Room State
  const [khatmah, setKhatmah] = useState<GroupKhatmahRecord | null>(null);
  const [loadingRoom, setLoadingRoom] = useState(Boolean(code));
  const [roomError, setRoomError] = useState<string | null>(null);
  const [readerName, setReaderName] = useState(
    () => loadSavedReaderName() || profile?.displayName || user?.displayName || ''
  );
  const [busyJuz, setBusyJuz] = useState<number | null>(null);
  const [filterMode, setFilterMode] = useState<'all' | 'available' | 'reserved' | 'completed'>(
    'all'
  );
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [nameWarning, setNameWarning] = useState(false);

  useEffect(() => {
    if (!code) {
      setKhatmah(null);
      setLoadingRoom(false);
      setRoomError(null);
      setRecentList(loadRecentKhatmahs());
      return;
    }

    setLoadingRoom(true);
    setRoomError(null);
    const unsub = subscribeGroupKhatmah(code, (record, err) => {
      setKhatmah(record);
      setLoadingRoom(false);
      setRoomError(err || null);
      setRecentList(loadRecentKhatmahs());
    });
    return () => unsub();
  }, [code]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (creating) return;
    setCreating(true);
    try {
      const cleanCreator = creatorInput.trim() || (isAr ? 'مؤسس الختمة' : 'Khatmah Host');
      saveReaderName(cleanCreator);
      setReaderName(cleanCreator);
      const created = await createGroupKhatmah({
        title: titleInput.trim() || (isAr ? 'ختمة القرآن الكريم الجماعية' : 'Group Quran Khatmah'),
        dedication: dedicationInput.trim(),
        creatorName: cleanCreator,
        targetDays,
      });
      navigate({ view: 'group_khatmah', code: created.code });
    } finally {
      setCreating(false);
    }
  };

  const handleJoinByCode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeKhatmahCode(joinCodeInput);
    if (cleaned.length >= 6) {
      navigate({ view: 'group_khatmah', code: cleaned });
    }
  };

  const stats = useMemo(() => {
    if (!khatmah) return { completed: 0, reserved: 0, available: 30, pct: 0 };
    let completed = 0;
    let reserved = 0;
    for (let j = 1; j <= 30; j += 1) {
      const entry = khatmah.juzClaims[String(j)];
      if (entry?.status === 'completed') completed += 1;
      else if (entry?.status === 'reserved') reserved += 1;
    }
    return {
      completed,
      reserved,
      available: 30 - completed - reserved,
      pct: Math.round((completed / 30) * 100),
    };
  }, [khatmah]);

  const filteredJuzList = useMemo(() => {
    return JUZ_START_LIST.filter((meta) => {
      const claim = khatmah?.juzClaims[String(meta.juz)];
      if (filterMode === 'available') return !claim;
      if (filterMode === 'reserved') return claim?.status === 'reserved';
      if (filterMode === 'completed') return claim?.status === 'completed';
      return true;
    });
  }, [khatmah, filterMode]);

  const handleJuzAction = async (
    juz: number,
    type: 'claim' | 'complete' | 'release'
  ) => {
    if (!khatmah || busyJuz !== null) return;
    if (type === 'claim') {
      const trimmedName = readerName.trim();
      if (!trimmedName) {
        setNameWarning(true);
        return;
      }
      setNameWarning(false);
      saveReaderName(trimmedName);
      setBusyJuz(juz);
      try {
        const next = await updateJuzClaimInKhatmah(khatmah, juz, {
          type: 'claim',
          readerName: trimmedName,
        });
        setKhatmah(next);
      } finally {
        setBusyJuz(null);
      }
      return;
    }
    setBusyJuz(juz);
    try {
      const next = await updateJuzClaimInKhatmah(khatmah, juz, { type });
      setKhatmah(next);
    } finally {
      setBusyJuz(null);
    }
  };

  const openJuzInMushaf = (surah: number, ayah: number) => {
    try {
      sessionStorage.setItem(
        'zahed_quran_jump_target',
        JSON.stringify({ surah, ayah, launchMode: 'read_only' })
      );
    } catch {
      // ignore
    }
    navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
  };

  const shareUrl = khatmah
    ? buildAbsoluteShareUrl({ view: 'group_khatmah', code: khatmah.code })
    : buildAbsoluteShareUrl({ view: 'group_khatmah' });

  const inviteText = khatmah
    ? isAr
      ? `📖 شارك معنا في: ${khatmah.title}\n${
          khatmah.dedication ? `🤍 الإهداء / النية: ${khatmah.dedication}\n` : ''
        }✅ المكتمل حتى الآن: ${stats.completed} من ٣٠ جزءاً (المتبقي المتاح: ${stats.available} جزء)\n\n👇 افتح الرابط واحجز جزءك بضغطة واحدة (يُحدَّث لحظياً للجميع):\n${shareUrl}`
      : `📖 Join our Group Quran Khatmah: ${khatmah.title}\nCompleted: ${stats.completed}/30 Juz (${stats.available} available)\n\nTap to claim your Juz:\n${shareUrl}`
    : '';

  const handleCopyInvite = async () => {
    const ok = await copyPlainText(inviteText);
    if (ok) {
      setCopiedInvite(true);
      window.setTimeout(() => setCopiedInvite(false), 2200);
    }
  };

  // =========================================================================
  // HUB VIEW: CREATE NEW GROUP KHATMAH OR JOIN BY LINK/CODE
  // =========================================================================
  if (!code) {
    return (
      <div className="max-w-5xl mx-auto space-y-6 pb-10">
        {/* Compact Emerald Header Strip */}
        <section className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' })}
              aria-label={isAr ? 'القرآن الكريم' : 'Holy Quran'}
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              <BackArrow className="w-3.5 h-3.5" />
            </button>
            <div className="w-7 h-7 rounded-lg bg-[var(--zahed-gold)]/15 border border-[var(--zahed-gold)]/30 text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <h1 className="font-editorial text-sm sm:text-base font-bold leading-tight break-words leading-snug">
              {isAr ? 'الختمة الجماعية للقرآن الكريم بالرابط' : 'Live Group Quran Khatmah'}
            </h1>
          </div>

          <ShareDirectLinkButton
            route={{ view: 'group_khatmah' }}
            title={isAr ? 'الختمة الجماعية بالرابط — الزاهد' : 'Group Quran Khatmah — Al-Zahid'}
            description={
              isAr
                ? 'أنشئ ختمة جماعية لأسرتك أو أصدقائك أو صدقة جارية وشارك الرابط ليحجز كل شخص جزءاً بضغطة واحدة.'
                : 'Create a 30-Juz Group Khatmah and share its live link with family and friends.'
            }
            variant="onDark"
          />
        </section>

        {/* Intro & Value Proposition */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-2">
          <p className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
            {isAr ? 'تحديث لحظي ومجاني بدون الحاجة لتسجيل دخول' : 'Real-Time Sync · No Sign-in Needed'}
          </p>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {isAr
              ? 'اجمع أهلك وأصدقاءك على ختم كتاب الله برابط واحد'
              : 'Unite Family & Friends to Complete the Quran Together'}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            {isAr
              ? 'أنشئ ختمة جديدة (لأسرتك أو لأصدقائك أو صدقة جارية عن روح غالٍ) واحصل فوراً على رابط مباشر تشاركه على واتساب أو فيسبوك؛ وكل من يفتح الرابط يحجز جزءه باسمه ويدخل مباشرة للمصحف ليقرأه وتظهر النسبة حية أمام الجميع.'
              : 'Create a shared 30-Juz Khatmah with an optional dedication, share the link on WhatsApp or Facebook, and watch each Juz get reserved and completed live.'}
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Create Form */}
          <form
            onSubmit={(e) => void handleCreate(e)}
            className="lg:col-span-7 rounded-2xl border border-[var(--accent-gold-line)]/70 bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4 shadow-sm"
          >
            <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] pb-3">
              <Plus className="w-5 h-5 text-[var(--zahed-gold)]" />
              <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                {isAr ? 'إنشاء ختمة جماعية جديدة' : 'Create a New Group Khatmah'}
              </h3>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="khatmah-title"
                className="block text-xs font-bold text-[var(--text-secondary)]"
              >
                {isAr ? 'اسم الختمة *' : 'Khatmah Title *'}
              </label>
              <input
                id="khatmah-title"
                type="text"
                required
                maxLength={140}
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder={isAr ? 'مثال: ختمة عائلة الزاهد الأسبوعية' : 'e.g. Our Family Weekly Khatmah'}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--zahed-gold)]"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="khatmah-dedication"
                className="block text-xs font-bold text-[var(--text-secondary)]"
              >
                {isAr ? 'النية أو الإهداء (اختياري)' : 'Dedication / Intention (optional)'}
              </label>
              <textarea
                id="khatmah-dedication"
                rows={2}
                maxLength={320}
                value={dedicationInput}
                onChange={(e) => setDedicationInput(e.target.value)}
                placeholder={
                  isAr
                    ? 'مثال: صدقة جارية على روح والدي رحمه الله، أو بنية تفريج الكرب والشفاء'
                    : 'Optional dedication or prayer note...'
                }
                className="w-full p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--zahed-gold)] resize-none"
              />
              {isAr && (
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_DEDICATIONS_AR.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDedicationInput(preset)}
                      className="text-[11px] px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="khatmah-creator"
                  className="block text-xs font-bold text-[var(--text-secondary)]"
                >
                  {isAr ? 'اسمك (منشئ الختمة) *' : 'Your Name *'}
                </label>
                <input
                  id="khatmah-creator"
                  type="text"
                  required
                  maxLength={80}
                  value={creatorInput}
                  onChange={(e) => setCreatorInput(e.target.value)}
                  placeholder={isAr ? 'مثال: أحمد محمد' : 'Your name'}
                  className="w-full min-h-[42px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--zahed-gold)]"
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-bold text-[var(--text-secondary)]">
                  {isAr ? 'المدة المقترحة للختم' : 'Target Duration'}
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {[3, 7, 15, 30].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setTargetDays(d)}
                      className={`min-h-[42px] rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                        targetDays === d
                          ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {d} {isAr ? 'أيام' : 'd'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={creating}
              className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-60 cursor-pointer shadow-sm"
            >
              {creating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Users className="w-4 h-4" />
              )}
              <span>
                {creating
                  ? isAr
                    ? 'جاري إنشاء رابط الختمة...'
                    : 'Creating live Khatmah...'
                  : isAr
                    ? 'إنشاء الختمة وتوليد رابط المشاركة'
                    : 'Create Khatmah & Get Share Link'}
              </span>
            </button>
          </form>

          {/* Right Column: Join Existing + Recent Khatmahs */}
          <div className="lg:col-span-5 space-y-5">
            <form
              onSubmit={handleJoinByCode}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3"
            >
              <div className="flex items-center gap-2">
                <Link2 className="w-4 h-4 text-[var(--zahed-gold)]" />
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  {isAr ? 'لديك رابط أو كود ختمة؟' : 'Have a Khatmah Link or Code?'}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  dir="ltr"
                  value={joinCodeInput}
                  onChange={(e) => setJoinCodeInput(e.target.value)}
                  placeholder="kh_xxxxxxxx"
                  className="flex-1 min-w-0 min-h-[42px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-mono text-[var(--text-primary)] focus:outline-none focus:border-[var(--zahed-gold)]"
                />
                <button
                  type="submit"
                  className="min-h-[42px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer shrink-0"
                >
                  {isAr ? 'دخول' : 'Join'}
                </button>
              </div>
            </form>

            {recentList.length > 0 && (
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  {isAr ? 'ختماتك الأخيرة' : 'Your Recent Khatmahs'}
                </h3>
                <div className="space-y-2">
                  {recentList.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => navigate({ view: 'group_khatmah', code: item.code })}
                      className="w-full text-start p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] transition-colors cursor-pointer flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] break-words leading-snug">
                          {item.title}
                        </p>
                        {item.dedication && (
                          <p className="text-[11px] text-[var(--text-muted)] break-words leading-snug mt-0.5">
                            {item.dedication}
                          </p>
                        )}
                      </div>
                      <span className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0 tabular-nums">
                        {item.completedCount}/30
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LIVE ROOM VIEW: /group-khatmah/:code
  // =========================================================================
  return (
    <div className="max-w-6xl mx-auto space-y-5 pb-12">
      {/* Compact Header Strip */}
      <section className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-3.5 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => navigate({ view: 'group_khatmah' })}
            aria-label={isAr ? 'كل الختمات' : 'All Khatmahs'}
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            <BackArrow className="w-3.5 h-3.5" />
          </button>
          <div className="w-7 h-7 rounded-lg bg-[var(--zahed-gold)]/15 border border-[var(--zahed-gold)]/30 text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
            <Users className="w-4 h-4" />
          </div>
          <h1 className="font-editorial text-sm sm:text-base font-bold leading-tight break-words leading-snug">
            {khatmah?.title || (isAr ? 'الختمة الجماعية' : 'Group Khatmah')}
          </h1>
        </div>

        <ShareDirectLinkButton
          route={{ view: 'group_khatmah', code }}
          title={khatmah ? `${khatmah.title} — الزاهد` : 'الختمة الجماعية — الزاهد'}
          description={khatmah?.dedication || (isAr ? 'شارك معنا في ختم كتاب الله الكريم وحجز جزءك الآن.' : 'Join our live Group Khatmah.')}
          variant="onDark"
        />
      </section>

      {loadingRoom ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-12 text-center space-y-3">
          <Loader2 className="w-7 h-7 animate-spin text-[var(--zahed-gold)] mx-auto" />
          <p className="text-sm font-semibold text-[var(--text-secondary)]">
            {isAr ? 'جاري فتح غرفة الختمة الجماعية...' : 'Loading live Group Khatmah...'}
          </p>
        </div>
      ) : !khatmah ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center space-y-4">
          <p className="text-base font-bold text-[var(--text-primary)]">
            {roomError === 'offline'
              ? isAr
                ? 'تعذّر الاتصال بالسحابة حالياً. تأكد من الإنترنت وأعد المحاولة.'
                : 'Unable to reach cloud right now.'
              : isAr
                ? 'لم يتم العثور على ختمة بهذا الكود.'
                : 'No Group Khatmah found for this code.'}
          </p>
          <button
            type="button"
            onClick={() => navigate({ view: 'group_khatmah' })}
            className="min-h-[42px] px-5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold cursor-pointer"
          >
            {isAr ? 'إنشاء ختمة جماعية جديدة' : 'Create a New Group Khatmah'}
          </button>
        </div>
      ) : (
        <>
          {/* Progress + Dedication + 1-Click Share Banner */}
          <section className="rounded-2xl border border-[var(--accent-gold-line)]/80 bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span>
                    {isAr ? `أنشأها: ${khatmah.creatorName}` : `Created by ${khatmah.creatorName}`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isAr ? `المدة المستهدفة: ${khatmah.targetDays} أيام` : `Goal: ${khatmah.targetDays} days`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span dir="ltr" className="font-mono text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {khatmah.code}
                  </span>
                </div>
                <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {khatmah.title}
                </h2>
                {khatmah.dedication && (
                  <div className="inline-flex items-start gap-2 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] px-3 py-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                    <Heart className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{khatmah.dedication}</span>
                  </div>
                )}
              </div>

              {/* Instant Share Buttons */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(inviteText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isAr ? 'دعوة عبر واتساب' : 'Invite on WhatsApp'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyInvite()}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    copiedInvite
                      ? 'border-emerald-500 bg-emerald-600 text-white'
                      : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[var(--text-primary)]'
                  }`}
                >
                  {copiedInvite ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>
                    {copiedInvite
                      ? isAr
                        ? 'تم نسخ الدعوة والرابط ✓'
                        : 'Invite Copied ✓'
                      : isAr
                        ? 'نسخ نص الدعوة والرابط'
                        : 'Copy Invite & Link'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openQuickShareSheet({
                      route: { view: 'group_khatmah', code: khatmah.code },
                      title: `${khatmah.title} — الزاهد`,
                      description: khatmah.dedication || inviteText,
                    })
                  }
                  className="min-h-[40px] px-3 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'فيسبوك / تضمين' : 'FB / Embed'}</span>
                </button>
              </div>
            </div>

            {/* Progress Bar & Counters */}
            <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {isAr ? `مكتمل: ${stats.completed} / ٣٠` : `Completed: ${stats.completed}/30`}
                  </span>
                  <span className="text-amber-700 dark:text-amber-400">
                    {isAr ? `قيد القراءة: ${stats.reserved}` : `Reserved: ${stats.reserved}`}
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {isAr ? `متاح للحجز: ${stats.available}` : `Available: ${stats.available}`}
                  </span>
                </div>
                <span className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                  {stats.pct}%
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] overflow-hidden flex">
                <div
                  className="h-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${(stats.completed / 30) * 100}%` }}
                />
                <div
                  className="h-full bg-amber-400 transition-all duration-300"
                  style={{ width: `${(stats.reserved / 30) * 100}%` }}
                />
              </div>
            </div>

            {stats.completed === 30 && (
              <div className="rounded-xl border border-emerald-500/50 bg-emerald-50 dark:bg-emerald-950/35 p-4 text-center space-y-1.5">
                <p className="font-editorial text-lg font-bold text-emerald-800 dark:text-emerald-200">
                  {isAr
                    ? 'الحمد لله الذي بنعمته تتم الصالحات — اكتملت الختمة المباركة (٣٠ / ٣٠ جزءاً)!'
                    : 'Alhamdulillah — All 30 Juz Completed!'}
                </p>
                <p className="text-xs sm:text-sm text-emerald-900/85 dark:text-emerald-200/85 leading-relaxed">
                  {isAr
                    ? 'اللهم ارحمنا بالقرآن واجعله لنا إماماً ونوراً وهدىً ورحمة، وتقبّل هذه الختمة المباركة واجعلها في ميزان حسنات كل من شارك فيها.'
                    : 'May Allah accept this blessed completion and reward every participant abundantly.'}
                </p>
              </div>
            )}
          </section>

          {/* Reader Name Bar + Filter Controls */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-1 max-w-md">
              <UserCheck className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
              <input
                type="text"
                maxLength={60}
                value={readerName}
                onChange={(e) => {
                  setReaderName(e.target.value);
                  setNameWarning(false);
                }}
                placeholder={
                  isAr
                    ? 'اكتب اسمك هنا أولاً لحجز أي جزء بضغطة واحدة...'
                    : 'Enter your name to claim any Juz in 1 click...'
                }
                className={`flex-1 min-w-0 min-h-[40px] px-3 rounded-xl border bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none ${
                  nameWarning
                    ? 'border-red-500 ring-2 ring-red-500/20'
                    : 'border-[var(--border-hairline)] focus:border-[var(--zahed-gold)]'
                }`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', labelAr: 'الكل (٣٠)', labelEn: 'All (30)' },
                  { id: 'available', labelAr: `المتاح (${stats.available})`, labelEn: `Open (${stats.available})` },
                  { id: 'reserved', labelAr: `محجوز (${stats.reserved})`, labelEn: `Reserved (${stats.reserved})` },
                  { id: 'completed', labelAr: `مكتمل (${stats.completed})`, labelEn: `Done (${stats.completed})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterMode(tab.id)}
                  className={`min-h-[34px] px-3 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
                    filterMode === tab.id
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                  }`}
                >
                  {isAr ? tab.labelAr : tab.labelEn}
                </button>
              ))}
            </div>
          </section>

          {nameWarning && (
            <p className="text-xs font-bold text-red-600 dark:text-red-400 px-1">
              {isAr
                ? 'من فضلك اكتب اسمك في الخانة أعلاه قبل حجز الجزء ليعرف باقي المشاركين من سيقرأه.'
                : 'Please enter your name above before claiming a Juz.'}
            </p>
          )}

          {/* 30-Juz Live Interactive Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredJuzList.map((meta) => {
              const claim = khatmah.juzClaims[String(meta.juz)];
              const isCompleted = claim?.status === 'completed';
              const isReserved = claim?.status === 'reserved';
              const isBusy = busyJuz === meta.juz;

              return (
                <article
                  key={meta.juz}
                  className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-colors ${
                    isCompleted
                      ? 'border-emerald-500/60 bg-emerald-50/50 dark:bg-emerald-950/20'
                      : isReserved
                        ? 'border-amber-500/60 bg-amber-50/45 dark:bg-amber-950/20'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-editorial text-base font-bold text-[var(--text-primary)]">
                        <span className="w-7 h-7 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center tabular-nums">
                          {meta.juz}
                        </span>
                        <span>{isAr ? meta.nameAr : `Juz ${meta.juz}`}</span>
                      </span>

                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                          isCompleted
                            ? 'bg-emerald-600 text-white'
                            : isReserved
                              ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                              : 'bg-[var(--bg-canvas)] text-[var(--text-muted)] border border-[var(--border-hairline)]'
                        }`}
                      >
                        {isCompleted
                          ? isAr
                            ? 'تمت القراءة ✓'
                            : 'Completed ✓'
                          : isReserved
                            ? isAr
                              ? 'محجوز'
                              : 'Reserved'
                            : isAr
                              ? 'متاح'
                              : 'Available'}
                      </span>
                    </div>

                    <p className="text-xs text-[var(--text-muted)]">
                      {isAr
                        ? `يبدأ من سورة ${meta.surahNameAr} · آية ${meta.ayah}`
                        : `Starts at Surah ${meta.surahNameAr} · Ayah ${meta.ayah}`}
                    </p>

                    {claim && (
                      <p className="text-xs font-bold text-[var(--text-primary)] pt-0.5">
                        {isAr ? `القارئ: ${claim.readerName}` : `Reader: ${claim.readerName}`}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--border-hairline)]/70">
                    {!claim ? (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleJuzAction(meta.juz, 'claim')}
                        className="flex-1 min-h-[36px] px-3 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer hover:opacity-95 disabled:opacity-50"
                      >
                        {isBusy ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <UserCheck className="w-3.5 h-3.5" />
                        )}
                        <span>{isAr ? 'احجز هذا الجزء' : 'Claim Juz'}</span>
                      </button>
                    ) : isReserved ? (
                      <>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleJuzAction(meta.juz, 'complete')}
                          className="flex-1 min-h-[36px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isAr ? 'أتممت القراءة ✓' : 'Mark Done ✓'}</span>
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleJuzAction(meta.juz, 'release')}
                          title={isAr ? 'إلغاء الحجز' : 'Release claim'}
                          className="min-h-[36px] px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-red-400 text-xs font-bold text-[var(--text-secondary)] inline-flex items-center justify-center cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleJuzAction(meta.juz, 'release')}
                        className="min-h-[36px] px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{isAr ? 'إعادة فتح' : 'Reopen'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openJuzInMushaf(meta.surah, meta.ayah)}
                      title={isAr ? 'افتح بداية هذا الجزء في المصحف الشريف' : 'Read this Juz in Mushaf'}
                      className="min-h-[36px] px-2.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{isAr ? 'المصحف' : 'Read'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        </>
      )}
    </div>
  );
};
