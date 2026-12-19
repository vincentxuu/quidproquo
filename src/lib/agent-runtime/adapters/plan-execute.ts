import { AIMessage, HumanMessage, SystemMessage, ToolMessage } from '@langchain/core/messages'
import type { RagMessage } from '../../retrieval/state'
import { extractReasoningText, type ChatModelResponse } from '../../retrieval/model'
import { contentToText, hasToolBudget, turnTimeoutMs, withTimeout, ZERO_USAGE, type AgentAdapter } from '../adapter'
import { RouteChatModel } from '../langchain-route-model'
import { WRAP_UP_INSTRUCTION } from '../types'

/**
 * 自建範例 adapter：`plan-execute`（零框架依賴的兩階段 Plan → Execute → Synthesize）。
 *
 * 與 `native`（線性 ReAct while 迴圈）的差異：
 * 1. 先產出明確的多步驟計畫（不使用工具）
 * 2. 依序針對每個計畫步驟呼叫工具蒐集證據（嚴守 hasToolBudget）
 * 3. 最後統一綜整回答（不使用工具），方便在 Agent Lab 與 ReAct／LangGraph 並排比較
 */

type RawToolCall = { id?: string; name: string; args?: Record<string, unknown> }
type RawAiMessage = ChatModelResponse & { tool_calls?: RawToolCall[] }
type BoundModel = { invoke: (messages: RagMessage[]) => Promise<unknown> }

export function parsePlanSteps(raw: string, maxSteps: number): string[] {
  const cap = Math.max(1, maxSteps)
  const trimmed = raw.trim()
  if (!trimmed) return []

  // 1) 優先解析 JSON（支援 markdown code fence）
  const jsonText = trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim()
  try {
    const parsed = JSON.parse(jsonText) as unknown
    const arr = Array.isArray(parsed)
      ? parsed
      : (parsed && typeof parsed === 'object' && Array.isArray((parsed as { steps?: unknown }).steps))
        ? (parsed as { steps: unknown[] }).steps
        : null
    if (arr) {
      const steps = arr.map(s => String(s ?? '').trim()).filter(Boolean)
      if (steps.length > 0) return steps.slice(0, cap)
    }
  } catch {
    /* fallback to bullet / numbered list parsing */
  }

  // 2) 退回解析編號或項目符號清單
  const lines = trimmed
    .split('\n')
    .map(line => line.replace(/^\s*(?:\d+[.)、]|[-*•])\s*/, '').trim())
    .filter(line => line.length >= 2)
  return lines.slice(0, cap)
}

export const runPlanExecuteAgent: AgentAdapter = async ({ input, route, tools, emit }) => {
  const startedAt = Date.now()
  const routeModel = new RouteChatModel({ controller: route, maxTokens: input.maxOutputTokens, apiKeys: input.apiKeys ?? {} })
  const toolSchemas = tools.map(t => ({
    type: 'function' as const,
    function: { name: t.name, description: t.description, parameters: t.inputSchema },
  }))
  const withTools = routeModel.bindTools(toolSchemas) as unknown as BoundModel
  const withoutTools = routeModel as unknown as BoundModel
  const toolsByName = new Map(tools.map(t => [t.name, t]))

  const usage = { ...ZERO_USAGE }
  let turns = 0
  let toolCalls = 0
  let forcedFinish = false

  const callModel = async (messages: RagMessage[], allowTools: boolean, final: boolean) => {
    turns += 1
    const t0 = Date.now()
    const bound = allowTools ? withTools : withoutTools
    const raw = (await withTimeout(bound.invoke(messages), turnTimeoutMs(input.limits), `plan-execute turn ${turns}`)) as RawAiMessage
    const callUsage = { input: raw.usage_metadata?.input_tokens ?? 0, output: raw.usage_metadata?.output_tokens ?? 0 }
    usage.input += callUsage.input
    usage.output += callUsage.output
    const parsedCalls = (raw.tool_calls ?? []).map((c, i) => ({
      id: c.id ?? `call_${turns}_${i}`,
      name: c.name,
      args: c.args ?? {},
    }))
    const text = contentToText(raw.content)
    const reasoning = extractReasoningText(raw) || undefined
    emit({
      type: 'model',
      turn: turns,
      text,
      toolCalls: parsedCalls,
      usage: callUsage,
      durationMs: Math.max(0, Date.now() - t0),
      final,
      ...(reasoning ? { reasoning } : {}),
    })
    return { text, toolCalls: parsedCalls, raw }
  }

  const last = input.messages.at(-1)
  if (!last || last.role !== 'user') throw new Error('agent runtime: the last message must be from the user')

  const prior: RagMessage[] = input.messages.slice(0, -1).map(m =>
    m.role === 'assistant' ? new AIMessage(m.content) : new HumanMessage(m.content),
  )

  const maxPlanSteps = Math.max(1, Math.min(3, input.limits.maxSteps - 2))
  const availableToolNames = tools.map(t => t.name).join(', ')

  // ── Phase 1: Plan ──
  const planPrompt = [
    'You are the planning step of a Plan-and-Execute agent.',
    `Available tools: ${availableToolNames || 'none'}.`,
    `Break the user question into at most ${maxPlanSteps} concrete, sequential research steps.`,
    'Respond ONLY with JSON: {"steps": ["step 1", "step 2"]}.',
  ].join('\n')
  const planRes = await callModel([new SystemMessage(planPrompt), ...prior, new HumanMessage(last.content)], false, false)
  const plannedSteps = parsePlanSteps(planRes.text, maxPlanSteps)
  const stepsToRun = plannedSteps.length > 0 ? plannedSteps : [last.content]

  // ── Phase 2: Execute ──
  const messages: RagMessage[] = [
    new SystemMessage(input.system),
    ...prior,
    new HumanMessage(last.content),
  ]

  for (const [idx, stepText] of stepsToRun.entries()) {
    if (!hasToolBudget({ turns, toolCalls, elapsedMs: Date.now() - startedAt }, input.limits)) {
      forcedFinish = true
      break
    }
    messages.push(new HumanMessage(`Plan step ${idx + 1}/${stepsToRun.length}: ${stepText}\nUse the appropriate tool if you need more evidence.`))
    const execRes = await callModel(messages, true, false)
    messages.push(new AIMessage({ content: execRes.text, tool_calls: execRes.toolCalls.map(c => ({ id: c.id, name: c.name, args: c.args })) }))

    if (execRes.toolCalls.length === 0) continue

    for (const call of execRes.toolCalls) {
      const tool = toolsByName.get(call.name)
      if (!tool) {
        emit({ type: 'tool', callId: call.id, name: call.name, args: call.args, error: `Unknown tool: ${call.name}`, durationMs: 0 })
        messages.push(new ToolMessage({ tool_call_id: call.id, content: JSON.stringify({ error: `Unknown tool: ${call.name}` }) }))
        continue
      }
      const output = await tool.run(call.args, call.id)
      toolCalls += 1
      messages.push(new ToolMessage({ tool_call_id: call.id, content: output }))
      if (toolCalls >= input.limits.maxToolCalls) {
        forcedFinish = true
        break
      }
    }
  }

  // ── Phase 3: Synthesize ──
  messages.push(
    new HumanMessage(
      forcedFinish
        ? WRAP_UP_INSTRUCTION
        : 'All planned steps are complete. Synthesize a concise, grounded final answer using only the evidence gathered above.',
    ),
  )
  const finalRes = await callModel(messages, false, true)
  messages.push(new AIMessage(finalRes.text))

  return {
    text: finalRes.text,
    usage,
    turns,
    toolCallCount: toolCalls,
    forcedFinish,
    followUp: async (prompt: string) => {
      const follow = await callModel([...messages, new HumanMessage(prompt)], false, true)
      return { text: follow.text, usage: { input: follow.raw.usage_metadata?.input_tokens ?? 0, output: follow.raw.usage_metadata?.output_tokens ?? 0 } }
    },
  }
}
