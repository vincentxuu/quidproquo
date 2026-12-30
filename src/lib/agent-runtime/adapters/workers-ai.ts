import type { LanguageModel } from 'ai'
import type { AI } from 'agents/models/ai-sdk'

/** createAI 回傳的模型（型別取自 agents 依賴的 @ai-sdk/provider）。 */
export type WorkersAiLanguageModel = ReturnType<AI['languageModel']>

/**
 * 以 Cloudflare Agents SDK 的 `createAI` 建 AI SDK 模型，走 Worker 的 `AI` binding。
 * `@cf/` 模型不必指定 AI Gateway id：未指定時用帳號的 `default` gateway（第一次使用時自動建立）。
 */
export async function createWorkersAiModel(binding: Ai, modelId: string): Promise<WorkersAiLanguageModel> {
  const { createAI } = await import('agents/models/ai-sdk')
  return createAI({ binding })(modelId as `@cf/${string}`)
}

/**
 * agents 依賴的 @ai-sdk/provider（4.0.38）比 `ai` 7.0.84 帶的（4.0.8）新，兩邊都是
 * specificationVersion "v4"，執行時相容，只是 TS 視為不同型別；在這裡轉一次。
 */
export function asAiSdkModel(model: WorkersAiLanguageModel): LanguageModel {
  return model as unknown as LanguageModel
}
