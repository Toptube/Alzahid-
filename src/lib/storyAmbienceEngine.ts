/**
 * Offline Procedural Nature Soundscape Engine (Zero Music, Zero Network Downloads)
 * -------------------------------------------------------------------------------
 * Generates gentle, calming natural ambience using Web Audio API:
 *   - 'birds': Soft garden breeze with occasional distant bird chirps
 *   - 'waves': Slow, soothing ocean waves rising and receding
 *   - 'night': Calm evening breeze for bedtime stories
 *
 * Strictly NO musical instruments or melodies — 100% pure natural ambient textures,
 * kept soft by default so Grandpa's narration and parents' recorded voices stay crystal clear.
 */

export type StoryAmbienceMode = 'off' | 'birds' | 'waves' | 'night';

interface AmbienceState {
  mode: StoryAmbienceMode;
  volume: number; // 0.05 .. 0.65
}

const PREF_VOL_KEY = 'zahed_story_ambience_vol_v1';

let state: AmbienceState = {
  mode: 'off',
  volume: loadSavedVolume(),
};

const listeners = new Set<(s: AmbienceState) => void>();

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let activeNodes: AudioNode[] = [];
let chirpTimer: number | null = null;

function loadSavedVolume(): number {
  try {
    const raw = localStorage.getItem(PREF_VOL_KEY);
    if (!raw) return 0.24;
    const n = Number(raw);
    if (Number.isFinite(n) && n >= 0.05 && n <= 0.65) return n;
  } catch {
    // ignore storage restrictions
  }
  return 0.24;
}

function notify() {
  const snapshot = { ...state };
  listeners.forEach((cb) => {
    try {
      cb(snapshot);
    } catch {
      // ignore listener errors
    }
  });
}

export function getStoryAmbienceState(): AmbienceState {
  return { ...state };
}

export function subscribeStoryAmbience(cb: (s: AmbienceState) => void): () => void {
  listeners.add(cb);
  cb({ ...state });
  return () => {
    listeners.delete(cb);
  };
}

function createPinkNoiseBuffer(audioCtx: AudioContext, seconds = 4): AudioBuffer {
  const length = Math.floor(audioCtx.sampleRate * seconds);
  const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
    b6 = white * 0.115926;
  }
  return buffer;
}

function teardownNodes() {
  if (chirpTimer !== null) {
    window.clearTimeout(chirpTimer);
    chirpTimer = null;
  }
  for (const node of activeNodes) {
    try {
      if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
        (node as AudioScheduledSourceNode).stop();
      }
      node.disconnect();
    } catch {
      // already stopped
    }
  }
  activeNodes = [];
}

function scheduleGardenBirdChirp() {
  if (state.mode !== 'birds' || !ctx || !masterGain) return;

  const delayMs = 2400 + Math.random() * 3800;
  chirpTimer = window.setTimeout(() => {
    if (state.mode !== 'birds' || !ctx || !masterGain) return;
    try {
      const now = ctx.currentTime;
      const notes = Math.random() > 0.45 ? 2 : 3;
      const baseFreq = 2500 + Math.random() * 1400;

      for (let i = 0; i < notes; i++) {
        const start = now + i * 0.125;
        const dur = 0.075 + Math.random() * 0.04;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseFreq, start);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * (1.18 + Math.random() * 0.16), start + dur * 0.55);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.94, start + dur);

        env.gain.setValueAtTime(0.0001, start);
        env.gain.linearRampToValueAtTime(0.055, start + dur * 0.25);
        env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

        osc.connect(env);
        env.connect(masterGain);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      }
    } catch {
      // ignore audio scheduling errors
    }
    scheduleGardenBirdChirp();
  }, delayMs);
}

function scheduleNightCricketSoftPulse() {
  if (state.mode !== 'night' || !ctx || !masterGain) return;

  const delayMs = 2600 + Math.random() * 3600;
  chirpTimer = window.setTimeout(() => {
    if (state.mode !== 'night' || !ctx || !masterGain) return;
    try {
      const now = ctx.currentTime;
      const pulses = 3;
      for (let i = 0; i < pulses; i++) {
        const start = now + i * 0.09;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(3850 + Math.random() * 160, start);
        env.gain.setValueAtTime(0.0001, start);
        env.gain.linearRampToValueAtTime(0.018, start + 0.02);
        env.gain.exponentialRampToValueAtTime(0.0001, start + 0.065);
        osc.connect(env);
        env.connect(masterGain);
        osc.start(start);
        osc.stop(start + 0.075);
      }
    } catch {
      // ignore
    }
    scheduleNightCricketSoftPulse();
  }, delayMs);
}

export function startStoryAmbience(mode: StoryAmbienceMode): void {
  if (typeof window === 'undefined') return;
  if (mode === 'off') {
    stopStoryAmbience();
    return;
  }

  try {
    const AudioCtxCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtxCtor) return;

    if (!ctx || ctx.state === 'closed') {
      ctx = new AudioCtxCtor();
      masterGain = ctx.createGain();
      masterGain.gain.value = state.volume;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    teardownNodes();
    state = { ...state, mode };

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = createPinkNoiseBuffer(ctx, 5);
    noiseSrc.loop = true;

    const filter = ctx.createBiquadFilter();
    const layerGain = ctx.createGain();

    if (mode === 'birds') {
      // Gentle warm garden leaf breeze + soft distant bird chirps
      filter.type = 'bandpass';
      filter.frequency.value = 620;
      filter.Q.value = 0.7;
      layerGain.gain.value = 0.22;

      noiseSrc.connect(filter);
      filter.connect(layerGain);
      layerGain.connect(masterGain!);
      noiseSrc.start();
      activeNodes.push(noiseSrc, filter, layerGain);
      scheduleGardenBirdChirp();
    } else if (mode === 'waves') {
      // Gentle rolling ocean waves with slow 7.5s surf swell
      filter.type = 'lowpass';
      filter.frequency.value = 390;
      filter.Q.value = 0.9;
      layerGain.gain.value = 0.42;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = 0.13; // ~7.7 second calm wave cycle
      lfoGain.gain.value = 0.22;
      lfo.connect(lfoGain);
      lfoGain.connect(layerGain.gain);

      const filterLfo = ctx.createOscillator();
      const filterLfoGain = ctx.createGain();
      filterLfo.type = 'sine';
      filterLfo.frequency.value = 0.13;
      filterLfoGain.gain.value = 180;
      filterLfo.connect(filterLfoGain);
      filterLfoGain.connect(filter.frequency);

      noiseSrc.connect(filter);
      filter.connect(layerGain);
      layerGain.connect(masterGain!);
      noiseSrc.start();
      lfo.start();
      filterLfo.start();
      activeNodes.push(noiseSrc, filter, layerGain, lfo, lfoGain, filterLfo, filterLfoGain);
    } else if (mode === 'night') {
      // Ultra-soft night breeze + subtle distant evening ambience
      filter.type = 'lowpass';
      filter.frequency.value = 260;
      filter.Q.value = 0.7;
      layerGain.gain.value = 0.26;

      const breezeLfo = ctx.createOscillator();
      const breezeGain = ctx.createGain();
      breezeLfo.type = 'sine';
      breezeLfo.frequency.value = 0.08;
      breezeGain.gain.value = 0.08;
      breezeLfo.connect(breezeGain);
      breezeGain.connect(layerGain.gain);

      noiseSrc.connect(filter);
      filter.connect(layerGain);
      layerGain.connect(masterGain!);
      noiseSrc.start();
      breezeLfo.start();
      activeNodes.push(noiseSrc, filter, layerGain, breezeLfo, breezeGain);
      scheduleNightCricketSoftPulse();
    }

    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(state.volume, ctx.currentTime, 0.15);
    }
    notify();
  } catch {
    state = { ...state, mode: 'off' };
    notify();
  }
}

export function setStoryAmbienceVolume(vol: number): void {
  const clamped = Math.min(0.65, Math.max(0.05, vol));
  state = { ...state, volume: clamped };
  try {
    localStorage.setItem(PREF_VOL_KEY, String(clamped));
  } catch {
    // ignore
  }
  if (masterGain && ctx) {
    try {
      masterGain.gain.setTargetAtTime(clamped, ctx.currentTime, 0.08);
    } catch {
      // ignore
    }
  }
  notify();
}

export function stopStoryAmbience(): void {
  teardownNodes();
  state = { ...state, mode: 'off' };
  notify();
}
