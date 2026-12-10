/**
 * Zero-Bundle-Size Client Whisper Fallback
 * Loads @huggingface/transformers lazily from jsDelivr CDN ONLY at runtime
 * when server transcription is unavailable and browser SpeechRecognition is silent.
 * Adds 0 bytes to node_modules and 0 bytes to dist/.
 */

type ClientAsrPipeline = (
  audio: Float32Array,
  opts?: Record<string, unknown>
) => Promise<{ text?: string }>;

let cachedClientAsrPromise: Promise<ClientAsrPipeline> | null = null;

async function getClientWhisperPipeline(): Promise<ClientAsrPipeline> {
  if (!cachedClientAsrPromise) {
    const cdnModuleUrl = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.4.0';
    cachedClientAsrPromise = import(/* @vite-ignore */ cdnModuleUrl).then(
      async (mod: {
        pipeline: (
          task: string,
          model: string,
          opts?: Record<string, unknown>
        ) => Promise<ClientAsrPipeline>;
        env?: { allowLocalModels?: boolean };
      }) => {
        if (mod.env) {
          mod.env.allowLocalModels = false;
        }
        return mod.pipeline('automatic-speech-recognition', 'onnx-community/whisper-tiny', {
          dtype: 'q8',
        });
      }
    );
  }
  return cachedClientAsrPromise;
}

async function decodeTo16kMonoFloat32(arrayBuf: ArrayBuffer): Promise<Float32Array> {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    throw new Error('AudioContext not supported');
  }
  const ctx = new AudioCtx({ sampleRate: 16000 });
  try {
    const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
    const channelData = decoded.getChannelData(0);
    if (decoded.sampleRate === 16000) {
      return new Float32Array(channelData);
    }
    const targetLen = Math.max(1, Math.round((channelData.length * 16000) / decoded.sampleRate));
    const out = new Float32Array(targetLen);
    const ratio = channelData.length / targetLen;
    for (let i = 0; i < targetLen; i++) {
      out[i] = channelData[Math.min(channelData.length - 1, Math.floor(i * ratio))];
    }
    return out;
  } finally {
    await ctx.close().catch(() => {});
  }
}

export async function transcribeBlobWithClientWhisper(blob: Blob): Promise<string> {
  const buf = await blob.arrayBuffer();
  const pcm = await decodeTo16kMonoFloat32(buf);
  const asr = await getClientWhisperPipeline();
  const out = await asr(pcm, { language: 'arabic', task: 'transcribe' });
  return (out?.text || '').replace(/\s+/g, ' ').trim();
}

export async function transcribeBase64WavWithClientWhisper(base64Wav: string): Promise<string> {
  const bin = atob(base64Wav);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  const pcm = await decodeTo16kMonoFloat32(bytes.buffer);
  const asr = await getClientWhisperPipeline();
  const out = await asr(pcm, { language: 'arabic', task: 'transcribe' });
  return (out?.text || '').replace(/\s+/g, ' ').trim();
}
