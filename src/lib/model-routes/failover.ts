import { classifyModelError, nextFailoverStep, routeFailureLabel, type FailoverStep, type ModelErrorKind } from '../agent/model-failover'

/**
 * 沿著有序路由呼叫模型，失敗時換同一家的下一把金鑰或下一個項目。routine agent 與
 * agent runtime 共用這一份規則：
 *
 * - 黏著：一段執行（多次模型呼叫）共用一個 `RouteFailoverState`。某項目回答後，之後的
 *   呼叫都從它開始；它失敗才往後換，不回頭（中途換回前面的 provider 會把別家的工具呼叫
 *   送給它，Gemini 會拒收沒有簽章的那種）。
 * - 換不換由 `classifyModelError` 決定：金鑰類（401／402／429）先換同家下一把金鑰，
 *   provider 類（408、5xx、逾時、網路）換下一項，請求類（其他 4xx）在起始項目直接丟出、
 *   在備援項目上跳過。
 * - `keysFor` 回 `null` 的項目沒有憑證，直接跳過、不算一次嘗試。
 * - `maxAttempts` 限制單次呼叫實際送出的請求數（含換金鑰）。
 *
 * 純邏輯，不 import 任何 provider 套件；實際呼叫由 `attempt` 決定。
 */

export interface RouteFailoverState {
  /** 上次回答的項目；下一次呼叫從它開始 */
  entryIndex: number
  /** 該項目上次回答用的金鑰位置 */
  keyIndex: number
}

export interface RouteEntryLike {
  provider: string
  model: string
}

export type RouteSkipReason = 'no-key' | ModelErrorKind

export interface RouteFailoverSkip {
  provider: string
  model: string
  /** 沒有憑證時不帶 */
  keyIndex?: number
  reason: RouteSkipReason
  /** 錯誤訊息（截到 200 字）；不含金鑰 */
  message?: string
}

export interface RouteAttempt<E extends RouteEntryLike> {
  entry: E
  entryIndex: number
  /** `undefined`：這家沒有可輪換的金鑰清單（例如 Workers AI binding），用預設憑證 */
  key: string | undefined
  keyIndex: number
}

export interface RouteFailoverOptions<E extends RouteEntryLike, T> {
  entries: readonly E[]
  state: RouteFailoverState
  /** 依序可用的金鑰；`[]` 表示用預設憑證呼叫一次，`null` 表示沒有憑證、跳過 */
  keysFor: (entry: E) => string[] | null
  attempt: (target: RouteAttempt<E>) => Promise<T>
  /** 單次呼叫最多送出幾個請求；預設不限 */
  maxAttempts?: number
  /** 回 true 的錯誤直接丟出、不換（例如呼叫端已中止） */
  isFatal?: (error: unknown) => boolean
  onFailure?: (info: { label: string; kind: ModelErrorKind; step: FailoverStep; error: unknown; target: RouteAttempt<E> }) => void
}

export interface RouteFailoverResult<E extends RouteEntryLike, T> {
  value: T
  entry: E
  entryIndex: number
  keyIndex: number
  /** 這次呼叫中被跳過或失敗的項目，依發生順序 */
  skipped: RouteFailoverSkip[]
  /** 實際送出的請求數 */
  attempts: number
}

export class RouteFailoverError extends Error {
  readonly failures: string[]
  readonly skipped: RouteFailoverSkip[]
  constructor(message: string, failures: string[], skipped: RouteFailoverSkip[]) {
    super(message)
    this.name = 'RouteFailoverError'
    this.failures = failures
    this.skipped = skipped
  }
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

export async function callWithRouteFailover<E extends RouteEntryLike, T>(options: RouteFailoverOptions<E, T>): Promise<RouteFailoverResult<E, T>> {
  const { entries, state } = options
  const maxAttempts = options.maxAttempts ?? Number.POSITIVE_INFINITY
  const failures: string[] = []
  const skipped: RouteFailoverSkip[] = []
  let attempts = 0

  for (let index = state.entryIndex; index < entries.length; index++) {
    const entry = entries[index]
    const keys = options.keysFor(entry)
    if (keys === null) {
      skipped.push({ provider: entry.provider, model: entry.model, reason: 'no-key' })
      continue
    }
    const isStartRoute = index === state.entryIndex
    const keyCount = Math.max(keys.length, 1)
    let keyIndex = isStartRoute ? Math.min(state.keyIndex, keyCount - 1) : 0
    while (keyIndex < keyCount) {
      if (attempts >= maxAttempts) {
        throw new RouteFailoverError(`model route gave up after ${attempts} attempts: ${failures.join(' | ')}`, failures, skipped)
      }
      const target: RouteAttempt<E> = { entry, entryIndex: index, key: keys.length > 0 ? keys[keyIndex] : undefined, keyIndex }
      attempts++
      try {
        const value = await options.attempt(target)
        state.entryIndex = index
        state.keyIndex = keyIndex
        return { value, entry, entryIndex: index, keyIndex, skipped, attempts }
      } catch (error) {
        if (options.isFatal?.(error)) throw error
        const msg = errorMessage(error)
        const label = routeFailureLabel(entry.provider, entry.model, keyIndex)
        failures.push(`${label}: ${msg}`)
        const kind = classifyModelError(error)
        const step = nextFailoverStep(kind, { keyIndex, keyCount, isStartRoute })
        options.onFailure?.({ label, kind, step, error, target })
        if (step === 'throw') throw error
        skipped.push({ provider: entry.provider, model: entry.model, keyIndex, reason: kind, message: msg.slice(0, 200) })
        if (step === 'next-route') break
        keyIndex++
      }
    }
  }
  throw new RouteFailoverError(`all providers failed: ${failures.join(' | ')}`, failures, skipped)
}
