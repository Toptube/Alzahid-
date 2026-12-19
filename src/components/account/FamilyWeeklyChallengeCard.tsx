import React, { useEffect, useMemo, useState } from 'react';
import { Award, Check, Copy, Share2, Sparkles, Trophy, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDigits } from '../../lib/arabicDigits';
import { renderFamilyStarsCertificatePng } from '../../lib/familyCertificateExporter';
import {
  buildWeeklyChallengeWhatsAppText,
  getActiveWeeklyChallenge,
  loadFamilyChallengeProgress,
  subscribeFamilyChallenge,
  toggleFamilyChallengeParticipant,
  type FamilyChallengeProgress,
} from '../../lib/familyChallengeService';
import type { FamilyTreeState } from '../../lib/familyTreeService';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';

interface FamilyWeeklyChallengeCardProps {
  treeState: FamilyTreeState;
}

export const FamilyWeeklyChallengeCard: React.FC<FamilyWeeklyChallengeCardProps> = ({
  treeState,
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const { challenge } = useMemo(() => getActiveWeeklyChallenge(), []);
  const [progress, setProgress] = useState<FamilyChallengeProgress>(() =>
    loadFamilyChallengeProgress()
  );
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [certBusy, setCertBusy] = useState(false);
  const [certNotice, setCertNotice] = useState(false);

  useEffect(() => {
    return subscribeFamilyChallenge(setProgress);
  }, []);

  // Active living participants: owner + living members in tree
  const participants = useMemo(() => {
    const list: Array<{ id: string; name: string; linked: boolean }> = [
      {
        id: 'owner',
        name: treeState.ownerName || (isAr ? 'أنا' : 'Me'),
        linked: true,
      },
    ];
    for (const m of treeState.members) {
      if (m.isDeceased) continue;
      list.push({
        id: m.id,
        name: m.name,
        linked: Boolean(m.joined || m.linkedUid),
      });
    }
    return list;
  }, [treeState.ownerName, treeState.members, isAr]);

  const completedSet = useMemo(
    () => new Set(progress.completedParticipantIds),
    [progress.completedParticipantIds]
  );

  const completedCount = participants.filter((p) => completedSet.has(p.id)).length;
  const pct =
    participants.length > 0 ? Math.round((completedCount / participants.length) * 100) : 0;

  const handleToggle = (id: string) => {
    const wasDone = completedSet.has(id);
    const next = toggleFamilyChallengeParticipant(id);
    setProgress(next);
    if (!wasDone && loadWorshipPrefs().soundEnabled) {
      playCompletionChime();
    }
  };

  const handleShareChallenge = async () => {
    const msg = buildWeeklyChallengeWhatsAppText(
      treeState,
      challenge,
      completedCount,
      participants.length,
      isAr
    );
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: isAr ? challenge.titleAr : challenge.titleEn,
          text: msg,
        });
        return;
      } catch {
        // user cancelled or unsupported — fall back to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(msg);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2600);
    } catch {
      // ignore
    }
  };

  const handleExportCertificate = async () => {
    if (certBusy) return;
    setCertBusy(true);
    try {
      const doneNames = participants
        .filter((p) => completedSet.has(p.id))
        .map((p) => p.name);
      const blob = await renderFamilyStarsCertificatePng({
        familyTitle:
          treeState.familyTitle ||
          (isAr ? `عائلة ${treeState.ownerName || 'الزاهد'}` : `${treeState.ownerName || 'Our'} Family`),
        challenge,
        completedNames: doneNames.length > 0 ? doneNames : participants.map((p) => p.name),
        totalWeeks: progress.totalCompletedWeeks,
        isAr,
      });
      if (!blob) return;

      const fileName = 'al-zahid-family-stars-certificate.png';
      const file = new File([blob], fileName, { type: 'image/png' });

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        try {
          await navigator.share({
            files: [file],
            title: isAr ? 'شهادة نجوم العيلة — الزاهد' : 'Alzahed Family Stars Certificate',
          });
          setCertNotice(true);
          window.setTimeout(() => setCertNotice(false), 2600);
          return;
        } catch {
          // fall back to direct PNG download
        }
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      setCertNotice(true);
      window.setTimeout(() => setCertNotice(false), 2600);
    } finally {
      setCertBusy(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-gradient-to-br from-[#1B4332]/8 via-[var(--bg-surface)] to-[#C9A24B]/10 p-4 sm:p-5 space-y-3.5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isAr ? 'تحدي الأسرة الأسبوعي' : 'Weekly Family Challenge'}
            </span>
            {progress.totalCompletedWeeks > 0 && (
              <span className="px-2 py-0.5 rounded-md bg-[var(--zahed-gold)]/20 text-[10px] tabular-nums">
                {isAr
                  ? `${formatDigits(progress.totalCompletedWeeks, true)} أسابيع متواصلة`
                  : `${progress.totalCompletedWeeks} wks`}
              </span>
            )}
          </div>
          <h4 className="font-editorial text-base sm:text-lg font-extrabold text-[var(--text-primary)] leading-snug">
            <span className="me-1.5" aria-hidden="true">
              {challenge.emoji}
            </span>
            {isAr ? challenge.titleAr : challenge.titleEn}
          </h4>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            {isAr ? challenge.descAr : challenge.descEn}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={certBusy}
            onClick={handleExportCertificate}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-gold)] hover:opacity-95 text-[var(--zahed-midnight)] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition-opacity disabled:opacity-60"
          >
            <Trophy className="w-3.5 h-3.5 shrink-0" />
            <span>
              {certNotice
                ? isAr
                  ? 'تم حفظ الشهادة ✓'
                  : 'Certificate Saved ✓'
                : certBusy
                  ? isAr
                    ? 'جارٍ التجهيز...'
                    : 'Generating...'
                  : isAr
                    ? 'شهادة نجوم العيلة'
                    : 'Family Stars Certificate'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleShareChallenge}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors"
          >
            {copiedNotice ? (
              <>
                <Copy className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'تم نسخ دعوة التحدي ✓' : 'Copied ✓'}</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'شارك التحدي للعيلة' : 'Share Challenge'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Family Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-bold">
          <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
            <Users className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" />
            <span>
              {isAr
                ? `إنجاز العيلة: ${formatDigits(completedCount, true)} من ${formatDigits(participants.length, true)}`
                : `Family progress: ${completedCount} / ${participants.length}`}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
            <Award className="w-3.5 h-3.5 shrink-0" />
            <span>{isAr ? challenge.rewardAr : challenge.rewardEn}</span>
          </span>
        </div>
        <div className="h-2 rounded-full bg-[var(--border-hairline)] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2D5A27] to-[#C9A24B] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Participant Completion Checkboxes */}
      <div className="flex flex-wrap gap-2">
        {participants.map((p) => {
          const done = completedSet.has(p.id);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => handleToggle(p.id)}
              aria-pressed={done}
              className={`min-h-[34px] px-3 py-1 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                done
                  ? 'border-[#2D5A27] bg-[#2D5A27] text-white dark:border-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-md inline-flex items-center justify-center border ${
                  done
                    ? 'border-white/50 bg-white/20 dark:border-black/30 dark:bg-black/15'
                    : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                }`}
              >
                {done && <Check className="w-3 h-3 stroke-[3]" />}
              </span>
              <span>{p.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
