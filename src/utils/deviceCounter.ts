const COUNTER_NAMESPACE = 'future-geniuses-app';
const COUNTER_NAME = 'future-geniuses-devices';
const COUNTED_FLAG_KEY = 'future-geniuses-devices-counted';
const LAST_COUNT_KEY = 'future-geniuses-devices-last-count';

const HIT_URL = `https://abacus.jasoncameron.dev/hit/${COUNTER_NAMESPACE}/${COUNTER_NAME}`;
const GET_URL = `https://abacus.jasoncameron.dev/get/${COUNTER_NAMESPACE}/${COUNTER_NAME}`;

let activeSyncPromise: Promise<number | null> | null = null;

export function getCachedDeviceCount(): number | null {
  try {
    const raw = window.localStorage.getItem(LAST_COUNT_KEY);
    if (!raw) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  } catch {
    return null;
  }
}

export function syncGlobalDeviceCount(): Promise<number | null> {
  if (activeSyncPromise) return activeSyncPromise;

  activeSyncPromise = (async () => {
    let alreadyCounted = false;
    try {
      alreadyCounted = window.localStorage.getItem(COUNTED_FLAG_KEY) === 'true';
    } catch {
      alreadyCounted = false;
    }

    const endpoint = alreadyCounted ? GET_URL : HIT_URL;

    try {
      const response = await fetch(endpoint, { cache: 'no-store' });
      if (!response.ok) {
        return getCachedDeviceCount();
      }
      const data = (await response.json()) as { value?: unknown };
      if (typeof data.value === 'number' && Number.isFinite(data.value)) {
        try {
          if (!alreadyCounted) {
            window.localStorage.setItem(COUNTED_FLAG_KEY, 'true');
          }
          window.localStorage.setItem(LAST_COUNT_KEY, String(data.value));
        } catch {
          // Ignore storage quota / private mode errors
        }
        return data.value;
      }
      return getCachedDeviceCount();
    } catch {
      // Offline or network unreachable: fall back to last saved count
      return getCachedDeviceCount();
    } finally {
      activeSyncPromise = null;
    }
  })();

  return activeSyncPromise;
}
