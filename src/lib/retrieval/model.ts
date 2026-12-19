import { ChatOpenAI } from '@langchain/openai'
import type { ChatOpenAIFields } from '@langchain/openai'
import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import { AIMessage } from '@langchain/core/messages'
import { env } from 'cloudflare:workers'
import type { RagRuntimeConfig } from './state'
import type { BaseMessageLike } from '@langchain/core/messages'
import { gatelaneCapture } from '../gatelane'
import { OPENAI_COMPATIBLE_BASE_URLS, workersAiOpenAiBaseUrl } from '../model-routes/providers'

/**
 * Structural response type for chat model invocations.
 *
 * We define this as an explicit interface rather than using `AIMessage<MessageStructure>`
 * directly because langchain v1's `$InferMessageContent` generic makes `.content`
 * invisible to TypeScript when the structure generic is in play. Callers across
 * the codebase read `response.content` and `response.usage_metadata`, so we
 * expose exactly those fields with their runtime-correct types.
 *
 * `usage_metadata` is only present on AI-role responses; it is optional here so
 * that callers already guard with `?? 0` as expected.
 */
export interface ChatModelResponse {
  content: string | unknown[]
  usage_metadata?: {
    input_tokens: number
    output_tokens: number
    total_tokens?: number
  }
}

/**
 * Common chat model surface unified across all providers (ChatOpenAI,
 * ChatGoogleGenerativeAI, Cloudflare Workers AI). Each provider class extends
 * langchain's BaseChatModel and adds its own generic args, so the raw union
 * type isn't easy for TS to narrow. This minimal interface only exposes the
 * surface we actually call.
 */
export interface ChatModel {
  invoke(input: BaseMessageLike[], options?: { signal?: AbortSignal }): Promise<ChatModelResponse>
}

type Env = {
  AI?: {
    run: (model: string, input: Record<string, unknown>) => Promise<unknown>
  }
  OPENAI_API_KEY?: string
  GOOGLE_API_KEY?: string
  GEMINI_API_KEY?: string
  OPENROUTER_API_KEY?: string
  OPENCODE_API_KEY?: string
  OPENCODE_ZEN_API_KEY?: string
  NVIDIA_API_KEY?: string
  RUNCRATE_API_KEY?: string
  ZAI_API_KEY?: string
  ANTHROPIC_API_KEY?: string
}

type ModelProvider = RagRuntimeConfig['defaultProvider']
export type ProviderApiKeys = Partial<Record<string, string>>

export interface ModelRoute {
  provider: ModelProvider
  model: string
  fallback: boolean
}

function resolveRoute(
  config: RagRuntimeConfig | undefined,
  stage: string | undefined
): ModelRoute {
  const stageConfig = stage && config?.stageOverrides ? config.stageOverrides[stage] : undefined
  return {
    provider: stageConfig?.provider ?? config?.defaultProvider ?? 'cloudflare',
    model: stageConfig?.model ?? config?.defaultModel ?? '@cf/meta/llama-4-scout-17b-16e-instruct',
    fallback: false,
  }
}

/**
 * Adapt a langchain chat-model instance (whose `invoke` signature is widened
 * to `BaseLanguageModelInput` with a provider-specific generic return type) to
 * the minimal `ChatModel` interface we expose to the rest of the codebase.
 * All providers accept `BaseMessageLike[]` at runtime; we only need to relax
 * TS' view so it unifies them behind one type.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- langchain's invoke/bindTools signatures use any
type InvokableModel = { invoke: (...args: any[]) => Promise<unknown>; bindTools?: (...args: any[]) => unknown }
function adapt(model: InvokableModel): ChatModel {
  const adapted: ChatModel & Record<string, unknown> = {
    invoke: (input, options) => (model.invoke as (i: BaseMessageLike[], options?: { signal?: AbortSignal }) => Promise<ChatModelResponse>).call(model, input, options),
  }
  if (typeof model.bindTools === 'function') {
    // [skip-harness] langchain's bindTools returns a model with the same shape
    adapted.bindTools = (...args: unknown[]) => adapt((model as Required<InvokableModel>).bindTools.apply(model, args) as InvokableModel)
  }
  return adapted
}

/**
 * Widen the `@langchain/openai` 1.4.x `ChatOpenAIFields` constructor type so
 * we can pass `apiKey` and `maxTokens`. The package ships broken `.d.ts`
 * files (internal type modules import from `../../src/types.js` paths absent
 * from the published artefact), so `Partial<OpenAIChatInput>` resolves to
 * nothing and TS sees `ChatOpenAIFields` as only its four explicit literal
 * members. Until upstream is fixed, we intersect with the runtime-valid
 * fields we actually need.
 */
type OpenAIConstructorFields =
  Omit<ChatOpenAIFields, 'model'> & { apiKey?: string; maxTokens?: number; configuration?: { baseURL?: string; defaultHeaders?: Record<string, string> } }

/**
 * The `@langchain/openai` 1.4.x published `Omit<ChatOpenAIFields, 'model'>`
 * resolves to its four literal members (TS sees the rest as `never`). Cast our
 * runtime-valid intersection through a permissive shape so the
 * `constructor(model, fields)` overload still resolves.
 */
function asOpenAIFields(fields: OpenAIConstructorFields): Omit<ChatOpenAIFields, 'model'> {
  return fields as unknown as Omit<ChatOpenAIFields, 'model'>
}

export function createModel(
  maxTokens = 512,
  options?: {
    config?: RagRuntimeConfig
    stage?: string
    route?: ModelRoute
    apiKeys?: ProviderApiKeys
  }
): ChatModel {
  return adapt(createRawModel(maxTokens, options))
}

// [skip-harness] Returns the raw LangChain model without the adapt() wrapper.
// Use this when the consumer needs the full BaseChatModel interface (e.g. createReactAgent needs bindTools).
export function createRawModel(
  maxTokens = 512,
  options?: {
    config?: RagRuntimeConfig
    stage?: string
    route?: ModelRoute
    apiKeys?: ProviderApiKeys
    /** 一段對話的固定 ID；OpenCode Go 要求每段對話帶同一個 `x-opencode-session` */
    sessionId?: string
  }
): InvokableModel {
  const e = env as unknown as Env
  const route = options?.route ?? resolveRoute(options?.config, options?.stage)
  const apiKeys = options?.apiKeys ?? {}

  if (route.provider === 'openai') {
    const apiKey = apiKeys.openai || e.OPENAI_API_KEY
    const fields: OpenAIConstructorFields = { apiKey, maxTokens }
    return new ChatOpenAI(route.model, asOpenAIFields(fields)) as unknown as InvokableModel
  }

  if (route.provider === 'google' || route.provider === 'gemini') {
    const apiKey = apiKeys.google || apiKeys.gemini || apiKeys.GOOGLE_API_KEY || apiKeys.GEMINI_API_KEY || e.GOOGLE_API_KEY || e.GEMINI_API_KEY
    return new ChatGoogleGenerativeAI(route.model, { apiKey, maxOutputTokens: maxTokens }) as unknown as InvokableModel
  }

  if (route.provider === 'openrouter') {
    const apiKey = apiKeys.openrouter || apiKeys.OPENROUTER_API_KEY || e.OPENROUTER_API_KEY
    return createRawOpenAiCompatibleModel(route.model, apiKey, maxTokens, OPENAI_COMPATIBLE_BASE_URLS.openrouter)
  }

  if (route.provider === 'opencode') {
    // The deployed secret is OPENCODE_ZEN_API_KEY (shared with the agent-flow workflow).
    const apiKey = apiKeys.opencode || apiKeys.OPENCODE_API_KEY || e.OPENCODE_API_KEY || e.OPENCODE_ZEN_API_KEY
    return createRawOpenAiCompatibleModel(route.model, apiKey, maxTokens, OPENAI_COMPATIBLE_BASE_URLS.opencode, opencodeHeaders(options?.sessionId))
  }

  if (route.provider === 'nvidia') {
    const apiKey = apiKeys.nvidia || apiKeys.NVIDIA_API_KEY || e.NVIDIA_API_KEY
    return createRawOpenAiCompatibleModel(route.model, apiKey, maxTokens, OPENAI_COMPATIBLE_BASE_URLS.nvidia)
  }

  if (route.provider === 'runcrate') {
    const apiKey = apiKeys.runcrate || apiKeys.RUNCRATE_API_KEY || e.RUNCRATE_API_KEY
    return createRawOpenAiCompatibleModel(route.model, apiKey, maxTokens, OPENAI_COMPATIBLE_BASE_URLS.runcrate)
  }

  if (route.provider === 'zai') {
    const apiKey = apiKeys.zai || apiKeys.ZAI_API_KEY || e.ZAI_API_KEY
    return createRawOpenAiCompatibleModel(route.model, apiKey, maxTokens, OPENAI_COMPATIBLE_BASE_URLS.zai)
  }

  if (route.provider === 'cloudflare') {
    if (!e.AI) throw new Error('Cloudflare Workers AI binding (AI) is missing')
    return createRawCloudflareAiModel(e.AI, route.model, maxTokens, apiKeys)
  }

  if (route.provider === 'anthropic') {
    const apiKey = apiKeys.anthropic || apiKeys.ANTHROPIC_API_KEY || e.ANTHROPIC_API_KEY
    return createRawOpenAiCompatibleModel(route.model, apiKey, maxTokens, OPENAI_COMPATIBLE_BASE_URLS.anthropic)
  }

  throw new Error(`Unsupported provider: ${route.provider}`)
}

const RETRYABLE_STATUS_CODES = [429, 500, 502, 503, 504]
const DEFAULT_FALLBACK_CHAIN: ModelProvider[] = ['openrouter', 'nvidia', 'runcrate', 'zai']
const CLOUDFLARE_FALLBACK_MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast'

export function createResilientModel(
  maxTokens = 512,
  options?: {
    config?: RagRuntimeConfig
    stage?: string
    route?: ModelRoute
    apiKeys?: ProviderApiKeys
    fallbackProviders?: ModelProvider[]
    maxRetries?: number
  }
): InvokableModel {
  const e = env as unknown as Env
  const disableFallback = options?.config?.disableFallback === true
  const route = options?.route ?? resolveRoute(options?.config, options?.stage)
  const fallbackProviders = disableFallback
    ? []
    : (options?.fallbackProviders ?? DEFAULT_FALLBACK_CHAIN.filter(p => p !== route.provider))
  const maxRetries = options?.maxRetries ?? 2

  const primary = createRawModelSafe(route.provider, route.model, maxTokens, { ...options, apiKeys: options?.apiKeys ?? {} })

  const fallbacks: InvokableModel[] = []
  for (const provider of fallbackProviders) {
    const fb = createRawModelSafe(provider, undefined, maxTokens, { ...options, apiKeys: options?.apiKeys ?? {} })
    if (fb) fallbacks.push(fb)
  }

  if (!disableFallback && e.AI) {
    fallbacks.push(createRawCloudflareAiModel(e.AI, CLOUDFLARE_FALLBACK_MODEL, maxTokens, options?.apiKeys ?? {}))
  }

  if (!primary) {
    if (fallbacks.length === 0) {
      throw new Error(
        disableFallback
          ? `Pinned provider unavailable (disableFallback=true, tried ${route.provider}/${route.model})`
          : `No working provider available (tried ${route.provider} + ${fallbackProviders.join(', ')})`,
      )
    }
    return attachFallbackChain(fallbacks[0], fallbacks.slice(1), maxRetries)
  }

  return attachFallbackChain(primary, fallbacks, maxRetries)
}

function createRawModelSafe(
  provider: ModelProvider,
  model: string | undefined,
  maxTokens: number,
  options: { config?: RagRuntimeConfig; stage?: string; apiKeys: ProviderApiKeys }
): InvokableModel | null {
  try {
    const resolvedModel = model ?? defaultModelForProvider(provider)
    return createRawModel(maxTokens, { ...options, route: { provider, model: resolvedModel, fallback: true } })
  } catch {
    return null
  }
}

function defaultModelForProvider(provider: ModelProvider): string {
  const defaults: Partial<Record<ModelProvider, string>> = {
    openai: 'gpt-4.1-mini',
    google: 'gemini-3.6-flash',
    gemini: 'gemini-3.6-flash',
    openrouter: 'nvidia/nemotron-3-ultra-550b-a55b:free',
    opencode: 'deepseek-v4-flash',
    nvidia: 'nvidia/nemotron-3-ultra-550b-a55b',
    runcrate: 'openai/gpt-oss-120b',
    zai: 'glm-4.5-flash',
  }
  return defaults[provider] ?? 'deepseek-v4-flash'
}

export function isRetryableModelError(error: unknown): boolean {
  if (error && typeof error === 'object') {
    const status = (error as { status?: unknown; statusCode?: unknown }).status
      ?? (error as { statusCode?: unknown }).statusCode
    if (typeof status === 'number') {
      return RETRYABLE_STATUS_CODES.includes(status)
    }
  }
  const msg = error instanceof Error ? error.message : String(error)
  return /\b(429|500|502|503|504)\b|rate[\s._-]?limit|timeout|ECONNRESET|ETIMEDOUT/i.test(msg)
}

function wrapModelWithSelectiveRetry(model: InvokableModel, maxRetries: number): InvokableModel {
  const maxAttempts = Math.max(1, maxRetries)
  return new Proxy(model, {
    get(target, prop, receiver) {
      if (prop === 'invoke') {
        return async (...args: unknown[]) => {
          let lastError: unknown
          for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
              return await (target.invoke as (...a: unknown[]) => Promise<unknown>).apply(target, args)
            } catch (error) {
              lastError = error
              if (attempt >= maxAttempts || !isRetryableModelError(error)) {
                throw error
              }
            }
          }
          throw lastError
        }
      }
      if (prop === 'bindTools' && typeof target.bindTools === 'function') {
        return (...args: unknown[]) => {
          const bound = (target.bindTools as (...a: unknown[]) => InvokableModel).apply(target, args)
          return wrapModelWithSelectiveRetry(bound, maxAttempts)
        }
      }
      const value = Reflect.get(target, prop, receiver)
      return typeof value === 'function' ? value.bind(target) : value
    },
  })
}

// [skip-harness] LangChain's withRetry ignores `retryIf`, retrying even 400/401/403; use selective Proxy retry instead.
export function attachFallbackChain(primary: InvokableModel, fallbacks: InvokableModel[], maxRetries: number): InvokableModel {
  const retriedPrimary = wrapModelWithSelectiveRetry(primary, maxRetries)
  if (fallbacks.length === 0) return retriedPrimary

  const retriedFallbacks = fallbacks.map(fb => wrapModelWithSelectiveRetry(fb, maxRetries))

  const rp = retriedPrimary as Record<string, unknown>
  if (typeof rp.withFallbacks === 'function') {
    return (rp.withFallbacks as Function).call(retriedPrimary, {
      fallbacks: retriedFallbacks,
    }) as InvokableModel
  }

  return retriedPrimary
}

/**
 * Plain-text calls go through the AI binding. Tool calls go through Workers AI's
 * OpenAI-compatible endpoint, which returns standard `tool_calls`; it needs an API token
 * and account id, so without them the model has no `bindTools` and callers that need
 * tools treat it as unsupported.
 */
function createRawCloudflareAiModel(
  ai: NonNullable<Env['AI']>,
  model: string,
  maxTokens: number,
  apiKeys: ProviderApiKeys,
): InvokableModel {
  const textModel = {
    async invoke(messages: BaseMessageLike[]): Promise<unknown> {
      const result = await ai.run(model, {
        messages: toCloudflareMessages(messages),
        max_tokens: maxTokens,
      })
      const usage = extractCloudflareUsage(result)
      return new AIMessage(usage
        ? { content: extractCloudflareText(result), usage_metadata: usage }
        : extractCloudflareText(result))
    },
  } as InvokableModel

  const token = apiKeys.CLOUDFLARE_API_TOKEN
  const accountId = apiKeys.CLOUDFLARE_ACCOUNT_ID
  if (!token || !accountId) return textModel

  const toolModel = createRawOpenAiCompatibleModel(model, token, maxTokens, workersAiOpenAiBaseUrl(accountId))
  return Object.assign(textModel, {
    bindTools: (...args: Parameters<NonNullable<InvokableModel['bindTools']>>) => (toolModel.bindTools as NonNullable<InvokableModel["bindTools"]>)(...args),
  })
}

/**
 * 給需要完整 LangChain chat model 物件的框架（LangChain createAgent、LangGraph）：
 * 其他 provider 與 createRawModel 相同；Workers AI 的工具呼叫走 OpenAI 相容 REST 端點，
 * 與 createRawModel 的 bindTools 是同一條路，需要後台的 CLOUDFLARE_API_TOKEN／CLOUDFLARE_ACCOUNT_ID。
 */
export function createToolCallingChatModel(maxTokens: number, options: { route: ModelRoute; apiKeys?: ProviderApiKeys; sessionId?: string }): InvokableModel {
  const apiKeys = options.apiKeys ?? {}
  if (options.route.provider === 'cloudflare') {
    const token = apiKeys.CLOUDFLARE_API_TOKEN
    const accountId = apiKeys.CLOUDFLARE_ACCOUNT_ID
    if (!token || !accountId) throw new Error('Workers AI tool calling needs the CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID provider keys')
    return createRawOpenAiCompatibleModel(options.route.model, token, maxTokens, workersAiOpenAiBaseUrl(accountId))
  }
  return createRawModel(maxTokens, { route: options.route, apiKeys, sessionId: options.sessionId })
}

/**
 * OpenCode Go 只接受自報身分的 coding agent 流量：自己的 User-Agent，加上每段對話固定的
 * `x-opencode-session`（https://opencode.ai/docs/go/ 「Where can I use it?」）；沒帶 session 的請求用不了 Go 模型。
 */
function opencodeHeaders(sessionId?: string): Record<string, string> {
  return { 'User-Agent': 'quidproquo-agent/1.0', ...(sessionId ? { 'x-opencode-session': sessionId } : {}) }
}

function createRawOpenAiCompatibleModel(model: string, apiKey: string | undefined, maxTokens: number, baseURL: string, defaultHeaders?: Record<string, string>): InvokableModel {
  if (!apiKey) throw new Error(`API key is missing for OpenAI-compatible provider at ${baseURL}`)
  const fields: OpenAIConstructorFields = { apiKey, maxTokens, configuration: { baseURL, ...(defaultHeaders ? { defaultHeaders } : {}) } }
  return new ChatOpenAI(model, asOpenAIFields(fields)) as unknown as InvokableModel
}

function toCloudflareMessages(messages: BaseMessageLike[]) {
  return messages.map((message) => {
    const record = message as Record<string, unknown>
    const type = typeof record._getType === 'function'
      ? String((record._getType as () => string)())
      : typeof record.type === 'string'
        ? record.type
        : 'user'
    const role = type === 'system' ? 'system' : type === 'ai' || type === 'assistant' ? 'assistant' : 'user'
    return {
      role,
      content: stringifyMessageContent(record.content ?? message),
    }
  })
}

function stringifyMessageContent(content: unknown): string {
  if (typeof content === 'string') return content
  if (Array.isArray(content)) {
    return content.map((part) => {
      if (typeof part === 'string') return part
      if (part && typeof part === 'object' && 'text' in part) {
        const text = (part as { text?: unknown }).text
        return typeof text === 'string' ? text : ''
      }
      return ''
    }).filter(Boolean).join('\n')
  }
  return content == null ? '' : String(content)
}

/** Workers AI 文字模型回傳 `usage.prompt_tokens／completion_tokens`；沒有時回 undefined，呼叫端照舊記 0 */
function extractCloudflareUsage(result: unknown): { input_tokens: number; output_tokens: number; total_tokens: number } | undefined {
  if (!result || typeof result !== 'object') return undefined
  const usage = (result as Record<string, unknown>).usage as Record<string, unknown> | undefined
  const input = Number(usage?.prompt_tokens)
  const output = Number(usage?.completion_tokens)
  if (!Number.isFinite(input) || !Number.isFinite(output)) return undefined
  return { input_tokens: input, output_tokens: output, total_tokens: input + output }
}

function extractCloudflareText(result: unknown): string {
  if (typeof result === 'string') return result
  if (result && typeof result === 'object') {
    const record = result as Record<string, unknown>
    if (typeof record.response === 'string') return record.response
    const choices = record.choices
    if (Array.isArray(choices)) {
      const first = choices[0] as Record<string, unknown> | undefined
      const message = first?.message as Record<string, unknown> | undefined
      if (typeof message?.content === 'string') return message.content
      if (typeof first?.text === 'string') return first.text
    }
  }
  return JSON.stringify(result)
}

export function resolveModelRoute(config: RagRuntimeConfig, stage: string): ModelRoute {
  return resolveRoute(config, stage)
}

/**
 * Reasoning 模型（gpt-oss、DeepSeek R1 等）會把思考過程放在正式回答
 * 之外：部分通道放在 `additional_kwargs.reasoning_content`，
 * OpenRouter/Anthropic 相容通道則可能以 type 為 reasoning/thinking 的
 * content block 回傳。這裡只做寬鬆萃取，拿不到就回空字串，呼叫方自行略過。
 *
 * 顯示用而非稽核用：截斷到 MAX_REASONING_CHARS，避免單一 stage 的長思考
 * 灌爆 SSE 與前端 state。
 */
export const MAX_REASONING_CHARS = 3000

export function extractReasoningText(response: ChatModelResponse): string {
  const record = response as unknown as Record<string, unknown>
  const candidates: unknown[] = [
    (record.additional_kwargs as Record<string, unknown> | undefined)?.reasoning_content,
    (record.additional_kwargs as Record<string, unknown> | undefined)?.reasoning,
  ]

  const content = response.content
  if (Array.isArray(content)) {
    for (const part of content) {
      if (!part || typeof part !== 'object') continue
      const block = part as Record<string, unknown>
      const kind = typeof block.type === 'string' ? block.type.toLowerCase() : ''
      if (kind === 'reasoning' || kind === 'thinking' || kind === 'thought' || kind === 'reasoning_content') {
        candidates.push(block.text ?? block.reasoning_content ?? block.content)
      }
    }
  }

  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.trim().length > 0) {
      const text = candidate.trim()
      return text.length > MAX_REASONING_CHARS ? `${text.slice(0, MAX_REASONING_CHARS)}…` : text
    }
  }
  return ''
}

export function resolveFallbackRoute(config: RagRuntimeConfig): ModelRoute | null {
  if (!config.fallbackProvider || !config.fallbackModel) return null
  return { provider: config.fallbackProvider, model: config.fallbackModel, fallback: true }
}

function messagesToCapturePrompt(messages: BaseMessageLike[]): Array<{ role: string; content: string }> {
  return messages.map(m => {
    if (typeof m === 'string') return { role: 'user', content: m }
    if (Array.isArray(m)) return { role: String(m[0]), content: String(m[1]) }
    const msg = m as { role?: string; _getType?: () => string; content?: unknown }
    const role = msg.role ?? msg._getType?.() ?? 'user'
    const content = typeof msg.content === 'string' ? msg.content : JSON.stringify(msg.content)
    return { role, content }
  })
}

/**
 * Provider clients here (ChatOpenAI/ChatGoogleGenerativeAI, and the
 * raw Cloudflare Workers AI wrapper) are never given a request timeout, so a
 * provider that stalls the connection instead of erroring leaves this promise
 * unsettled forever. That hangs the whole RAG pipeline: the SSE stream never
 * sends `done`/`error`, and nothing gets written to chat_logs/rag_trace_steps
 * since those only happen on completion. Racing against a hard deadline here
 * guarantees invokeModel always settles, so the existing fallback-route retry
 * below and the caller's error handling actually get a chance to run.
 */
const MODEL_INVOKE_TIMEOUT_MS = 45_000

function withTimeout<T>(promise: Promise<T>, timeoutMs: number, describe: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Model call timed out after ${timeoutMs}ms (${describe})`))
    }, timeoutMs)
    promise.then(
      (value) => { clearTimeout(timer); resolve(value) },
      (error) => { clearTimeout(timer); reject(error) }
    )
  })
}

export async function invokeModel(
  config: RagRuntimeConfig,
  stage: string,
  messages: BaseMessageLike[],
  maxTokens = 512,
  apiKeys: ProviderApiKeys = {}
) {
  const primary = resolveModelRoute(config, stage)
  const captureInput = {
    prompt: messagesToCapturePrompt(messages),
    model: `${primary.provider}/${primary.model}`,
    metadata: { stage, provider: primary.provider, maxTokens },
  }

  try {
    return await gatelaneCapture(captureInput, async () => {
      const response = await withTimeout(
        createModel(maxTokens, { route: primary, apiKeys }).invoke(messages),
        MODEL_INVOKE_TIMEOUT_MS,
        `${primary.provider}/${primary.model}`
      )
      return { response, route: primary, reasoning: extractReasoningText(response) }
    })
  } catch (error) {
    const fallback = resolveFallbackRoute(config)
    if (!fallback) throw error
    return gatelaneCapture(
      { ...captureInput, model: `${fallback.provider}/${fallback.model}`, metadata: { ...captureInput.metadata, isFallback: true } },
      async () => {
        const response = await withTimeout(
          createModel(maxTokens, { route: fallback, apiKeys }).invoke(messages),
          MODEL_INVOKE_TIMEOUT_MS,
          `${fallback.provider}/${fallback.model}`
        )
        return { response, route: fallback, reasoning: extractReasoningText(response) }
      },
    )
  }
}
