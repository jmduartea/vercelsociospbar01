import { SocioConCuotas, SyncResult } from '@/types'

const CACHE_KEY = 'socios-pbar-last-sync'

type CachedSyncData = {
  data: SocioConCuotas[]
  savedAt: string
}

export function readCachedSync(): CachedSyncData | null {
  if (typeof window === 'undefined') {
    return null
  }

  const raw = localStorage.getItem(CACHE_KEY)
  if (!raw) {
    return null
  }

  try {
    const parsed = JSON.parse(raw) as CachedSyncData
    if (!Array.isArray(parsed.data) || typeof parsed.savedAt !== 'string') {
      return null
    }

    return parsed
  } catch {
    return null
  }
}

export function writeCachedSync(data: SocioConCuotas[]) {
  if (typeof window === 'undefined') {
    return
  }

  localStorage.setItem(
    CACHE_KEY,
    JSON.stringify({
      data,
      savedAt: new Date().toISOString()
    } satisfies CachedSyncData)
  )
}

export function buildCachedSuccessResult(cached: CachedSyncData, prefix?: string): SyncResult {
  const message = `Mostrando la ultima sincronizacion guardada (${new Date(cached.savedAt).toLocaleString('es-ES')})`

  return {
    status: 'success',
    data: cached.data,
    message: prefix ? `${prefix} ${message}` : message,
    timestamp: new Date(cached.savedAt)
  }
}
