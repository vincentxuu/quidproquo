// 排程任務的「每天／平日／每週＋時間」與 DB 裡 UTC cron 的互轉。
// 介面顯示台北時間（GMT+8，沒有日光節約），DB 只存 UTC cron（cron-schedule.ts 以 UTC 解讀）。
// 台北時間減 8 小時跨到前一天時，星期也要跟著往前一天，例如台北平日 06:00 = UTC 週日到週四 22:00。

export const ROUTINE_TZ_OFFSET_HOURS = 8
export const ROUTINE_TZ_LABEL = '台北時間（GMT+8）'

export type RoutineScheduleKind = 'daily' | 'weekdays' | 'weekly'

export interface RoutineSchedule {
  kind: RoutineScheduleKind
  /** 台北時間 0–23 */
  hour: number
  minute: number
  /** 只有 weekly 用：台北時間的星期，0 = 週日 */
  weekday: number
}

export const WEEKDAY_LABELS = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'] as const

const WEEKDAYS = [1, 2, 3, 4, 5]

function parseNumber(field: string, min: number, max: number): number | null {
  if (!/^\d{1,2}$/.test(field)) return null
  const n = Number(field)
  return n >= min && n <= max ? n : null
}

/** 星期欄位只收 `*`、數字、範圍與逗號清單（不收步進），7 視為週日。 */
function parseDow(field: string): Set<number> | null {
  if (field === '*') return new Set([0, 1, 2, 3, 4, 5, 6])
  const days = new Set<number>()
  for (const part of field.split(',')) {
    const m = /^(\d)(?:-(\d))?$/.exec(part)
    if (!m) return null
    const start = Number(m[1])
    const end = m[2] !== undefined ? Number(m[2]) : start
    if (start > 7 || end > 7 || start > end) return null
    for (let d = start; d <= end; d++) days.add(d % 7)
  }
  return days
}

function formatDow(days: Set<number>): string {
  if (days.size === 7) return '*'
  const sorted = [...days].sort((a, b) => a - b)
  const parts: string[] = []
  let i = 0
  while (i < sorted.length) {
    let j = i
    while (j + 1 < sorted.length && sorted[j + 1] === sorted[j] + 1) j++
    parts.push(j > i ? `${sorted[i]}-${sorted[j]}` : String(sorted[i]))
    i = j + 1
  }
  return parts.join(',')
}

function sameDays(a: Set<number>, b: number[]): boolean {
  return a.size === b.length && b.every((d) => a.has(d))
}

/** UTC cron 轉成台北時間的常見排程；不是「每天／平日／每週某天＋固定時間」就回 null（介面改用自訂 cron）。 */
export function cronToSchedule(cron: string | null | undefined): RoutineSchedule | null {
  if (!cron) return null
  const fields = cron.trim().split(/\s+/)
  if (fields.length !== 5) return null
  const [minuteField, hourField, dom, month, dowField] = fields
  const minute = parseNumber(minuteField, 0, 59)
  const utcHour = parseNumber(hourField, 0, 23)
  if (minute === null || utcHour === null || dom !== '*' || month !== '*') return null
  const utcDays = parseDow(dowField)
  if (!utcDays) return null

  let hour = utcHour + ROUTINE_TZ_OFFSET_HOURS
  let shift = 0
  if (hour >= 24) {
    hour -= 24
    shift = 1
  }
  const days = new Set([...utcDays].map((d) => (d + shift) % 7))
  if (days.size === 7) return { kind: 'daily', hour, minute, weekday: 1 }
  if (sameDays(days, WEEKDAYS)) return { kind: 'weekdays', hour, minute, weekday: 1 }
  if (days.size === 1) return { kind: 'weekly', hour, minute, weekday: [...days][0] }
  return null
}

/** 台北時間的排程轉成 DB 存的 UTC cron。 */
export function scheduleToCron(schedule: RoutineSchedule): string {
  let utcHour = schedule.hour - ROUTINE_TZ_OFFSET_HOURS
  let shift = 0
  if (utcHour < 0) {
    utcHour += 24
    shift = -1
  }
  const days =
    schedule.kind === 'daily' ? [0, 1, 2, 3, 4, 5, 6] : schedule.kind === 'weekdays' ? WEEKDAYS : [schedule.weekday]
  const utcDays = new Set(days.map((d) => (d + shift + 7) % 7))
  return `${schedule.minute} ${utcHour} * * ${formatDow(utcDays)}`
}

export function formatScheduleTime(schedule: Pick<RoutineSchedule, 'hour' | 'minute'>): string {
  return `${String(schedule.hour).padStart(2, '0')}:${String(schedule.minute).padStart(2, '0')}`
}

/** 詳情頁、列表顯示用的一句話，例如「每天 09:00（台北時間）」。 */
export function describeCron(cron: string | null | undefined): string {
  if (!cron) return '未設定排程'
  const schedule = cronToSchedule(cron)
  if (!schedule) return `自訂 cron ${cron}（UTC）`
  const time = formatScheduleTime(schedule)
  const when =
    schedule.kind === 'daily' ? '每天' : schedule.kind === 'weekdays' ? '平日（週一至週五）' : `每${WEEKDAY_LABELS[schedule.weekday]}`
  return `${when} ${time}（台北時間）`
}
