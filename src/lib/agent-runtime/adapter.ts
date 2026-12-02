import type { AgentRuntimeStep, AgentRuntimeUsage, RunAgentInput, RunAgentResult } from './types'
import type { BoundRuntimeTool } from './tools'
import type { AgentRouteController } from './route'
import type { RouteKeyContext } from './route-keys'

export interface AdapterContext {
  input: RunAgentInput
  /** 這次執行的路由控制器（AI SDK 系、LangChain 系都經過它呼叫模型） */
  route: AgentRouteController
  /** 建路由控制器用的金鑰來源；cf-agents 要把它帶進 Durable Object 重建控制器 */
  keys: Omit<RouteKeyContext, 'workersAi' | 'hasWorkersAiBinding'>
  tools: BoundRuntimeTool[]
  emit: (step: AgentRuntimeStep) => void
}

export interface AdapterResult {
  text: string
  usage: AgentRuntimeUsage
  turns: number
  forcedFinish: boolean
  /** 框架自己數的工具呼叫數；沒給就用工具包裝層的計數 */
  toolCallCount?: number
  followUp: RunAgentResult['followUp']
}

export type AgentAdapter = (ctx: AdapterContext) => Promise<AdapterResult>

export const ZERO_USAGE: AgentRuntimeUsage = { input: 0, output: 0 }

/** 預算是否還夠再給一輪工具；與 native 迴圈的判斷一致（最後一輪保留給收尾）。 */
export function hasToolBudget(state: { turns: number; toolCalls: number; elapsedMs: number }, limits: RunAgentInput['limits']): boolean {
  return state.toolCalls < limits.maxToolCalls && state.turns < limits.maxSteps - 1 && state.elapsedMs < limits.deadlineMs
}

export function contentToText(content: unknown): string {
  if (typeof content === 'string') return content
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === 'string' ? part : typeof part === 'object' && part && 'text' in part ? String((part as { text: unknown }).text ?? '') : ''))
      .join('')
  }
  return ''
}

/**
 * 單輪模型呼叫的外層上限。單一請求的逾時（limits.stepTimeoutMs）在路由控制器裡，
 * 逾時會換下一項；這裡只防一輪因連續備援拖過整段預算。
 */
export function turnTimeoutMs(limits: RunAgentInput['limits']): number {
  return limits.deadlineMs + limits.stepTimeoutMs
}

export function withTimeout<T>(promise: Promise<T>, timeoutMs: number, describe: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Agent model call timed out after ${timeoutMs}ms (${describe})`)), timeoutMs)
    promise.then((v) => { clearTimeout(timer); resolve(v) }, (e) => { clearTimeout(timer); reject(e) })
  })
}
