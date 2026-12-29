export type OfflineStoragePersistenceStatus =
  | 'checking'
  | 'persisted'
  | 'not_persisted'
  | 'unsupported';

const PERSISTENCE_EVENT = 'zahed-offline-persistence-updated';

let requestedOnce = false;
let currentStatus: OfflineStoragePersistenceStatus = 'checking';

function notify(status: OfflineStoragePersistenceStatus): void {
  currentStatus = status;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent(PERSISTENCE_EVENT, { detail: { status } })
    );
  }
}

/**
 * Calls `navigator.storage.persist()` once on app boot when available,
 * records the boolean result, and notifies Settings UI subscribers.
 */
export async function requestPersistentOfflineStorageOnce(): Promise<OfflineStoragePersistenceStatus> {
  if (requestedOnce) return currentStatus;
  requestedOnce = true;

  if (
    typeof navigator === 'undefined' ||
    !navigator.storage ||
    typeof navigator.storage.persist !== 'function'
  ) {
    notify('unsupported');
    return currentStatus;
  }

  try {
    const alreadyPersisted =
      typeof navigator.storage.persisted === 'function'
        ? await navigator.storage.persisted()
        : false;
    if (alreadyPersisted) {
      notify('persisted');
      return currentStatus;
    }

    const granted = await navigator.storage.persist();
    notify(granted ? 'persisted' : 'not_persisted');
    return currentStatus;
  } catch {
    notify('not_persisted');
    return currentStatus;
  }
}

export function getOfflineStoragePersistenceStatus(): OfflineStoragePersistenceStatus {
  return currentStatus;
}

export function subscribeOfflineStoragePersistence(
  listener: (status: OfflineStoragePersistenceStatus) => void
): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => listener(currentStatus);
  window.addEventListener(PERSISTENCE_EVENT, handler);
  return () => window.removeEventListener(PERSISTENCE_EVENT, handler);
}
