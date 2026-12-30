import { HumanMessage } from '@langchain/core/messages'
import {
  initialState,
  type GraphState,
  type NativeTraceEvent,
  type PipelineCallbacks,
  type RagMessage,
  type SearchResult,
} from '../../../retrieval/state'
import { resolveModelRoute, type ProviderApiKeys } from '../../../retrieval/model'
import { plannerNode } from '../../../retrieval/agents/planner'
import { criticNode } from '../../../retrieval/agents/critic'
import { relatedPostsNode } from '../../../retrieval/agents/related-posts'
import { normalizeCitationUrl, validateDraft, validateSourceUrls } from '../../../retrieval/agents/validation'
import { searchBlogPosts } from '../../../retrieval/tools/search-posts'
import { getPostDetailMarkdown } from '../../../tool-registry/definitions/get-post-detail'
import { countUniquePostResults, dedupePostResultsByDocument, formatSearchExcerpt } from '../../../retrieval/search-result-format'
import { normalizeAnswerLanguage } from '../../../retrieval/language'
import { runAgent, type AgentRuntimeStep, type AgentRuntimeTool, type AgentToolOutput, type RunAgentResult } from '../../../agent-runtime'
import { getModelRoute, withPrimaryEntry, type ModelRouteEntry } from '../../../model-routes/defaults'
import { runLangGraphQuery } from '../langgraph/query'
import type { RagLifecycleInput, RagLifecycleOutput } from '../contract'
import { buildFirstUserMessage } from './loop'
import { buildAgentSystemPrompt } from './prompt'

/**
 * Ask AI 的 agent 引擎：Planner 做意圖／語言／離題把關（程式控制），
 * 之後由單一 agent 自己決定搜幾次、讀哪篇全文、何時作答；
 * 程式負責步數、時間、引用檢查與備援。工具迴圈交給 agent runtime，
 * 框架由全站設定 agent_framework 決定（預設 native，即原本手寫的迴圈）；
 * 模型走共用路由 `agent-tools`（後台 rag_stage_overrides.agent 有設就排第一）。
 * native 硬失敗（整條路由都失敗、迴圈丟例外、收尾仍無文字）就退回 langgraph
 * 固定 pipeline；其他框架是實驗用，失敗直接丟例外，不換引擎。
 */

export const AGENT_LIMITS = {
  maxToolCalls: 8,
  maxTurns: 7,
  deadlineMs: 60_000,
  invokeTimeoutMs: 45_000,
  searchLimit: 6,
  postDetailMaxChars: 6_000,
  excerptChars: 320,
} as const

const AGENT_MAX_OUTPUT_TOKENS = 2_048
const SITE_ORIGIN = 'https://quidproquo.cc'

const SEARCH_POSTS_SCHEMA: AgentRuntimeTool['inputSchema'] = {
  type: 'object',
  required: ['query'],
  properties: { query: { type: 'string', description: 'Search query in the language of the blog post you expect to find' } },
}

const GET_POST_DETAIL_SCHEMA: AgentRuntimeTool['inputSchema'] = {
  type: 'object',
  required: ['slug'],
  properties: { slug: { type: 'string', description: 'Post slug, e.g. "ai/2024-01-15-rag-intro"' } },
}

const AGENT_ROUTE_NAME = 'agent-tools'

/**
 * agent 引擎的模型路由：共用路由 `agent-tools`；後台對 agent 階段設了覆寫
 * （rag_stage_overrides.agent）就把它排第一，其後接路由（去重）。
 */
export function resolveAgentRoute(config: GraphState['config']): ModelRouteEntry[] {
  const override = config.stageOverrides?.agent
  const primary = override && (override.provider || override.model) ? resolveModelRoute(config, 'agent') : null
  const primaryEntry = primary ? { provider: primary.provider, model: primary.model } : null
  // 鎖定測試模式：只留指定模型（若未指定就只留路由第一項），避免備援掩蓋真實表現
  if (config.disableFallback) {
    return primaryEntry ? [primaryEntry] : getModelRoute(AGENT_ROUTE_NAME).slice(0, 1)
  }
  return withPrimaryEntry(getModelRoute(AGENT_ROUTE_NAME), primaryEntry)
}

/** trace 用：哪個項目回答、送了幾個請求、跳過哪些與原因。 */
function routeTraceMetadata(loop: Pick<RunAgentResult, 'model' | 'route'>): Record<string, unknown> {
  const skippedReasons: Record<string, number> = {}
  for (const skip of loop.route.skipped) skippedReasons[skip.reason] = (skippedReasons[skip.reason] ?? 0) + 1
  return {
    route: loop.route.name,
    model: loop.model ? `${loop.model.provider}/${loop.model.model}` : null,
    route_entry: loop.model?.entryIndex ?? null,
    model_calls: loop.route.calls,
    model_attempts: loop.route.attempts,
    route_skipped: loop.route.skipped.length,
    route_skipped_reasons: skippedReasons,
    route_skips: loop.route.skipped.slice(0, 20).map((s) => ({ provider: s.provider, model: s.model, reason: s.reason, ...(s.message ? { message: s.message } : {}) })),
  }
}

function postUrl(slug: string): string {
  return `${SITE_ORIGIN}/posts/${slug}`
}

/** 把不在工具結果內的引用降級成純文字，讓答案不會帶著幻覺連結出去。 */
export function stripDisallowedLinks(markdown: string, allowedUrls: Set<string>): string {
  const allowed = new Set([...allowedUrls].map(normalizeCitationUrl))
  return markdown.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label: string, url: string) =>
    allowed.has(normalizeCitationUrl(url)) ? match : label,
  )
}

export async function runAgentQuery(input: RagLifecycleInput, callbacks: PipelineCallbacks): Promise<RagLifecycleOutput> {
  const startedAt = Date.now()
  const events: NativeTraceEvent[] = []
  const apiKeys: ProviderApiKeys = input.providerApiKeys ?? {}
  const config = { ...input.config, pipelineEngine: 'agent' as const }
  const state: GraphState = {
    ...initialState(),
    thread_id: input.threadId ?? crypto.randomUUID(),
    conversation_summary: input.conversationSummary,
    recent_turns: input.recentTurns,
    page_context: input.pageContext,
    config,
    messages: [new HumanMessage(input.message)] as RagMessage[],
    langfuse_trace_id: input.traceId,
  }
  const record = (stage: string, stageStartedAt: number, summary: string, metadata?: Record<string, unknown>) => {
    const duration_ms = Math.max(0, Date.now() - stageStartedAt)
    events.push({ stage, at: new Date(stageStartedAt).toISOString(), duration_ms, metadata })
    state.trace_steps.push({ stage, started_at: new Date(stageStartedAt).toISOString(), duration_ms, input_summary: input.message.slice(0, 240), output_summary: summary, metadata })
  }
  const forwardReasoning = (stage: string, text: string | undefined) => {
    if (text) callbacks.onReasoning?.({ stage, text })
  }

  // ---- 1. Planner：意圖、語言、離題／需澄清的把關（程式控制，不交給 agent）----
  if (config.plannerEnabled) {
    const plannerStartedAt = Date.now()
    const update = await plannerNode(state, { apiKeys })
    Object.assign(state, update)
    record('planner', plannerStartedAt, `${state.plan.intent} / ${state.plan.complexity}`, { intent: state.plan.intent, language: state.language })
    callbacks.onStep('Planner', { intent: state.plan.intent, search_keywords: state.plan.search_keywords })
    forwardReasoning('planner', update.model_usage?.at(-1)?.reasoning)
    if (state.plan.intent === 'off-topic' || state.plan.needs_clarification) {
      return { ...state, native_trace: { engine: 'agent', version: '1', events } }
    }
  }

  // ---- 2. Agent 迴圈 ----
  const collected = new Map<string, SearchResult>()
  const lang = state.language === 'en' ? 'en' : 'zh-TW'

  const searchPosts = async (args: Record<string, unknown>): Promise<AgentToolOutput> => {
    const query = String(args.query ?? '').trim()
    if (!query) throw new Error('query is required')
    const results = await searchBlogPosts({ query, lang, limit: AGENT_LIMITS.searchLimit })
    for (const r of results) collected.set(r.chunk_id, r)
    const unique = dedupePostResultsByDocument(results)
    const forModel = unique.map((r) => ({
      title: r.title ?? r.slug ?? r.source_url,
      url: r.source_url,
      slug: r.slug,
      excerpt: formatSearchExcerpt(r.evidence_excerpt, AGENT_LIMITS.excerptChars),
    }))
    return {
      content: JSON.stringify(forModel),
      meta: {
        query,
        search_keywords: [query],
        sources_found: countUniquePostResults(results),
        results: unique.map((r) => ({ title: r.title ?? r.source_url, url: r.source_url, type: 'post' })),
      },
    }
  }

  const getPostDetail = async (args: Record<string, unknown>): Promise<AgentToolOutput> => {
    const slug = String(args.slug ?? '').trim().replace(/^\/?posts\//, '')
    if (!/^[a-z0-9-/]+$/i.test(slug)) throw new Error('invalid slug')
    const markdown = await getPostDetailMarkdown(slug)
    const found = !markdown.startsWith(`Post "${slug}" not found.`)
    const title = found ? (markdown.match(/^# (.+)$/m)?.[1] ?? slug) : slug
    if (found) {
      const chunkId = `post:${slug}`
      if (!collected.has(chunkId)) {
        collected.set(chunkId, {
          claim: title,
          evidence_excerpt: markdown.slice(0, 1_500),
          source_url: postUrl(slug),
          chunk_id: chunkId,
          date: '',
          relevance_score: 1,
          images: [],
          links: [],
          type: 'post',
          slug,
          title,
        })
      }
    }
    const truncated = markdown.length > AGENT_LIMITS.postDetailMaxChars
      ? `${markdown.slice(0, AGENT_LIMITS.postDetailMaxChars)}\n\n[... truncated ...]`
      : markdown
    return {
      content: found ? JSON.stringify({ url: postUrl(slug), markdown: truncated }) : JSON.stringify({ error: `not found: ${slug}` }),
      meta: { slug, title, found, results: found ? [{ title, url: postUrl(slug), type: 'post' }] : [] },
    }
  }

  const tools: AgentRuntimeTool[] = [
    {
      name: 'search_posts',
      description: 'Hybrid search over the blog posts. Returns matching posts with title, url, slug and an excerpt. Use a different, more specific query if the first search misses.',
      inputSchema: SEARCH_POSTS_SCHEMA,
      execute: searchPosts,
    },
    {
      name: 'get_post_detail',
      description: 'Full Markdown of one blog post, by slug (as returned by search_posts). Use when excerpts are not enough to answer faithfully.',
      inputSchema: GET_POST_DETAIL_SCHEMA,
      execute: getPostDetail,
    },
  ]

  const framework = config.agentFramework ?? 'native'
  const route = { name: AGENT_ROUTE_NAME, entries: resolveAgentRoute(config) }

  const onStep = (step: AgentRuntimeStep) => {
    if (step.type === 'model') {
      const stage = step.final ? 'writer' : 'agent_turn'
      const answered = step.answeredBy
      state.model_usage.push({
        stage: 'agent',
        provider: answered?.provider ?? 'unknown',
        model: answered?.model ?? 'unknown',
        fallback: (answered?.entryIndex ?? 0) > 0,
        ...(step.reasoning ? { reasoning: step.reasoning } : {}),
      })
      forwardReasoning(step.final ? 'writer' : 'agent', step.reasoning)
      record(stage, Date.now() - step.durationMs, step.final ? `${step.text.length} chars` : `${step.toolCalls.length} tool calls`, {
        turn: step.turn,
        ...(answered ? { model: `${answered.provider}/${answered.model}` } : {}),
      })
      if (!step.final) callbacks.onStep('Agent', { turn: step.turn, tool_calls: step.toolCalls.map((c) => c.name) })
      return
    }
    const agent = step.name === 'search_posts' ? 'Research' : step.name === 'get_post_detail' ? 'ReadPost' : 'Tool'
    record(`tool:${step.name}`, Date.now() - step.durationMs, step.error ?? 'ok', { args: step.args, ...step.meta })
    callbacks.onStep(agent, { ...step.meta, ...(step.error ? { error: step.error } : {}) })
  }

  const loopStartedAt = Date.now()
  const loop = await runAgent({
    framework,
    route,
    maxOutputTokens: AGENT_MAX_OUTPUT_TOKENS,
    system: buildAgentSystemPrompt(state, AGENT_LIMITS),
    messages: [{ role: 'user', content: buildFirstUserMessage({ question: input.message, conversationSummary: input.conversationSummary, recentTurns: input.recentTurns }) }],
    tools,
    limits: { maxSteps: AGENT_LIMITS.maxTurns, maxToolCalls: AGENT_LIMITS.maxToolCalls, deadlineMs: AGENT_LIMITS.deadlineMs, stepTimeoutMs: AGENT_LIMITS.invokeTimeoutMs },
    apiKeys,
    keyLists: input.providerKeyLists,
    instanceName: state.thread_id,
    onStep,
  })
  state.token_usage = { input: state.token_usage.input + loop.usage.input, output: state.token_usage.output + loop.usage.output }
  state.search_results = [...collected.values()]
  state.iteration = loop.turns
  record('agent_loop', loopStartedAt, `${loop.turns} turns, ${loop.toolCallCount} tool calls${loop.forcedFinish ? ', forced finish' : ''}`, {
    turns: loop.turns,
    tool_calls: loop.toolCallCount,
    forced_finish: loop.forcedFinish,
    unique_posts: countUniquePostResults(state.search_results),
    framework,
    ...routeTraceMetadata(loop),
  })

  if (!loop.text) {
    throw new Error('agent loop produced no answer')
  }
  callbacks.onStep('Writer')

  // ---- 3. 引用檢查：只准引用工具結果內的 URL；先讓模型修一次，再不行就把壞連結降級成文字 ----
  let draft = normalizeAnswerLanguage(loop.text, state.language)
  const validationStartedAt = Date.now()
  let sourceErrors = validateSourceUrls(draft, state)
  if (sourceErrors.length > 0) {
    const allowed = [...new Set(state.search_results.map((r) => r.source_url))]
    const repair = await loop.followUp(
      `Your answer cites URLs that were not returned by the tools:\n${sourceErrors.join('\n')}\n\nRewrite the complete answer. Cite only these URLs, exactly as written:\n${allowed.join('\n')}\nIf a claim has no matching URL, keep it uncited or drop it.`,
    )
    state.token_usage = { input: state.token_usage.input + (repair.usage?.input ?? 0), output: state.token_usage.output + (repair.usage?.output ?? 0) }
    const repaired = normalizeAnswerLanguage(repair.text, state.language).trim()
    if (repaired) draft = repaired
    sourceErrors = validateSourceUrls(draft, state)
    if (sourceErrors.length > 0) {
      draft = stripDisallowedLinks(draft, new Set(state.search_results.map((r) => r.source_url)))
    }
  }
  state.draft = draft
  state.validation = validateDraft(state)
  record('deterministic_validation', validationStartedAt, state.validation.passed ? 'passed' : `failed: ${state.validation.errors.join('; ')}`, { errors: state.validation.errors, repaired: sourceErrors.length > 0 })
  callbacks.onStep('Validation', { passed: state.validation.passed })

  // ---- 4. Critic 只打分數（信心／相關性），不再觸發重試迴圈 ----
  if (config.criticEnabled && state.draft.trim()) {
    const criticStartedAt = Date.now()
    try {
      const update = await criticNode(state, { apiKeys })
      Object.assign(state, update)
      record('critic', criticStartedAt, `confidence=${state.critique.confidence}`, { confidence: state.critique.confidence })
      forwardReasoning('critic', update.model_usage?.at(-1)?.reasoning)
    } catch (err) {
      record('critic', criticStartedAt, `skipped: ${err instanceof Error ? err.message : String(err)}`)
    }
    callbacks.onStep('Critic')
  }

  state.final_response = state.draft

  // ---- 5. 延伸閱讀 ----
  const relatedStartedAt = Date.now()
  try {
    const update = await relatedPostsNode(state)
    Object.assign(state, update)
  } catch {
    state.related_posts = []
  }
  record('related', relatedStartedAt, `${state.related_posts.length} posts`)
  if (state.related_posts.length > 0) callbacks.onRelated(state.related_posts)

  return {
    ...state,
    native_trace: {
      engine: 'agent',
      version: '1',
      events,
      metadata: {
        total_ms: Date.now() - startedAt,
        framework,
        ...routeTraceMetadata(loop),
      },
    },
  }
}

/**
 * 對外入口：native 硬失敗時退回 langgraph 固定 pipeline，不回空答案。
 * 其他框架是比較用的實驗，失敗就丟給 /api/chat 的錯誤處理，不換引擎掩蓋問題。
 */
export async function runAgentQueryWithFallback(input: RagLifecycleInput, callbacks: PipelineCallbacks): Promise<RagLifecycleOutput> {
  try {
    return await runAgentQuery(input, callbacks)
  } catch (err) {
    if (input.config.disableFallback || (input.config.agentFramework ?? 'native') !== 'native') throw err
    const reason = err instanceof Error ? err.message : String(err)
    console.warn('[agent-engine] falling back to langgraph:', reason)
    callbacks.onStep('Fallback', { reason, engine: 'langgraph' })
    const output = await runLangGraphQuery({ ...input, config: { ...input.config, pipelineEngine: 'langgraph' } }, callbacks)
    return {
      ...output,
      config: { ...output.config, pipelineEngine: 'agent' },
      native_trace: { engine: 'agent', version: '1', events: [{ stage: 'fallback', at: new Date().toISOString(), metadata: { reason } }, ...(output.native_trace?.events ?? [])] },
    }
  }
}
