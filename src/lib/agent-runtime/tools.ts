import type { AgentRuntimeStep, AgentRuntimeTool } from './types'

/**
 * 交給 adapter 的工具：`run` 永遠不丟例外，失敗時回 `{"error": ...}` 給模型，
 * 讓所有框架在工具錯誤、超出預算時看到同樣的內容；計時與工具事件也只在這裡發。
 */
export interface BoundRuntimeTool {
  name: string
  description: string
  inputSchema: AgentRuntimeTool['inputSchema']
  run: (args: unknown, callId?: string) => Promise<string>
}

export interface BindToolsOptions {
  /** 有值才由這層擋工具數；native 迴圈自己管預算，不重複擋 */
  maxToolCalls?: number
  onStep: (step: AgentRuntimeStep) => void
  now?: () => number
}

export const TOOL_BUDGET_EXHAUSTED = 'Tool budget is exhausted; answer with the evidence you already have.'

function toArgs(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {}
}

export function bindRuntimeTools(tools: AgentRuntimeTool[], options: BindToolsOptions): { tools: BoundRuntimeTool[]; count: () => number } {
  const now = options.now ?? (() => Date.now())
  let calls = 0

  const bound = tools.map((tool): BoundRuntimeTool => ({
    name: tool.name,
    description: tool.description,
    inputSchema: tool.inputSchema,
    async run(rawArgs, callId) {
      calls += 1
      const id = callId || `call_${calls}`
      const args = toArgs(rawArgs)
      const startedAt = now()
      if (options.maxToolCalls !== undefined && calls > options.maxToolCalls) {
        options.onStep({ type: 'tool', callId: id, name: tool.name, args, error: TOOL_BUDGET_EXHAUSTED, durationMs: 0 })
        return JSON.stringify({ error: TOOL_BUDGET_EXHAUSTED })
      }
      try {
        const out = await tool.execute(args, { callId: id })
        const content = typeof out === 'string' ? out : out.content
        const meta = typeof out === 'string' ? undefined : out.meta
        options.onStep({ type: 'tool', callId: id, name: tool.name, args, output: content, ...(meta ? { meta } : {}), durationMs: now() - startedAt })
        return content
      } catch (err) {
        const error = err instanceof Error ? err.message : String(err)
        options.onStep({ type: 'tool', callId: id, name: tool.name, args, error, durationMs: now() - startedAt })
        return JSON.stringify({ error })
      }
    },
  }))

  return { tools: bound, count: () => calls }
}
