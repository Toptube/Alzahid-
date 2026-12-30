import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  CircleDot,
  Droplets,
  HeartPulse,
  RotateCcw,
  Settings,
  Vibrate,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  formatCountDigits,
  ISTIGHFAR_FORMULAS,
  type IstighfarFormulaOption,
} from '../../data/dailyTasbihWirdData';
import {
  playMercyWaterDroplet,
  playMisbahaBeadClack,
  playOrganicHeartbeat,
  triggerGentleVibration,
  unlockAudioContext,
  type BeadSoundVoice,
  type HeartbeatVoice,
  type WaterDropVoice,
} from '../../lib/worshipAudioEngine';

import { resolvePublicAssetUrl } from '../../lib/publicAssetUrl';

export const HEART_PURIFICATION_ASSETS = {
  cloud: resolvePublicAssetUrl('assets/worship/heart-purification/cloud-mercy.webp'),
  cloudBlank: resolvePublicAssetUrl('assets/worship/heart-purification/cloud-blank.webp'),
  heartBlack: resolvePublicAssetUrl('assets/worship/heart-purification/heart-black.webp'),
  heartSilver: resolvePublicAssetUrl('assets/worship/heart-purification/heart-silver.webp'),
  heartGold: resolvePublicAssetUrl('assets/worship/heart-purification/heart-gold.webp'),
} as const;

/** Shared timing constants (ms) so visual physics and real audio stay locked to the exact millisecond */
export const HEART_TAP_TIMING = {
  /** Droplet falls from cloud base (t=0) and strikes heart crown at t=320ms -> play real water drop */
  DROPLET_IMPACT_MS: 320,
  /** After water droplet lands and begins washing heart, heart physically beats + plays real lub-dub at t=540ms */
  HEARTBEAT_START_MS: 540,
  /** Run-off droplet glides off bottom apex of heart toward the earth at t=620ms */
  RUNOFF_DROP_MS: 620,
  /** Earth gently absorbs the falling water drop at t=810ms */
  EARTH_ABSORB_MS: 810,
} as const;

export interface HeartSensorySettings {
  silentMode: boolean;
  beadSound: boolean;
  beadVoice: BeadSoundVoice;
  waterDropSound: boolean;
  waterDropVoice: WaterDropVoice;
  heartbeatSound: boolean;
  heartbeatVoice: HeartbeatVoice;
  gentleVibrate: boolean;
  countDirection: 'up' | 'down';
}

export const DEFAULT_TASBIH_SENSORY: HeartSensorySettings = {
  silentMode: false,
  beadSound: true,
  beadVoice: 'wood',
  waterDropSound: true,
  waterDropVoice: 'cavern',
  heartbeatSound: true,
  heartbeatVoice: 'natural',
  gentleVibrate: true,
  countDirection: 'up',
};

import { TriColorHeartBadge } from './TriColorHeartBadge';
export { TriColorHeartBadge };

const BEAD_VOICE_OPTIONS: Array<{ id: BeadSoundVoice; labelAr: string; labelEn: string }> = [
  { id: 'wood', labelAr: 'خشب العود الدافئ', labelEn: 'Warm Oud Wood' },
  { id: 'crystal', labelAr: 'عقيق وكريستال صافي', labelEn: 'Crisp Agate Crystal' },
  { id: 'amber', labelAr: 'كهرمان ناعم هادئ', labelEn: 'Soft Serene Amber' },
];

const WATER_VOICE_OPTIONS: Array<{ id: WaterDropVoice; labelAr: string; labelEn: string }> = [
  { id: 'cavern', labelAr: 'قطرة نبع طبيعية', labelEn: 'Natural Spring Drop' },
  { id: 'deep', labelAr: 'قطرة عميقة هادئة', labelEn: 'Deep Calm Raindrop' },
  { id: 'dew', labelAr: 'ندى فجري رقيق', labelEn: 'Delicate Morning Dew' },
];

const HEARTBEAT_VOICE_OPTIONS: Array<{ id: HeartbeatVoice; labelAr: string; labelEn: string }> = [
  { id: 'natural', labelAr: 'نبض بشري واضح', labelEn: 'Clear Human Pulse' },
  { id: 'deep', labelAr: 'نبض عميق هادئ', labelEn: 'Deep Resonant Pulse' },
  { id: 'gentle', labelAr: 'نبض خفيف متزن', labelEn: 'Soft Balanced Beat' },
];

export interface TasbihSensorySettingsContentProps {
  settings: HeartSensorySettings;
  onChange: (next: HeartSensorySettings) => void;
  autoAdvance: boolean;
  onToggleAutoAdvance: () => void;
  isDark: boolean;
  isAr: boolean;
  /** Optional external vibration toggle callback so WorshipPrefs stays in sync */
  onToggleVibrateExtra?: (nextEnabled: boolean) => void;
}

/**
 * Reusable Tasbih & Heart Purification Sensory Settings content.
 * All voice accordions start closed and open one at a time.
 */
export const TasbihSensorySettingsContent: React.FC<TasbihSensorySettingsContentProps> = ({
  settings,
  onChange,
  autoAdvance,
  onToggleAutoAdvance,
  isDark,
  isAr,
  onToggleVibrateExtra,
}) => {
  const [expandedGroup, setExpandedGroup] = useState<'bead' | 'water' | 'heart' | null>(null);

  const update = (patch: Partial<HeartSensorySettings>) => {
    onChange({ ...settings, ...patch });
  };

  const previewSound = (kind: 'bead' | 'water' | 'heart', voice: string) => {
    unlockAudioContext();
    if (kind === 'bead') {
      playMisbahaBeadClack(1, voice as BeadSoundVoice);
    } else if (kind === 'water') {
      playMercyWaterDroplet(0, voice as WaterDropVoice);
    } else {
      playOrganicHeartbeat(0, voice as HeartbeatVoice);
    }
  };

  const renderSoundAccordion = <T extends string>(opts: {
    groupId: 'bead' | 'water' | 'heart';
    title: string;
    icon: React.ReactNode;
    enabled: boolean;
    onToggleEnabled: () => void;
    selectedVoice: T;
    voices: Array<{ id: T; labelAr: string; labelEn: string }>;
    onSelectVoice: (voice: T) => void;
  }) => {
    const isExpanded = expandedGroup === opts.groupId && opts.enabled && !settings.silentMode;
    const isDisabledBySilent = settings.silentMode;
    return (
      <div
        className={`rounded-2xl border overflow-hidden transition-colors ${
          isDark
            ? 'bg-[#0B2F25]/80 border-[#C8A24A]/24'
            : 'bg-[#FFFDF8]/90 border-[#C8A24A]/32'
        } ${isDisabledBySilent ? 'opacity-55' : ''}`}
      >
        <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              if (settings.silentMode) {
                update({ silentMode: false });
              }
              opts.onToggleEnabled();
              if (!opts.enabled) {
                setExpandedGroup(opts.groupId);
              }
            }}
            className="zahed-motion-surface flex items-center gap-2.5 min-w-0 flex-1 text-start cursor-pointer"
          >
            <span
              className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 transition-colors ${
                opts.enabled && !isDisabledBySilent
                  ? 'bg-[#0F3D2E] border-[#D4AF37] text-[#F5DC93]'
                  : isDark
                  ? 'border-[#C8A24A]/40 bg-transparent'
                  : 'border-[#9D7B2F]/45 bg-white'
              }`}
            >
              {opts.enabled && !isDisabledBySilent && <Check className="w-3 h-3 stroke-[3.2]" />}
            </span>
            <span className={isDark ? 'text-[#DFC178]' : 'text-[#0F3D2E]'}>{opts.icon}</span>
            <span className="text-xs sm:text-sm font-bold break-words leading-snug">{opts.title}</span>
          </button>

          {opts.enabled && !isDisabledBySilent && (
            <button
              type="button"
              onClick={() => setExpandedGroup(isExpanded ? null : opts.groupId)}
              aria-expanded={isExpanded}
              className={`zahed-motion-surface inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-colors cursor-pointer shrink-0 ${
                isDark
                  ? 'bg-[#124536] text-[#F5DE9F] hover:bg-[#175542]'
                  : 'bg-[#EFE8D5] text-[#0F3D2E] hover:bg-[#E5DAC0]'
              }`}
            >
              <span className="whitespace-nowrap">
                {isAr
                  ? opts.voices.find((v) => v.id === opts.selectedVoice)?.labelAr
                  : opts.voices.find((v) => v.id === opts.selectedVoice)?.labelEn}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}
        </div>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div
                className={`px-3 pb-2.5 pt-1.5 space-y-1.5 border-t ${
                  isDark ? 'border-[#C8A24A]/18' : 'border-[#C8A24A]/22'
                }`}
              >
                {opts.voices.map((voice) => {
                  const active = opts.selectedVoice === voice.id;
                  return (
                    <div
                      key={voice.id}
                      className={`rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-2 border transition-colors ${
                        active
                          ? isDark
                            ? 'bg-[#144A39] border-[#D4AF37]/75 text-[#FCF2D4]'
                            : 'bg-[#F4ECD7] border-[#C8A24A] text-[#0F3D2E]'
                          : isDark
                          ? 'bg-[#08221B]/75 border-transparent text-[#CFE0D7] hover:border-[#C8A24A]/30'
                          : 'bg-[#F8F4EA] border-transparent text-[#2B4B3F] hover:border-[#C8A24A]/40'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          opts.onSelectVoice(voice.id);
                          previewSound(opts.groupId, voice.id);
                        }}
                        className="zahed-motion-surface flex items-center gap-2 min-w-0 flex-1 text-start cursor-pointer py-0.5"
                      >
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            active
                              ? 'bg-[#0F3D2E] border-[#D4AF37] text-[#F5DC93]'
                              : isDark
                              ? 'border-[#C8A24A]/45'
                              : 'border-[#9B7A2C]/45'
                          }`}
                        >
                          {active && <Check className="w-2.5 h-2.5 stroke-[3.2]" />}
                        </span>
                        <span className="text-xs font-bold break-words leading-snug">
                          {isAr ? voice.labelAr : voice.labelEn}
                        </span>
                      </button>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.88 }}
                        onClick={() => previewSound(opts.groupId, voice.id)}
                        aria-label={isAr ? 'استماع للصوت' : 'Preview sound'}
                        title={isAr ? 'استماع' : 'Preview'}
                        className={`zahed-motion-surface w-8 h-8 rounded-full flex items-center justify-center border shrink-0 transition-colors cursor-pointer ${
                          isDark
                            ? 'bg-[#0D3529] border-[#C8A24A]/40 text-[#F2D586] hover:bg-[#16503E]'
                            : 'bg-white border-[#C8A24A]/45 text-[#0F3D2E] hover:bg-[#EFE6CF]'
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-2 gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => update({ silentMode: !settings.silentMode })}
                  className={`zahed-motion-surface rounded-2xl px-3 py-2.5 border flex items-center justify-center gap-2 text-xs font-extrabold transition-colors cursor-pointer ${
                    settings.silentMode
                      ? isDark
                        ? 'bg-rose-950/60 border-rose-400/55 text-rose-200'
                        : 'bg-rose-50 border-rose-400/60 text-rose-800'
                      : isDark
                      ? 'bg-[#0B2F25]/80 border-[#C8A24A]/28 text-[#E8D7AC]'
                      : 'bg-[#FFFDF8] border-[#C8A24A]/32 text-[#0F3D2E]'
                  }`}
                >
                  {settings.silentMode ? (
                    <VolumeX className="w-4 h-4 shrink-0" />
                  ) : (
                    <Volume2 className="w-4 h-4 shrink-0 text-[#C8A24A]" />
                  )}
                  <span className="whitespace-nowrap">
                    {isAr
                      ? settings.silentMode
                        ? 'صامت مفعّل'
                        : 'الوضع الصامت'
                      : settings.silentMode
                      ? 'Muted'
                      : 'Silent Mode'}
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    const nextVib = !settings.gentleVibrate;
                    update({ gentleVibrate: nextVib });
                    onToggleVibrateExtra?.(nextVib);
                    if (nextVib) {
                      triggerGentleVibration(true, 22);
                    }
                  }}
                  className={`zahed-motion-surface rounded-2xl px-3 py-2.5 border flex items-center justify-center gap-2 text-xs font-extrabold transition-colors cursor-pointer ${
                    settings.gentleVibrate
                      ? isDark
                        ? 'bg-[#144B3A] border-[#D4AF37]/75 text-[#FCF2D4]'
                        : 'bg-[#0F3D2E] border-[#0F3D2E] text-[#FAF4E3]'
                      : isDark
                      ? 'bg-[#0B2F25]/80 border-[#C8A24A]/28 text-[#9EB8AC]'
                      : 'bg-[#FFFDF8] border-[#C8A24A]/32 text-[#526B60]'
                  }`}
                >
                  <Vibrate className="w-4 h-4 shrink-0" />
                  <span className="whitespace-nowrap">
                    {isAr ? 'اهتزاز لطيف' : 'Gentle Haptic'}
                  </span>
                </motion.button>
              </div>

              {renderSoundAccordion({
                groupId: 'bead',
                title: isAr ? 'صوت خرز السبحة' : 'Misbaha Bead Sound',
                icon: <CircleDot className="w-4 h-4 shrink-0" />,
                enabled: settings.beadSound,
                onToggleEnabled: () => update({ beadSound: !settings.beadSound }),
                selectedVoice: settings.beadVoice,
                voices: BEAD_VOICE_OPTIONS,
                onSelectVoice: (beadVoice) => update({ beadVoice, beadSound: true, silentMode: false }),
              })}

              {renderSoundAccordion({
                groupId: 'water',
                title: isAr ? 'صوت قطرات الماء' : 'Water Droplet Sound',
                icon: <Droplets className="w-4 h-4 shrink-0" />,
                enabled: settings.waterDropSound,
                onToggleEnabled: () => update({ waterDropSound: !settings.waterDropSound }),
                selectedVoice: settings.waterDropVoice,
                voices: WATER_VOICE_OPTIONS,
                onSelectVoice: (waterDropVoice) =>
                  update({ waterDropVoice, waterDropSound: true, silentMode: false }),
              })}

              {renderSoundAccordion({
                groupId: 'heart',
                title: isAr ? 'صوت نبض القلب' : 'Heartbeat Sound',
                icon: <HeartPulse className="w-4 h-4 shrink-0" />,
                enabled: settings.heartbeatSound,
                onToggleEnabled: () => update({ heartbeatSound: !settings.heartbeatSound }),
                selectedVoice: settings.heartbeatVoice,
                voices: HEARTBEAT_VOICE_OPTIONS,
                onSelectVoice: (heartbeatVoice) =>
                  update({ heartbeatVoice, heartbeatSound: true, silentMode: false }),
              })}

              <div
                className={`rounded-2xl border p-3 space-y-2.5 ${
                  isDark
                    ? 'bg-[#0B2F25]/80 border-[#C8A24A]/24'
                    : 'bg-[#FFFDF8]/90 border-[#C8A24A]/32'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold">
                    {isAr ? 'طريقة عرض العداد' : 'Counter Display'}
                  </span>
                  <div
                    className={`inline-flex rounded-xl p-0.5 border ${
                      isDark
                        ? 'bg-[#071E17] border-[#C8A24A]/28'
                        : 'bg-[#EFE8D5] border-[#C8A24A]/32'
                    }`}
                  >
                    {(['up', 'down'] as const).map((dirMode) => {
                      const active = settings.countDirection === dirMode;
                      return (
                        <button
                          key={dirMode}
                          type="button"
                          onClick={() => update({ countDirection: dirMode })}
                          className={`zahed-motion-surface px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? isDark
                                ? 'bg-[#16503D] text-[#FCF0C8]'
                                : 'bg-[#0F3D2E] text-[#FAF4E3]'
                              : isDark
                              ? 'text-[#A5BCB1]'
                              : 'text-[#4B6358]'
                          }`}
                        >
                          {dirMode === 'up'
                            ? isAr
                              ? 'تصاعدي'
                              : 'Count Up'
                            : isAr
                            ? 'تنازلي'
                            : 'Countdown'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onToggleAutoAdvance}
                  className="zahed-motion-surface w-full flex items-center justify-between gap-2 pt-2 border-t border-[#C8A24A]/18 cursor-pointer"
                >
                  <span className="text-xs font-bold">
                    {isAr ? 'انتقال تلقائي للذكر التالي عند الاكتمال' : 'Auto-advance to next dhikr'}
                  </span>
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 transition-colors ${
                      autoAdvance
                        ? 'bg-[#0F3D2E] border-[#D4AF37] text-[#F5DC93]'
                        : isDark
                        ? 'border-[#C8A24A]/40'
                        : 'border-[#9D7B2F]/45 bg-white'
                    }`}
                  >
                    {autoAdvance && <Check className="w-3 h-3 stroke-[3.2]" />}
                  </span>
                </button>
      </div>
    </div>
  );
};

/**
 * Standalone Tasbih & Heart Purification Sensory Settings Modal wrapper.
 */
export const TasbihSensorySettingsModal: React.FC<
  TasbihSensorySettingsContentProps & {
    open: boolean;
    onClose: () => void;
  }
> = ({ open, onClose, isDark, isAr, ...contentProps }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[75] bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 22, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            dir={isAr ? 'rtl' : 'ltr'}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md max-h-[84vh] flex flex-col rounded-3xl border overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.45)] ${
              isDark
                ? 'bg-[#09271F] border-[#C8A24A]/50 text-[#FAF2DC]'
                : 'bg-[#F8F3E6] border-[#C8A24A]/60 text-[#0F3D2E]'
            }`}
          >
            <div
              className={`px-4 py-3.5 border-b flex items-center justify-between gap-3 shrink-0 ${
                isDark
                  ? 'bg-[#0E372B] border-[#C8A24A]/25'
                  : 'bg-[#EFE8D5] border-[#C8A24A]/28'
              }`}
            >
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-[#C8A24A]" />
                <h3 className="font-editorial text-sm sm:text-base font-bold">
                  {isAr ? 'الأصوات والسبحة' : 'Tasbih & Audio Settings'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className={`zahed-motion-surface p-1.5 rounded-xl transition-colors cursor-pointer ${
                  isDark
                    ? 'text-[#E3C67D] hover:bg-white/10'
                    : 'text-[#0F3D2E] hover:bg-[#0F3D2E]/10'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3.5 flex-1 overflow-y-auto zahed-scroll-contain custom-scrollbar">
              <TasbihSensorySettingsContent isDark={isDark} isAr={isAr} {...contentProps} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Istighfar Formula Picker Modal — lets the user pick which authentic Istighfar wording
 * moves their heart most.
 */
export const IstighfarFormulaModal: React.FC<{
  open: boolean;
  selectedId: IstighfarFormulaOption['id'];
  onSelect: (id: IstighfarFormulaOption['id']) => void;
  onClose: () => void;
  isDark: boolean;
  isAr: boolean;
}> = ({ open, selectedId, onSelect, onClose, isDark, isAr }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[75] bg-black/55 backdrop-blur-sm flex items-start justify-center pt-12 sm:pt-20 pb-6 px-3 sm:px-4 overflow-hidden"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            dir={isAr ? 'rtl' : 'ltr'}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md max-h-[80vh] flex flex-col rounded-3xl border overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.45)] ${
              isDark
                ? 'bg-[#09271F] border-[#C8A24A]/50 text-[#FAF2DC]'
                : 'bg-[#F8F3E6] border-[#C8A24A]/60 text-[#0F3D2E]'
            }`}
          >
            <div
              className={`shrink-0 px-5 py-4 border-b flex items-center justify-between gap-3 ${
                isDark
                  ? 'bg-[#0E372B] border-[#C8A24A]/25'
                  : 'bg-[#EFE8D5] border-[#C8A24A]/28'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <TriColorHeartBadge className="w-6 h-6 shrink-0" />
                <h3 className="font-editorial text-sm sm:text-base font-bold leading-snug">
                  {isAr
                    ? 'اختر صيغة الاستغفار التي يخشع لها قلبك'
                    : 'Choose the Istighfar wording closest to your heart'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className={`zahed-motion-surface p-1.5 rounded-xl transition-colors cursor-pointer shrink-0 ${
                  isDark
                    ? 'text-[#E3C67D] hover:bg-white/10'
                    : 'text-[#0F3D2E] hover:bg-[#0F3D2E]/10'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 min-h-0 p-4 space-y-2.5 overflow-y-auto custom-scrollbar">
              {ISTIGHFAR_FORMULAS.map((formula) => {
                const isSelected = formula.id === selectedId;
                return (
                  <motion.button
                    key={formula.id}
                    type="button"
                    whileTap={{ scale: 0.985 }}
                    onClick={() => {
                      onSelect(formula.id);
                      onClose();
                    }}
                    className={`zahed-motion-surface w-full text-start rounded-2xl p-3.5 border transition-colors cursor-pointer flex items-start gap-3 ${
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
                      <p
                        dir="rtl"
                        className={`font-arabic text-lg sm:text-xl font-bold leading-relaxed ${
                          isDark ? 'text-[#FCF4DD]' : 'text-[#0F3D2E]'
                        }`}
                      >
                        {formula.textAr}
                      </p>
                      {!isAr && (
                        <>
                          <p
                            dir="ltr"
                            className={`text-[11px] font-medium mt-1 ${
                              isDark ? 'text-[#D6B86C]' : 'text-[#8C6B23]'
                            }`}
                          >
                            {formula.transliteration}
                          </p>
                          <p
                            className={`text-xs mt-1 leading-snug ${
                              isDark ? 'text-[#C2D4CB]' : 'text-[#3F574C]'
                            }`}
                          >
                            {formula.meaningEn}
                          </p>
                        </>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface ActiveParticle {
  id: number;
}

/**
 * Measures the cloud's actual inner safe width via ResizeObserver and computes
 * the exact font size (fit-to-width) so a single line of text NEVER overflows
 * the cloud edges in any language or formula length.
 */
const CloudFitText: React.FC<{
  text: string;
  isChallengeMode: boolean;
  isGoldStage: boolean;
}> = ({ text, isChallengeMode, isGoldStage }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLSpanElement | null>(null);
  const maxFontPx = isChallengeMode ? 23 : 21;
  const minFontPx = 7;
  const [fitState, setFitState] = useState<{ fontSize: number; scale: number }>({
    fontSize: maxFontPx,
    scale: 1,
  });

  const recompute = () => {
    const container = containerRef.current;
    const span = measureRef.current;
    if (!container || !span) return;
    const availableW = container.clientWidth;
    if (availableW <= 0) return;

    // Measure natural width at maxFontPx
    span.style.fontSize = `${maxFontPx}px`;
    const naturalW = span.scrollWidth;
    if (naturalW <= 0) return;

    if (naturalW <= availableW) {
      setFitState({ fontSize: maxFontPx, scale: 1 });
      return;
    }

    // Proportional starting guess, then refine down until it fits cleanly
    let computedPx = Math.floor((maxFontPx * (availableW / naturalW)) * 10) / 10;
    computedPx = Math.max(minFontPx, Math.min(maxFontPx, computedPx));
    span.style.fontSize = `${computedPx}px`;

    let guard = 0;
    while (span.scrollWidth > availableW && computedPx > minFontPx && guard < 18) {
      computedPx = Math.max(minFontPx, Math.floor((computedPx - 0.5) * 10) / 10);
      span.style.fontSize = `${computedPx}px`;
      guard++;
    }

    // Mathematical fallback scale if an exceptionally long phrase (e.g. Ibrahimiyyah) still exceeds width at minFontPx
    const finalW = span.scrollWidth;
    const scale = finalW > availableW && finalW > 0 ? Math.max(0.45, availableW / finalW) : 1;
    setFitState({ fontSize: computedPx, scale });
  };

  useLayoutEffect(() => {
    recompute();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => recompute());
    ro.observe(container);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, isChallengeMode]);

  useEffect(() => {
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => recompute());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, isChallengeMode]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center overflow-hidden"
    >
      {/* Hidden intrinsic measurement probe (identical font family/weight, unaffected by scale) */}
      <span
        ref={measureRef}
        aria-hidden="true"
        className="font-arabic font-bold whitespace-nowrap pointer-events-none invisible fixed -top-[9999px] left-0"
      >
        {text}
      </span>

      <span
        className="font-arabic font-bold text-center select-none whitespace-nowrap leading-none origin-center"
        style={{
          fontSize: `${fitState.fontSize}px`,
          transform: fitState.scale < 0.995 ? `scale(${fitState.scale})` : undefined,
          color: isGoldStage ? '#7B540B' : '#124635',
          textShadow: isGoldStage
            ? '0 1px 0 rgba(255,250,232,0.92), 0 0 10px rgba(212,175,55,0.45)'
            : '0 1px 0 rgba(255,255,255,0.88), 0 2px 6px rgba(15,61,46,0.16)',
        }}
      >
        {text}
      </span>
    </div>
  );
};

interface HeartPurificationStageProps {
  dhikrId: string;
  dhikrCloudLabel: string;
  isIstighfar: boolean;
  isChallengeMode?: boolean;
  currentCount: number;
  targetCount: number;
  remaining: number;
  countDirection?: 'up' | 'down';
  tapSeq: number;
  isDark: boolean;
  isAr: boolean;
  ofWord: string;
  remainingWord: string;
  completedWord: string;
  showCompletionBanner: boolean;
  onTapHeart: () => void;
  onRepeat: () => void;
  onNextDhikr: () => void;
  onDismissCompletion: () => void;
  tapZonePointerHandlers: {
    onPointerDown: () => void;
    onPointerUp: () => void;
    onPointerLeave: () => void;
    onPointerCancel: () => void;
  };
}

/**
 * Centerpiece: Cloud of Mercy & 3-Stage Heart Purification Animation Stage.
 * - Entrance choreography: Heart blooms gently from small in place; Cloud glides smoothly in from the side.
 * - Dhikr transition choreography: Cloud smoothly enlarges & glides down over the heart to veil it,
 *   engraves the new Dhikr inside the cloud while quietly resetting the heart behind it, then ascends
 *   in lockstep back to its resting position unveiling the fresh heart!
 * - Zero key-remount flicker (uses useAnimationControls for silky uninterrupted spring motion).
 * - Exact natural sequence:
 *   t=0ms   -> Cloud releases crystal droplet (gravity-accelerated fall 0->320ms)
 *   t=320ms -> Droplet lands on heart crown -> real water drop audio + crown shimmer + liquid wash down heart
 *   t=540ms -> Heart performs realistic 2-phase lub-dub beat synced to real recorded heartbeat audio
 *   t=620ms -> Run-off droplet drips off bottom tip of heart toward earth
 *   t=810ms -> Natural soft sand/earth water absorption bloom (ZERO drawn wireframe circles!)
 */
export const HeartPurificationStage: React.FC<HeartPurificationStageProps> = ({
  dhikrId,
  dhikrCloudLabel,
  isIstighfar,
  isChallengeMode = false,
  currentCount,
  targetCount,
  remaining,
  countDirection = 'up',
  tapSeq,
  isDark,
  isAr,
  ofWord,
  remainingWord,
  completedWord,
  showCompletionBanner,
  onTapHeart,
  onRepeat,
  onNextDhikr,
  onDismissCompletion,
  tapZonePointerHandlers,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const progress = targetCount > 0 ? Math.min(1, Math.max(0, currentCount / targetCount)) : 0;
  const isComplete = targetCount > 0 && currentCount >= targetCount;

  // Imperative Framer Motion controls — NEVER unmount/remount DOM nodes on tap!
  const cloudPulseControls = useAnimationControls();
  const cloudVeilControls = useAnimationControls();
  const heartBeatControls = useAnimationControls();

  // Visual state held briefly during the Cloud Veil Transition so the previous heart
  // stays intact behind the descending cloud and swaps cleanly while fully veiled!
  const [displayedProgress, setDisplayedProgress] = useState(progress);
  const [displayedIsIstighfar, setDisplayedIsIstighfar] = useState(isIstighfar);
  const [displayedCloudLabel, setDisplayedCloudLabel] = useState(dhikrCloudLabel);
  const [isVeiling, setIsVeiling] = useState(false);
  const [cloudLabelSeq, setCloudLabelSeq] = useState(0);

  const veilLockRef = useRef(false);
  const latestProgressRef = useRef(progress);
  const prevDhikrIdRef = useRef(dhikrId);
  const veilTimersRef = useRef<number[]>([]);

  latestProgressRef.current = progress;

  useEffect(() => {
    if (!veilLockRef.current) {
      setDisplayedProgress(progress);
    }
  }, [progress]);

  // Keep label in sync if user edits formula/text without changing dhikrId
  useEffect(() => {
    if (!veilLockRef.current && prevDhikrIdRef.current === dhikrId) {
      setDisplayedIsIstighfar(isIstighfar);
      setDisplayedCloudLabel(dhikrCloudLabel);
    }
  }, [dhikrId, isIstighfar, dhikrCloudLabel]);

  // Cinematic Cloud Veil Transition when moving between Dhikr items
  useEffect(() => {
    if (prevDhikrIdRef.current === dhikrId) return;
    prevDhikrIdRef.current = dhikrId;

    veilTimersRef.current.forEach((id) => window.clearTimeout(id));
    veilTimersRef.current = [];

    if (prefersReducedMotion) {
      veilLockRef.current = false;
      setIsVeiling(false);
      setDisplayedIsIstighfar(isIstighfar);
      setDisplayedCloudLabel(dhikrCloudLabel);
      setDisplayedProgress(latestProgressRef.current);
      return;
    }

    // Freeze heart visual state so completed golden heart doesn't snap before being veiled
    veilLockRef.current = true;
    setIsVeiling(true);

    // Phase 1 (0 -> 480ms): Cloud enlarges & glides smoothly down to veil the heart
    void cloudVeilControls.start({
      y: 120,
      scale: 1.52,
      transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
    });

    // Phase 2 (at 480ms): Heart is veiled -> reveal new Dhikr on cloud & quietly swap heart behind it
    const tSwap = window.setTimeout(() => {
      setDisplayedIsIstighfar(isIstighfar);
      setDisplayedCloudLabel(dhikrCloudLabel);
      setCloudLabelSeq((s) => s + 1);
      veilLockRef.current = false;
      setDisplayedProgress(latestProgressRef.current);
    }, 480);

    // Phase 3 (at 1080ms): Glide cloud + engraved Dhikr text back up in lockstep, unveiling fresh heart!
    const tAscend = window.setTimeout(() => {
      void cloudVeilControls.start({
        y: 0,
        scale: 1,
        transition: { duration: 0.64, ease: [0.22, 1, 0.36, 1] },
      });
    }, 1080);

    const tFinish = window.setTimeout(() => {
      setIsVeiling(false);
    }, 1740);

    veilTimersRef.current.push(tSwap, tAscend, tFinish);
  }, [dhikrId, isIstighfar, dhikrCloudLabel, prefersReducedMotion, cloudVeilControls]);

  // Lightweight particle queues
  const [droplets, setDroplets] = useState<ActiveParticle[]>([]);
  const [washWaves, setWashWaves] = useState<ActiveParticle[]>([]);
  const [runoffDrops, setRunoffDrops] = useState<ActiveParticle[]>([]);
  const [earthSoaks, setEarthSoaks] = useState<ActiveParticle[]>([]);

  const timersRef = useRef<number[]>([]);
  const prevTapSeqRef = useRef(tapSeq);

  // Preload all 5 optimized WebP assets so stage transitions have zero flash
  useEffect(() => {
    Object.values(HEART_PURIFICATION_ASSETS).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      veilTimersRef.current.forEach((id) => window.clearTimeout(id));
      veilTimersRef.current = [];
    };
  }, []);

  // Synchronized Organic Tap Physics Sequence
  useEffect(() => {
    if (tapSeq === prevTapSeqRef.current) return;
    prevTapSeqRef.current = tapSeq;
    if (tapSeq <= 0) return;

    const id = tapSeq;

    // 1) t = 0ms: Cloud gently ripples & releases a gravity-accelerated crystal droplet
    if (!prefersReducedMotion) {
      void cloudPulseControls.start({
        scale: [1, 1.026, 0.992, 1],
        y: [0, 2.5, -1, 0],
        transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
      });
      setDroplets((prev) => [...prev.slice(-4), { id }]);
    }

    // 2) t = 320ms: Droplet strikes heart crown -> gentle crown shimmer + liquid wash flowing down heart
    const tImpact = window.setTimeout(() => {
      if (!prefersReducedMotion) {
        setWashWaves((prev) => [...prev.slice(-3), { id }]);
      }
    }, HEART_TAP_TIMING.DROPLET_IMPACT_MS);

    // 3) t = 540ms: AFTER water lands & begins washing heart -> authentic 2-stage Lub-Dub beat!
    // Matches the exact 300ms S1->S2 cadence of heartbeat-real.mp3
    const tBeat = window.setTimeout(() => {
      if (!prefersReducedMotion) {
        void heartBeatControls.start({
          scale: [1, 1.082, 1.012, 1.052, 0.996, 1],
          transition: {
            duration: 0.58,
            times: [0, 0.14, 0.36, 0.55, 0.8, 1],
            ease: [0.25, 0.85, 0.35, 1],
          },
        });
      }
    }, HEART_TAP_TIMING.HEARTBEAT_START_MS);

    // 4) t = 620ms: Tiny glistening run-off drop leaves the bottom apex of the heart
    const tRunoff = window.setTimeout(() => {
      if (!prefersReducedMotion) {
        setRunoffDrops((prev) => [...prev.slice(-3), { id }]);
      }
    }, HEART_TAP_TIMING.RUNOFF_DROP_MS);

    // 5) t = 810ms: Earth softly drinks the run-off water drop (natural sand absorption bloom)
    const tSoak = window.setTimeout(() => {
      if (!prefersReducedMotion) {
        setEarthSoaks((prev) => [...prev.slice(-3), { id }]);
      }
    }, HEART_TAP_TIMING.EARTH_ABSORB_MS);

    // Cleanups
    const c1 = window.setTimeout(() => setDroplets((p) => p.filter((x) => x.id !== id)), 560);
    const c2 = window.setTimeout(() => setWashWaves((p) => p.filter((x) => x.id !== id)), 1120);
    const c3 = window.setTimeout(() => setRunoffDrops((p) => p.filter((x) => x.id !== id)), 1050);
    const c4 = window.setTimeout(() => setEarthSoaks((p) => p.filter((x) => x.id !== id)), 2450);

    timersRef.current.push(tImpact, tBeat, tRunoff, tSoak, c1, c2, c3, c4);
  }, [tapSeq, prefersReducedMotion, cloudPulseControls, heartBeatControls]);

  // =========================================================================
  // 3-STAGE DYNAMIC COLOR WASH LOGIC (Divided evenly into THIRDS for ANY N)
  // Driven by displayedProgress so the heart stays visually steady while veiled
  // =========================================================================
  const washStyles = useMemo(() => {
    const p = displayedProgress;
    const THIRD = 1 / 3;
    const TWO_THIRDS = 2 / 3;

    let silverOpacity = 0;
    let silverMask: string | undefined;
    if (p > 0 && p < THIRD) {
      const t1 = p / THIRD;
      const revealPct = t1 * 108;
      const solidStop = Math.max(0, revealPct - 20);
      const fadeStop = Math.min(100, revealPct + 18);
      silverOpacity = 0.28 + t1 * 0.72;
      silverMask = `linear-gradient(to bottom, #000 0%, #000 ${solidStop.toFixed(1)}%, transparent ${fadeStop.toFixed(1)}%)`;
    } else if (p >= THIRD) {
      silverOpacity = 1;
      silverMask = undefined;
    }

    const isMiddleThird = p >= THIRD && p < TWO_THIRDS;
    const silverPolishStrength = isMiddleThird ? (p - THIRD) / THIRD : 0;

    let goldOpacity = 0;
    let goldMask: string | undefined;
    if (p >= TWO_THIRDS && p < 1) {
      const t3 = (p - TWO_THIRDS) / (1 - TWO_THIRDS);
      const revealPct = t3 * 110;
      const solidStop = Math.max(0, revealPct - 20);
      const fadeStop = Math.min(100, revealPct + 18);
      goldOpacity = 0.35 + t3 * 0.65;
      goldMask = `linear-gradient(to bottom, #000 0%, #000 ${solidStop.toFixed(1)}%, transparent ${fadeStop.toFixed(1)}%)`;
    } else if (p >= 1) {
      goldOpacity = 1;
      goldMask = undefined;
    }

    let cloudFilter = 'brightness(0.96) saturate(0.9)';
    let cloudAuraOpacity = 0.14;
    if (p >= TWO_THIRDS) {
      const t3 = Math.min(1, (p - TWO_THIRDS) / (1 - TWO_THIRDS));
      const b = 1.03 + t3 * 0.08;
      const s = 1.0 + t3 * 0.16;
      const glowAlpha = (0.22 + t3 * 0.34).toFixed(2);
      cloudFilter = `brightness(${b.toFixed(2)}) saturate(${s.toFixed(2)}) drop-shadow(0 0 18px rgba(212,175,55,${glowAlpha}))`;
      cloudAuraOpacity = 0.35 + t3 * 0.45;
    } else if (p >= THIRD) {
      const t2 = (p - THIRD) / THIRD;
      const b = 0.98 + t2 * 0.05;
      cloudFilter = `brightness(${b.toFixed(2)}) saturate(0.98) drop-shadow(0 0 12px rgba(235,240,245,0.28))`;
      cloudAuraOpacity = 0.22 + t2 * 0.15;
    }

    return {
      silverOpacity,
      silverMask,
      isMiddleThird,
      silverPolishStrength,
      goldOpacity,
      goldMask,
      cloudFilter,
      cloudAuraOpacity,
    };
  }, [displayedProgress]);

  // Curved golden progress arc geometry
  const arcMetrics = useMemo(() => {
    const t = isChallengeMode ? (currentCount % 1000) / 1000 : progress;
    const x0 = isAr ? 250 : 30;
    const y0 = 14;
    const cx = 140;
    const cy = 44;
    const x2 = isAr ? 30 : 250;
    const y2 = 14;

    const oneMinusT = 1 - t;
    const knobX = oneMinusT * oneMinusT * x0 + 2 * oneMinusT * t * cx + t * t * x2;
    const knobY = oneMinusT * oneMinusT * y0 + 2 * oneMinusT * t * cy + t * t * y2;

    return {
      pathD: `M ${x0} ${y0} Q ${cx} ${cy} ${x2} ${y2}`,
      knobX,
      knobY,
    };
  }, [progress, isAr, isChallengeMode, currentCount]);

  const silverLayerStyle: React.CSSProperties = {
    opacity: washStyles.silverOpacity,
    ...(washStyles.silverMask
      ? {
          maskImage: washStyles.silverMask,
          WebkitMaskImage: washStyles.silverMask,
        }
      : {}),
  };

  const goldLayerStyle: React.CSSProperties = {
    opacity: washStyles.goldOpacity,
    ...(washStyles.goldMask
      ? {
          maskImage: washStyles.goldMask,
          WebkitMaskImage: washStyles.goldMask,
        }
      : {}),
  };

  const heartSilhouetteMaskStyle: React.CSSProperties = {
    maskImage: `url(${HEART_PURIFICATION_ASSETS.heartSilver})`,
    WebkitMaskImage: `url(${HEART_PURIFICATION_ASSETS.heartSilver})`,
    maskSize: 'contain',
    WebkitMaskSize: 'contain',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskPosition: 'center',
    WebkitMaskPosition: 'center',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.3 }}
      className="relative w-full max-w-[390px] mx-auto flex flex-col items-center select-none pt-1 pb-0.5 overflow-visible"
    >
      {/* ================================================================= */}
      {/* 1. CLOUD OF MERCY — Glides gracefully in & veils heart on switch  */}
      {/* ================================================================= */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1, x: 0, scale: 1 }
            : { opacity: 0, x: isAr ? 165 : -165, scale: 0.9 }
        }
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{
          duration: 1.05,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`relative flex items-center justify-center pointer-events-none ${
          isChallengeMode
            ? 'w-[366px] sm:w-[452px] max-w-[96vw] h-[168px] sm:h-[202px]'
            : 'w-[326px] sm:w-[376px] max-w-[92vw] h-[140px] sm:h-[160px]'
        } ${
          isVeiling ? 'z-[46]' : 'z-20'
        }`}
      >
        {/* Progressive atmospheric halo behind the cloud */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: isVeiling ? 0.52 : washStyles.cloudAuraOpacity,
            scale: isComplete && !prefersReducedMotion ? [1, 1.06, 1] : 1,
          }}
          transition={
            isComplete && !prefersReducedMotion
              ? { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.5 }
          }
          className="absolute inset-x-4 inset-y-2 rounded-full blur-2xl"
          style={{
            background:
              displayedProgress >= 2 / 3
                ? 'radial-gradient(circle, rgba(212,175,55,0.48) 0%, rgba(244,239,225,0.22) 55%, transparent 78%)'
                : displayedProgress >= 1 / 3
                ? 'radial-gradient(circle, rgba(236,242,248,0.42) 0%, rgba(200,162,74,0.14) 60%, transparent 80%)'
                : isDark
                ? 'radial-gradient(circle, rgba(164,185,175,0.22) 0%, transparent 75%)'
                : 'radial-gradient(circle, rgba(200,185,150,0.28) 0%, transparent 75%)',
          }}
        />

        {/* Cloud Veil Transition Wrapper — scales & glides BOTH cloud + engraved text in 100% lockstep! */}
        <motion.div
          animate={cloudVeilControls}
          className="relative w-full h-full flex items-center justify-center will-change-transform"
        >
          {/* Continuous serene organic floating drift */}
          <motion.div
            animate={
              prefersReducedMotion || isVeiling
                ? undefined
                : {
                    y: [0, -4.5, 0, -2.5, 0],
                    x: [0, 2.5, 0, -2.5, 0],
                  }
            }
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* Imperative tap pulse — wraps BOTH cloud image & dynamic engraved calligraphy so they pulse as one! */}
            <motion.div
              animate={cloudPulseControls}
              className="relative w-full h-full flex items-center justify-center will-change-transform"
            >
              <img
                src={
                  displayedIsIstighfar && !isChallengeMode
                    ? HEART_PURIFICATION_ASSETS.cloud
                    : HEART_PURIFICATION_ASSETS.cloudBlank
                }
                alt={
                  displayedIsIstighfar && !isChallengeMode
                    ? isAr
                      ? 'غيمة الرحمة — اللهم تب علينا لنتوب'
                      : 'Cloud of Mercy'
                    : displayedCloudLabel || (isAr ? 'غيمة الذكر' : 'Cloud of Dhikr')
                }
                loading="eager"
                decoding="sync"
                draggable={false}
                className="w-full h-full object-contain drop-shadow-[0_10px_18px_rgba(15,61,46,0.12)] transition-[filter] duration-500"
                style={{ filter: washStyles.cloudFilter }}
              />

              {/* Engraved Dynamic Dhikr Calligraphy inside the Blank Cloud — strict single-line fit-to-width */}
              {(!displayedIsIstighfar || isChallengeMode) && displayedCloudLabel && (
                <motion.div
                  key={`cloud-dhikr-${cloudLabelSeq}-${displayedCloudLabel}`}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  dir="rtl"
                  className={`absolute inset-0 flex items-center justify-center ${
                    isChallengeMode
                      ? 'px-[16%] pt-[11%] pb-[11%]'
                      : 'px-[18%] pt-[11%] pb-[12%]'
                  }`}
                >
                  <CloudFitText
                    text={displayedCloudLabel}
                    isChallengeMode={isChallengeMode}
                    isGoldStage={displayedProgress >= 2 / 3}
                  />
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Falling Luminous Crystal Mercy Droplets (gravity fall: 0ms -> 320ms) */}
        <div
          aria-hidden="true"
          className={`absolute left-1/2 -translate-x-1/2 bottom-[6px] w-8 h-[72px] overflow-visible pointer-events-none z-30 transition-opacity duration-200 ${
            isVeiling ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {/* Delicate ambient condensation bead at base of cloud */}
          {!isComplete && (
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.3, 0.68, 0.3], scale: [0.9, 1.06, 0.9] }
              }
              transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-1/2 -translate-x-1/2 top-0 w-2 h-2.5 rounded-full"
              style={{
                background:
                  progress >= 2 / 3
                    ? 'radial-gradient(circle at 35% 30%, #FFFDF5 0%, #F2D27A 65%, rgba(200,162,74,0.22) 100%)'
                    : 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #D9E8F2 65%, rgba(192,196,200,0.18) 100%)',
              }}
            />
          )}

          <AnimatePresence>
            {droplets.map((drop) => (
              <motion.svg
                key={drop.id}
                viewBox="0 0 24 34"
                initial={{ y: -2, opacity: 0.15, scaleX: 0.7, scaleY: 0.72 }}
                animate={{
                  y: [0, 14, 54],
                  opacity: [0.92, 1, 0.95],
                  scaleX: [0.88, 0.82, 1.08],
                  scaleY: [0.92, 1.24, 0.84],
                }}
                exit={{ opacity: 0, scale: 0.35, transition: { duration: 0.09 } }}
                transition={{
                  duration: HEART_TAP_TIMING.DROPLET_IMPACT_MS / 1000,
                  ease: [0.42, 0, 0.92, 0.96],
                }}
                className="absolute left-1/2 -translate-x-1/2 top-0 w-4 h-6 drop-shadow-[0_4px_8px_rgba(148,186,214,0.45)]"
              >
                <defs>
                  <radialGradient id={`drop-grad-${drop.id}`} cx="38%" cy="32%" r="68%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                    <stop
                      offset="48%"
                      stopColor={progress >= 2 / 3 ? '#F7E3A8' : '#DCECF7'}
                      stopOpacity="0.92"
                    />
                    <stop
                      offset="100%"
                      stopColor={progress >= 2 / 3 ? '#C8A24A' : '#8EB0C9'}
                      stopOpacity="0.76"
                    />
                  </radialGradient>
                </defs>
                <path
                  d="M12 2 C12 2 21 15.2 21 22.2 C21 27.4 16.97 31.6 12 31.6 C7.03 31.6 3 27.4 3 22.2 C3 15.2 12 2 12 2 Z"
                  fill={`url(#drop-grad-${drop.id})`}
                  stroke="rgba(255,255,255,0.78)"
                  strokeWidth="0.9"
                />
                <ellipse
                  cx="9.2"
                  cy="20.2"
                  rx="2.2"
                  ry="4.2"
                  transform="rotate(-14 9.2 20.2)"
                  fill="rgba(255,255,255,0.88)"
                />
              </motion.svg>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ================================================================= */}
      {/* 2. PIXEL-ALIGNED 3-STAGE HEART + NATURAL EARTH ABSORPTION         */}
      {/* ================================================================= */}
      <div className="relative w-full flex flex-col items-center -mt-1">
        {/* Entrance bloom: Heart starts small and grows smoothly into place */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { scale: 1, opacity: 1, y: 0 }
              : { scale: 0.34, opacity: 0, y: 18 }
          }
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 115,
            damping: 17,
            mass: 0.95,
          }}
          className="relative z-20"
        >
          {/* Pure Framer Motion Interactive Heart Button — ZERO rectangular tap box! */}
          <button
            type="button"
            onClick={onTapHeart}
            {...tapZonePointerHandlers}
            aria-label={isAr ? 'عد الاستغفار وتطهير القلب' : 'Count and purify heart'}
            className="zahed-motion-surface relative w-[146px] h-[184px] sm:w-[160px] sm:h-[202px] flex items-center justify-center cursor-pointer touch-manipulation bg-transparent border-0 p-0"
          >
            {/* Radiant golden sanctuary aura behind heart */}
            <motion.div
              aria-hidden="true"
              animate={{
                opacity: isComplete
                  ? [0.62, 0.9, 0.62]
                  : progress >= 2 / 3
                  ? 0.24 + ((progress - 2 / 3) / (1 / 3)) * 0.44
                  : progress >= 1 / 3
                  ? 0.14
                  : 0,
                scale: isComplete && !prefersReducedMotion ? [0.97, 1.07, 0.97] : 1,
              }}
              transition={
                isComplete && !prefersReducedMotion
                  ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.5 }
              }
              className="pointer-events-none absolute -inset-5 rounded-full blur-2xl"
              style={{
                background:
                  progress >= 2 / 3
                    ? 'radial-gradient(circle, rgba(212,175,55,0.5) 0%, rgba(16,185,129,0.14) 55%, transparent 75%)'
                    : 'radial-gradient(circle, rgba(210,220,230,0.34) 0%, transparent 72%)',
              }}
            />

            {/* Crown impact soft glistening mist (fires at t=320ms right as real water drop plays) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[12px] w-16 h-10 z-30 overflow-visible"
            >
              <AnimatePresence>
                {washWaves.map((s) => (
                  <motion.div key={s.id} className="relative w-full h-full">
                    <motion.span
                      initial={{ scale: 0.25, opacity: 0.72 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.46, ease: 'easeOut' }}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-4 rounded-full blur-[2px]"
                      style={{
                        background:
                          progress >= 2 / 3
                            ? 'radial-gradient(circle, rgba(255,244,200,0.85) 0%, transparent 72%)'
                            : 'radial-gradient(circle, rgba(235,246,255,0.88) 0%, transparent 72%)',
                      }}
                    />
                    {[-11, 0, 11].map((dx, i) => (
                      <motion.span
                        key={i}
                        initial={{ x: 0, y: 0, opacity: 0.9, scale: 0.85 }}
                        animate={{
                          x: dx,
                          y: i === 1 ? -9 : -6,
                          opacity: 0,
                          scale: 0.25,
                        }}
                        transition={{ duration: 0.38, ease: 'easeOut' }}
                        className="absolute left-1/2 top-1/2 w-1.5 h-1.5 rounded-full"
                        style={{
                          backgroundColor: progress >= 2 / 3 ? '#F7DD8D' : '#EBF5FC',
                        }}
                      />
                    ))}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Calm gentle idle breathing */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: isComplete ? [1, 1.018, 1] : [1, 1.01, 1] }
              }
              transition={{ duration: isComplete ? 3.4 : 4.6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full h-full"
            >
              {/* Imperative Lub-Dub Heartbeat Motion Container (synced at t=540ms with real heartbeat audio!) */}
              <motion.div
                animate={heartBeatControls}
                className="relative w-full h-full drop-shadow-[0_14px_22px_rgba(15,35,28,0.22)] will-change-transform"
              >
                {/* Layer 1 (Base): Matte Charcoal Black Heart */}
                <img
                  src={HEART_PURIFICATION_ASSETS.heartBlack}
                  alt=""
                  loading="eager"
                  decoding="sync"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                />

                {/* Layer 2: Polished Metallic Silver Heart (0% -> 33.3%) */}
                <img
                  src={HEART_PURIFICATION_ASSETS.heartSilver}
                  alt=""
                  loading="eager"
                  decoding="sync"
                  draggable={false}
                  style={silverLayerStyle}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none transition-[opacity] duration-500"
                />

                {/* Layer 3: Radiant Brushed Gold Heart (66.6% -> 100%) */}
                <img
                  src={HEART_PURIFICATION_ASSETS.heartGold}
                  alt=""
                  loading="eager"
                  decoding="sync"
                  draggable={false}
                  style={goldLayerStyle}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none transition-[opacity] duration-500"
                />

                {/* Liquid Water Wash Veil gliding smoothly down the heart surface on EVERY droplet impact! */}
                {!prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none overflow-hidden"
                    style={heartSilhouetteMaskStyle}
                  >
                    {/* Middle-third continuous soft silver polish sheen */}
                    {washStyles.isMiddleThird && (
                      <motion.div
                        animate={{ y: ['-110%', '135%'] }}
                        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute inset-x-0 top-0 h-1/2"
                        style={{
                          opacity: 0.22 + washStyles.silverPolishStrength * 0.24,
                          background:
                            'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.68) 50%, transparent 100%)',
                        }}
                      />
                    )}

                    {/* Per-droplet washing sheen gliding smoothly from crown to tip (320ms -> 760ms) */}
                    <AnimatePresence>
                      {washWaves.map((w) => (
                        <motion.div
                          key={w.id}
                          initial={{ y: '-65%', opacity: 0.72 }}
                          animate={{ y: '125%', opacity: [0.65, 0.55, 0] }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.46, ease: [0.22, 0.65, 0.36, 1] }}
                          className="absolute inset-x-0 top-0 h-[56%]"
                          style={{
                            background:
                              progress >= 2 / 3
                                ? 'linear-gradient(180deg, transparent 0%, rgba(255,244,196,0.72) 48%, rgba(212,175,55,0.25) 72%, transparent 100%)'
                                : 'linear-gradient(180deg, transparent 0%, rgba(240,249,255,0.76) 48%, rgba(190,220,242,0.24) 72%, transparent 100%)',
                          }}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            </motion.div>

            {/* Run-off water drop sliding off bottom apex of heart down to the earth (620ms -> 840ms) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[-18px] w-6 h-10 overflow-visible z-30"
            >
              <AnimatePresence>
                {runoffDrops.map((rd) => (
                  <motion.span
                    key={rd.id}
                    initial={{ y: -8, opacity: 0.85, scaleX: 0.75, scaleY: 1.15 }}
                    animate={{ y: 20, opacity: [0.88, 0.9, 0], scaleX: [0.75, 0.9, 1.3], scaleY: [1.15, 1.05, 0.45] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.21, ease: [0.45, 0, 0.95, 0.95] }}
                    className="absolute left-1/2 -translate-x-1/2 top-0 w-2 h-3 rounded-full"
                    style={{
                      background:
                        progress >= 2 / 3
                          ? 'radial-gradient(circle at 35% 30%, #FFFDF2, #D4AF37 85%)'
                          : 'radial-gradient(circle at 35% 30%, #FFFFFF, #9EC1DA 85%)',
                    }}
                  />
                ))}
              </AnimatePresence>
            </div>
          </button>
        </motion.div>

        {/* ================================================================= */}
        {/* 3. NATURAL EARTH / SAND WATER ABSORPTION (ZERO drawn circles!)    */}
        {/* Soft organic damp-sand soaking & warm ground shadow               */}
        {/* ================================================================= */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative w-[290px] sm:w-[330px] h-[54px] -mt-[18px] z-10 flex items-center justify-center overflow-visible"
        >
          {/* Soft ambient natural contact shadow beneath the floating heart */}
          <div
            className="absolute w-[180px] h-[28px] rounded-full blur-xl transition-opacity duration-500"
            style={{
              background: isDark
                ? 'radial-gradient(ellipse at center, rgba(2, 16, 12, 0.72) 0%, rgba(16, 62, 48, 0.22) 55%, transparent 78%)'
                : 'radial-gradient(ellipse at center, rgba(132, 114, 78, 0.28) 0%, rgba(172, 152, 112, 0.12) 56%, transparent 78%)',
            }}
          />

          {/* Natural earth/sand soaking bloom when each water drop lands off the heart tip */}
          <AnimatePresence>
            {earthSoaks.map((soak) => (
              <motion.div
                key={soak.id}
                className="absolute inset-0 flex items-center justify-center"
              >
                {/* 1) Organic damp-earth absorption patch (softly darkens & drinks water into sand, then dries smoothly) */}
                <motion.div
                  initial={{ scaleX: 0.14, scaleY: 0.18, opacity: 0.05 }}
                  animate={{
                    scaleX: [0.18, 0.72, 1.08],
                    scaleY: [0.22, 0.78, 1.04],
                    opacity: [0.1, 0.72, 0],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.45, times: [0, 0.34, 1], ease: [0.16, 0.84, 0.44, 1] }}
                  className="absolute w-[210px] h-[38px] rounded-[50%] blur-[9px]"
                  style={{
                    background: isDark
                      ? progress >= 2 / 3
                        ? 'radial-gradient(ellipse at center, rgba(212,175,55,0.42) 0%, rgba(16,115,82,0.28) 46%, transparent 76%)'
                        : 'radial-gradient(ellipse at center, rgba(160,196,184,0.34) 0%, rgba(14,76,58,0.24) 48%, transparent 76%)'
                      : progress >= 2 / 3
                      ? 'radial-gradient(ellipse at center, rgba(176,142,66,0.46) 0%, rgba(196,172,118,0.24) 48%, transparent 76%)'
                      : 'radial-gradient(ellipse at center, rgba(138,120,86,0.44) 0%, rgba(168,150,114,0.22) 48%, transparent 76%)',
                  }}
                />

                {/* 2) Subtle wet-sand specular gleam at the impact spot that vanishes as the earth drinks it */}
                <motion.div
                  initial={{ scaleX: 0.1, scaleY: 0.14, opacity: 0.78 }}
                  animate={{
                    scaleX: [0.12, 0.56, 0.92],
                    scaleY: [0.16, 0.52, 0.85],
                    opacity: [0.75, 0.32, 0],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.88, ease: [0.2, 0.8, 0.3, 1] }}
                  className="absolute w-[124px] h-[22px] rounded-[50%] blur-[5px]"
                  style={{
                    background:
                      progress >= 2 / 3
                        ? 'radial-gradient(ellipse at center, rgba(255,244,205,0.75) 0%, rgba(212,175,55,0.18) 55%, transparent 78%)'
                        : isDark
                        ? 'radial-gradient(ellipse at center, rgba(220,242,248,0.52) 0%, transparent 72%)'
                        : 'radial-gradient(ellipse at center, rgba(255,253,246,0.85) 0%, rgba(212,198,166,0.22) 55%, transparent 78%)',
                  }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 4. SLEEK CURVED GOLDEN PROGRESS ARC & COUNTER                     */}
      {/* ================================================================= */}
      <div className="relative w-full max-w-[300px] flex flex-col items-center -mt-0.5 z-20">
        {/* Big Count Numeral */}
        <div
          className={`font-editorial text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums leading-none mb-0.5 ${
            isDark ? 'text-[#F7E3AC]' : 'text-[#0F3D2E]'
          }`}
        >
          {formatCountDigits(
            !isChallengeMode && countDirection === 'down' ? remaining : currentCount,
            isAr
          )}
        </div>

        <svg viewBox="0 0 280 42" className="w-[238px] sm:w-[260px] h-[34px] overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="zahed-gold-arc-fill" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E9CC7A" />
              <stop offset="50%" stopColor="#C8A24A" />
              <stop offset="100%" stopColor="#B0862B" />
            </linearGradient>
            <radialGradient id="zahed-gold-knob" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF5CC" />
              <stop offset="55%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#8F691A" />
            </radialGradient>
          </defs>

          <path
            d="M 30 14 Q 140 44 250 14"
            fill="none"
            stroke={isDark ? 'rgba(200, 162, 74, 0.24)' : 'rgba(184, 156, 98, 0.30)'}
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          <motion.path
            d={arcMetrics.pathD}
            fill="none"
            stroke="url(#zahed-gold-arc-fill)"
            strokeWidth="6"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: isChallengeMode ? (currentCount % 1000) / 1000 : progress }}
            transition={{ type: 'spring', stiffness: 140, damping: 24 }}
            style={{
              filter: isComplete
                ? 'drop-shadow(0 0 8px rgba(212,175,55,0.65))'
                : 'drop-shadow(0 2px 4px rgba(176,134,43,0.3))',
            }}
          />

          <motion.circle
            cx={arcMetrics.knobX}
            cy={arcMetrics.knobY}
            r="6.2"
            fill="url(#zahed-gold-knob)"
            stroke={isDark ? '#0B2B22' : '#FAF5E8'}
            strokeWidth="2"
            animate={{ cx: arcMetrics.knobX, cy: arcMetrics.knobY }}
            transition={{ type: 'spring', stiffness: 140, damping: 24 }}
            style={{ filter: 'drop-shadow(0 2px 5px rgba(168,125,35,0.55))' }}
          />
        </svg>

        {/* Single Clean Subtitle Line: "من ٣٣" (Wird) or "باقي ٩٩٨ للنجمة" (Challenge) */}
        <div
          className={`text-xs font-bold -mt-1 tabular-nums ${
            isComplete
              ? isDark
                ? 'text-emerald-300'
                : 'text-emerald-700'
              : isDark
              ? 'text-[#C8B88C]'
              : 'text-[#6A5A37]'
          }`}
        >
          {isComplete
            ? completedWord
            : isChallengeMode
            ? isAr
              ? `باقي ${formatCountDigits(remaining, true)} للنجمة`
              : `${remaining.toLocaleString()} left to star`
            : countDirection === 'down'
            ? `${isAr ? 'متبقي من' : 'left of'} ${formatCountDigits(targetCount, isAr)}`
            : `${ofWord} ${formatCountDigits(targetCount, isAr)}`}
        </div>
      </div>

      {/* ================================================================= */}
      {/* 5. FLOATING CRYSTALLINE EMERALD-JADE COMPLETION BANNER (At 100%)  */}
      {/*    Floats centered directly OVER the Cloud & Heart on mobile!     */}
      {/* ================================================================= */}
      <AnimatePresence>
        {isComplete && showCompletionBanner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-0 z-40 flex items-center justify-center px-1.5 py-2"
          >
            {/* Soft radial glass veil framing the golden heart glow underneath */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 rounded-[28px] backdrop-blur-[3px] ${
                isDark ? 'bg-[#051B14]/52' : 'bg-[#F4EFE1]/48'
              }`}
            />

            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              dir={isAr ? 'rtl' : 'ltr'}
              className="relative z-10 w-full max-w-[356px] rounded-3xl p-[1.5px] overflow-hidden"
              style={{
                background:
                  'linear-gradient(135deg, #34D399 0%, #D4AF37 38%, #E5E7EB 65%, #10B981 100%)',
                boxShadow:
                  '0 18px 46px rgba(15, 61, 46, 0.38), 0 0 32px rgba(52, 211, 153, 0.34)',
              }}
            >
              <div
                className={`relative rounded-[22.5px] px-4 py-4 backdrop-blur-xl overflow-hidden text-center ${
                  isDark
                    ? 'bg-[#082B21]/95 text-[#FAF4E3]'
                    : 'bg-[#F8FCF9]/95 text-[#0F3D2E]'
                }`}
              >
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ x: ['-120%', '140%'] }}
                    transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 42%, rgba(212,175,55,0.22) 58%, transparent 100%)',
                    }}
                  />
                )}

                <button
                  type="button"
                  onClick={onDismissCompletion}
                  aria-label={isAr ? 'إخفاء الرسالة' : 'Dismiss'}
                  className={`zahed-motion-surface absolute top-2.5 ${isAr ? 'left-2.5' : 'right-2.5'} p-1.5 rounded-lg transition-colors cursor-pointer ${
                    isDark
                      ? 'text-emerald-200/80 hover:bg-white/10'
                      : 'text-[#0F3D2E]/65 hover:bg-[#0F3D2E]/10'
                  }`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>

                <div className="inline-flex items-center justify-center gap-1.5 text-[11px] font-extrabold tracking-wide text-emerald-500 dark:text-emerald-300 mb-1.5">
                  <Droplets className="w-3.5 h-3.5" />
                  <span>{isAr ? 'أتممت ورد التطهير بحمد الله' : 'Purification Wird Complete'}</span>
                </div>

                <p
                  dir="rtl"
                  className={`font-arabic text-base sm:text-lg font-bold leading-relaxed ${
                    isDark ? 'text-[#FFF7DF]' : 'text-[#0F3D2E]'
                  }`}
                >
                  رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ
                </p>
                <p
                  dir="rtl"
                  className={`font-arabic text-xs sm:text-sm font-semibold mt-1.5 leading-relaxed ${
                    isDark ? 'text-[#D6E8DF]' : 'text-[#285A48]'
                  }`}
                >
                  رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ
                </p>

                <div className="mt-3.5 flex items-center justify-center gap-2.5">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={onRepeat}
                    className={`zahed-motion-surface inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                      isDark
                        ? 'bg-[#0F3D2E] border-[#C8A24A]/65 text-[#F6E2A6] hover:bg-[#15503D]'
                        : 'bg-[#F4EFE1] border-[#C8A24A]/75 text-[#0F3D2E] hover:bg-[#EDE4CD]'
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إعادة الورد' : 'Repeat'}</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={onNextDhikr}
                    className="zahed-motion-surface inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold border border-[#34D399]/70 bg-gradient-to-b from-[#135942] to-[#0F3D2E] text-[#FFF9E6] shadow-[0_6px_16px_rgba(16,185,129,0.3)] hover:brightness-110 transition-all cursor-pointer"
                  >
                    <span>{isAr ? 'الذكر التالي' : 'Next Dhikr'}</span>
                    <ChevronLeft className={`w-3.5 h-3.5 ${isAr ? '' : 'rotate-180'}`} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
