import type { AgentFramework, AgentRuntimeEffectiveModel, AgentRuntimeModel } from './types'

/** ai-sdk／cf-agents／mastra 改用 Workers AI 時的替代模型（與站上預設路由相同）。 */
export const WORKERS_AI_SUBSTITUTE_MODEL = '@cf/meta/llama-4-scout-17b-16e-instruct'

/**
 * native／langchain／langgraph 用站上既有的 LangChain 模型建構（任何 provider 都行）；
 * ai-sdk、cf-agents、mastra 共用 `agents/models/ai-sdk` 的 `createAI`，目前只接
 * Workers AI binding，路由不是 Workers AI 時改用替代模型並在結果裡標明。
 */
export function resolveEffectiveModel(framework: AgentFramework, requested: AgentRuntimeModel): AgentRuntimeEffectiveModel {
  if (framework === 'native' || framework === 'langchain' || framework === 'langgraph') {
    return { provider: requested.provider, model: requested.model }
  }
  if (requested.provider === 'cloudflare' && requested.model.startsWith('@cf/')) {
    return { provider: 'cloudflare', model: requested.model }
  }
  return {
    provider: 'cloudflare',
    model: WORKERS_AI_SUBSTITUTE_MODEL,
    substitutedFrom: {
      provider: requested.provider,
      model: requested.model,
      reason: `${framework} adapter only builds Workers AI models (createAI binding)`,
    },
  }
}
