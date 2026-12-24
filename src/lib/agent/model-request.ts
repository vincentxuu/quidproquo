/**
 * How an agent run talks to its model: which provider and model a routine's `model` string means,
 * the history and tool definitions sent each turn, and route failover across providers and keys.
 * Shared by AgentSessionDO and the GitHub Actions routine runner (scripts/routine-runner), so both
 * executors call models the same way.
 */
import { AIMessage, HumanMessage, SystemMessage, ToolMessage } from '@langchain/core/messages'
import type { BaseMessageLike } from '@langchain/core/messages'
import { createRawModel, type ProviderApiKeys } from '../retrieval/model'
import { providerKeyList, withProviderKey, type ProviderApiKeyLists } from '../retrieval/provider-key-store'
import { callWithRouteFailover } from '../model-routes/failover'
import { getModelRoute, withPrimaryEntry } from '../model-routes/defaults'
import { initialState, type RagRuntimeConfig } from '../retrieval/state'
import { AGENT_DEFAULT_MODEL } from './default-model'
import { toGeminiToolDefs } from './gemini-tool-schema'
import { createToolNameCodec, type ToolNameCodec } from './tool-name-codec'
import { AGENT_INPUT_TOKEN_BUDGET, estimateTextTokens, pruneOldToolResults } from './context-pruner'
import type { LoopMessage } from './durable-agent'

type ModelProvider = RagRuntimeConfig['defaultProvider']

const DEFAULT_PROVIDER: ModelProvider = AGENT_DEFAULT_MODEL.provider
const DEFAULT_MODEL: string = AGENT_DEFAULT_MODEL.model
const PROVIDER_ALIASES: Record<string, ModelProvider> = {
  'llm.openai': 'openai',
  'llm.anthropic': 'anthropic',
  'llm.gemini': 'gemini',
  'llm.openrouter': 'openrouter',
  openai: 'openai',
  anthropic: 'anthropic',
  google: 'google',
  gemini: 'gemini',
  cloudflare: 'cloudflare',
  openrouter: 'openrouter',
  opencode: 'opencode',
  'opencode-go': 'opencode-go',
  nvidia: 'nvidia',
  runcrate: 'runcrate',
  zai: 'zai',
}

function defaultModelForProvider(provider: ModelProvider): string {
  const defaults: Partial<Record<ModelProvider, string>> = {
    openai: 'gpt-4.1-mini',
    google: DEFAULT_MODEL,
    gemini: DEFAULT_MODEL,
    openrouter: 'nvidia/nemotron-3-ultra-550b-a55b:free',
    opencode: 'deepseek-v4-flash',
    'opencode-go': 'glm-5.3',
    nvidia: 'nvidia/nemotron-3-ultra-550b-a55b',
    runcrate: 'openai/gpt-oss-120b',
    zai: 'glm-4.5-flash',
    cloudflare: '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
  }
  return defaults[provider] ?? DEFAULT_MODEL
}

export function resolveModelConfig(raw: string | undefined): RagRuntimeConfig {
  const base = initialState().config
  if (!raw) {
    return { ...base, defaultProvider: DEFAULT_PROVIDER, defaultModel: DEFAULT_MODEL }
  }

  const trimmed = raw.trim()
  const providerOnly = PROVIDER_ALIASES[trimmed]
  if (providerOnly) {
    return {
      ...base,
      defaultProvider: providerOnly,
      defaultModel: defaultModelForProvider(providerOnly),
    }
  }

  const separator = trimmed.indexOf(':')
  if (separator > 0) {
    const providerRaw = trimmed.slice(0, separator)
    const model = trimmed.slice(separator + 1).trim()
    const provider = PROVIDER_ALIASES[providerRaw]
    if (provider && model) {
      return { ...base, defaultProvider: provider, defaultModel: model }
    }
  }

  return { ...base, defaultProvider: DEFAULT_PROVIDER, defaultModel: trimmed }
}

function stringifyModelContent(content: unknown): string {
  if (typeof content === 'string') return content
  if (Array.isArray(content)) {
    return content.map((part) => {
      if (typeof part === 'string') return part
      // Function calls are returned separately as tool_calls.
      if (part && typeof part === 'object' && ('functionCall' in part || (part as { type?: unknown }).type === 'functionCall')) return ''
      if (part && typeof part === 'object' && 'text' in part) {
        return String((part as { text?: unknown }).text ?? '')
      }
      return JSON.stringify(part)
    }).filter(Boolean).join('\n')
  }
  return content == null ? '' : JSON.stringify(content)
}

function loopMessageToLangChain(m: LoopMessage, wireToolName: (name: string) => string = (name) => name): BaseMessageLike {
  if (m.role === 'user') return new HumanMessage(m.content)
  if (m.role === 'tool_result' && m.toolCallId) return new ToolMessage({ content: m.content, tool_call_id: m.toolCallId })
  if (m.role === 'assistant') {
    if (m.toolCalls?.length) {
      return new AIMessage({
        content: m.content || '',
        tool_calls: m.toolCalls.map((tc) => ({
          id: tc.id,
          name: wireToolName(tc.name),
          args: (typeof tc.input === 'object' && tc.input !== null ? tc.input : {}) as Record<string, unknown>,
        })),
        additional_kwargs: m.providerMetadata ?? {},
      })
    }
    return new AIMessage({ content: m.content, additional_kwargs: m.providerMetadata ?? {} })
  }
  return new SystemMessage(m.content)
}

export type LangChainToolDef = { type: 'function'; function: { name: string; description: string; parameters: Record<string, unknown> } }

type ToolCallResult = { id: string; name: string; input: unknown }

/** What one run sends with every model request: wire-safe tool names and the room left for history. */
export interface ModelRequestPlan {
  toolNames: ToolNameCodec
  wireToolDefs: LangChainToolDef[]
  /** AGENT_INPUT_TOKEN_BUDGET minus the system prompts and tool definitions sent every turn. */
  historyBudget: number
}

export function planModelRequests(toolDefs: LangChainToolDef[], systemTexts: string[]): ModelRequestPlan {
  const toolNames = createToolNameCodec(toolDefs.map((def) => def.function.name))
  const wireToolDefs = toolDefs.map((def) => ({ ...def, function: { ...def.function, name: toolNames.encode(def.function.name) } }))
  const fixedTokens = estimateTextTokens(systemTexts.join('\n') + JSON.stringify(wireToolDefs))
  return { toolNames, wireToolDefs, historyBudget: Math.max(0, AGENT_INPUT_TOKEN_BUDGET - fixedTokens) }
}

/** The system prompts as one message: Gemini rejects a second system message, which silently took it out of the failover route. */
export function toSystemMessages(systemTexts: string[]): BaseMessageLike[] {
  const text = systemTexts.filter((t) => t.trim()).join('\n\n')
  return text ? [new SystemMessage(text)] : []
}

/** History as sent to the model: older tool results cleared to fit the budget, tool names on the wire. */
export function toModelMessages(sessionId: string, msgs: LoopMessage[], plan: ModelRequestPlan): BaseMessageLike[] {
  const pruned = pruneOldToolResults(msgs, plan.historyBudget)
  if (pruned.cleared > 0) {
    console.info(`[agent] ${sessionId}: cleared ${pruned.cleared} older tool results, history ~${pruned.estimatedTokens} tokens (budget ${plan.historyBudget})`)
  }
  return pruned.messages.map((m) => loopMessageToLangChain(m, plan.toolNames.encode))
}

export function withOriginalToolNames(result: ModelInvokeResult, plan: ModelRequestPlan): ModelInvokeResult {
  if (!result.toolCalls?.length) return result
  return { ...result, toolCalls: result.toolCalls.map((tc) => ({ ...tc, name: plan.toolNames.decode(tc.name) })) }
}

export interface ModelUsage {
  inputTokens: number
  outputTokens: number
  /** Part of `inputTokens` served from the provider's cache. */
  cacheReadTokens?: number
  /** Estimate from the provider's public price list; absent when the price is unknown. */
  costUsd?: number
}

/** Room for one turn to write a whole article; at 4096 a long Write call was cut and lost. */
const AGENT_MAX_OUTPUT_TOKENS = 32_000
/** These last-resort models have a 131k window: the 100k input budget plus 32k would not fit. */
const SMALL_WINDOW_MAX_OUTPUT_TOKENS: Partial<Record<ModelProvider, number>> = { runcrate: 16_384, cloudflare: 16_384 }

export interface ModelInvokeResult {
  content: string
  toolCalls?: ToolCallResult[]
  /** `tool_use`, `stop`, or `length` when the reply was cut at the output limit; its tool calls must not run. */
  stopReason: string
  /** `provider:model` that answered. */
  answeredBy?: string
  /** Model name the provider put in its response; it can differ from the one requested. */
  responseModel?: string
  usage?: ModelUsage
  providerMetadata?: Record<string, unknown>
}

export interface ModelFailover {
  /** Route that last answered; a run stays on it. */
  routeIndex: number
  /** Key of that route's provider that last answered; the next call starts from it. */
  keyIndex: number
}

export async function invokeModelWithTools(
  modelConfig: RagRuntimeConfig,
  apiKeys: ProviderApiKeys,
  keyLists: ProviderApiKeyLists,
  lcMessages: BaseMessageLike[],
  toolDefs: LangChainToolDef[],
  failover: ModelFailover = { routeIndex: 0, keyIndex: 0 },
  sessionId?: string,
  options: { strict?: boolean } = {},
): Promise<ModelInvokeResult> {
  // The configured model first, then the shared `agent-tools` route (src/lib/model-routes).
  // strict keeps the call on the configured model (its other keys still count), so a test of that
  // model fails loudly instead of being answered by a fallback provider.
  const primary = { provider: modelConfig.defaultProvider, model: modelConfig.defaultModel }
  const routes = options.strict ? [primary] : withPrimaryEntry(getModelRoute('agent-tools'), primary)
  // A run stays on the provider that last answered: switching back mid-conversation
  // would send one provider's tool calls to another (Gemini rejects unsigned ones).
  const state = { entryIndex: failover.routeIndex, keyIndex: failover.keyIndex }
  const { value } = await callWithRouteFailover({
    entries: routes,
    state,
    keysFor: (route) => providerKeyList(keyLists, route.provider),
    attempt: ({ entry, key }) => invokeRoute(entry, key !== undefined ? withProviderKey(apiKeys, entry.provider, key) : apiKeys, lcMessages, toolDefs, sessionId),
    onFailure: ({ label, step, error }) => {
      if (step === 'throw') return
      const msg = error instanceof Error ? error.message : String(error)
      console.warn(`[agent] ${label} unavailable, trying ${step === 'next-key' ? 'next key' : 'next provider'}`, msg.slice(0, 200))
    },
  })
  failover.routeIndex = state.entryIndex
  failover.keyIndex = state.keyIndex
  return value
}

/** OpenAI-compatible providers report `finish_reason: length`, Gemini `finishReason: MAX_TOKENS`. */
export function isTruncatedReply(responseMetadata: Record<string, unknown> | undefined): boolean {
  const reason = responseMetadata?.finish_reason ?? responseMetadata?.finishReason
  return reason === 'length' || reason === 'MAX_TOKENS'
}

async function invokeRoute(
  route: { provider: ModelProvider; model: string },
  apiKeys: ProviderApiKeys,
  lcMessages: BaseMessageLike[],
  toolDefs: LangChainToolDef[],
  sessionId?: string,
): Promise<ModelInvokeResult> {
  const rawModel = createRawModel(SMALL_WINDOW_MAX_OUTPUT_TOKENS[route.provider] ?? AGENT_MAX_OUTPUT_TOKENS, { route: { ...route, fallback: false }, apiKeys, sessionId })

  let model = rawModel
  if (toolDefs.length > 0 && typeof rawModel.bindTools === 'function') {
    const isGemini = route.provider === 'google' || route.provider === 'gemini'
    model = rawModel.bindTools(isGemini ? toGeminiToolDefs(toolDefs) : toolDefs) as typeof rawModel
  }

  const response = await model.invoke(lcMessages as Parameters<typeof model.invoke>[0])
  const aiMsg = response as unknown as AIMessage

  const content = stringifyModelContent(aiMsg.content)
  const extra = aiMsg.additional_kwargs
  const providerMetadata = extra && Object.keys(extra).length > 0 ? (extra as Record<string, unknown>) : undefined
  const answeredBy = `${route.provider}:${route.model}`
  const usage = aiMsg.usage_metadata
    ? {
        inputTokens: aiMsg.usage_metadata.input_tokens,
        outputTokens: aiMsg.usage_metadata.output_tokens,
        cacheReadTokens: aiMsg.usage_metadata.input_token_details?.cache_read ?? 0,
      }
    : undefined
  const reportedModel = aiMsg.response_metadata?.model_name ?? aiMsg.response_metadata?.model
  const responseModel = typeof reportedModel === 'string' ? reportedModel : undefined
  const truncated = isTruncatedReply(aiMsg.response_metadata)
  const rawCalls = (aiMsg as unknown as { tool_calls?: Array<{ id?: string; name: string; args: Record<string, unknown> }> }).tool_calls
  if (rawCalls && rawCalls.length > 0) {
    return {
      content,
      toolCalls: rawCalls.map((tc) => ({
        id: tc.id || `call_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        name: tc.name,
        input: tc.args,
      })),
      stopReason: truncated ? 'length' : 'tool_use',
      providerMetadata,
      answeredBy,
      responseModel,
      usage,
    }
  }
  return { content, stopReason: truncated ? 'length' : 'stop', providerMetadata, answeredBy, responseModel, usage }
}
