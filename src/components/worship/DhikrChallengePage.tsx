import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Moon,
  Plus,
  Trophy,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  DHIKR_CHALLENGES_UPDATED_EVENT,
  loadDhikrChallenges,
  updateDhikrChallenge,
  type DhikrChallenge,
} from '../../lib/dhikrChallengeEngine';
import { scheduleUnifiedPrefsNativeSync } from '../../lib/unifiedPrefsMap';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import {
  ChallengeDetailSheet,
  CompactChallengeRow,
  CreateChallengeForm,
} from './DhikrChallengesCard';

export const OPEN_DHIKR_CHALLENGE_EVENT = 'zahed:open-dhikr-challenge';

export function openDhikrChallengePage(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(OPEN_DHIKR_CHALLENGE_EVENT));
  }
}

export interface DhikrChallengePageProps {
  open: boolean;
  onClose: () => void;
}

export const DhikrChallengePage: React.FC<DhikrChallengePageProps> = ({ open, onClose }) => {
  const { lang, theme, navigate } = useApp();
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const prefersReducedMotion = useReducedMotion();

  const [challenges, setChallenges] = useState<DhikrChallenge[]>(() => loadDhikrChallenges());
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) {
      setSelectedChallengeId(null);
      setCreateOpen(false);
      return;
    }
    const sync = () => setChallenges(loadDhikrChallenges());
    sync();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedChallengeId) {
          setSelectedChallengeId(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, sync);
    window.addEventListener('zahed:unified-prefs-hydrated', sync);
    window.addEventListener('storage', sync);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, sync);
      window.removeEventListener('zahed:unified-prefs-hydrated', sync);
      window.removeEventListener('storage', sync);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, selectedChallengeId]);

  const orderedChallenges = useMemo(() => {
    const salawat = challenges.find((c) => c.id === 'million-salawat');
    const istighfar = challenges.find((c) => c.id === 'million-istighfar');
    const flagships = [salawat, istighfar].filter(Boolean) as DhikrChallenge[];
    const others = challenges.filter(
      (c) => c.id !== 'million-salawat' && c.id !== 'million-istighfar'
    );
    return [...flagships, ...others];
  }, [challenges]);

  const selectedChallenge =
    orderedChallenges.find((c) => c.id === selectedChallengeId) || null;

  const handleStartCounting = (ch: DhikrChallenge) => {
    if (!ch.active) {
      setChallenges(updateDhikrChallenge(ch.id, { active: true }));
      scheduleUnifiedPrefsNativeSync(undefined, 600);
    }
    const win = window as unknown as {
      __zahedPendingTasbihMode?: 'wird' | 'challenge';
      __zahedPendingTasbihChallengeId?: string;
    };
    win.__zahedPendingTasbihMode = 'challenge';
    win.__zahedPendingTasbihChallengeId = ch.id;
    setSelectedChallengeId(null);
    onClose();
    navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
    window.setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent('zahed:tasbih-enter-challenge', {
          detail: { challengeId: ch.id },
        })
      );
    }, 60);
  };

  const backdropTransition = prefersReducedMotion ? { duration: 0.01 } : { duration: 0.2 };
  const panelTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { type: 'spring' as const, stiffness: 320, damping: 30 };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="dhikr-challenge-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={backdropTransition}
          dir={isAr ? 'rtl' : 'ltr'}
          className="fixed inset-0 z-[85] flex items-end sm:items-center justify-center sm:p-4 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'تحدي المليون' : 'Million Dhikr Challenge'}
          onClick={onClose}
        >
          <motion.div
            key="dhikr-challenge-sheet"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
            transition={panelTransition}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-xl sm:rounded-3xl border-0 sm:border overflow-hidden flex flex-col shadow-2xl ${
              isDark
                ? 'bg-gradient-to-b from-[#0A2B22] via-[#072019] to-[#051712] sm:border-[#C8A24A]/55 text-[#FAF4E4]'
                : 'bg-gradient-to-b from-[#FCF9F0] via-[#F7F1E1] to-[#F2E9D3] sm:border-[#C8A24A]/55 text-[#0F3D2E]'
            }`}
          >
            {/* Header */}
            <header
              className={`shrink-0 px-4 sm:px-5 py-3.5 border-b flex items-center justify-between gap-3 ${
                isDark
                  ? 'bg-[#08241C]/95 border-[#C8A24A]/28'
                  : 'bg-[#0F3D2E] text-[#FAF4E4] border-[#C8A24A]/45'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-[#C8A24A]/20 border border-[#E5C16A]/50 text-[#F4D688] inline-flex items-center justify-center shrink-0">
                  <Trophy className="w-4 h-4" />
                </span>
                <h2 className="font-editorial text-lg font-extrabold text-[#FCF3D8] leading-tight truncate">
                  {isAr ? 'تحدي المليون' : 'Million Dhikr Challenge'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق تحدي المليون' : 'Close Million Dhikr Challenge'}
                className="w-8 h-8 rounded-xl border border-[#C8A24A]/45 bg-black/20 hover:bg-black/35 text-[#FAF4E4] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-3">
              {/* Single Slim Explanation Line */}
              <div
                className={`rounded-xl border px-3 py-2 flex items-center gap-2 text-[11.5px] font-bold leading-snug ${
                  isDark
                    ? 'bg-[#0C3328]/85 border-[#C8A24A]/30 text-[#EED9A4]'
                    : 'bg-[#FAF4E2] border-[#C8A24A]/40 text-[#174A38]'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-[#C8A24A] shrink-0" />
                <p>
                  {isAr
                    ? 'كل ١٠٠٠ ذكر = نجمة، ٥ نجوم = قمر، ٥ أقمار = تاج، ٤ تيجان = شمس.'
                    : 'Every 1,000 dhikr = 1 Star, 5 Stars = 1 Moon, 5 Moons = 1 Crown, 4 Crowns = 1 Sun.'}
                </p>
              </div>

              {/* Compact Single-Row Challenge Items */}
              <div className="space-y-2">
                {orderedChallenges.map((ch) => (
                  <CompactChallengeRow
                    key={ch.id}
                    challenge={ch}
                    isAr={isAr}
                    isDark={isDark}
                    onClick={() => setSelectedChallengeId(ch.id)}
                  />
                ))}
              </div>

              {/* Add New Challenge at Bottom */}
              <div className="pt-1">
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
                    className={`w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-dashed text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      isDark
                        ? 'border-[#C8A24A]/50 bg-[#0B2E24]/70 text-[#F4D688] hover:border-[#F0CF80]'
                        : 'border-[#C8A24A]/65 bg-[#FAF4E2]/80 text-[#0F3D2E] hover:border-[#C8A24A]'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isAr ? 'تحدي ذكر جديد' : 'New Dhikr Challenge'}</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Detail Sheet when a Challenge Row is tapped */}
          <ChallengeDetailSheet
            challenge={selectedChallenge}
            isAr={isAr}
            isDark={isDark}
            onClose={() => setSelectedChallengeId(null)}
            onChallengesUpdated={setChallenges}
            onStartCounting={handleStartCounting}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
