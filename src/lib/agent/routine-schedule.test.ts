import { describe, expect, it } from 'vitest'
import { cronToSchedule, describeCron, scheduleToCron, type RoutineSchedule } from './routine-schedule'
import { parseCron } from './cron-schedule'

const s = (kind: RoutineSchedule['kind'], hour: number, minute = 0, weekday = 1): RoutineSchedule => ({ kind, hour, minute, weekday })

describe('scheduleToCron（台北時間 → UTC cron）', () => {
  it.each([
    [s('daily', 9), '0 1 * * *'],
    [s('daily', 7, 30), '30 23 * * *'],
    [s('daily', 0), '0 16 * * *'],
    [s('weekdays', 9), '0 1 * * 1-5'],
    // 台北 06:00 是 UTC 前一天 22:00：週一到週五往前一天成週日到週四。
    [s('weekdays', 6), '0 22 * * 0-4'],
    [s('weekly', 3, 0, 1), '0 19 * * 0'],
    [s('weekly', 3, 0, 0), '0 19 * * 6'],
    [s('weekly', 10, 15, 3), '15 2 * * 3'],
  ])('%j → %s', (schedule, cron) => {
    expect(scheduleToCron(schedule)).toBe(cron)
    expect(parseCron(cron)).not.toBeNull()
  })
})

describe('cronToSchedule（UTC cron → 台北時間）', () => {
  it.each([
    ['0 2 * * *', s('daily', 10)],
    ['30 23 * * *', s('daily', 7, 30)],
    ['0 22 * * 0-4', s('weekdays', 6)],
    ['0 1 * * 1,2,3,4,5', s('weekdays', 9)],
    ['0 1 * * 7', s('weekly', 9, 0, 0)],
    ['0 19 * * 6', s('weekly', 3, 0, 0)],
  ])('%s', (cron, schedule) => {
    expect(cronToSchedule(cron)).toEqual(schedule)
  })

  it.each([
    '*/15 * * * *',
    '0 9 1 * *',
    '0 9 * 1 *',
    '0 */2 * * *',
    // UTC 平日 20:00 = 台北週二到週六 04:00，不是平日。
    '0 20 * * 1-5',
    '0 9 * * 1,3',
    'not a cron',
    '',
  ])('%j 不是常見形式', (cron) => {
    expect(cronToSchedule(cron)).toBeNull()
  })

  it('來回轉換不變', () => {
    for (const kind of ['daily', 'weekdays', 'weekly'] as const) {
      for (let hour = 0; hour < 24; hour++) {
        for (let weekday = 0; weekday < 7; weekday++) {
          const schedule = s(kind, hour, 5, kind === 'weekly' ? weekday : 1)
          expect(cronToSchedule(scheduleToCron(schedule))).toEqual(schedule)
        }
      }
    }
  })
})

describe('describeCron', () => {
  it('常見形式顯示台北時間', () => {
    expect(describeCron('0 1 * * *')).toBe('每天 09:00（台北時間）')
    expect(describeCron('0 22 * * 0-4')).toBe('平日（週一至週五） 06:00（台北時間）')
    expect(describeCron('0 19 * * 0')).toBe('每週一 03:00（台北時間）')
  })
  it('其他形式標示 UTC', () => {
    expect(describeCron('*/15 * * * *')).toBe('自訂 cron */15 * * * *（UTC）')
    expect(describeCron(null)).toBe('未設定排程')
  })
})
