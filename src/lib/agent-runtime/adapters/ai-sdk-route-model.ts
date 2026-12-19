import type { LanguageModel } from 'ai'
import type { ModelRouteEntry } from '../../model-routes/defaults'
import type { RouteAttempt } from '../../model-routes/failover'
import { openAiCompatibleBaseUrl, opencodeHeaders } from '../../model-routes/providers'
import type { AgentRouteController } from '../route'
import { asAiSdkModel, createWorkersAiModel } from './workers-ai'

/**
 * ai-sdk／cf-agents／mastra 共用的 AI SDK 模型：一個 LanguageModel（spec v4），每次
 * `doGenerate`／`doStream` 交給路由控制器挑項目與金鑰，再轉給該項目的 provider 模型。
 * 框架只看到一個模型，備援對它透明。只能在 adapter 的 dynamic import 路徑上引用。
 *
 * - OpenAI 相容 provider（OpenRouter、NVIDIA、Runcrate、Z.ai…）：`@ai-sdk/openai-compatible`
 * - Gemini：`@ai-sdk/google`
 * - Workers AI：Agents SDK 的 `createAI`（`AI` binding）
 */

export type AiSdkModelV4 = Extract<LanguageModel, { specificationVersion: 'v4' }>
type CallOptions = Parameters<AiSdkModelV4['doGenerate']>[0]
type StreamResult = Awaited<ReturnType<AiSdkModelV4['doStream']>>
type StreamPart = StreamResult['stream'] extends ReadableStream<infer P> ? P : never

export interface AiSdkRouteModelContext {
  /** Workers AI binding；沒有就不建 Workers AI 項目（keysFor 已先跳過） */
  binding?: Ai
  /** 固定 session ID（給 OpenCode Go `x-opencode-session` 用） */
  sessionId?: string
}

async function buildEntryModel(target: RouteAttempt<ModelRouteEntry>, ctx: AiSdkRouteModelContext): Promise<AiSdkModelV4> {
  const { entry, key } = target
  if (entry.provider === 'cloudflare') {
    if (!ctx.binding) throw new Error('Cloudflare Workers AI binding (AI) is missing')
    return asAiSdkModel(await createWorkersAiModel(ctx.binding, entry.model)) as AiSdkModelV4
  }
  if (!key) throw new Error(`API key is missing for ${entry.provider}`)
  if (entry.provider === 'gemini' || entry.provider === 'google') {
    const { createGoogleGenerativeAI } = await import('@ai-sdk/google')
    return createGoogleGenerativeAI({ apiKey: key })(entry.model)
  }
  const baseURL = openAiCompatibleBaseUrl(entry.provider)
  if (!baseURL) throw new Error(`Unsupported provider for AI SDK: ${entry.provider}`)
  const { createOpenAICompatible } = await import('@ai-sdk/openai-compatible')
  const isOpenCode = entry.provider === 'opencode' || entry.provider === 'opencode-go'
  const headers = isOpenCode ? opencodeHeaders(ctx.sessionId ?? crypto.randomUUID()) : undefined
  return createOpenAICompatible({
    name: entry.provider,
    baseURL,
    apiKey: key,
    includeUsage: true,
    ...(headers ? { headers } : {}),
  })(entry.model)
}

/** 開頭的中繼資料不算輸出；第一個內容 part 之前出現 error 才換下一項。 */
const PREAMBLE_PARTS = new Set(['stream-start', 'response-metadata'])

/**
 * 讀到第一個內容 part 為止：在那之前出錯就丟出（讓路由換下一項），之後的錯誤照原樣
 * 交給框架——已經開始輸出就不換模型。
 */
async function peekStream(result: StreamResult): Promise<StreamResult> {
  const reader = result.stream.getReader()
  const buffered: StreamPart[] = []
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    if (value.type === 'error') {
      await reader.cancel().catch(() => {})
      throw value.error instanceof Error ? value.error : new Error(typeof value.error === 'string' ? value.error : JSON.stringify(value.error))
    }
    buffered.push(value)
    if (!PREAMBLE_PARTS.has(value.type)) break
  }
  const stream = new ReadableStream<StreamPart>({
    start(controller) {
      for (const part of buffered) controller.enqueue(part)
    },
    async pull(controller) {
      try {
        const { done, value } = await reader.read()
        if (done) controller.close()
        else controller.enqueue(value)
      } catch (error) {
        controller.error(error)
      }
    },
    cancel(reason) {
      return reader.cancel(reason)
    },
  })
  return { ...result, stream }
}

export function createAiSdkRouteModel(controller: AgentRouteController, ctx: AiSdkRouteModelContext): AiSdkModelV4 {
  const models = new Map<string, Promise<AiSdkModelV4>>()
  const modelFor = (target: RouteAttempt<ModelRouteEntry>) => {
    const cacheKey = `${target.entryIndex}:${target.keyIndex}`
    let model = models.get(cacheKey)
    if (!model) {
      model = buildEntryModel(target, ctx)
      // 建構失敗（缺金鑰、套件載入錯誤）不留在快取裡
      model.catch(() => models.delete(cacheKey))
      models.set(cacheKey, model)
    }
    return model
  }

  return {
    specificationVersion: 'v4',
    provider: 'model-route',
    modelId: controller.name,
    supportedUrls: {},
    doGenerate: (options: CallOptions) =>
      controller.call(async (target, signal) => (await modelFor(target)).doGenerate({ ...options, abortSignal: signal }), options.abortSignal),
    doStream: (options: CallOptions) =>
      controller.call(async (target, signal) => peekStream(await (await modelFor(target)).doStream({ ...options, abortSignal: signal })), options.abortSignal),
  }
}
