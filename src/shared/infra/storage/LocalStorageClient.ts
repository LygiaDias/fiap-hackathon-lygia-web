/**
 * Thin typed wrapper around window.localStorage. Isolating browser storage
 * behind this adapter is what lets the domain/use-case layers stay unaware
 * of *how* data is persisted (Clean Architecture dependency inversion).
 */
export class LocalStorageClient {
  read<T>(key: string): T | null {
    try {
      const raw = window.localStorage.getItem(key)
      if (!raw) return null
      return JSON.parse(raw) as T
    } catch {
      return null
    }
  }

  write<T>(key: string, value: T): void {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage unavailable (private mode, quota exceeded, etc.) — fail silently,
      // the app still works for the current session without persistence.
    }
  }

  remove(key: string): void {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // ignore
    }
  }
}

export const localStorageClient = new LocalStorageClient()
