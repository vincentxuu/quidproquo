import { env } from 'cloudflare:workers'
import type { AgentAdapter } from './adapter'
import { runNativeAgent } from './adapters/native'
import { AgentRouteController, DEFAULT_MAX_MODEL_ATTEMPTS } from './route'
import { createRouteKeysFor, type WorkersAiAccess } from './route-keys'
import { bindRuntimeTools } from './tools'
import type { AgentFramework, AgentRuntimeStep, RunAgentInput, RunAgentResult } from './types'

export * from './types'

/**
 * native 靜態載入（不帶新框架）；其他框架在被選到時才 dynamic import，
 * Worker 啟動時不評估它們的模組。
 */
async function loadAdapter(framework: AgentFramework): Promise<AgentAdapter> {
  switch (framework) {
    case 'native':
      return runNativeAgent
    case 'ai-sdk':
      return (await import('./adapters/ai-sdk')).runAiSdkAgent
    case 'cf-agents':
      return (await import('./adapters/cf-agents')).runCfAgentsAgent
    case 'mastra':
      return (await import('./adapters/mastra')).runMastraAgent
    case 'langchain':
      return (await import('./adapters/langchain')).runLangChainAgent
    case 'langgraph':
      return (await import('./adapters/langgraph')).runLangGraphAgent
  }
}

/** AI SDK 系的 Workers AI 項目走 `AI` binding；LangChain 系走 OpenAI 相容 REST 端點。 */
export function workersAiAccessFor(framework: AgentFramework): WorkersAiAccess {
  return framework === 'ai-sdk' || framework === 'cf-agents' || framework === 'mastra' ? 'binding' : 'rest'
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
