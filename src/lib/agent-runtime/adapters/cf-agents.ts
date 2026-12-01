import { env } from 'cloudflare:workers'
import type { AgentAdapter } from '../adapter'
import type {
  FrameworkAgent,
  FrameworkAgentFollowUpRequest,
  FrameworkAgentRunRequest,
  FrameworkAgentRunResult,
} from '../../../server/agents/framework-agent'
import type { AgentRuntimeUsage } from '../types'

/** RPC stub 的推導型別遇到函式參數會變成 never，這裡寫明實際呼叫的兩個方法。 */
type FrameworkAgentStub = {
  runToolLoop: (request: FrameworkAgentRunRequest) => Promise<FrameworkAgentRunResult>
  followUp: (request: FrameworkAgentFollowUpRequest) => Promise<{ text: string; usage: AgentRuntimeUsage }>
}

/**
 * `cf-agents`：把工具迴圈交給 FrameworkAgent Durable Object（Cloudflare Agents SDK），
 * 以對話 thread id 當實例名稱。工具與步驟通知以 RPC 函式 stub 傳過去，在這裡執行。
 */
export const runCfAgentsAgent: AgentAdapter = async ({ input, model, tools, emit }) => {
  const namespace = (env as unknown as { FRAMEWORK_AGENT?: DurableObjectNamespace<FrameworkAgent> }).FRAMEWORK_AGENT
  if (!namespace) throw new Error('FRAMEWORK_AGENT Durable Object binding is missing')
  const { getAgentByName } = await import('agents')
  const stub = (await getAgentByName(namespace, input.instanceName || crypto.randomUUID())) as unknown as FrameworkAgentStub

  const loop = await stub.runToolLoop({
    modelId: model.model,
    maxOutputTokens: input.model.maxOutputTokens,
    system: input.system,
    messages: input.messages,
    limits: input.limits,
    tools: tools.map((t) => ({ name: t.name, description: t.description, inputSchema: t.inputSchema, run: (args: unknown, callId?: string) => t.run(args, callId) })),
    onStep: (step) => emit(step),
  })

  return {
    text: loop.text,
    usage: loop.usage,
    turns: loop.turns,
    forcedFinish: loop.forcedFinish,
    followUp: async (prompt) => {
      const out = await stub.followUp({
        modelId: model.model,
        maxOutputTokens: input.model.maxOutputTokens,
        stepTimeoutMs: input.limits.stepTimeoutMs,
        system: input.system,
        messages: input.messages,
        responseMessages: loop.responseMessages,
        prompt,
      })
      return { text: out.text, usage: out.usage }
    },
  }
}
