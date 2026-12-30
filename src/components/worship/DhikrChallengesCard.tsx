import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  Check,
  Crown,
  Edit3,
  ListChecks,
  Moon,
  MoonStar,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Star,
  Sun,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import {
  ISTIGHFAR_FORMULAS,
  SALAWAT_FORMULAS,
  type IstighfarFormulaOption,
  type SalawatFormulaOption,
} from '../../data/dailyTasbihWirdData';
import { formatDigits } from '../../lib/arabicDigits';
import {
  addDaysToIsoDate,
  createCustomDhikrChallenge,
  deleteDhikrChallenge,
  DHIKR_CHALLENGES_UPDATED_EVENT,
  FORMULA_UPDATED_EVENT,
  getChallengeBadges,
  getChallengeDailyPace,
  getChallengeEndDateIso,
  getChallengeRemainingCount,
  getChallengeRemainingDays,
  getChallengeTodayCount,
  getChallengeTodayRemaining,
  loadActiveIstighfarFormulaId,
  loadActiveSalawatFormulaId,
  loadDhikrChallenges,
  resetDhikrChallenge,
  saveActiveIstighfarFormulaId,
  saveActiveSalawatFormulaId,
  updateDhikrChallenge,
  type DhikrChallenge,
} from '../../lib/dhikrChallengeEngine';
import { scheduleUnifiedPrefsNativeSync } from '../../lib/unifiedPrefsMap';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';

const TARGET_PRESETS = [1_000, 10_000, 100_000, 1_000_000] as const;
const DURATION_PRESETS: Array<{ days: number; ar: string; en: string }> = [
  { days: 30, ar: '٣٠ يوم', en: '30 Days' },
  { days: 60, ar: '٦٠ يوم', en: '60 Days' },
  { days: 90, ar: '٩٠ يوم', en: '90 Days' },
  { days: 365, ar: 'سنة', en: '1 Year' },
];

const QUICK_DHIKR_SUGGESTIONS: Array<{ titleAr: string; phraseAr: string }> = [
  { titleAr: 'تحدي سبحان الله وبحمده', phraseAr: 'سبحان الله وبحمده' },
  { titleAr: 'تحدي لا حول ولا قوة إلا بالله', phraseAr: 'لا حول ولا قوة إلا بالله' },
  { titleAr: 'تحدي لا إله إلا الله', phraseAr: 'لا إله إلا الله' },
  { titleAr: 'تحدي الحمد لله', phraseAr: 'الحمد لله' },
];

function formatShortIsoDate(iso: string, isAr: boolean): string {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  return formatDigits(iso.replace(/-/g, '/'), isAr);
}

const BADGE_SEEN_KEY_PREFIX = 'zahed_challenge_badge_seen_';

export interface ChallengeBadgeRowProps {
  challengeId: string;
  count: number;
  isAr: boolean;
  isDark?: boolean;
  compact?: boolean;
  /** Set to false on Tasbih screen where the counter itself already shows remaining-to-star */
  showRemainingSubtitle?: boolean;
}

export const ChallengeBadgeRow: React.FC<ChallengeBadgeRowProps> = ({
  challengeId,
  count,
  isAr,
  compact = false,
  showRemainingSubtitle = true,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const safeCount = Math.max(0, Math.floor(Number.isFinite(count) ? count : 0));
  const badges = getChallengeBadges(safeCount);
  const starBadge = badges[0];
  const moonBadge = badges[1];
  const crownBadge = badges[2];
  const sunBadge = badges[3];

  const [starPulseIndex, setStarPulseIndex] = useState<number | null>(null);
  const [moonMergeActive, setMoonMergeActive] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const storageKey = `${BADGE_SEEN_KEY_PREFIX}${challengeId}`;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw === null) {
        window.localStorage.setItem(storageKey, String(safeCount));
        return;
      }
      const prevSeen = Math.max(0, Math.floor(Number(raw) || 0));
      if (safeCount === prevSeen) return;

      if (safeCount < prevSeen) {
        window.localStorage.setItem(storageKey, String(safeCount));
        return;
      }

      const prevTotalStars = Math.floor(prevSeen / 1000);
      const nextTotalStars = Math.floor(safeCount / 1000);
      const prevTotalMoons = Math.floor(prevSeen / 5000);
      const nextTotalMoons = Math.floor(safeCount / 5000);

      window.localStorage.setItem(storageKey, String(safeCount));

      if (nextTotalMoons > prevTotalMoons) {
        if (!prefersReducedMotion) {
          try {
            navigator.vibrate?.(15);
          } catch {
            // ignore unsupported vibrate
          }
          setMoonMergeActive(true);
          const t = window.setTimeout(() => setMoonMergeActive(false), 620);
          timersRef.current.push(t);
        }
      } else if (nextTotalStars > prevTotalStars) {
        if (!prefersReducedMotion) {
          try {
            navigator.vibrate?.(15);
          } catch {
            // ignore unsupported vibrate
          }
          const latestIdx = Math.max(0, starBadge.filled - 1);
          setStarPulseIndex(latestIdx);
          const t = window.setTimeout(() => setStarPulseIndex(null), 420);
          timersRef.current.push(t);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [challengeId, safeCount, prefersReducedMotion, starBadge.filled]);

  useEffect(() => {
    return () => {
      for (const t of timersRef.current) {
        window.clearTimeout(t);
      }
      timersRef.current = [];
    };
  }, []);

  const remainingToNextStar = Math.max(1, 1000 - starBadge.remainder);
  const currentLevel =
    sunBadge.filled > 0
      ? { tier: 'sun' as const, ar: 'شمس المليون', en: 'Sun Tier' }
      : crownBadge.filled > 0
        ? { tier: 'crown' as const, ar: 'تاج الذاكرين', en: 'Crown Tier' }
        : moonBadge.filled > 0
          ? { tier: 'moon' as const, ar: 'قمر الذاكرين', en: 'Moon Tier' }
          : starBadge.filled > 0
            ? { tier: 'star' as const, ar: 'نجمة الذكر', en: 'Star Tier' }
            : { tier: 'start' as const, ar: 'بداية الطريق', en: 'First Milestone' };

  const iconSize = compact ? 'w-3.5 h-3.5' : 'w-4 h-4';

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-2.5 py-2 space-y-1.5 min-w-0">
      <div className="flex flex-wrap items-center gap-1.5">
        {/* Suns (100,000 each) with numeric badge underneath */}
        {sunBadge.filled > 0 && (
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="inline-flex flex-col items-center justify-center px-1.5 py-0.5 rounded-md bg-[var(--zahed-gold)]/15 border border-[var(--zahed-gold)]/45 shrink-0"
            title={
              isAr
                ? `${formatDigits(sunBadge.filled, true)} شمس (كل شمس ١٠٠٬٠٠٠)`
                : `${sunBadge.filled} Sun (100,000 each)`
            }
          >
            <Sun
              className={`${iconSize} text-[var(--zahed-gold)]`}
              fill="currentColor"
              aria-hidden="true"
            />
            <span className="text-[10px] leading-none font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums mt-0.5">
              {formatDigits(sunBadge.filled, isAr)}
            </span>
          </motion.div>
        )}

        {/* Crowns (25,000 each, up to 4) */}
        {crownBadge.filled > 0 && (
          <div className="inline-flex flex-wrap items-center gap-1 shrink-0">
            {Array.from({ length: crownBadge.filled }).map((_, idx) => (
              <motion.span
                key={`crown-${idx}`}
                initial={prefersReducedMotion ? false : { scale: 0.8, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center justify-center text-[var(--zahed-gold)]"
                title={isAr ? 'تاج (٢٥٬٠٠٠)' : 'Crown (25,000)'}
              >
                <Crown className={iconSize} fill="currentColor" aria-hidden="true" />
              </motion.span>
            ))}
          </div>
        )}

        {/* Moons (5,000 each, up to 5) */}
        <AnimatePresence initial={false}>
          {moonBadge.filled > 0 && (
            <motion.div
              key={`moons-${moonBadge.filled}`}
              initial={
                moonMergeActive && !prefersReducedMotion
                  ? { scale: 0.4, opacity: 0 }
                  : false
              }
              animate={{
                scale: moonMergeActive && !prefersReducedMotion ? [0.5, 1.3, 1] : 1,
                opacity: 1,
              }}
              transition={{ duration: 0.6 }}
              className="inline-flex flex-wrap items-center gap-1 shrink-0"
            >
              {Array.from({ length: moonBadge.filled }).map((_, idx) => (
                <span
                  key={`moon-${idx}`}
                  className="inline-flex items-center justify-center text-[var(--zahed-gold)]"
                  title={isAr ? 'قمر (٥٬٠٠٠)' : 'Moon (5,000)'}
                >
                  <Moon className={iconSize} fill="currentColor" aria-hidden="true" />
                </span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stars (1,000 each, 5 slots) */}
        <div className="inline-flex flex-wrap items-center gap-1 shrink-0">
          {Array.from({ length: starBadge.total }).map((_, idx) => {
            const isFilled = idx < starBadge.filled;
            const isPulsing = starPulseIndex === idx;
            const isMerging = moonMergeActive && !prefersReducedMotion;
            return (
              <motion.span
                key={`star-${idx}`}
                animate={
                  isMerging
                    ? {
                        scale: [1, 0.35, 1],
                        opacity: [1, 0.15, 0.35],
                        x: [(2 - idx) * 4, 0, 0],
                      }
                    : isPulsing && !prefersReducedMotion
                      ? {
                          scale: [1, 1.25, 1],
                          filter: [
                            'drop-shadow(0 0 0px rgba(198,161,91,0))',
                            'drop-shadow(0 0 8px rgba(198,161,91,0.95))',
                            'drop-shadow(0 0 0px rgba(198,161,91,0))',
                          ],
                        }
                      : { scale: 1, opacity: 1 }
                }
                transition={{ duration: isMerging ? 0.6 : 0.4 }}
                className={`inline-flex items-center justify-center ${
                  isFilled
                    ? 'text-[var(--zahed-gold)]'
                    : 'text-[var(--text-muted)] opacity-35'
                }`}
                title={isAr ? 'نجمة (١٬٠٠٠)' : 'Star (1,000)'}
              >
                <Star
                  className={iconSize}
                  fill={isFilled ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </motion.span>
            );
          })}
        </div>
      </div>

      {/* Subtitle: current level + remaining to next star (single clean line when enabled) */}
      {showRemainingSubtitle && (
        <div className="flex flex-wrap items-center gap-1 text-[11px] font-semibold text-[var(--text-secondary)] leading-snug break-words tabular-nums">
          {currentLevel.tier === 'sun' ? (
            <Sun className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" aria-hidden="true" />
          ) : currentLevel.tier === 'crown' ? (
            <Crown className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" aria-hidden="true" />
          ) : (
            <Moon className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" aria-hidden="true" />
          )}
          <span>
            {isAr
              ? `${currentLevel.ar} · باقي ${formatDigits(remainingToNextStar.toLocaleString('en-US'), true)} للنجمة الجديدة`
              : `${currentLevel.en} · ${remainingToNextStar.toLocaleString('en-US')} left for the next star`}
          </span>
        </div>
      )}
    </div>
  );
};

export interface CompactChallengeRowProps {
  challenge: DhikrChallenge;
  isAr: boolean;
  isDark?: boolean;
  onClick?: () => void;
}

/**
 * Compact ~60px single-row challenge item:
 * Challenge Name | Count / Target | Slim Progress Bar | Single Small Star + Star Count
 */
export const CompactChallengeRow: React.FC<CompactChallengeRowProps> = ({
  challenge: ch,
  isAr,
  isDark = false,
  onClick,
}) => {
  const pct = Math.min(100, (ch.count / Math.max(1, ch.target)) * 100);
  const totalStars = Math.floor(Math.max(0, ch.count) / 1000);
  const isPaused = !ch.active && ch.count < ch.target;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-start min-h-[60px] rounded-xl border px-3 py-2.5 transition-colors cursor-pointer flex items-center gap-3 ${
        isDark
          ? isPaused
            ? 'bg-[#081F19]/75 border-[#C8A24A]/22 opacity-80 hover:border-[#C8A24A]/50'
            : 'bg-[#0C3026]/85 border-[#C8A24A]/35 hover:border-[#E5C16A]/70'
          : isPaused
            ? 'bg-[var(--bg-canvas)]/70 border-[var(--border-hairline)] opacity-80 hover:border-[var(--zahed-gold)]/60'
            : 'bg-[var(--bg-canvas)] border-[var(--border-hairline)] hover:border-[var(--zahed-gold)]'
      }`}
    >
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-xs sm:text-[13px] font-extrabold text-[var(--text-primary)] truncate">
              {isAr ? ch.titleAr : ch.titleEn}
            </span>
            {isPaused && (
              <span className="px-1.5 py-0.5 rounded-md bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[9.5px] font-bold text-[var(--text-muted)] shrink-0">
                {isAr ? 'متوقف' : 'Paused'}
              </span>
            )}
          </div>
          <span className="text-[11px] font-bold text-[var(--text-secondary)] tabular-nums shrink-0">
            <strong className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {formatDigits(ch.count.toLocaleString('en-US'), isAr)}
            </strong>{' '}
            / {formatDigits(ch.target.toLocaleString('en-US'), isAr)}
          </span>
        </div>

        <div className="h-1.5 w-full rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)]/70 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-l from-[var(--zahed-gold)] to-emerald-600 transition-all duration-300"
            style={{ width: `${Math.max(ch.count > 0 ? 2 : 0, pct)}%` }}
          />
        </div>
      </div>

      {/* Single compact star indicator */}
      <div
        className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 tabular-nums"
        title={
          isAr
            ? `${formatDigits(totalStars, true)} نجمة`
            : `${totalStars} stars`
        }
      >
        <Star
          className={`w-3.5 h-3.5 ${
            totalStars > 0
              ? 'text-[var(--zahed-gold)] fill-current'
              : 'text-[var(--text-muted)] opacity-45'
          }`}
          aria-hidden="true"
        />
        <span className="text-[11px] font-extrabold text-[var(--text-primary)]">
          {formatDigits(totalStars, isAr)}
        </span>
      </div>
    </button>
  );
};

export interface CreateChallengeFormProps {
  isAr: boolean;
  onCreated: (next: DhikrChallenge[]) => void;
  onCancel: () => void;
}

export const CreateChallengeForm: React.FC<CreateChallengeFormProps> = ({
  isAr,
  onCreated,
  onCancel,
}) => {
  const [newTitle, setNewTitle] = useState('');
  const [newPhrase, setNewPhrase] = useState('');
  const [newTarget, setNewTarget] = useState<number>(10_000);
  const [newDays, setNewDays] = useState<number>(30);
  const [newEndDate, setNewEndDate] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phrase = newPhrase.trim();
    if (!phrase) return;
    const title = newTitle.trim() || `تحدي ${phrase}`;
    const next = createCustomDhikrChallenge({
      titleAr: title,
      phraseMatchAr: phrase,
      target: newTarget,
      durationDays: newDays,
      endDateIso: newEndDate || undefined,
    });
    scheduleUnifiedPrefsNativeSync(undefined, 300);
    onCreated(next);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-3 space-y-2.5"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-[var(--text-primary)]">
          {isAr ? 'إنشاء تحدي جديد لأي ذكر' : 'Create a Challenge for Any Dhikr'}
        </span>
        <button
          type="button"
          onClick={onCancel}
          aria-label={isAr ? 'إغلاق' : 'Close'}
          className="w-6 h-6 rounded-md hover:bg-[var(--bg-surface)] inline-flex items-center justify-center text-[var(--text-muted)] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {QUICK_DHIKR_SUGGESTIONS.map((s) => (
          <button
            key={s.phraseAr}
            type="button"
            onClick={() => {
              setNewTitle(s.titleAr);
              setNewPhrase(s.phraseAr);
            }}
            className="px-2 py-0.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--text-secondary)] hover:border-[var(--zahed-gold)] cursor-pointer"
          >
            {s.phraseAr}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          type="text"
          required
          value={newPhrase}
          onChange={(e) => setNewPhrase(e.target.value)}
          placeholder={isAr ? 'صيغة الذكر (مثلاً: سبحان الله وبحمده)' : 'Dhikr phrase (e.g. SubhanAllah)'}
          className="h-9 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)]"
        />
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder={isAr ? 'اسم التحدي (اختياري)' : 'Challenge title (optional)'}
          className="h-9 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)]"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[11px] font-bold text-[var(--text-muted)]">
            {isAr ? 'الهدف:' : 'Target:'}
          </span>
          {TARGET_PRESETS.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setNewTarget(val)}
              className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold tabular-nums cursor-pointer ${
                newTarget === val
                  ? 'bg-[var(--zahed-petrol)] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-hairline)]'
              }`}
            >
              {formatDigits(val.toLocaleString('en-US'), isAr)}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[11px] font-bold text-[var(--text-muted)]">
            {isAr ? 'المدة:' : 'Duration:'}
          </span>
          {DURATION_PRESETS.map((d) => (
            <button
              key={d.days}
              type="button"
              onClick={() => {
                setNewDays(d.days);
                setNewEndDate('');
              }}
              className={`px-2 py-0.5 rounded-md text-[11px] font-bold cursor-pointer ${
                !newEndDate && newDays === d.days
                  ? 'bg-[var(--zahed-petrol)] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-hairline)]'
              }`}
            >
              {isAr ? d.ar : d.en}
            </button>
          ))}
          <input
            type="date"
            value={newEndDate}
            onChange={(e) => setNewEndDate(e.target.value)}
            aria-label={isAr ? 'تاريخ نهاية مخصص' : 'Custom end date'}
            className="h-7 px-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--text-primary)]"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="h-9 px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-extrabold cursor-pointer"
        >
          {isAr ? 'ابدأ التحدي' : 'Start Challenge'}
        </button>
      </div>
    </form>
  );
};

export interface ChallengeDetailSheetProps {
  challenge: DhikrChallenge | null;
  isAr: boolean;
  isDark?: boolean;
  onClose: () => void;
  onChallengesUpdated: (next: DhikrChallenge[]) => void;
  onStartCounting?: (challenge: DhikrChallenge) => void;
}

export const ChallengeDetailSheet: React.FC<ChallengeDetailSheetProps> = ({
  challenge: ch,
  isAr,
  isDark = false,
  onClose,
  onChallengesUpdated,
  onStartCounting,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const open = Boolean(ch);
  useBodyScrollLock(open);
  useContainedScroll(scrollRef, open);

  const [editing, setEditing] = useState(false);
  const [editTarget, setEditTarget] = useState('1000000');
  const [editDays, setEditDays] = useState('365');
  const [editEndDate, setEditEndDate] = useState('');
  const [salawatFormulaId, setSalawatFormulaId] = useState<SalawatFormulaOption['id']>(() =>
    loadActiveSalawatFormulaId()
  );
  const [istighfarFormulaId, setIstighfarFormulaId] = useState<IstighfarFormulaOption['id']>(() =>
    loadActiveIstighfarFormulaId()
  );
  const [salawatModalOpen, setSalawatModalOpen] = useState(false);
  const [istighfarPickerOpen, setIstighfarPickerOpen] = useState(false);

  useEffect(() => {
    if (!ch) return;
    setEditing(false);
    setEditTarget(String(ch.target));
    setEditDays(String(ch.durationDays));
    setEditEndDate(getChallengeEndDateIso(ch));
    setSalawatFormulaId(loadActiveSalawatFormulaId());
    setIstighfarFormulaId(loadActiveIstighfarFormulaId());
    setIstighfarPickerOpen(false);
  }, [ch?.id]);

  useEffect(() => {
    const syncFormulas = () => {
      setSalawatFormulaId(loadActiveSalawatFormulaId());
      setIstighfarFormulaId(loadActiveIstighfarFormulaId());
    };
    window.addEventListener(FORMULA_UPDATED_EVENT, syncFormulas);
    return () => window.removeEventListener(FORMULA_UPDATED_EVENT, syncFormulas);
  }, []);

  if (!ch) return null;

  const selectedSalawat =
    SALAWAT_FORMULAS.find((f) => f.id === salawatFormulaId) || SALAWAT_FORMULAS[0];
  const selectedIstighfar =
    ISTIGHFAR_FORMULAS.find((f) => f.id === istighfarFormulaId) || ISTIGHFAR_FORMULAS[0];

  const pct = Math.min(100, (ch.count / Math.max(1, ch.target)) * 100);
  const pctDisplay = pct > 0 && pct < 0.1 ? '<0.1' : pct.toFixed(pct >= 10 ? 0 : 1);
  const remaining = getChallengeRemainingCount(ch);
  const daysLeft = getChallengeRemainingDays(ch);
  const dailyPace = getChallengeDailyPace(ch);
  const todayCount = getChallengeTodayCount(ch);
  const todayRemaining = getChallengeTodayRemaining(ch);
  const endDateIso = getChallengeEndDateIso(ch);
  const isComplete = ch.count >= ch.target;

  const handleSaveEdit = () => {
    const t = Math.max(10, parseInt(editTarget, 10) || ch.target);
    const d = Math.max(1, parseInt(editDays, 10) || ch.durationDays);
    const computedEndFromDays = addDaysToIsoDate(ch.startDateIso, d);
    const useCustomEnd =
      Boolean(editEndDate && /^\d{4}-\d{2}-\d{2}$/.test(editEndDate)) &&
      editEndDate !== computedEndFromDays;
    const next = updateDhikrChallenge(
      ch.id,
      useCustomEnd ? { target: t, endDateIso: editEndDate } : { target: t, durationDays: d }
    );
    onChallengesUpdated(next);
    setEditing(false);
    scheduleUnifiedPrefsNativeSync(undefined, 300);
  };

  const handleQuickDuration = (days: number) => {
    const next = updateDhikrChallenge(ch.id, { durationDays: days });
    onChallengesUpdated(next);
    setEditDays(String(days));
    setEditEndDate(addDaysToIsoDate(ch.startDateIso, days));
    scheduleUnifiedPrefsNativeSync(undefined, 300);
  };

  const handleToggleActive = () => {
    const next = updateDhikrChallenge(ch.id, { active: !ch.active });
    onChallengesUpdated(next);
    scheduleUnifiedPrefsNativeSync(undefined, 300);
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isAr ? ch.titleAr : ch.titleEn}
        onClick={onClose}
        className="fixed inset-0 z-[92] flex items-end sm:items-center justify-center sm:p-4 bg-black/60 backdrop-blur-xs"
      >
        <div
          dir={isAr ? 'rtl' : 'ltr'}
          onClick={(e) => e.stopPropagation()}
          className={`w-full sm:max-w-lg max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl border overflow-hidden shadow-2xl ${
            isDark
              ? 'bg-[#09271F] border-[#C8A24A]/50 text-[#FAF2DC]'
              : 'bg-[#FAF6EC] border-[#C8A24A]/55 text-[#0F3D2E]'
          }`}
        >
          {/* Header */}
          <div
            className={`shrink-0 px-4 sm:px-5 py-3.5 border-b flex items-center justify-between gap-2 ${
              isDark
                ? 'bg-[#0D3328] border-[#C8A24A]/25'
                : 'bg-[#F0E8D4] border-[#C8A24A]/30'
            }`}
          >
            <div className="min-w-0 flex items-center gap-2">
              <MoonStar className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
              <h3 className="font-editorial text-base font-extrabold truncate">
                {isAr ? ch.titleAr : ch.titleEn}
              </h3>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setEditing((v) => !v)}
                title={isAr ? 'تعديل المدة والهدف' : 'Edit duration & target'}
                aria-label={isAr ? 'تعديل المدة والهدف' : 'Edit duration & target'}
                className="w-8 h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 hover:border-[var(--zahed-gold)] text-[var(--text-secondary)] inline-flex items-center justify-center cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              {!ch.isFlagship && (
                <button
                  type="button"
                  onClick={() => {
                    onChallengesUpdated(deleteDhikrChallenge(ch.id));
                    scheduleUnifiedPrefsNativeSync(undefined, 300);
                    onClose();
                  }}
                  title={isAr ? 'حذف التحدي' : 'Delete challenge'}
                  aria-label={isAr ? 'حذف التحدي' : 'Delete challenge'}
                  className="w-8 h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 hover:border-rose-500/50 text-[var(--text-muted)] hover:text-rose-600 inline-flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-8 h-8 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto zahed-scroll-contain p-4 sm:p-5 space-y-3.5">
            {isComplete && (
              <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                {isAr
                  ? 'الحمد لله، أتممت هدف التحدي بنجاح — تقبّل الله منك وجعله في ميزان حسناتك.'
                  : 'Alhamdulillah, you have reached your challenge goal. May Allah accept it.'}
              </div>
            )}

            {/* Full Badge Ladder */}
            <ChallengeBadgeRow
              challengeId={ch.id}
              count={ch.count}
              isAr={isAr}
              isDark={isDark}
              showRemainingSubtitle
            />

            {/* Progress & Numeric Details */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 p-3 space-y-2">
              <div className="h-2 rounded-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-[var(--zahed-gold)] to-emerald-600 transition-all duration-300"
                  style={{ width: `${Math.max(ch.count > 0 ? 2 : 0, pct)}%` }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                <span className="font-bold text-[var(--text-primary)]">
                  {formatDigits(ch.count.toLocaleString('en-US'), isAr)} /{' '}
                  {formatDigits(ch.target.toLocaleString('en-US'), isAr)} ({formatDigits(pctDisplay, isAr)}%)
                </span>
                <span className="text-[var(--text-muted)]">
                  {isComplete
                    ? isAr
                      ? 'مكتمل ✓'
                      : 'Done ✓'
                    : isAr
                      ? `المتبقي: ${formatDigits(remaining.toLocaleString('en-US'), true)}`
                      : `Left: ${remaining.toLocaleString('en-US')}`}
                </span>
              </div>
            </div>

            {/* Dates & Pace Grid */}
            <div className="grid grid-cols-2 gap-2 text-[11px] tabular-nums">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 px-3 py-2 space-y-0.5">
                <span className="text-[var(--text-muted)] inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {isAr ? 'البداية والنهاية' : 'Start & End'}
                </span>
                <div className="font-bold text-[var(--text-primary)]">
                  {formatShortIsoDate(ch.startDateIso, isAr)} → {formatShortIsoDate(endDateIso, isAr)}
                </div>
                {!isComplete && (
                  <div className="text-[10.5px] text-[var(--text-muted)]">
                    {isAr ? `${formatDigits(daysLeft, true)} يوم متبقي` : `${daysLeft} days left`}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 px-3 py-2 space-y-0.5">
                <span className="text-[var(--text-muted)]">
                  {isAr ? 'المعدل اليومي واليوم' : 'Daily Pace & Today'}
                </span>
                <div className="font-bold text-[var(--text-primary)]">
                  {isAr
                    ? `المعدل: ${formatDigits(dailyPace.toLocaleString('en-US'), true)} / يوم`
                    : `Pace: ${dailyPace.toLocaleString('en-US')}/day`}
                </div>
                <div className="text-[10.5px] text-[var(--text-muted)]">
                  {isAr
                    ? `اليوم: ${formatDigits(todayCount.toLocaleString('en-US'), true)} · ${
                        todayRemaining === 0
                          ? 'أتممت هدف اليوم ✓'
                          : `باقي ${formatDigits(todayRemaining.toLocaleString('en-US'), true)}`
                      }`
                    : `Today: ${todayCount} · ${todayRemaining === 0 ? 'Goal met ✓' : `${todayRemaining} left`}`}
                </div>
              </div>
            </div>

            {/* Active Formula Switcher */}
            {ch.category === 'salawat' && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 px-3 py-2">
                <span className="text-[var(--text-secondary)] min-w-0 break-words leading-snug">
                  {isAr ? `الصيغة: ${selectedSalawat.shortLabelAr}` : `Formula: ${selectedSalawat.shortLabelEn}`}
                </span>
                <button
                  type="button"
                  onClick={() => setSalawatModalOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer shrink-0"
                >
                  <ListChecks className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تغيير الصيغة' : 'Change'}</span>
                </button>
              </div>
            )}

            {ch.category === 'istighfar' && (
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 px-3 py-2">
                  <span className="text-[var(--text-secondary)] min-w-0 break-words leading-snug">
                    {isAr ? `الصيغة: ${selectedIstighfar.textAr}` : `Formula: ${selectedIstighfar.transliteration}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIstighfarPickerOpen((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer shrink-0"
                  >
                    <ListChecks className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تغيير الصيغة' : 'Change'}</span>
                  </button>
                </div>
                {istighfarPickerOpen && (
                  <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-1.5 space-y-1">
                    {ISTIGHFAR_FORMULAS.map((f) => {
                      const selected = f.id === selectedIstighfar.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => {
                            saveActiveIstighfarFormulaId(f.id);
                            setIstighfarFormulaId(f.id);
                            setIstighfarPickerOpen(false);
                            scheduleUnifiedPrefsNativeSync(undefined, 300);
                          }}
                          className={`w-full text-start px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer border transition-colors ${
                            selected
                              ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--text-primary)]'
                              : 'border-transparent hover:bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {f.textAr}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Target & Duration Editor */}
            {editing && (
              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-3 space-y-2.5">
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-[11px] font-bold text-[var(--text-muted)]">
                    {isAr ? 'المدة:' : 'Duration:'}
                  </span>
                  {DURATION_PRESETS.map((d) => (
                    <button
                      key={d.days}
                      type="button"
                      onClick={() => handleQuickDuration(d.days)}
                      className={`px-2 py-0.5 rounded-md text-[11px] font-bold cursor-pointer ${
                        Number(editDays) === d.days
                          ? 'bg-[var(--zahed-petrol)] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                          : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border border-[var(--border-hairline)]'
                      }`}
                    >
                      {isAr ? d.ar : d.en}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <label className="text-[11px] font-bold text-[var(--text-secondary)] space-y-0.5">
                    <span>{isAr ? 'الهدف' : 'Target'}</span>
                    <input
                      type="number"
                      min={10}
                      max={100000000}
                      value={editTarget}
                      onChange={(e) => setEditTarget(e.target.value)}
                      className="w-full h-8 px-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)]"
                    />
                  </label>
                  <label className="text-[11px] font-bold text-[var(--text-secondary)] space-y-0.5">
                    <span>{isAr ? 'الأيام' : 'Days'}</span>
                    <input
                      type="number"
                      min={1}
                      max={3650}
                      value={editDays}
                      onChange={(e) => {
                        setEditDays(e.target.value);
                        const parsed = parseInt(e.target.value, 10);
                        if (Number.isFinite(parsed) && parsed >= 1) {
                          setEditEndDate(addDaysToIsoDate(ch.startDateIso, parsed));
                        }
                      }}
                      className="w-full h-8 px-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)]"
                    />
                  </label>
                  <label className="text-[11px] font-bold text-[var(--text-secondary)] space-y-0.5">
                    <span>{isAr ? 'تاريخ نهاية مخصص' : 'Custom End Date'}</span>
                    <input
                      type="date"
                      value={editEndDate}
                      onChange={(e) => setEditEndDate(e.target.value)}
                      className="w-full h-8 px-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)]"
                    />
                  </label>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onChallengesUpdated(resetDhikrChallenge(ch.id));
                      setEditing(false);
                      scheduleUnifiedPrefsNativeSync(undefined, 300);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold text-[var(--text-muted)] hover:text-rose-600 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{isAr ? 'تصفير التحدي' : 'Reset'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveEdit}
                    className="px-3 py-1 rounded-lg bg-[var(--zahed-petrol)] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-[11px] font-extrabold cursor-pointer"
                  >
                    {isAr ? 'حفظ' : 'Save'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sticky Footer Actions */}
          <div
            className={`shrink-0 px-4 sm:px-5 py-3 border-t flex items-center gap-2.5 ${
              isDark
                ? 'bg-[#0D3328] border-[#C8A24A]/25'
                : 'bg-[#F0E8D4] border-[#C8A24A]/30'
            }`}
          >
            {onStartCounting && (
              <button
                type="button"
                onClick={() => {
                  if (!ch.active) {
                    onChallengesUpdated(updateDhikrChallenge(ch.id, { active: true }));
                    scheduleUnifiedPrefsNativeSync(undefined, 300);
                  }
                  onClose();
                  onStartCounting(ch);
                }}
                className="flex-1 min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                {isAr ? 'ابدأ العد' : 'Start Counting'}
              </button>
            )}
            <button
              type="button"
              onClick={handleToggleActive}
              className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                ch.active
                  ? 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-amber-500/60'
                  : 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              {ch.active ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إيقاف مؤقت' : 'Pause'}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>{isAr ? 'استئناف' : 'Resume'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <SalawatFormulaModal
        open={salawatModalOpen}
        selectedId={salawatFormulaId}
        onSelect={(id) => {
          saveActiveSalawatFormulaId(id);
          setSalawatFormulaId(id);
          scheduleUnifiedPrefsNativeSync(undefined, 300);
        }}
        onClose={() => setSalawatModalOpen(false)}
        isDark={isDark}
        isAr={isAr}
      />
    </>
  );
};

interface DhikrChallengesCardProps {
  isAr: boolean;
  isDark?: boolean;
  onStartCounting?: (category: DhikrChallenge['category']) => void;
  compact?: boolean;
  showRemainingSubtitle?: boolean;
}

export const DhikrChallengesCard: React.FC<DhikrChallengesCardProps> = ({
  isAr,
  isDark: isDarkProp,
  onStartCounting,
}) => {
  const [challenges, setChallenges] = useState<DhikrChallenge[]>(() => loadDhikrChallenges());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const isDark =
    typeof isDarkProp === 'boolean'
      ? isDarkProp
      : typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

  useEffect(() => {
    const sync = () => setChallenges(loadDhikrChallenges());
    window.addEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, sync);
    window.addEventListener('zahed:unified-prefs-hydrated', sync);
    return () => {
      window.removeEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, sync);
      window.removeEventListener('zahed:unified-prefs-hydrated', sync);
    };
  }, []);

  const selectedChallenge = challenges.find((c) => c.id === selectedId) || null;

  return (
    <div className="pt-3 border-t border-[var(--border-hairline)] space-y-2.5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-7 h-7 rounded-lg bg-[var(--zahed-gold)]/18 border border-[var(--accent-gold-line)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
            <Trophy className="w-3.5 h-3.5" />
          </span>
          <h3 className="text-xs sm:text-sm font-extrabold text-[var(--text-primary)] leading-tight">
            {isAr ? 'تحديات الذكر' : 'Dhikr Challenges'}
          </h3>
        </div>
      </div>

      {/* Compact Rows */}
      <div className="space-y-2">
        {challenges.map((ch) => (
          <CompactChallengeRow
            key={ch.id}
            challenge={ch}
            isAr={isAr}
            isDark={isDark}
            onClick={() => setSelectedId(ch.id)}
          />
        ))}
      </div>

      {/* Add Challenge Button / Form at Bottom */}
      {createOpen ? (
        <CreateChallengeForm
          isAr={isAr}
          onCreated={(next) => {
            setChallenges(next);
            setCreateOpen(false);
          }}
          onCancel={() => setCreateOpen(false)}
        />
      ) : (
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="w-full min-h-[38px] px-3 py-1.5 rounded-xl border border-dashed border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{isAr ? 'تحدي ذكر جديد' : 'New Dhikr Challenge'}</span>
        </button>
      )}

      <ChallengeDetailSheet
        challenge={selectedChallenge}
        isAr={isAr}
        isDark={isDark}
        onClose={() => setSelectedId(null)}
        onChallengesUpdated={setChallenges}
        onStartCounting={
          onStartCounting ? (ch) => onStartCounting(ch.category) : undefined
        }
      />
    </div>
  );
};

interface SalawatFormulaModalProps {
  open: boolean;
  selectedId: SalawatFormulaOption['id'];
  onSelect: (id: SalawatFormulaOption['id']) => void;
  hasItemOverride?: boolean;
  onResetToOriginal?: () => void;
  onClose: () => void;
  isDark: boolean;
  isAr: boolean;
}

export const SalawatFormulaModal: React.FC<SalawatFormulaModalProps> = ({
  open,
  selectedId,
  onSelect,
  hasItemOverride = false,
  onResetToOriginal,
  onClose,
  isDark,
  isAr,
}) => {
  const listScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(open);
  useContainedScroll(listScrollRef, open);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'اختيار صيغة الصلاة على النبي ﷺ' : 'Choose Salawat Formula'}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-start justify-center pt-6 sm:pt-12 px-3 pb-4 bg-black/55 backdrop-blur-xs"
    >
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-md max-h-[82vh] flex flex-col rounded-3xl border overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.45)] ${
          isDark
            ? 'bg-[#09271F] border-[#C8A24A]/55 text-[#FAF2DC]'
            : 'bg-[#F8F3E6] border-[#C8A24A]/60 text-[#0F3D2E]'
        }`}
      >
        <div
          className={`px-5 py-4 border-b flex items-center justify-between gap-3 ${
            isDark
              ? 'bg-[#0E372B] border-[#C8A24A]/25'
              : 'bg-[#EFE8D5] border-[#C8A24A]/28'
          }`}
        >
          <div className="min-w-0">
            <h3 className="font-editorial text-sm sm:text-base font-bold leading-snug">
              {isAr
                ? 'اختر صيغة الصلاة على النبي ﷺ'
                : 'Choose Your Salawat Formula ﷺ'}
            </h3>
            <p className={`text-[11px] mt-0.5 ${isDark ? 'text-[#D6B86C]' : 'text-[#5C4A1F]'}`}>
              {isAr
                ? 'كل الصيغ تصبّ معاً في رصيدك وتحدي المليون صلاة على النبي ﷺ'
                : 'All formulas count together toward your Million Salawat Challenge ﷺ'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className={`p-1.5 rounded-xl transition-colors cursor-pointer shrink-0 ${
              isDark
                ? 'text-[#E3C67D] hover:bg-white/10'
                : 'text-[#0F3D2E] hover:bg-[#0F3D2E]/10'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div ref={listScrollRef} className="p-4 space-y-2.5 overflow-y-auto zahed-scroll-contain">
          {hasItemOverride && onResetToOriginal && (
            <button
              type="button"
              onClick={() => {
                onResetToOriginal();
                onClose();
              }}
              className={`w-full text-center rounded-xl px-3.5 py-2 border text-xs font-extrabold transition-colors cursor-pointer ${
                isDark
                  ? 'bg-white/5 border-[#C8A24A]/35 text-[#F0D588] hover:bg-white/10'
                  : 'bg-[#FFFDF8] border-[#C8A24A]/45 text-[#0F3D2E] hover:bg-[#EFE8D5]'
              }`}
            >
              {isAr ? 'استعادة النص الأصلي للبند (بدون صيغة مخصّصة)' : 'Restore Original Item Text'}
            </button>
          )}
          {SALAWAT_FORMULAS.map((formula) => {
            const isSelected = formula.id === selectedId;
            return (
              <button
                key={formula.id}
                type="button"
                onClick={() => {
                  onSelect(formula.id);
                  onClose();
                }}
                className={`w-full text-start rounded-2xl p-3.5 border transition-colors cursor-pointer flex items-start gap-3 ${
                  isSelected
                    ? isDark
                      ? 'bg-[#124636] border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                      : 'bg-[#FFFDF8] border-[#C8A24A] shadow-[0_6px_18px_rgba(15,61,46,0.12)] ring-1 ring-[#C8A24A]/45'
                    : isDark
                      ? 'bg-[#0B2F25]/70 border-[#C8A24A]/22 hover:border-[#C8A24A]/55'
                      : 'bg-[#F4EFE1]/85 border-[#C8A24A]/28 hover:bg-[#FFFDF8] hover:border-[#C8A24A]/65'
                }`}
              >
                <span
                  className={`mt-1 w-5 h-5 rounded-full shrink-0 flex items-center justify-center border transition-colors ${
                    isSelected
                      ? 'bg-[#0F3D2E] border-[#D4AF37] text-[#F5DC93]'
                      : isDark
                        ? 'border-[#C8A24A]/45'
                        : 'border-[#9B7A2C]/45'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                    <span
                      className={`text-[11px] font-extrabold ${
                        isDark ? 'text-[#E8CB7D]' : 'text-[#7A5208]'
                      }`}
                    >
                      {isAr ? formula.shortLabelAr : formula.shortLabelEn}
                    </span>
                  </div>
                  <p
                    dir="rtl"
                    className={`font-arabic text-base sm:text-lg font-bold leading-relaxed whitespace-normal break-words ${
                      isDark ? 'text-[#FCF4DD]' : 'text-[#0F3D2E]'
                    }`}
                  >
                    {formula.textAr}
                  </p>
                  {!isAr && (
                    <p
                      className={`text-xs mt-1 leading-snug ${
                        isDark ? 'text-[#C2D4CB]' : 'text-[#3F574C]'
                      }`}
                    >
                      {formula.meaningEn}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
