import { AIMessage, HumanMessage, SystemMessage, ToolMessage, type BaseMessage } from '@langchain/core/messages'
import { createToolCallingChatModel, type ModelRoute } from '../../retrieval/model'
import { WRAP_UP_INSTRUCTION } from '../types'
import { contentToText, hasToolBudget, withTimeout, type AgentAdapter } from '../adapter'
import { toLangChainMessages, usageFromMetadata } from './langchain'

/**
 * `langgraph`：直接用 LangGraph 原語組的工具迴圈——`StateGraph(MessagesAnnotation)`、
 * model 節點、tools 節點、條件邊回到 model。沒有 checkpointer 也不用 interrupt()：
 * 一次請求跑完，審核在工具包裝層處理。
 */

type ChatModelLike = { invoke: (messages: BaseMessage[]) => Promise<unknown>; bindTools?: (tools: unknown[]) => unknown }

export const runLangGraphAgent: AgentAdapter = async ({ input, model, tools, emit }) => {
  const { StateGraph, MessagesAnnotation, START, END } = await import('@langchain/langgraph')
  const route = { provider: model.provider, model: model.model, fallback: false } as ModelRoute
  const chatModel = createToolCallingChatModel(input.model.maxOutputTokens, { route, apiKeys: input.apiKeys }) as ChatModelLike
  if (typeof chatModel.bindTools !== 'function') throw new Error(`${model.provider}/${model.model} does not support tool calling`)
  const withTools = chatModel.bindTools(
    tools.map((t) => ({ type: 'function', function: { name: t.name, description: t.description, parameters: t.inputSchema } })),
  ) as ChatModelLike
  const byName = new Map(tools.map((t) => [t.name, t]))

  const startedAt = Date.now()
  const usage = { input: 0, output: 0 }
  let turns = 0
  let toolCalls = 0
  let forcedFinish = false

  const callModel = async (state: typeof MessagesAnnotation.State) => {
    const allowTools = hasToolBudget({ turns, toolCalls, elapsedMs: Date.now() - startedAt }, input.limits)
    if (!allowTools) forcedFinish = true
    const prompt = [new SystemMessage(input.system), ...state.messages, ...(allowTools ? [] : [new HumanMessage(WRAP_UP_INSTRUCTION)])]
    const callStartedAt = Date.now()
    const raw = (await withTimeout((allowTools ? withTools : chatModel).invoke(prompt), input.limits.stepTimeoutMs, `langgraph turn ${turns + 1}`)) as AIMessage
    turns += 1
    const calls = allowTools ? (raw.tool_calls ?? []).map((c, i) => ({ id: c.id ?? `call_${turns}_${i}`, name: c.name, args: c.args ?? {} })) : []
    const stepUsage = usageFromMetadata(raw.usage_metadata)
    usage.input += stepUsage.input
    usage.output += stepUsage.output
    toolCalls += calls.length
    emit({ type: 'model', turn: turns, text: contentToText(raw.content), toolCalls: calls, usage: stepUsage, durationMs: Date.now() - callStartedAt, final: calls.length === 0 })
    const message = new AIMessage({ content: raw.content, tool_calls: calls, usage_metadata: raw.usage_metadata })
    return { messages: [message] }
  }

  const runTools = async (state: typeof MessagesAnnotation.State) => {
    const last = state.messages.at(-1) as AIMessage
    const results: ToolMessage[] = []
    for (const call of last.tool_calls ?? []) {
      const id = call.id ?? `call_${turns}`
      const tool = byName.get(call.name)
      let content: string
      if (tool) {
        content = await tool.run(call.args, id)
      } else {
        const error = `Unknown tool: ${call.name}`
        emit({ type: 'tool', callId: id, name: call.name, args: call.args ?? {}, error, durationMs: 0 })
        content = JSON.stringify({ error })
      }
      results.push(new ToolMessage({ content, tool_call_id: id, name: call.name }))
    }
    return { messages: results }
  }

  const graph = new StateGraph(MessagesAnnotation)
    .addNode('agent', callModel)
    .addNode('tools', runTools)
    .addEdge(START, 'agent')
    .addConditionalEdges('agent', (state) => ((state.messages.at(-1) as AIMessage).tool_calls?.length ? 'tools' : END), ['tools', END])
    .addEdge('tools', 'agent')
    .compile()

  const result = await graph.invoke(
    { messages: toLangChainMessages(input.messages) },
    { recursionLimit: input.limits.maxSteps * 2 + 2, signal: AbortSignal.timeout(input.limits.deadlineMs + input.limits.stepTimeoutMs) },
  )
  const history = result.messages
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
        'langgraph follow-up',
      )) as AIMessage
      return { text: contentToText(response.content), usage: usageFromMetadata(response.usage_metadata) }
    },
  }
}
