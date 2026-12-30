/**
 * Tiny key/value persistence layer. Uses localStorage inside the WebView (persisted on
 * device, never synced anywhere) and falls back to memory when storage is unavailable.
 */
export interface KVBackend {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function createMemoryBackend(seed: Record<string, string> = {}): KVBackend {
  const map = new Map(Object.entries(seed));
  return {
    getItem: (k) => (map.has(k) ? (map.get(k) as string) : null),
    setItem: (k, v) => void map.set(k, v),
    removeItem: (k) => void map.delete(k),
  };
}

let fallback: KVBackend | null = null;

export function defaultBackend(): KVBackend {
  try {
    if (typeof localStorage !== 'undefined') {
      const probe = '__noor_probe__';
      localStorage.setItem(probe, '1');
      localStorage.removeItem(probe);
      return localStorage;
    }
  } catch {
    /* storage disabled */
  }
  fallback ??= createMemoryBackend();
  return fallback;
}

export const STORAGE_PREFIX = 'noor-kids:';

export function loadJSON<T>(key: string, fallbackValue: T, backend: KVBackend = defaultBackend()): T {
  try {
    const raw = backend.getItem(STORAGE_PREFIX + key);
    if (raw == null) return fallbackValue;
    return JSON.parse(raw) as T;
  } catch {
    return fallbackValue;
  }
}

export function saveJSON(key: string, value: unknown, backend: KVBackend = defaultBackend()): boolean {
  try {
    backend.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    // Quota exceeded or storage disabled: keep running with in-memory state.
    return false;
  }
}

export function removeKey(key: string, backend: KVBackend = defaultBackend()): void {
  try {
    backend.removeItem(STORAGE_PREFIX + key);
  } catch {
    /* ignore */
  }
}
