import { AIMessage, HumanMessage, SystemMessage, type BaseMessage } from '@langchain/core/messages'
import type { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { createToolCallingChatModel, type ModelRoute } from '../../retrieval/model'
import { WRAP_UP_INSTRUCTION, type AgentRuntimeMessage, type AgentRuntimeUsage } from '../types'
import { contentToText, hasToolBudget, withTimeout, type AgentAdapter } from '../adapter'

/**
 * `langchain`：LangChain v1 的 `createAgent`（底層是 LangGraph）。預算與強制收尾
 * 用 `wrapModelCall` middleware 做：預算用完就拿掉工具、附上收尾指示。
 */

type UsageMetadata = { input_tokens?: number; output_tokens?: number } | undefined

export function toLangChainMessages(messages: AgentRuntimeMessage[]): BaseMessage[] {
  return messages.map((m) => (m.role === 'user' ? new HumanMessage(m.content) : new AIMessage({ content: m.content })))
}

export function usageFromMetadata(usage: UsageMetadata): AgentRuntimeUsage {
  return { input: usage?.input_tokens ?? 0, output: usage?.output_tokens ?? 0 }
}

export const runLangChainAgent: AgentAdapter = async ({ input, model, tools, emit }) => {
  const { createAgent, createMiddleware, tool } = await import('langchain')
  const route = { provider: model.provider, model: model.model, fallback: false } as ModelRoute
  // createToolCallingChatModel 在這條路徑回傳的是 ChatOpenAI／ChatGoogleGenerativeAI 實例
  const chatModel = createToolCallingChatModel(input.model.maxOutputTokens, { route, apiKeys: input.apiKeys }) as unknown as BaseChatModel

  const lcTools = tools.map((t) =>
    tool(async (args: unknown, config?: { toolCall?: { id?: string } }) => t.run(args, config?.toolCall?.id), {
      name: t.name,
      description: t.description,
      schema: t.inputSchema,
    }),
  )

  const startedAt = Date.now()
  const usage = { input: 0, output: 0 }
  let turns = 0
  let toolCalls = 0
  let forcedFinish = false

  const budget = createMiddleware({
    name: 'AgentRuntimeBudget',
    wrapModelCall: async (request, handler) => {
      const allowTools = hasToolBudget({ turns, toolCalls, elapsedMs: Date.now() - startedAt }, input.limits)
      if (!allowTools) forcedFinish = true
      const next = allowTools ? request : { ...request, tools: [], messages: [...request.messages, new HumanMessage(WRAP_UP_INSTRUCTION)] }
      const callStartedAt = Date.now()
      const response = await withTimeout(Promise.resolve(handler(next)), input.limits.stepTimeoutMs, `langchain turn ${turns + 1}`)
      turns += 1
      if (!AIMessage.isInstance(response)) return response
      const calls = allowTools ? (response.tool_calls ?? []).map((c, i) => ({ id: c.id ?? `call_${turns}_${i}`, name: c.name, args: c.args ?? {} })) : []
      const stepUsage = usageFromMetadata(response.usage_metadata)
      usage.input += stepUsage.input
      usage.output += stepUsage.output
      toolCalls += calls.length
      emit({ type: 'model', turn: turns, text: contentToText(response.content), toolCalls: calls, usage: stepUsage, durationMs: Date.now() - callStartedAt, final: calls.length === 0 })
      // 收尾那輪模型若仍想叫工具，丟掉工具呼叫，讓 agent 在這裡結束
      return allowTools ? response : new AIMessage({ content: response.content, usage_metadata: response.usage_metadata })
    },
  })

  const agent = createAgent({ model: chatModel, tools: lcTools, systemPrompt: input.system, middleware: [budget] })
  const result = await agent.invoke(
    { messages: toLangChainMessages(input.messages) },
    { recursionLimit: input.limits.maxSteps * 2 + 2, signal: AbortSignal.timeout(input.limits.deadlineMs + input.limits.stepTimeoutMs) },
  )
  const history = result.messages as BaseMessage[]
  const last = history.at(-1)
  const text = last && AIMessage.isInstance(last) ? contentToText(last.content).trim() : ''

  return {
    text,
    usage,
    turns,
    forcedFinish,
    followUp: async (prompt) => {
      const response = (await withTimeout(
        chatModel.invoke([new SystemMessage(input.system), ...history, new HumanMessage(prompt)]),
        input.limits.stepTimeoutMs,
        'langchain follow-up',
      )) as AIMessage
      return { text: contentToText(response.content), usage: usageFromMetadata(response.usage_metadata) }
    },
  }
}
