import type { AgentRuntimeEffectiveModel, AgentRuntimeStep, AgentRuntimeUsage, RunAgentInput, RunAgentResult } from './types'
import type { BoundRuntimeTool } from './tools'

export interface AdapterContext {
  input: RunAgentInput
  model: AgentRuntimeEffectiveModel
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

export function withTimeout<T>(promise: Promise<T>, timeoutMs: number, describe: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Agent model call timed out after ${timeoutMs}ms (${describe})`)), timeoutMs)
    promise.then((v) => { clearTimeout(timer); resolve(v) }, (e) => { clearTimeout(timer); reject(e) })
  })
}
