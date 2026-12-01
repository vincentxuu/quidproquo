import type { AgentAdapter } from './adapter'
import { runNativeAgent } from './adapters/native'
import { resolveEffectiveModel } from './models'
import { bindRuntimeTools } from './tools'
import type { AgentFramework, AgentRuntimeStep, RunAgentInput, RunAgentResult } from './types'

export * from './types'
export { resolveEffectiveModel } from './models'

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

/**
 * 用指定框架跑一次工具迴圈。框架失敗就丟出例外，由呼叫端決定怎麼處理；
 * 這裡不偷偷換成別的框架。
 */
export async function runAgent(input: RunAgentInput): Promise<RunAgentResult> {
  const steps: AgentRuntimeStep[] = []
  const emit = (step: AgentRuntimeStep) => {
    steps.push(step)
    input.onStep?.(step)
  }
  const model = resolveEffectiveModel(input.framework, input.model)
  const bound = bindRuntimeTools(input.tools, {
    maxToolCalls: input.framework === 'native' ? undefined : input.limits.maxToolCalls,
    onStep: emit,
  })
  const adapter = await loadAdapter(input.framework)
  const out = await adapter({ input, model, tools: bound.tools, emit })
  return {
    framework: input.framework,
    model,
    text: out.text,
    steps,
    usage: out.usage,
    turns: out.turns,
    toolCallCount: out.toolCallCount ?? bound.count(),
    forcedFinish: out.forcedFinish,
    followUp: out.followUp,
  }
}
