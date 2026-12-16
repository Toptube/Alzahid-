/**
 * Al-Zahid Hands-Free Microphone, One-Time Permission & Voice Barge-In Manager
 * ----------------------------------------------------------------------------
 * Designed especially for blind, visually impaired, and zero-touch users:
 * 1. Requests microphone permission ONCE and keeps a single warm, echo-cancelled
 *    MediaStream alive while Hands-Free Mode is active — preventing repeated
 *    permission nags on every turn.
 * 2. Offers a unified one-time permission grant (Microphone + optional Notifications)
 *    and persists permission awareness cleanly.
 * 3. Runs a lightweight Web Audio Voice Activity Detection (VAD) barge-in monitor
 *    while Rafiqi is speaking so the user can interrupt Rafiqi naturally just by
 *    speaking (echoCancellation removes speaker playback from the mic input).
 * 4. Plays gentle, subtle Web Audio tactile cues (listen / sent / interrupt) so
 *    blind users immediately know by sound when Rafiqi is listening.
 */

export type MicPermissionState = 'unknown' | 'granted' | 'prompt' | 'denied' | 'unsupported';

export interface UnifiedPermissionsStatus {
  mic: MicPermissionState;
  notifications: NotificationPermission | 'unsupported';
}

const MIC_GRANTED_FLAG_KEY = 'zahed_handsfree_mic_granted_v1';

let warmStream: MediaStream | null = null;
let cueAudioCtx: AudioContext | null = null;

// Active voice barge-in monitor state
let vadAudioCtx: AudioContext | null = null;
let vadSource: MediaStreamAudioSourceNode | null = null;
let vadAnalyser: AnalyserNode | null = null;
let vadIntervalId: number | null = null;
let vadActive = false;

function getAudioContextCtor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return w.AudioContext || w.webkitAudioContext || null;
}

export function hasSavedMicGrantFlag(): boolean {
  try {
    return localStorage.getItem(MIC_GRANTED_FLAG_KEY) === '1';
  } catch {
    return false;
  }
}

function saveMicGrantFlag(granted: boolean): void {
  try {
    if (granted) {
      localStorage.setItem(MIC_GRANTED_FLAG_KEY, '1');
    } else {
      localStorage.removeItem(MIC_GRANTED_FLAG_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function hasWarmMicStream(): boolean {
  if (!warmStream) return false;
  return warmStream.getAudioTracks().some((t) => t.readyState === 'live' && t.enabled);
}

/**
 * Checks current Microphone & Notification permission state WITHOUT triggering any browser prompt.
 */
export async function queryUnifiedPermissionsStatus(): Promise<UnifiedPermissionsStatus> {
  let mic: MicPermissionState = 'unknown';

  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    mic = 'unsupported';
  } else if (hasWarmMicStream()) {
    mic = 'granted';
  } else if (navigator.permissions?.query) {
    try {
      const res = await navigator.permissions.query({
        name: 'microphone' as PermissionName,
      });
      if (res.state === 'granted' || res.state === 'prompt' || res.state === 'denied') {
        mic = res.state;
        if (res.state === 'granted') saveMicGrantFlag(true);
      }
    } catch {
      mic = hasSavedMicGrantFlag() ? 'granted' : 'prompt';
    }
  } else {
    mic = hasSavedMicGrantFlag() ? 'granted' : 'prompt';
  }

  let notifications: NotificationPermission | 'unsupported' = 'unsupported';
  if (typeof window !== 'undefined' && 'Notification' in window) {
    notifications = Notification.permission;
  }

  return { mic, notifications };
}

/**
 * Ensures ONE single warm echo-cancelled microphone MediaStream is active.
 * Once granted, subsequent calls reuse the live stream with ZERO permission prompts.
 */
export async function ensureMicStreamOnce(): Promise<{
  ok: boolean;
  stream: MediaStream | null;
  error?: 'denied' | 'unsupported' | 'failed';
}> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    return { ok: false, stream: null, error: 'unsupported' };
  }

  if (hasWarmMicStream() && warmStream) {
    saveMicGrantFlag(true);
    return { ok: true, stream: warmStream };
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });
    warmStream = stream;
    saveMicGrantFlag(true);

    // Clean up reference automatically if OS revokes track
    stream.getAudioTracks().forEach((track) => {
      track.onended = () => {
        if (warmStream === stream) {
          warmStream = null;
        }
      };
    });

    return { ok: true, stream };
  } catch (err: unknown) {
    const name = err instanceof DOMException ? err.name : '';
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      saveMicGrantFlag(false);
      return { ok: false, stream: null, error: 'denied' };
    }
    return { ok: false, stream: null, error: 'failed' };
  }
}

/**
 * One-time unified permission onboarding for Hands-Free Mode:
 * 1. Requests & warms Microphone stream ONCE.
 * 2. Optionally requests Notification permission ONCE if currently 'default'.
 */
export async function requestUnifiedHandsFreePermissions(
  includeNotifications = true
): Promise<UnifiedPermissionsStatus> {
  const micResult = await ensureMicStreamOnce();

  if (
    includeNotifications &&
    typeof window !== 'undefined' &&
    'Notification' in window &&
    Notification.permission === 'default'
  ) {
    try {
      await Notification.requestPermission();
    } catch {
      // ignore notification rejection — mic is the critical piece
    }
  }

  const status = await queryUnifiedPermissionsStatus();
  if (micResult.ok) {
    return { ...status, mic: 'granted' };
  }
  if (micResult.error === 'denied') {
    return { ...status, mic: 'denied' };
  }
  return status;
}

/**
 * Stops the warm microphone stream cleanly (call only when disabling Hands-Free Mode).
 */
export function releaseWarmMicStream(): void {
  stopVoiceBargeInMonitor();
  if (warmStream) {
    try {
      warmStream.getTracks().forEach((t) => t.stop());
    } catch {
      // ignore
    }
    warmStream = null;
  }
}

/**
 * Plays a gentle, unobtrusive Web Audio tactile sound cue so blind users
 * know immediately when Rafiqi opens the mic, interrupts, or accepts a command.
 */
export function playHandsFreeCue(kind: 'listen' | 'sent' | 'interrupt'): void {
  const Ctor = getAudioContextCtor();
  if (!Ctor) return;
  try {
    if (!cueAudioCtx || cueAudioCtx.state === 'closed') {
      cueAudioCtx = new Ctor();
    }
    if (cueAudioCtx.state === 'suspended') {
      void cueAudioCtx.resume().catch(() => {});
    }

    const now = cueAudioCtx.currentTime;
    const osc = cueAudioCtx.createOscillator();
    const gain = cueAudioCtx.createGain();
    osc.type = 'sine';

    if (kind === 'listen') {
      // Soft rising chime: ready to hear you
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(587.33, now + 0.11);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(cueAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (kind === 'interrupt') {
      // Crisp polite interrupt chirp
      osc.frequency.setValueAtTime(659.25, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(cueAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } else {
      // Gentle confirmation pulse
      osc.frequency.setValueAtTime(523.25, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(cueAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    }
  } catch {
    // Non-blocking cue
  }
}

/**
 * Stops any active Voice Barge-In VAD monitor.
 */
export function stopVoiceBargeInMonitor(): void {
  vadActive = false;
  if (vadIntervalId !== null) {
    window.clearInterval(vadIntervalId);
    vadIntervalId = null;
  }
  try {
    vadSource?.disconnect();
  } catch {
    // ignore
  }
  try {
    vadAnalyser?.disconnect();
  } catch {
    // ignore
  }
  vadSource = null;
  vadAnalyser = null;
}

/**
 * Monitors the warm echo-cancelled microphone stream while Rafiqi is speaking.
 * If sustained human voice energy is detected (~300ms continuous speech after an
 * initial 950ms guard window), immediately triggers `onInterrupt()` ONCE so the
 * user can cut in naturally without touching the screen!
 */
export function startVoiceBargeInMonitor(onInterrupt: () => void): void {
  stopVoiceBargeInMonitor();
  if (!hasWarmMicStream() || !warmStream) return;

  const Ctor = getAudioContextCtor();
  if (!Ctor) return;

  try {
    if (!vadAudioCtx || vadAudioCtx.state === 'closed') {
      vadAudioCtx = new Ctor();
    }
    if (vadAudioCtx.state === 'suspended') {
      void vadAudioCtx.resume().catch(() => {});
    }

    const source = vadAudioCtx.createMediaStreamSource(warmStream);
    const analyser = vadAudioCtx.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.25;
    source.connect(analyser);

    vadSource = source;
    vadAnalyser = analyser;
    vadActive = true;

    const buffer = new Float32Array(analyser.fftSize);
    const startedAt = Date.now();
    let baselineSum = 0;
    let baselineSamples = 0;
    let consecutiveHotFrames = 0;

    vadIntervalId = window.setInterval(() => {
      if (!vadActive || !vadAnalyser) return;
      const elapsed = Date.now() - startedAt;

      vadAnalyser.getFloatTimeDomainData(buffer);
      let sumSq = 0;
      for (let i = 0; i < buffer.length; i += 1) {
        sumSq += buffer[i] * buffer[i];
      }
      const rms = Math.sqrt(sumSq / buffer.length);

      // Guard window (first 950ms): calibrate ambient echo-cancelled floor only
      if (elapsed < 950) {
        if (elapsed >= 300) {
          baselineSum += rms;
          baselineSamples += 1;
        }
        return;
      }

      const baseline = baselineSamples > 0 ? baselineSum / baselineSamples : 0.015;
      // Adaptive threshold: must clearly exceed speaker residual echo + room noise
      const threshold = Math.max(0.075, Math.min(0.24, baseline * 3.1 + 0.032));

      if (rms >= threshold) {
        consecutiveHotFrames += 1;
        // 5 consecutive 60ms frames (~300ms of real human voice)
        if (consecutiveHotFrames >= 5) {
          stopVoiceBargeInMonitor();
          playHandsFreeCue('interrupt');
          onInterrupt();
        }
      } else {
        consecutiveHotFrames = Math.max(0, consecutiveHotFrames - 1);
      }
    }, 60);
  } catch {
    stopVoiceBargeInMonitor();
  }
}
