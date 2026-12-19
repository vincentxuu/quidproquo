import { describe, expect, it } from 'vitest'
import { readDailyQuota, writeDailyQuota } from './quota'

function makeMemoryStorage() {
  const map = new Map<string, string>()
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => { map.set(key, value) },
  }
}

describe('daily quota cache', () => {
  it('round-trips remaining count for the same local day', () => {
    const storage = makeMemoryStorage()
    const day1 = new Date(2026, 11, 19, 10, 0, 0)
    writeDailyQuota(storage, 2, day1)
    expect(readDailyQuota(storage, new Date(2026, 11, 19, 23, 59, 0))).toBe(2)
  })

  it('expires automatically on the next local day', () => {
    const storage = makeMemoryStorage()
    writeDailyQuota(storage, 0, new Date(2026, 11, 19, 22, 0, 0))
    expect(readDailyQuota(storage, new Date(2026, 11, 20, 0, 5, 0))).toBeNull()
  })

  it('clamps negative values and ignores malformed payloads', () => {
    const storage = makeMemoryStorage()
    writeDailyQuota(storage, -3, new Date(2026, 11, 19))
    expect(readDailyQuota(storage, new Date(2026, 11, 19))).toBe(0)

    storage.setItem('chat_daily_quota_v1', '{bad json')
    expect(readDailyQuota(storage, new Date(2026, 11, 19))).toBeNull()
  })
})
