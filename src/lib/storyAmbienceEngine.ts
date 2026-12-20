/**
 * Al-Zahid Buds — Rich Living Garden Soundscape Engine (Zero Music, Pure Web Audio)
 * ---------------------------------------------------------------------------------
 * Produces an authentic, peaceful, non-repetitive sunlit garden soundscape:
 *   1. Gentle rustling tree leaves & soft garden breeze (dual band-passed noise layers
 *      with organic slow wind-gust modulation).
 *   2. Multi-species garden birds (no repetitive mechanical beeps!):
 *      - Melodic Bulbul / Nightingale (بلبل): expressive 3-to-5 note descending & trilling phrases
 *      - Cheerful Garden Sparrow (عصفور): crisp double/triple chirps with natural pitch bends
 *      - Soft Distant Wood Dove (يمام): warm, gentle airy coos far in the trees
 *   3. Subtle stereo spatial panning so birds sound scattered around the garden canopy.
 *   4. Zero external MP3 downloads, 100% offline-ready, 0 bytes of data.
 */

export type StoryAmbienceMode = 'off' | 'garden';

export interface StoryAmbienceSnapshot {
  mode: StoryAmbienceMode;
  volume: number; // 0..1
}

const VOLUME_STORAGE_KEY = 'zahed_story_ambience_vol_v2';

function loadSavedVolume(): number {
  try {
    const raw = localStorage.getItem(VOLUME_STORAGE_KEY);
    if (raw) {
      const n = Number(raw);
      if (Number.isFinite(n) && n >= 0.05 && n <= 1) return n;
    }
  } catch {
    // ignore
  }
  return 0.42;
}

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let currentMode: StoryAmbienceMode = 'off';
let currentVolume: number = loadSavedVolume();
let activeNodes: AudioNode[] = [];
let activeTimers: number[] = [];

const listeners = new Set<(snap: StoryAmbienceSnapshot) => void>();

function notify(): void {
  const snap: StoryAmbienceSnapshot = { mode: currentMode, volume: currentVolume };
  listeners.forEach((fn) => fn(snap));
}

function getOrCreateContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = currentVolume;
    masterGain.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') {
    void ctx.resume().catch(() => {
      // ignore autoplay suspension
    });
  }
  return ctx;
}

function createNoiseBuffer(audioCtx: AudioContext, seconds = 5): AudioBuffer {
  const sampleRate = audioCtx.sampleRate;
  const length = Math.floor(sampleRate * seconds);
  const buffer = audioCtx.createBuffer(2, length, sampleRate);
  for (let ch = 0; ch < 2; ch += 1) {
    const data = buffer.getChannelData(ch);
    // Warm pink/brown-blended noise ideal for rustling foliage & gentle breeze
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.048;
      b6 = white * 0.115926;
    }
  }
  return buffer;
}

function connectWithPan(audioCtx: AudioContext, node: AudioNode, panValue: number): void {
  if (!masterGain) return;
  if (typeof audioCtx.createStereoPanner === 'function') {
    const panner = audioCtx.createStereoPanner();
    panner.pan.value = Math.max(-0.75, Math.min(0.75, panValue));
    node.connect(panner);
    panner.connect(masterGain);
  } else {
    node.connect(masterGain);
  }
}

function teardownNodes(): void {
  activeTimers.forEach((id) => window.clearTimeout(id));
  activeTimers = [];

  activeNodes.forEach((node) => {
    try {
      if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
        (node as AudioScheduledSourceNode).stop();
      }
      node.disconnect();
    } catch {
      // already stopped
    }
  });
  activeNodes = [];
}

/**
 * Bird Species 1 — Garden Bulbul / Nightingale (بلبل الحديقة)
 * Expressive melodic 3-to-5 syllable phrasing with natural pitch glides & gentle trill
 */
function triggerBulbulPhrase(audioCtx: AudioContext): void {
  if (currentMode !== 'garden' || !masterGain) return;
  const now = audioCtx.currentTime;
  const pan = (Math.random() - 0.5) * 1.15;
  const phraseStyle = Math.floor(Math.random() * 3);
  const baseFreq = 2350 + Math.random() * 680;
  const notes = phraseStyle === 0 ? 4 : phraseStyle === 1 ? 3 : 5;

  let t = now + 0.03;
  for (let i = 0; i < notes; i += 1) {
    const osc = audioCtx.createOscillator();
    const harmonic = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    const harmGain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = 'sine';
    harmonic.type = 'triangle';
    filter.type = 'bandpass';
    filter.frequency.value = baseFreq * 1.15;
    filter.Q.value = 1.6;

    const noteDur = 0.085 + Math.random() * 0.075;
    const isFinalTrill = i === notes - 1 && Math.random() > 0.35;
    const ratioStart =
      phraseStyle === 0
        ? [1.0, 1.18, 1.32, 1.06, 0.96][i] || 1
        : phraseStyle === 1
          ? [1.26, 1.02, 1.22][i] || 1
          : [0.95, 1.14, 1.28, 1.18, 1.36][i] || 1;
    const f1 = baseFreq * ratioStart;
    const f2 = f1 * (i % 2 === 0 ? 1.14 : 0.88);

    osc.frequency.setValueAtTime(f1, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(900, f2), t + noteDur * 0.72);
    if (isFinalTrill) {
      osc.frequency.exponentialRampToValueAtTime(f1 * 1.08, t + noteDur);
    }

    harmonic.frequency.setValueAtTime(f1 * 2, t);
    harmonic.frequency.exponentialRampToValueAtTime(Math.max(1800, f2 * 2), t + noteDur * 0.72);
    harmGain.gain.value = 0.14;

    const peak = 0.048 + Math.random() * 0.025;
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peak, t + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, t + noteDur + (isFinalTrill ? 0.04 : 0));

    osc.connect(filter);
    harmonic.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);
    connectWithPan(audioCtx, env, pan);

    osc.start(t);
    harmonic.start(t);
    const stopAt = t + noteDur + 0.06;
    osc.stop(stopAt);
    harmonic.stop(stopAt);

    t += noteDur + 0.032 + Math.random() * 0.045;
  }
}

/**
 * Bird Species 2 — Lively Garden Sparrow (عصفور صغير)
 * Crisp, cheerful 2-to-3 chirp bursts scattered left & right
 */
function triggerSparrowChirps(audioCtx: AudioContext): void {
  if (currentMode !== 'garden' || !masterGain) return;
  const now = audioCtx.currentTime;
  const pan = (Math.random() - 0.5) * 1.35;
  const chirps = Math.random() > 0.4 ? 2 : 3;
  const baseFreq = 3250 + Math.random() * 950;

  let t = now + 0.02;
  for (let i = 0; i < chirps; i += 1) {
    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    osc.type = 'sine';

    const dur = 0.055 + Math.random() * 0.035;
    const fStart = baseFreq * (0.94 + Math.random() * 0.14);
    const fPeak = fStart * (1.2 + Math.random() * 0.18);
    const fEnd = fStart * (0.85 + Math.random() * 0.1);

    osc.frequency.setValueAtTime(fStart, t);
    osc.frequency.exponentialRampToValueAtTime(fPeak, t + dur * 0.42);
    osc.frequency.exponentialRampToValueAtTime(fEnd, t + dur);

    const peak = 0.034 + Math.random() * 0.02;
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peak, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(env);
    connectWithPan(audioCtx, env, pan);
    osc.start(t);
    osc.stop(t + dur + 0.02);

    t += dur + 0.065 + Math.random() * 0.06;
  }
}

/**
 * Bird Species 3 — Soft Distant Garden Dove (يمامة بعيدة هادئة)
 * Gentle warm low-mid cooing phrase deep in the trees
 */
function triggerSoftDoveCoo(audioCtx: AudioContext): void {
  if (currentMode !== 'garden' || !masterGain) return;
  const now = audioCtx.currentTime;
  const pan = (Math.random() - 0.5) * 0.9;
  const base = 510 + Math.random() * 55;
  const pattern = [
    { delay: 0, dur: 0.24, f0: base * 0.92, f1: base * 1.06 },
    { delay: 0.3, dur: 0.34, f0: base * 1.04, f1: base * 0.9 },
    { delay: 0.72, dur: 0.2, f0: base * 0.96, f1: base * 0.88 },
  ];

  pattern.forEach((step) => {
    const t = now + step.delay;
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const env = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(step.f0, t);
    osc.frequency.exponentialRampToValueAtTime(step.f1, t + step.dur);

    filter.type = 'lowpass';
    filter.frequency.value = 950;

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.028, t + 0.055);
    env.gain.exponentialRampToValueAtTime(0.0001, t + step.dur);

    osc.connect(filter);
    filter.connect(env);
    connectWithPan(audioCtx, env, pan);
    osc.start(t);
    osc.stop(t + step.dur + 0.03);
  });
}

function startGardenSoundscape(audioCtx: AudioContext): void {
  if (!masterGain) return;

  const noiseBuf = createNoiseBuffer(audioCtx, 6);

  // Layer 1: Gentle warm breeze through garden branches
  const breezeSrc = audioCtx.createBufferSource();
  breezeSrc.buffer = noiseBuf;
  breezeSrc.loop = true;

  const breezeFilter = audioCtx.createBiquadFilter();
  breezeFilter.type = 'bandpass';
  breezeFilter.frequency.value = 620;
  breezeFilter.Q.value = 0.8;

  const breezeGain = audioCtx.createGain();
  breezeGain.gain.value = 0.14;

  // Organic slow wind swell LFO modulating breeze volume & filter
  const breezeLfo = audioCtx.createOscillator();
  breezeLfo.type = 'sine';
  breezeLfo.frequency.value = 0.11; // ~9s gentle gust cycle
  const breezeLfoGain = audioCtx.createGain();
  breezeLfoGain.gain.value = 0.055;
  breezeLfo.connect(breezeLfoGain);
  breezeLfoGain.connect(breezeGain.gain);

  breezeSrc.connect(breezeFilter);
  breezeFilter.connect(breezeGain);
  breezeGain.connect(masterGain);

  // Layer 2: Crisp rustling tree leaves (higher frequency shimmer with independent slow LFO)
  const leavesSrc = audioCtx.createBufferSource();
  leavesSrc.buffer = noiseBuf;
  leavesSrc.loop = true;
  leavesSrc.playbackRate.value = 1.12;

  const leavesHigh = audioCtx.createBiquadFilter();
  leavesHigh.type = 'bandpass';
  leavesHigh.frequency.value = 2650;
  leavesHigh.Q.value = 1.1;

  const leavesGain = audioCtx.createGain();
  leavesGain.gain.value = 0.052;

  const leavesLfo = audioCtx.createOscillator();
  leavesLfo.type = 'sine';
  leavesLfo.frequency.value = 0.17;
  const leavesLfoGain = audioCtx.createGain();
  leavesLfoGain.gain.value = 0.028;
  leavesLfo.connect(leavesLfoGain);
  leavesLfoGain.connect(leavesGain.gain);

  leavesSrc.connect(leavesHigh);
  leavesHigh.connect(leavesGain);
  leavesGain.connect(masterGain);

  breezeSrc.start();
  breezeLfo.start();
  leavesSrc.start();
  leavesLfo.start();

  activeNodes.push(
    breezeSrc,
    breezeFilter,
    breezeGain,
    breezeLfo,
    breezeLfoGain,
    leavesSrc,
    leavesHigh,
    leavesGain,
    leavesLfo,
    leavesLfoGain
  );

  // Independent natural bird schedulers (randomized intervals so it NEVER feels robotic/looped!)
  const scheduleBulbul = (firstDelay?: number) => {
    const delay = firstDelay ?? 2600 + Math.random() * 4200;
    const id = window.setTimeout(() => {
      if (currentMode !== 'garden') return;
      triggerBulbulPhrase(audioCtx);
      scheduleBulbul();
    }, delay);
    activeTimers.push(id);
  };

  const scheduleSparrow = (firstDelay?: number) => {
    const delay = firstDelay ?? 1900 + Math.random() * 3600;
    const id = window.setTimeout(() => {
      if (currentMode !== 'garden') return;
      triggerSparrowChirps(audioCtx);
      scheduleSparrow();
    }, delay);
    activeTimers.push(id);
  };

  const scheduleDove = (firstDelay?: number) => {
    const delay = firstDelay ?? 6500 + Math.random() * 6800;
    const id = window.setTimeout(() => {
      if (currentMode !== 'garden') return;
      triggerSoftDoveCoo(audioCtx);
      scheduleDove();
    }, delay);
    activeTimers.push(id);
  };

  // Immediate warm welcome: quick cheerful sparrow + bulbul phrase so the user hears the garden right away
  scheduleSparrow(220);
  scheduleBulbul(1150);
  scheduleDove(4600);
}

export function setStoryAmbienceMode(mode: StoryAmbienceMode): void {
  if (mode === currentMode) return;
  teardownNodes();
  currentMode = mode;

  if (mode === 'off') {
    notify();
    return;
  }

  const audioCtx = getOrCreateContext();
  if (!audioCtx || !masterGain) {
    currentMode = 'off';
    notify();
    return;
  }

  masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  masterGain.gain.linearRampToValueAtTime(currentVolume, audioCtx.currentTime + 0.65);

  startGardenSoundscape(audioCtx);
  notify();
}

export function toggleGardenAmbience(): void {
  setStoryAmbienceMode(currentMode === 'garden' ? 'off' : 'garden');
}

export function setStoryAmbienceVolume(vol: number): void {
  const clamped = Math.max(0.05, Math.min(1, vol));
  currentVolume = clamped;
  if (ctx && masterGain) {
    masterGain.gain.setTargetAtTime(clamped, ctx.currentTime, 0.08);
  }
  try {
    localStorage.setItem(VOLUME_STORAGE_KEY, String(clamped));
  } catch {
    // ignore
  }
  notify();
}

export function stopStoryAmbience(): void {
  if (currentMode === 'off') return;
  setStoryAmbienceMode('off');
}

export function getStoryAmbienceSnapshot(): StoryAmbienceSnapshot {
  return { mode: currentMode, volume: currentVolume };
}

export function subscribeStoryAmbience(
  listener: (snap: StoryAmbienceSnapshot) => void
): () => void {
  listeners.add(listener);
  listener(getStoryAmbienceSnapshot());
  return () => {
    listeners.delete(listener);
  };
}
