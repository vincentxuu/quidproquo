export const DAILY_QUOTA_KEY = 'chat_daily_quota_v1'

interface StoredDailyQuota {
  date: string
  remaining: number
}

/** 回傳當地日期 YYYY-MM-DD（供每日額度快取比對）。 */
export function localDateKey(now = new Date()): string {
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function readDailyQuota(storage: Pick<Storage, 'getItem'> | null | undefined, now = new Date()): number | null {
  if (!storage) return null
  try {
    const raw = storage.getItem(DAILY_QUOTA_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<StoredDailyQuota>
    if (parsed.date !== localDateKey(now)) return null
    if (typeof parsed.remaining !== 'number' || !Number.isFinite(parsed.remaining) || parsed.remaining < 0) return null
    return Math.floor(parsed.remaining)
  } catch {
    return null
  }
}

export function writeDailyQuota(
  storage: Pick<Storage, 'setItem'> | null | undefined,
  remaining: number,
  now = new Date(),
): void {
  if (!storage || !Number.isFinite(remaining)) return
  try {
    const payload: StoredDailyQuota = { date: localDateKey(now), remaining: Math.max(0, Math.floor(remaining)) }
    storage.setItem(DAILY_QUOTA_KEY, JSON.stringify(payload))
  } catch {
    /* private mode / quota exceeded */
  }
}
