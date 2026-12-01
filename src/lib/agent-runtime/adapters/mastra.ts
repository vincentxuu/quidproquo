import { env } from 'cloudflare:workers'
import { WRAP_UP_INSTRUCTION, type AgentRuntimeToolCall, type AgentRuntimeUsage } from '../types'
import { hasToolBudget, type AgentAdapter } from '../adapter'
import { createWorkersAiModel } from './workers-ai'
import type { JSONSchema7 } from 'ai'

/**
 * `mastra`：Mastra Agent + createTool，模型是 `createAI` 建的 AI SDK 模型物件，
 * 與 ai-sdk／cf-agents 同一個模型。
 */

type LooseUsage = { inputTokens?: number; outputTokens?: number } | undefined
type LooseToolCall = { toolCallId?: string; toolName?: string; args?: unknown; input?: unknown; payload?: { toolCallId?: string; toolName?: string; args?: unknown } }

function usageOf(usage: LooseUsage): AgentRuntimeUsage {
  return { input: usage?.inputTokens ?? 0, output: usage?.outputTokens ?? 0 }
}

function toolCallOf(raw: LooseToolCall, fallbackId: string): AgentRuntimeToolCall {
  const call = raw.payload ?? raw
  const args = (call as { args?: unknown }).args ?? (raw as { input?: unknown }).input ?? {}
  return { id: call.toolCallId ?? fallbackId, name: call.toolName ?? 'unknown', args: args as Record<string, unknown> }
}

export const runMastraAgent: AgentAdapter = async ({ input, model, tools, emit }) => {
  const binding = (env as unknown as { AI?: Ai }).AI
  if (!binding) throw new Error('Cloudflare Workers AI binding (AI) is missing')
  const [{ Agent }, { createTool }, { jsonSchema }, languageModel] = await Promise.all([
    import('@mastra/core/agent'),
    import('@mastra/core/tools'),
    import('ai'),
    createWorkersAiModel(binding, model.model),
  ])

  const mastraTools = Object.fromEntries(
    tools.map((t) => [
      t.name,
      createTool({
        id: t.name,
        description: t.description,
        inputSchema: jsonSchema<Record<string, unknown>>(t.inputSchema as JSONSchema7),
        execute: async (args, context) => t.run(args, (context as { agent?: { toolCallId?: string } } | undefined)?.agent?.toolCallId),
      }),
    ]),
  )

  const agent = new Agent({
    id: 'agent-runtime',
    name: 'agent-runtime',
    instructions: input.system,
    model: languageModel,
    tools: mastraTools,
  })

  const startedAt = Date.now()
  let turns = 0
  let toolCalls = 0
  let forcedFinish = false
  let stepStartedAt = Date.now()

  const messages = input.messages.map((m) => (m.role === 'user' ? { role: 'user' as const, content: m.content } : { role: 'assistant' as const, content: m.content }))
  const result = await agent.generate(messages, {
    maxSteps: input.limits.maxSteps,
    modelSettings: { maxOutputTokens: input.model.maxOutputTokens },
    abortSignal: AbortSignal.timeout(input.limits.deadlineMs + input.limits.stepTimeoutMs),
    prepareStep: () => {
      stepStartedAt = Date.now()
      if (hasToolBudget({ turns, toolCalls, elapsedMs: Date.now() - startedAt }, input.limits)) return undefined
      forcedFinish = true
      return { activeTools: [], toolChoice: 'none', system: `${input.system}\n\n${WRAP_UP_INSTRUCTION}` }
    },
    // Mastra 在工具執行完才回報一步，所以事件順序是「工具 → 決定下一步」
    onStepFinish: (step: unknown) => {
      turns += 1
      const s = step as { text?: string; toolCalls?: LooseToolCall[]; usage?: LooseUsage; reasoningText?: string }
      const calls = (s.toolCalls ?? []).map((c, i) => toolCallOf(c, `call_${turns}_${i}`))
      toolCalls += calls.length
      emit({
        type: 'model',
        turn: turns,
        text: s.text ?? '',
        toolCalls: calls,
        usage: usageOf(s.usage),
        durationMs: Date.now() - stepStartedAt,
        final: calls.length === 0,
        ...(s.reasoningText ? { reasoning: s.reasoningText } : {}),
      })
    },
  })

  const text = (result as { text?: string }).text ?? ''
  const totalUsage = (result as { totalUsage?: LooseUsage; usage?: LooseUsage }).totalUsage ?? (result as { usage?: LooseUsage }).usage

  return {
    text: text.trim(),
    usage: usageOf(totalUsage),
    turns,
    forcedFinish,
    // Mastra 的 generate 只收訊息清單，不回傳可續接的工具歷史；追問時帶上最終答案
    followUp: async (prompt) => {
      const out = await agent.generate(
        [...messages, { role: 'assistant' as const, content: text }, { role: 'user' as const, content: prompt }],
        { maxSteps: 1, toolChoice: 'none', modelSettings: { maxOutputTokens: input.model.maxOutputTokens } },
      )
      const o = out as { text?: string; totalUsage?: LooseUsage; usage?: LooseUsage }
      return { text: o.text ?? '', usage: usageOf(o.totalUsage ?? o.usage) }
    },
  }
}
