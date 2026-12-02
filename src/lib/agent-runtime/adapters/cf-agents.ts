import { env } from 'cloudflare:workers'
import type { AgentAdapter } from '../adapter'
import type {
  FrameworkAgent,
  FrameworkAgentFollowUpRequest,
  FrameworkAgentFollowUpResult,
  FrameworkAgentRunRequest,
  FrameworkAgentRunResult,
} from '../../../server/agents/framework-agent'

/** RPC stub 的推導型別遇到函式參數會變成 never，這裡寫明實際呼叫的兩個方法。 */
type FrameworkAgentStub = {
  runToolLoop: (request: FrameworkAgentRunRequest) => Promise<FrameworkAgentRunResult>
  followUp: (request: FrameworkAgentFollowUpRequest) => Promise<FrameworkAgentFollowUpResult>
}

/**
 * `cf-agents`：把工具迴圈交給 FrameworkAgent Durable Object（Cloudflare Agents SDK），
 * 以對話 thread id 當實例名稱。工具與步驟通知以 RPC 函式 stub 傳過去，在這裡執行。
 *
 * 模型在 DO 裡建：路由、金鑰與目前的備援位置放在 RPC 請求裡傳過去（只在記憶體，
 * DO 不存），DO 回傳它那一段的路由紀錄與位置，這裡併回本次執行的控制器。
 */
export const runCfAgentsAgent: AgentAdapter = async ({ input, route, keys, tools, emit }) => {
  const namespace = (env as unknown as { FRAMEWORK_AGENT?: DurableObjectNamespace<FrameworkAgent> }).FRAMEWORK_AGENT
  if (!namespace) throw new Error('FRAMEWORK_AGENT Durable Object binding is missing')
  const { getAgentByName } = await import('agents')
  const stub = (await getAgentByName(namespace, input.instanceName || crypto.randomUUID())) as unknown as FrameworkAgentStub

  const routeRequest = () => ({
    route: { name: route.name, entries: route.entries },
    state: { ...route.state },
    apiKeys: keys.apiKeys,
    keyLists: keys.keyLists,
    maxModelAttempts: input.maxModelAttempts,
  })

  const loop = await stub.runToolLoop({
    ...routeRequest(),
    maxOutputTokens: input.maxOutputTokens,
    system: input.system,
    messages: input.messages,
    limits: input.limits,
    tools: tools.map((t) => ({ name: t.name, description: t.description, inputSchema: t.inputSchema, run: (args: unknown, callId?: string) => t.run(args, callId) })),
    onStep: (step) => emit(step),
  })
  route.absorb(loop.routeReport, loop.routeState)

  return {
    text: loop.text,
    usage: loop.usage,
    turns: loop.turns,
    forcedFinish: loop.forcedFinish,
    followUp: async (prompt) => {
      const out = await stub.followUp({
        ...routeRequest(),
        maxOutputTokens: input.maxOutputTokens,
        stepTimeoutMs: input.limits.stepTimeoutMs,
        system: input.system,
        messages: input.messages,
        responseMessages: loop.responseMessages,
        prompt,
      })
      route.absorb(out.routeReport, out.routeState)
      return { text: out.text, usage: out.usage }
    },
  }
}
