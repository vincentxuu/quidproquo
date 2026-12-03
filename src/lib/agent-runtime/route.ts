import type { ModelRouteEntry } from '../model-routes/defaults'
import {
  callWithRouteFailover,
  RouteFailoverError,
  type RouteAttempt,
  type RouteFailoverSkip,
  type RouteFailoverState,
} from '../model-routes/failover'
import type { AgentRuntimeModelRef, AgentRuntimeRouteReport } from './types'

/**
 * 一次 agent 執行共用的路由控制器：所有框架的模型呼叫都經過 `call`，
 * 由 `callWithRouteFailover` 決定用哪個項目、哪把金鑰，並記下誰回答、跳過了誰。
 *
 * 不 import 任何框架；框架端的模型包裝（AI SDK LanguageModel、LangChain chat model）
 * 只負責把 `attempt` 接到各自的 provider client。
 */

export type RouteKeysFor = (entry: ModelRouteEntry) => string[] | null

export interface AgentRouteOptions {
  name: string
  entries: ModelRouteEntry[]
  keysFor: RouteKeysFor
  /** 單一請求逾時；逾時算 provider 錯誤，換下一項 */
  attemptTimeoutMs: number
  /** 單次模型呼叫最多送出幾個請求（含換金鑰） */
  maxAttempts: number
  /** 從上一段的位置接續（cf-agents 跨 RPC、followUp） */
  state?: RouteFailoverState
}

export const DEFAULT_MAX_MODEL_ATTEMPTS = 6

/** 呼叫端中止（逾時、整段預算到）時的錯誤：不換模型，直接丟出。 */
class CallerAbortedError extends Error {}

/**
 * fetch 層失敗（連不上、DNS、連線被切）在 AI SDK 是沒有狀態碼的 APICallError；
 * 補上 provider 類的訊息，讓 classifyModelError 換下一項而不是當成請求錯誤。
 */
function normalizeNetworkError(error: unknown): unknown {
  const e = error as { statusCode?: unknown; status?: unknown; isRetryable?: unknown; message?: unknown } | null
  if (e && typeof e === 'object' && e.isRetryable === true && e.statusCode === undefined && e.status === undefined) {
    return Object.assign(new Error(`provider unavailable: ${String(e.message ?? '')}`), { cause: error })
  }
  return error
}

/**
 * 跑一次 `run`，給它一個在 `timeoutMs` 後或 `parent` 中止時觸發的 signal。
 * 不論 client 有沒有理會 signal，逾時一定讓 promise 結束。
 */
async function runAttempt<T>(run: (signal: AbortSignal) => Promise<T>, timeoutMs: number, describe: string, parent?: AbortSignal): Promise<T> {
  if (parent?.aborted) throw new CallerAbortedError(`model call aborted by caller (${describe})`)
  const controller = new AbortController()
  let timer: ReturnType<typeof setTimeout> | undefined
  let onParentAbort: (() => void) | undefined
  const guard = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      const err = new Error(`Model call timed out after ${timeoutMs}ms (${describe})`)
      controller.abort(err)
      reject(err)
    }, timeoutMs)
    if (parent) {
      onParentAbort = () => {
        const err = new CallerAbortedError(`model call aborted by caller (${describe})`)
        controller.abort(err)
        reject(err)
      }
      parent.addEventListener('abort', onParentAbort, { once: true })
    }
  })
  // 請求先完成時 guard 之後可能才 reject（呼叫端中止），不讓它變成 unhandled rejection
  guard.catch(() => {})
  try {
    // 成功時保留 parent listener：串流在這之後才讀，呼叫端中止仍要傳到它（對已結束的請求 abort 沒有作用）
    return await Promise.race([run(controller.signal), guard])
  } catch (error) {
    if (onParentAbort) parent?.removeEventListener('abort', onParentAbort)
    throw normalizeNetworkError(error)
  } finally {
    clearTimeout(timer)
  }
}

export class AgentRouteController {
  readonly name: string
  readonly entries: ModelRouteEntry[]
  readonly state: RouteFailoverState
  private readonly options: AgentRouteOptions
  private readonly skippedLog: RouteFailoverSkip[] = []
  private attemptCount = 0
  private calls = 0
  private lastAnswer: AgentRuntimeModelRef | null = null

  constructor(options: AgentRouteOptions) {
    if (options.entries.length === 0) throw new Error(`model route "${options.name}" has no entries`)
    this.name = options.name
    this.entries = options.entries
    this.options = options
    this.state = { ...(options.state ?? { entryIndex: 0, keyIndex: 0 }) }
  }

  /** 沿路由呼叫一次模型；回傳值來自實際回答的項目。 */
  async call<T>(run: (target: RouteAttempt<ModelRouteEntry>, signal: AbortSignal) => Promise<T>, parent?: AbortSignal): Promise<T> {
    this.calls++
    try {
      const result = await callWithRouteFailover({
        entries: this.entries,
        state: this.state,
        keysFor: this.options.keysFor,
        maxAttempts: this.options.maxAttempts,
        isFatal: (error) => error instanceof CallerAbortedError,
        attempt: (target) => runAttempt((signal) => run(target, signal), this.options.attemptTimeoutMs, `${target.entry.provider}/${target.entry.model}`, parent),
        onFailure: ({ label, step, error }) => {
          const msg = error instanceof Error ? error.message : String(error)
          console.warn(`[agent-runtime] ${label} failed (${step})`, msg.slice(0, 200))
        },
      })
      this.attemptCount += result.attempts
      this.skippedLog.push(...result.skipped)
      this.lastAnswer = { provider: result.entry.provider, model: result.entry.model, entryIndex: result.entryIndex }
      return result.value
    } catch (error) {
      if (error instanceof RouteFailoverError) this.skippedLog.push(...error.skipped)
      throw error
    }
  }

  /** 最近一次回答的項目 */
  current(): AgentRuntimeModelRef | null {
    return this.lastAnswer
  }

  /** 併入在別處（cf-agents Durable Object）跑的那一段 */
  absorb(report: AgentRuntimeRouteReport, state: RouteFailoverState): void {
    this.state.entryIndex = state.entryIndex
    this.state.keyIndex = state.keyIndex
    this.attemptCount += report.attempts
    this.calls += report.calls
    this.skippedLog.push(...report.skipped)
    if (report.answeredBy) this.lastAnswer = report.answeredBy
  }

  report(): AgentRuntimeRouteReport {
    return { name: this.name, answeredBy: this.lastAnswer, calls: this.calls, attempts: this.attemptCount, skipped: [...this.skippedLog] }
  }
}
