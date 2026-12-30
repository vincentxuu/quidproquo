import { env } from 'cloudflare:workers'
import type { AgentAdapter } from './adapter'
import { runNativeAgent } from './adapters/native'
import { AgentRouteController, DEFAULT_MAX_MODEL_ATTEMPTS } from './route'
import { createRouteKeysFor, type WorkersAiAccess } from './route-keys'
import { bindRuntimeTools } from './tools'
import {
  AGENT_ADAPTER_META,
  type AgentFramework,
  type AgentRuntimeStep,
  type RunAgentInput,
  type RunAgentResult,
} from './types'

export * from './types'

/**
 * native 靜態載入（不帶新框架）；其他框架在被選到時才 dynamic import，
 * Worker 啟動時不評估它們的模組。用 Record<AgentFramework, ...> 確保新增框架時編譯期檢查齊全。
 */
const AGENT_ADAPTER_LOADERS: Record<AgentFramework, () => Promise<AgentAdapter>> = {
  native: async () => runNativeAgent,
  'plan-execute': async () => (await import('./adapters/plan-execute')).runPlanExecuteAgent,
  'ai-sdk': async () => (await import('./adapters/ai-sdk')).runAiSdkAgent,
  'cf-agents': async () => (await import('./adapters/cf-agents')).runCfAgentsAgent,
  mastra: async () => (await import('./adapters/mastra')).runMastraAgent,
  langchain: async () => (await import('./adapters/langchain')).runLangChainAgent,
  langgraph: async () => (await import('./adapters/langgraph')).runLangGraphAgent,
}

async function loadAdapter(framework: AgentFramework): Promise<AgentAdapter> {
  return AGENT_ADAPTER_LOADERS[framework]()
}

/** 由 AGENT_ADAPTER_META 統一決定該框架呼叫 Workers AI 的方式。 */
export function workersAiAccessFor(framework: AgentFramework): WorkersAiAccess {
  return AGENT_ADAPTER_META[framework].workersAiAccess
}

/**
 * 用指定框架跑一次工具迴圈。模型沿 `input.route` 備援（見 route.ts），
 * 框架失敗就丟出例外，由呼叫端決定怎麼處理；這裡不偷偷換成別的框架。
 */
export async function runAgent(input: RunAgentInput): Promise<RunAgentResult> {
  const steps: AgentRuntimeStep[] = []
  const keys = { apiKeys: input.apiKeys ?? {}, keyLists: input.keyLists }
  const route = new AgentRouteController({
    name: input.route.name,
    entries: input.route.entries,
    keysFor: createRouteKeysFor({
      ...keys,
      workersAi: workersAiAccessFor(input.framework),
      hasWorkersAiBinding: Boolean((env as unknown as { AI?: unknown }).AI),
    }),
    attemptTimeoutMs: input.limits.stepTimeoutMs,
    maxAttempts: input.maxModelAttempts ?? DEFAULT_MAX_MODEL_ATTEMPTS,
  })
  const emit = (step: AgentRuntimeStep) => {
    const current = route.current()
    const filled = step.type === 'model' && !step.answeredBy && current ? { ...step, answeredBy: current } : step
    steps.push(filled)
    input.onStep?.(filled)
  }
  const bound = bindRuntimeTools(input.tools, {
    maxToolCalls: input.framework === 'native' ? undefined : input.limits.maxToolCalls,
    onStep: emit,
  })
  const adapter = await loadAdapter(input.framework)
  const out = await adapter({ input, route, keys, tools: bound.tools, emit })
  return {
    framework: input.framework,
    model: route.current(),
    route: route.report(),
    text: out.text,
    steps,
    usage: out.usage,
    turns: out.turns,
    toolCallCount: out.toolCallCount ?? bound.count(),
    forcedFinish: out.forcedFinish,
    followUp: out.followUp,
  }
}
