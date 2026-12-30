import type { APIRoute } from 'astro'
import { env } from 'cloudflare:workers'
import { initGatelane } from '../../lib/gatelane'
import { requireAdmin } from '../../lib/auth/admin'
import { accessConfigured, requireAccessIdentity } from '../../lib/auth/access'
import { resolveChatScope } from '../../lib/personal/chat'
import { checkAndIncrementRateLimit } from '../../lib/auth/rate-limit'
import { runPipeline } from '../../lib/conversation/pipeline'
import { agentFromStage, getStepKind, getStepLabel } from '../../lib/conversation/step-labels'
import { createSpan, createTrace, scoreTrace, updateTrace } from '../../lib/langfuse'
import { loadRagSettings, buildShadowBaselineConfig } from '../../lib/retrieval/settings'
import { loadLatestCheckpoint, maybeSaveCheckpoint } from '../../lib/conversation/checkpoints'
import { embedSemanticCacheQuery, lookupSemanticCache, storeSemanticCache } from '../../lib/conversation/cache'
import { pageCacheNamespace, resolvePageContext } from '../../lib/conversation/page-context'
import { parseRecentTurns, recentTurnsCacheNamespace, renderRecentTurns } from '../../lib/conversation/recent-turns'
import { isRagProvider } from '../../lib/retrieval/providers'
import { isRagPipelineEngine, type GraphState, type RagRuntimeConfig } from '../../lib/retrieval/state'
import { isAgentFramework } from '../../lib/agent-runtime/types'
import { resolveProviderKeySets } from '../../lib/retrieval/provider-key-store'
import type { Env } from '@/lib/config/env'
import { getSetting } from '@/lib/db/settings-store'
import { normalizeAnswerLanguage } from '../../lib/retrieval/language'
import { shouldExposeRetrievedLinks } from '../../lib/retrieval/presentation'
import {
  ChatRequestPolicyError,
  resolveChatRequestPolicy,
  type ChatCacheMode,
  type TraceScope,
} from '../../lib/conversation/request-policy'

type PipelineEngineOverride = RagRuntimeConfig['pipelineEngine']

type ChatBody = {
  message: string
  thread_id?: string
  page_context?: { slug?: string }
  /** 最近幾輪對話（前端逐字稿）；伺服器一律重新驗證與裁切，見 conversation/recent-turns.ts */
  history?: unknown
  pipelineEngine?: PipelineEngineOverride
  /** 站主專用：agent 引擎這次用哪個框架（比較框架用），值見 agent-runtime 的 AGENT_FRAMEWORKS */
  agentFramework?: string
  /** 站主專用：單次指定模型供應商與模型（不改全域 D1 設定） */
  provider?: string
  model?: string
  /** 站主專用：鎖定指定引擎與模型，失敗直接報錯不偷換備援 */
  disableFallback?: boolean
  traceScope?: TraceScope
  cacheMode?: ChatCacheMode
}

type StepEvent = {
  agent: string
  at: string
  extra?: Record<string, unknown>
}

type SpanCandidate = {
  step: GraphState['trace_steps'][number]
  index: number
}

type SpanMappingMode = 'mapped' | 'fallback' | 'unobserved'

type BuiltStepSpan = {
  span: {
    id: string
    traceId: string
    name: string
    input?: unknown
    output?: unknown
    startTime?: string
    endTime?: string
    metadata?: Record<string, unknown>
    model?: string
    usage?: { input: number; output: number }
  }
  stepIndex: number
  mappingMode: SpanMappingMode
}

async function getVisitorLimit(): Promise<number> {
  const { DB } = env as unknown as Env
  const row = await getSetting(DB, 'visitor_daily_limit')
  return parseInt(row?.value ?? '5', 10)
}

function sseEvent(type: string, data: unknown): string {
  return `event: ${type}\ndata: ${JSON.stringify(data)}\n\n`
}

export const POST: APIRoute = async ({ request, cookies, clientAddress }) => {
  initGatelane()
  const usesAccess = accessConfigured()
  const startedAt = Date.now()

  const body = await request.json() as ChatBody
  const { message, thread_id: clientThreadId = crypto.randomUUID() } = body
  let scope: Awaited<ReturnType<typeof resolveChatScope>>
  try { scope = await resolveChatScope(request, clientThreadId, { configured: usesAccess, authenticate: requireAccessIdentity }) }
  catch (error) { return error instanceof Response ? error : new Response('Login unavailable', { status: 503 }) }
  const thread_id = scope.threadId
  const isAdmin = (await requireAdmin(cookies, request)).ok
  let requestPolicy: ReturnType<typeof resolveChatRequestPolicy>
  try {
    requestPolicy = resolveChatRequestPolicy({
      requestedTraceScope: body.traceScope,
      requestedCacheMode: body.cacheMode,
      isAdmin,
    })
  } catch (error) {
    if (error instanceof ChatRequestPolicyError) {
      return new Response(JSON.stringify({ error: error.code, message: error.message }), {
        status: error.status,
        headers: { 'Content-Type': 'application/json' },
      })
    }
    throw error
  }
  const { traceScope, cacheMode, bypassSemanticCache } = requestPolicy

  if (!message?.trim()) {
    return new Response(JSON.stringify({ error: 'Empty message' }), { status: 400 })
  }

  if (!isAdmin) {
    const ip = clientAddress ?? request.headers.get('CF-Connecting-IP') ?? 'unknown'
    const limit = await getVisitorLimit()
    const rateResult = await checkAndIncrementRateLimit(ip, limit)
    if (!rateResult.allowed) {
      return new Response(
        JSON.stringify({ error: 'rate_limit', message: `Daily limit reached. Resets at ${rateResult.resetAt}` }),
        { status: 429, headers: { 'Content-Type': 'application/json' } }
      )
    }
  }

  const traceId = crypto.randomUUID()
  const ip = clientAddress ?? request.headers.get('CF-Connecting-IP') ?? 'unknown'
  const ragConfig = await loadRagSettings()
  const { apiKeys: providerApiKeys, keyLists: providerKeyLists } = await resolveProviderKeySets((env as unknown as Env).DB)
  // 指定引擎只給站主（離線評測、A/B）；訪客一律走設定值，避免挑較貴的引擎
  const requestedEngine = isAdmin ? body.pipelineEngine : undefined
  if (isRagPipelineEngine(requestedEngine)) {
    ragConfig.pipelineEngine = requestedEngine
  }
  const requestedFramework = isAdmin ? body.agentFramework : undefined
  if (isAgentFramework(requestedFramework)) {
    ragConfig.agentFramework = requestedFramework
  }
  const requestedProvider = isAdmin && isRagProvider(body.provider) ? body.provider : undefined
  const requestedModel = isAdmin && typeof body.model === 'string' && body.model.trim() ? body.model.trim() : undefined
  const hasModelOverride = Boolean(requestedProvider || requestedModel)
  if (requestedProvider) {
    ragConfig.defaultProvider = requestedProvider
  }
  if (requestedModel) {
    ragConfig.defaultModel = requestedModel
  }
  if (hasModelOverride) {
    ragConfig.stageOverrides = {
      ...ragConfig.stageOverrides,
      agent: {
        ...ragConfig.stageOverrides?.agent,
        ...(requestedProvider ? { provider: requestedProvider } : {}),
        ...(requestedModel ? { model: requestedModel } : {}),
      },
    }
  }
  const disableFallback = isAdmin && body.disableFallback === true
  if (disableFallback) {
    ragConfig.disableFallback = true
  }
  const effectiveBypassCache = bypassSemanticCache || hasModelOverride || disableFallback
  const checkpointSummary = scope.ownerId ? await loadLatestCheckpoint(thread_id) : undefined
  // 最近幾輪由前端逐字稿帶上來；只驗證、裁切、渲染成純文字，內容不落 D1
  const recentTurns = parseRecentTurns(body.history)
  const recentTurnsText = renderRecentTurns(recentTurns)
  const enqueueTraceOp = (op: Promise<void>) => {
    void op.catch((error) => {
      console.error('[langfuse] trace op failed', error)
    })
  }
  const traceStepEvents: StepEvent[] = []

  // 讀者正在看的文章；flag 關閉或 slug 查不到時為 null，整個請求照全站問題處理
  const pageContext = await resolvePageContext((env as unknown as Env).DB, body.page_context, ragConfig.pageContextEnabled)
    .catch(() => null)
  // agent 引擎的答案風格不同，快取分開放，避免 A/B 時互相污染；帶文章脈絡時再依文章分開
  // 非 native 框架的答案也分開放，比較框架時不會吃到別的框架的快取
  const cacheNamespace = await pageCacheNamespace(agentCacheNamespace(ragConfig), pageContext)
  // 同一句追問在不同上下文是不同問題（「那正2呢？」），再把最近的對話併進快取命名空間。
  // 登入者的回答可能用到私人 checkpoint，快取綁在自己的 thread；訪客不讀 checkpoint，
  // 回答只由問題、近期對話、文章脈絡與引擎決定（都已在命名空間裡），訪客之間共用才會命中。
  const cacheBase = scope.ownerId ? `${cacheNamespace ?? 'public'}-${thread_id}` : cacheNamespace
  const cacheScope = await recentTurnsCacheNamespace(cacheBase, recentTurns)
  const cacheVector = effectiveBypassCache ? null : embedSemanticCacheQuery(message)
  cacheVector?.catch(() => {})
  const cached = cacheVector
    ? await cacheVector.then(vector => lookupSemanticCache(message, ragConfig.semanticCacheThreshold, cacheScope, vector)).catch(() => null)
    : null
  if (cached) {
    return new Response(new ReadableStream({
      start(controller) {
        const send = (type: string, data: unknown) => {
          controller.enqueue(new TextEncoder().encode(sseEvent(type, data)))
        }
        send('token', { text: normalizeAnswerLanguage(cached.response, 'zh-TW') })
        send('done', {
          usage: { input: 0, output: 0 },
          confidence: cached.confidence,
          thread_id: clientThreadId,
          cached: true,
        })
        controller.close()
      },
    }), {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  }

  enqueueTraceOp(createTrace({
    id: traceId,
    name: 'blog-rag',
    // 訪客不記 IP（個資）；以對話 thread 當 session 串起同一段對話
    userId: isAdmin ? 'owner' : undefined,
    sessionId: thread_id,
    input: { message },
    metadata: {
      request_path: '/api/chat',
      trace_scope: traceScope,
      cache_mode: cacheMode,
      pipeline_engine: ragConfig.pipelineEngine,
      agent_framework: ragConfig.pipelineEngine === 'agent' ? (ragConfig.agentFramework ?? 'native') : undefined,
      thread_id,
      page_context_slug: pageContext?.slug ?? null,
      recent_turns: recentTurns.length,
      started_at: new Date(startedAt).toISOString(),
      request_user: isAdmin ? 'owner' : 'visitor',
    },
  }))

  const stream = new ReadableStream({
    async start(controller) {
      const send = (type: string, data: unknown) => {
        controller.enqueue(new TextEncoder().encode(sseEvent(type, data)))
      }

      try {
        // 前端活動列的資料契約：一個 step 一個 id，同 id 多次送 = upsert。
        // pipeline 的 onStep 是在該 node「完成後」才觸發，所以這裡只送 complete；
        // 「現在在做什麼」由前端依最後完成的階段推（見 Chat/steps-reducer.ts）。
        // 重試時同 agent 會再跑一次，id 加序號（Research:1）當成新的一列。
        const stepCounts = new Map<string, number>()
        const latestStepId = new Map<string, string>()
        let lastStepAt = Date.now()
        const nextStepId = (agent: string) => {
          const n = stepCounts.get(agent) ?? 0
          stepCounts.set(agent, n + 1)
          const id = n === 0 ? agent : `${agent}:${n}`
          latestStepId.set(agent, id)
          return id
        }
        const sendStep = (payload: Record<string, unknown> & { id: string }) => send('step', payload)

        const state = await runPipeline(
          { message, traceId, threadId: thread_id, conversationSummary: checkpointSummary, recentTurns: recentTurnsText, pageContext: pageContext ?? undefined, config: ragConfig },
          {
            onStep: (agent, extra) => {
              traceStepEvents.push({
                agent,
                at: new Date().toISOString(),
                extra,
              })
              const now = Date.now()
              const id = nextStepId(agent)
              const payload: Record<string, unknown> & { id: string } = {
                id,
                kind: getStepKind(agent),
                label: getStepLabel(agent),
                status: 'complete',
                duration_ms: now - lastStepAt,
              }
              lastStepAt = now
              const keywords = Array.isArray(extra?.search_keywords) ? (extra.search_keywords as string[]) : undefined
              const results = Array.isArray(extra?.results) ? extra.results : undefined
              if (agent === 'Planner') {
                payload.output = { intent: extra?.intent, ...(keywords ? { keywords } : {}) }
              } else if (agent === 'Research') {
                payload.input = { ...(keywords ? { keywords } : {}), ...(typeof extra?.query === 'string' ? { query: extra.query } : {}) }
                payload.output = { count: typeof extra?.sources_found === 'number' ? extra.sources_found : 0, ...(results ? { results } : {}) }
              } else if (agent === 'ReadPost') {
                payload.input = { slug: extra?.slug }
                payload.output = { count: extra?.found === false ? 0 : 1, ...(results ? { results } : {}) }
              } else if (agent === 'Validation') {
                payload.output = { passed: extra?.passed !== false }
              } else if (agent === 'Fallback') {
                payload.output = { reason: extra?.reason }
              }
              if (typeof extra?.error === 'string') {
                payload.status = 'error'
                payload.reasoning = extra.error
              }
              sendStep(payload)
              // evals/rag 與 scripts/eval-rag-baseline 仍靠 agent_step 統計，保留。
              send('agent_step', { agent, status: 'completed', ...extra })
            },
            onToken: (text) => send('token', { text }),
            onRelated: (posts) => {
              sendStep({
                id: nextStepId('Related'),
                kind: getStepKind('Related'),
                label: getStepLabel('Related'),
                status: 'complete',
                output: { count: posts.length, results: posts.map(p => ({ title: p.title, url: p.slug, type: 'post' })) },
              })
              send('related', posts)
            },
            onReasoning: (info) => {
              if (!info.text) return
              const agent = agentFromStage(info.stage)
              if (!agent) return
              // manual 引擎的 reasoning 會早於 onStep 到達；此時該 id 尚未配發，
              // 先用基本 id，前端 upsert 會在 onStep 到時合併。
              const id = latestStepId.get(agent) ?? agent
              sendStep({ id, kind: getStepKind(agent), label: getStepLabel(agent), reasoning: info.text })
            },
            onSearchResults: (results) => {
              const seen = new Set<string>()
              const resultsData = results
                .filter(r => { if (seen.has(r.source_url)) return false; seen.add(r.source_url); return true })
                .map(r => ({ title: r.title ?? r.source_url, url: r.source_url, type: r.type }))
              const id = latestStepId.get('Research') ?? 'Research'
              sendStep({ id, kind: 'tool', label: getStepLabel('Research'), status: 'complete', output: { count: resultsData.length, results: resultsData } })
            },
          },
          { providerApiKeys, providerKeyLists }
        )

        if (ragConfig.shadowModeEnabled) {
          const shadowState = await runPipeline(
            {
              message,
              traceId: `${traceId}:shadow`,
              threadId: thread_id,
              conversationSummary: checkpointSummary,
              recentTurns: recentTurnsText,
              config: buildShadowBaselineConfig(ragConfig),
            },
            {
              onStep: () => {},
              onToken: () => {},
              onRelated: () => {},
            },
            { providerApiKeys, providerKeyLists }
          )

          const { DB } = env as unknown as Env
          await DB.prepare(
            `INSERT INTO shadow_runs (
              id, trace_id, thread_id, query, primary_response, primary_confidence,
              shadow_response, shadow_confidence, config_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
          ).bind(
            crypto.randomUUID(),
            traceId,
            thread_id,
            message,
            state.final_response ?? '',
            state.critique?.confidence ?? 1,
            shadowState.final_response ?? '',
            shadowState.critique?.confidence ?? 1,
            JSON.stringify(ragConfig)
          ).run().catch(() => {})
        }

        if (shouldExposeRetrievedLinks(state)) {
          const seenUrls = new Set<string>()
          const sources = state.search_results
            .filter(r => { if (seenUrls.has(r.source_url)) return false; seenUrls.add(r.source_url); return true })
            .map(r => ({ title: r.title ?? r.source_url, url: r.source_url, slug: r.slug }))
          if (sources.length > 0) send('sources', sources)
        }

        const remainingQuota = !isAdmin
          ? await (async () => {
              const limit2 = await getVisitorLimit()
              const key = `rate:${ip}:${new Date().toISOString().slice(0, 10)}`
              const used = parseInt((await (env as unknown as { RATE: KVNamespace }).RATE.get(key)) ?? '0', 10)
              return Math.max(0, limit2 - used)
            })()
          : null

        const runMeta = buildRunMeta(state, ragConfig, startedAt)
        send('done', {
          usage: state.token_usage,
          confidence: state.critique?.confidence ?? 1,
          thread_id: clientThreadId,
          cached: false,
          ...(isAdmin ? { run_meta: runMeta } : {}),
          ...(remainingQuota !== null ? { remaining: remainingQuota } : {}),
        })
        const builtSpans = buildStepSpans({
          traceId,
          state,
          events: traceStepEvents,
          traceScope,
          pipelineEngine: ragConfig.pipelineEngine,
          threadId: thread_id,
        })
        const stepSpanMapping = new Map<number, SpanMappingMode>()
        for (const built of builtSpans) {
          stepSpanMapping.set(built.stepIndex, built.mappingMode)
          enqueueTraceOp(createSpan(built.span))
        }

        const { DB } = env as unknown as Env
        await DB.prepare(
          'INSERT INTO chat_logs (id, thread_id, ip, is_admin, query, response, confidence, langfuse_trace_id) VALUES (?,?,?,?,?,?,?,?)'
        ).bind(
          crypto.randomUUID(), thread_id, ip, isAdmin ? 1 : 0,
          message, state.final_response ?? '',
          state.critique?.confidence ?? 1, traceId
        ).run()

        enqueueTraceOp(updateTrace(traceId, {
          output: { response: state.final_response },
          metadata: {
            confidence: state.critique?.confidence,
            status: 'success',
            request_path: '/api/chat',
            duration_ms: Date.now() - startedAt,
            trace_scope: traceScope,
            cache_mode: cacheMode,
            answer_relevance: state.critique?.answer_relevance,
            intent_alignment: state.critique?.intent_alignment,
            drift_detected: state.critique?.drift_detected,
            chunks: state.search_results.length,
            thread_id,
            config: ragConfig,
            pipeline_engine: ragConfig.pipelineEngine,
            model_usage: state.model_usage,
            trace_steps: state.trace_steps,
          },
        }))
        const confidenceScore = clampTraceScore(state.critique?.confidence, 'confidence', traceId)
        const answerRelevanceScore = clampTraceScore(state.critique?.answer_relevance, 'answer_relevance', traceId)
        const intentAlignmentScore = clampTraceScore(state.critique?.intent_alignment, 'intent_alignment', traceId)

        if (confidenceScore !== null) {
          enqueueTraceOp(scoreTrace(traceId, 'confidence', confidenceScore))
        }
        if (answerRelevanceScore !== null) {
          enqueueTraceOp(scoreTrace(traceId, 'answer_relevance', answerRelevanceScore))
        }
        if (intentAlignmentScore !== null) {
          enqueueTraceOp(scoreTrace(traceId, 'intent_alignment', intentAlignmentScore))
        }
        if (cacheVector && state.final_response?.trim()) {
          const response = state.final_response
          await cacheVector.then(vector => storeSemanticCache(message, response, state.critique?.confidence ?? 0, cacheScope, vector)).catch(() => {})
        }
        if (scope.ownerId) await maybeSaveCheckpoint(state, ragConfig.checkpointThresholdRatio).catch(() => {})
        await persistTraceSteps(traceId, thread_id, state, traceScope, stepSpanMapping).catch(() => {})

      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Internal error'
        enqueueTraceOp(updateTrace(traceId, {
          output: { error: msg },
          metadata: {
            status: 'error',
            request_path: '/api/chat',
            error_summary: msg,
            duration_ms: Date.now() - startedAt,
            trace_scope: traceScope,
            cache_mode: cacheMode,
          },
        }))
        send('error', { type: 'internal', message: msg })
      } finally {
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}

async function persistTraceSteps(
  traceId: string,
  threadId: string,
  state: Awaited<ReturnType<typeof runPipeline>>,
  traceScope: TraceScope,
  stepSpanMapping: Map<number, SpanMappingMode> = new Map()
): Promise<void> {
  const { DB } = env as unknown as Env
  const nativeTrace = state.native_trace
  const pipelineEngine = nativeTrace?.engine ?? state.config.pipelineEngine
  const nativeTraceSummary = nativeTrace
    ? {
      event_count: nativeTrace.events.length,
      engine: nativeTrace.engine,
      version: nativeTrace.version,
      metadata: nativeTrace.metadata,
    }
    : undefined

  for (const [index, step] of state.trace_steps.entries()) {
    const spanMappingMode = stepSpanMapping.get(index) ?? 'unobserved'
    const isLastStep = index === state.trace_steps.length - 1
    await DB.prepare(
      `INSERT INTO rag_trace_steps (
        id, trace_id, thread_id, stage, started_at, duration_ms,
        input_summary, output_summary, token_input, token_output, metadata_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      crypto.randomUUID(),
      traceId,
      threadId,
      step.stage,
      step.started_at,
      step.duration_ms,
      step.input_summary,
      step.output_summary,
      step.tokens?.input ?? null,
      step.tokens?.output ?? null,
      JSON.stringify({
        ...step.metadata,
        model_usage: state.model_usage.filter(item => item.stage === step.stage),
        pipeline_engine: pipelineEngine,
        span_mapping_mode: spanMappingMode,
        span_observed: spanMappingMode !== 'unobserved',
        trace_scope: traceScope,
        ...(isLastStep && nativeTraceSummary ? { native_trace: nativeTrace } : { native_trace_summary: nativeTraceSummary }),
      })
    ).run()
  }

  if (!nativeTrace) return
  await DB.prepare(
    `INSERT INTO rag_trace_steps (
      id, trace_id, thread_id, stage, started_at, duration_ms,
      input_summary, output_summary, token_input, token_output, metadata_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    crypto.randomUUID(),
    traceId,
    threadId,
    'native_trace',
    new Date().toISOString(),
    0,
    'Native trace summary',
    'Native trace persisted',
    0,
    0,
    JSON.stringify({
      native_trace: nativeTrace,
      pipeline_engine: pipelineEngine,
      trace_scope: traceScope,
      native_trace_summary: nativeTraceSummary,
    })
  ).run()
}


function normalizeStepName(stage: string): string {
  return stage.toLowerCase().replace(/[^a-z0-9]+/g, '_')
}

function mapAgentToStep(agent: string): string {
  const normalized = agent.startsWith('eval:') ? agent.slice(5) : agent
  if (normalized === 'Planner') return 'planner'
  if (normalized === 'Research') return 'research'
  if (normalized === 'Normalize') return 'normalize_results'
  if (normalized === 'Writer') return 'writer'
  if (normalized === 'Validation') return 'deterministic_validation'
  if (normalized === 'Critic') return 'critic'
  if (normalized === 'Fallback') return 'fallback'
  if (normalized === 'Related') return 'related'
  if (normalized === 'Retriever') return 'retriever'
  return normalizeStepName(normalized)
}

function safeSpanMetadata(extra?: Record<string, unknown>): Record<string, unknown> {
  return extra ?? {}
}

function clampTraceScore(value: unknown, metric: string, traceId: string): number | null {
  if (typeof value !== 'number') {
    if (typeof value !== 'undefined') {
      console.warn('[langfuse] invalid score type', { traceId, metric, valueType: typeof value })
    }
    return null
  }

  if (!Number.isFinite(value)) {
    console.warn('[langfuse] invalid score', { traceId, metric, reason: 'not finite number', value })
    return null
  }

  if (value < 0 || value > 1) {
    console.warn('[langfuse] score out of range', { traceId, metric, value })
    return null
  }

  return value
}

function buildStepSpans({
  traceId,
  state,
  events,
  traceScope,
  pipelineEngine,
  threadId,
}: {
  traceId: string
  state: Awaited<ReturnType<typeof runPipeline>>
  events: StepEvent[]
  traceScope: TraceScope
  pipelineEngine: RagRuntimeConfig['pipelineEngine']
  threadId: string
}): BuiltStepSpan[] {
  const stepBuckets = new Map<string, SpanCandidate[]>()
  const consumed = new Set<number>()
  const allCandidates = state.trace_steps.map((step, index) => ({ step, index }))

  state.trace_steps.forEach((step, index) => {
    const key = normalizeStepName(step.stage)
    const list = stepBuckets.get(key) ?? []
    list.push({ step, index })
    stepBuckets.set(key, list)
  })

  return events.flatMap((event, eventIndex) => {
    const target = normalizeStepName(mapAgentToStep(event.agent))
    const mappedCandidates = (stepBuckets.get(target) ?? [])
    const chosen = mappedCandidates.find((candidate) => !consumed.has(candidate.index))
      ?? allCandidates.find((candidate) => !consumed.has(candidate.index))

    if (!chosen) return []

    const usedMapped = mappedCandidates.some((candidate) => candidate.index === chosen.index)
    const startedAt = new Date(chosen.step.started_at)
    const endAt = new Date(startedAt.getTime() + chosen.step.duration_ms).toISOString()
    const normalizedAgent = event.agent.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    const stepSummary = {
      stage_input: chosen.step.input_summary,
      trace_scope: traceScope,
      pipeline_engine: pipelineEngine,
      event: safeSpanMetadata(event.extra),
      event_index: eventIndex,
      thread_id: threadId,
    }
    const stepOutput = {
      stage_output: chosen.step.output_summary,
      step_index: chosen.index,
      step_metadata: chosen.step.metadata,
      token_usage: chosen.step.tokens,
    }

    consumed.add(chosen.index)
    // 呼叫模型的步驟（有 token 數）送成 generation，帶上該 stage 最後一次使用的模型
    const tokens = chosen.step.tokens
    const modelUsed = state.model_usage.filter((u) => u.stage === chosen.step.stage).at(-1)?.model
    const generation = tokens && (tokens.input || tokens.output) && modelUsed
      ? { model: modelUsed, usage: { input: tokens.input, output: tokens.output } }
      : {}

    return [{
      span: {
        id: `${traceId}:${normalizedAgent}:${chosen.index + 1}`,
        traceId,
        name: usedMapped ? `rag.${event.agent}` : 'rag.trace_step',
        input: stepSummary,
        output: stepOutput,
        startTime: startedAt.toISOString(),
        endTime: endAt,
        metadata: {
          ...chosen.step.metadata,
          ...safeSpanMetadata(event.extra),
          step_stage: chosen.step.stage,
          step_duration_ms: chosen.step.duration_ms,
          step_index: chosen.index,
          event_agent: event.agent,
          event_index: eventIndex,
          event_at: event.at,
          mapped_step: target,
          step_mapping_mode: usedMapped ? 'mapped' : 'fallback',
          trace_scope: traceScope,
          pipeline_engine: pipelineEngine,
          request_path: '/api/chat',
        },
        ...generation,
      },
      stepIndex: chosen.index,
      mappingMode: usedMapped ? 'mapped' : 'fallback',
    }]
  })
}

function agentCacheNamespace(config: RagRuntimeConfig): string | undefined {
  if (config.pipelineEngine !== 'agent') return undefined
  const framework = config.agentFramework ?? 'native'
  return framework === 'native' ? 'agent' : `agent-${framework}`
}

function buildRunMeta(
  state: Awaited<ReturnType<typeof runPipeline>>,
  config: RagRuntimeConfig,
  startedAt: number,
) {
  const nativeMeta = state.native_trace?.metadata as Record<string, unknown> | undefined
  const agentStepMeta = state.trace_steps.find(step => step.stage === 'agent_loop')?.metadata
  const routeEntry = typeof nativeMeta?.route_entry === 'number'
    ? nativeMeta.route_entry
    : typeof agentStepMeta?.route_entry === 'number'
      ? agentStepMeta.route_entry
      : null
  const model = typeof nativeMeta?.model === 'string'
    ? nativeMeta.model
    : typeof agentStepMeta?.model === 'string'
      ? agentStepMeta.model
      : state.model_usage.at(-1)
        ? `${state.model_usage.at(-1)!.provider}/${state.model_usage.at(-1)!.model}`
        : null
  return {
    engine: state.native_trace?.engine ?? config.pipelineEngine,
    framework: config.pipelineEngine === 'agent' ? (config.agentFramework ?? 'native') : null,
    model,
    routeEntry,
    isFallback: routeEntry !== null ? routeEntry > 0 : state.model_usage.some(item => item.fallback),
    disableFallback: config.disableFallback === true,
    durationMs: Date.now() - startedAt,
    turns: typeof agentStepMeta?.turns === 'number' ? agentStepMeta.turns : null,
    toolCalls: typeof agentStepMeta?.tool_calls === 'number' ? agentStepMeta.tool_calls : null,
    forcedFinish: typeof agentStepMeta?.forced_finish === 'boolean' ? agentStepMeta.forced_finish : null,
  }
}
