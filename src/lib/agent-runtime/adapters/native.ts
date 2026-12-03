import { HumanMessage } from '@langchain/core/messages'
import type { RagMessage } from '../../retrieval/state'
import { extractReasoningText, type ChatModelResponse } from '../../retrieval/model'
import { runAgentLoop, type AgentModelResponse, type AgentToolHandler } from '../../conversation/engines/agent/loop'
import { contentToText, turnTimeoutMs, withTimeout, type AgentAdapter } from '../adapter'
import { RouteChatModel } from '../langchain-route-model'

/**
 * `native`：站上原本手寫的工具迴圈（runAgentLoop + LangChain 模型 bindTools）。
 * 語意與改成 runtime 之前相同：步數／工具數／時間由迴圈判斷，預算用完強制收尾。
 * 模型是路由 chat model，每輪沿路由備援。
 */

type RawToolCall = { id?: string; name: string; args?: Record<string, unknown> }
type RawAiMessage = ChatModelResponse & { tool_calls?: RawToolCall[] }
type BoundModel = { invoke: (messages: RagMessage[]) => Promise<unknown> }

export const runNativeAgent: AgentAdapter = async ({ input, route, tools, emit }) => {
  const routeModel = new RouteChatModel({ controller: route, maxTokens: input.maxOutputTokens, apiKeys: input.apiKeys ?? {} })
  const toolSchemas = tools.map((t) => ({ type: 'function' as const, function: { name: t.name, description: t.description, parameters: t.inputSchema } }))
  const withTools = routeModel.bindTools(toolSchemas) as unknown as BoundModel
  const withoutTools = routeModel as unknown as BoundModel

  const invoke = async (messages: RagMessage[], options: { allowTools: boolean; turn: number }): Promise<AgentModelResponse> => {
    const bound = options.allowTools ? withTools : withoutTools
    const raw = (await withTimeout(bound.invoke(messages), turnTimeoutMs(input.limits), `agent turn ${options.turn}`)) as RawAiMessage
    const toolCalls = (raw.tool_calls ?? []).map((c, i) => ({ id: c.id ?? `call_${options.turn}_${i}`, name: c.name, args: c.args ?? {} }))
    return {
      text: contentToText(raw.content),
      toolCalls,
      usage: { input: raw.usage_metadata?.input_tokens ?? 0, output: raw.usage_metadata?.output_tokens ?? 0 },
      reasoning: extractReasoningText(raw) || undefined,
    }
  }

  const handlers: Record<string, AgentToolHandler> = Object.fromEntries(
    tools.map((t) => [t.name, async (args: Record<string, unknown>) => ({ content: await t.run(args) })]),
  )

  const last = input.messages.at(-1)
  if (!last || last.role !== 'user') throw new Error('agent runtime: the last message must be from the user')

  const loop = await runAgentLoop(
    {
      invoke,
      tools: handlers,
      limits: { maxToolCalls: input.limits.maxToolCalls, maxTurns: input.limits.maxSteps, deadlineMs: input.limits.deadlineMs },
      onTurn: ({ turn, response, durationMs, final }) => {
        emit({
          type: 'model',
          turn,
          text: response.text,
          toolCalls: response.toolCalls,
          usage: response.usage ?? { input: 0, output: 0 },
          durationMs,
          final,
          ...(response.reasoning ? { reasoning: response.reasoning } : {}),
        })
      },
      // 已知工具的事件由包裝層發；這裡只補模型編出來的未知工具
      onToolCall: ({ call, result, error, durationMs }) => {
        if (result === null && error) emit({ type: 'tool', callId: call.id, name: call.name, args: call.args, error, durationMs })
      },
    },
    { systemPrompt: input.system, question: last.content, priorMessages: input.messages.slice(0, -1) },
  )

  return {
    text: loop.empty ? '' : loop.answer,
    usage: loop.usage,
    turns: loop.turns,
    toolCallCount: loop.toolCallCount,
    forcedFinish: loop.forcedFinish,
    followUp: async (prompt) => {
      const response = await invoke([...loop.messages, new HumanMessage(prompt)], { allowTools: false, turn: loop.turns + 1 })
      return { text: response.text, usage: response.usage ?? { input: 0, output: 0 } }
    },
  }
}
