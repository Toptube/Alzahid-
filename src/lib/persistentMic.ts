/**
 * Single Session-Persistent Microphone Manager
 * --------------------------------------------
 * Acquires `getUserMedia` ONCE per session and keeps the MediaStream warm
 * (muting tracks between verses instead of tearing them down) so browsers
 * NEVER bombard the user with repeated microphone permission prompts on every ayah.
 * Call `releaseSharedMicStream()` only when the user exits Live Recitation mode.
 */

let sharedStream: MediaStream | null = null;
let pendingRequest: Promise<MediaStream> | null = null;
let pagehideListenerBound = false;

function bindPagehideCleanup(): void {
  if (pagehideListenerBound || typeof window === 'undefined') return;
  pagehideListenerBound = true;
  window.addEventListener('pagehide', () => {
    releaseSharedMicStream();
  });
}

function isStreamAlive(stream: MediaStream | null): stream is MediaStream {
  if (!stream) return false;
  const tracks = stream.getAudioTracks();
  return tracks.length > 0 && tracks.some((t) => t.readyState === 'live');
}

export async function acquireSharedMicStream(): Promise<MediaStream> {
  bindPagehideCleanup();

  if (isStreamAlive(sharedStream)) {
    sharedStream.getAudioTracks().forEach((t) => {
      t.enabled = true;
    });
    return sharedStream;
  }

  if (pendingRequest) {
    return pendingRequest;
  }

  if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
    throw new Error('MediaDevicesUnavailable');
  }

  pendingRequest = (async () => {
    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
      } catch (constraintErr) {
        const errName = (constraintErr as { name?: string })?.name || '';
        if (errName === 'OverconstrainedError' || errName === 'TypeError') {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } else {
          throw constraintErr;
        }
      }
      sharedStream = stream;
      return stream;
    } finally {
      pendingRequest = null;
    }
  })();

  return pendingRequest;
}

export function muteSharedMicStream(): void {
  if (!sharedStream) return;
  try {
    sharedStream.getAudioTracks().forEach((t) => {
      t.enabled = false;
    });
  } catch {
    // ignore
  }
}

export function releaseSharedMicStream(): void {
  if (!sharedStream) return;
  try {
    sharedStream.getTracks().forEach((t) => t.stop());
  } catch {
    // ignore
  }
  sharedStream = null;
}

export function hasActiveSharedMicStream(): boolean {
  return isStreamAlive(sharedStream);
}

export async function getMicrophonePermissionState(): Promise<'granted' | 'denied' | 'prompt' | 'unknown'> {
  if (isStreamAlive(sharedStream)) return 'granted';
  if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
    try {
      const status = await navigator.permissions.query({ name: 'microphone' as PermissionName });
      if (status.state === 'granted' || status.state === 'denied' || status.state === 'prompt') {
        return status.state;
      }
    } catch {
      // Safari / restricted iframe may not support permissions.query('microphone')
    }
  }
  return 'unknown';
}
