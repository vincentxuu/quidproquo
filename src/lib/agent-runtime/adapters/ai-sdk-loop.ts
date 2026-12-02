import type { LanguageModel, ModelMessage } from 'ai'
import { WRAP_UP_INSTRUCTION, type AgentRuntimeLimits, type AgentRuntimeMessage, type AgentRuntimeStep, type AgentRuntimeToolCall, type AgentRuntimeUsage } from '../types'
import { hasToolBudget } from '../adapter'

/**
 * AI SDK 的工具迴圈（generateText + tools + stopWhen + prepareStep）。模型是
 * ai-sdk-route-model 的路由模型，備援在模型層，迴圈本身不知道。
 * ai-sdk adapter 在 Worker 裡跑它，cf-agents adapter 在 Agent Durable Object 裡跑它；
 * 兩邊只差在由誰執行，所以共用這一份。只能在 adapter 的 dynamic import 路徑上引用。
 */

export interface AiSdkLoopTool {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  run: (args: unknown, callId?: string) => Promise<string>
}

export interface AiSdkLoopSpec {
  system: string
  messages: AgentRuntimeMessage[]
  tools: AiSdkLoopTool[]
  limits: AgentRuntimeLimits
  maxOutputTokens: number
  onStep?: (step: AgentRuntimeStep) => void | Promise<void>
}

export interface AiSdkLoopResult {
  text: string
  usage: AgentRuntimeUsage
  turns: number
  forcedFinish: boolean
  /** 本次迴圈新增的訊息（AI SDK ModelMessage，可序列化），followUp 接在後面 */
  responseMessages: ModelMessage[]
}

export interface AiSdkFollowUpSpec {
  system: string
  messages: AgentRuntimeMessage[]
  responseMessages: ModelMessage[]
  prompt: string
  maxOutputTokens: number
  stepTimeoutMs: number
}

function usageOf(usage: { inputTokens?: number; outputTokens?: number } | undefined): AgentRuntimeUsage {
  return { input: usage?.inputTokens ?? 0, output: usage?.outputTokens ?? 0 }
}

export async function runAiSdkLoop(model: LanguageModel, spec: AiSdkLoopSpec): Promise<AiSdkLoopResult> {
  const { generateText, tool, jsonSchema, isStepCount } = await import('ai')
  const startedAt = Date.now()
  let turns = 0
  let toolCalls = 0
  let forcedFinish = false

  const tools = Object.fromEntries(
    spec.tools.map((t) => [
      t.name,
      tool({
        description: t.description,
        inputSchema: jsonSchema<Record<string, unknown>>(t.inputSchema),
        execute: async (args, options) => t.run(args, options.toolCallId),
      }),
    ]),
  )

  const result = await generateText({
    model,
    system: spec.system,
    messages: spec.messages,
    tools,
    maxOutputTokens: spec.maxOutputTokens,
    stopWhen: isStepCount(spec.limits.maxSteps),
    // 單一請求逾時與重試交給路由模型（逾時換下一項）；這裡只留整段上限，不讓 AI SDK 自己重試
    maxRetries: 0,
    timeout: { totalMs: spec.limits.deadlineMs + spec.limits.stepTimeoutMs },
    prepareStep: () => {
      if (hasToolBudget({ turns, toolCalls, elapsedMs: Date.now() - startedAt }, spec.limits)) return undefined
      forcedFinish = true
      return { activeTools: [], toolChoice: 'none', system: `${spec.system}\n\n${WRAP_UP_INSTRUCTION}` }
    },
    // 模型回應後、工具執行前發事件，順序與 native 迴圈一致（先「決定下一步」再「呼叫工具」）
    onLanguageModelCallEnd: async (event) => {
      turns += 1
      const calls: AgentRuntimeToolCall[] = []
      let text = ''
      let reasoning = ''
      for (const part of event.content) {
        if (part.type === 'text') text += part.text
        else if (part.type === 'reasoning') reasoning += part.text
        else if (part.type === 'tool-call') {
          calls.push({ id: part.toolCallId, name: part.toolName, args: (part.input ?? {}) as Record<string, unknown> })
        }
      }
      toolCalls += calls.length
      await spec.onStep?.({
        type: 'model',
        turn: turns,
        text,
        toolCalls: calls,
        usage: usageOf(event.usage),
        durationMs: event.performance.responseTimeMs,
        final: calls.length === 0,
        ...(reasoning ? { reasoning } : {}),
      })
    },
  })

  return {
    text: result.text.trim(),
    usage: usageOf(result.totalUsage),
    turns,
    forcedFinish,
    responseMessages: result.response.messages,
  }
}

/** 接在工具歷史後面再問一次，不給工具。 */
export async function runAiSdkFollowUp(model: LanguageModel, spec: AiSdkFollowUpSpec): Promise<{ text: string; usage: AgentRuntimeUsage }> {
  const { generateText } = await import('ai')
  const messages: ModelMessage[] = [...spec.messages, ...spec.responseMessages, { role: 'user', content: spec.prompt }]
  const result = await generateText({
    model,
    system: spec.system,
    messages,
    maxOutputTokens: spec.maxOutputTokens,
    // 逾時由路由模型逐請求處理（stepTimeoutMs），這裡不再另設 step 上限，否則第一個請求逾時就整個中止
    maxRetries: 0,
  })
  return { text: result.text, usage: usageOf(result.totalUsage) }
}
