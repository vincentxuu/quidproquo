import type { BaseMessage, MessageStructure } from '@langchain/core/messages'

/**
 * Langchain v1 made `BaseMessage` invariant in its `TRole` generic via
 * `$InferMessageContent<TStructure, TRole>`. That breaks the natural
 * `HumanMessage extends BaseMessage` substitutability and produces
 * "missing 14 more properties" errors when we mix message subclasses in one
 * array. Using `any` for the role parameter keeps the array structurally
 * compatible with every concrete message subclass we construct.
 */
export type RagMessage = BaseMessage<MessageStructure, any>
import type { SearchMetrics } from './tools/hybrid-search'
import type { RagProvider } from './providers'
import { SUPPORTED_SEARCH_TOOL_PROVIDERS } from '../search-tools'
import type { AgentFramework } from '../agent-runtime/types'

/** Ask AI 的 pipeline 引擎；設定、後台下拉、/api/chat 的站主覆寫都只認這份清單。 */
export const RAG_PIPELINE_ENGINES = ['langgraph', 'manual', 'agent'] as const
export type RagPipelineEngineName = (typeof RAG_PIPELINE_ENGINES)[number]

export function isRagPipelineEngine(value: unknown): value is RagPipelineEngineName {
  return typeof value === 'string' && (RAG_PIPELINE_ENGINES as readonly string[]).includes(value)
}

export interface NativeTraceEvent {
  stage: string
  at: string
  duration_ms?: number
  metadata?: Record<string, unknown>
}

export interface NativeTrace {
  engine: string
  version: string
  events: NativeTraceEvent[]
  metadata?: Record<string, unknown>
}

export interface SearchResult {
  claim: string
  evidence_excerpt: string
  source_url: string
  chunk_id: string
  date: string
  relevance_score: number
  images: string[]
  links: { text: string; url: string }[]
  type: 'post' | 'doc' | 'custom' | 'abstract'
  slug?: string
  title?: string
}

export interface PageContextRef {
  slug: string
  title: string
  lang: string
}

export interface RagRuntimeConfig {
  pipelineEngine: RagPipelineEngineName
  /** agent 引擎用哪個框架跑工具迴圈（全站設定 agent_framework）；沒給就是 native */
  agentFramework?: AgentFramework
  /** 測試／比較用（不落 D1）：鎖定指定模型與引擎，失敗不偷換備援 */
  disableFallback?: boolean
  defaultProvider: RagProvider
  defaultModel: string
  stageOverrides: Record<string, { provider?: RagProvider; model?: string }>
  fallbackProvider: RagProvider | null
  fallbackModel: string | null
  hydeEnabled: boolean
  multiQueryEnabled: boolean
  rerankerEnabled: boolean
  criticEnabled: boolean
  pageIndexEnabled: boolean
  pageIndexMaxSteps: number
  bm25ShortCircuitEnabled: boolean
  shadowModeEnabled: boolean
  plannerEnabled: boolean
  researchEnabled: boolean
  writerEnabled: boolean
  semanticCacheThreshold: number
  rerankerMinKeep: number
  mmrLambda: number
  checkpointThresholdRatio: number
  searchToolsEnabled: boolean
  searchToolProviders: string[]
  searchToolMaxResults: number
  searchToolTimeoutMs: number
  pageContextEnabled: boolean
}

export interface Plan {
  intent: 'factual' | 'summary' | 'code' | 'comparison' | 'exploratory' | 'recommendation' | 'off-topic'
  complexity: 'simple' | 'medium' | 'complex'
  needs_clarification: boolean
  subtasks: string[]
  search_keywords?: string[]
  specialists: string[]
  // 問題是否在講讀者眼前這篇文章；只有帶 page_context 時才會是 true
  refers_to_page?: boolean
}

export interface Critique {
  confidence: number
  answer_relevance: number
  intent_alignment: number
  drift_detected: boolean
  ungrounded_claims: string[]
  gaps: string[]
}

export interface ValidationResult {
  passed: boolean
  errors: string[]
}

export interface GraphState {
  messages: RagMessage[]
  thread_id: string
  language: string
  conversation_summary: string | undefined
  /**
   * 最近幾輪對話逐字稿（前端持有、伺服器裁切後的純文字）。
   * 只餵給 prompt 當背景（planner / writer / agent 迴圈），不進檢索、不進 checkpoint 的 token 估算。
   */
  recent_turns?: string
  // 讀者正在看的文章（已由伺服器向 D1 驗證）；全站問題或 flag 關閉時沒有
  page_context?: PageContextRef
  config: RagRuntimeConfig
  plan: Plan
  needs_web_search: boolean
  search_results: SearchResult[]
  retrieval_metrics: SearchMetrics[]
  coverage_gaps: string[]
  diagram: { type: 'mermaid' | 'image'; content: string } | undefined
  draft: string
  validation: ValidationResult
  critique: Critique
  iteration: number
  related_posts: { title: string; slug: string; description: string }[]
  final_response: string
  langfuse_trace_id: string
  token_usage: { input: number; output: number }
  trace_steps: TraceStep[]
  model_usage: { stage: string; provider: string; model: string; fallback: boolean; reasoning?: string }[]
  native_trace?: NativeTrace
}

export interface TraceStep {
  stage: string
  started_at: string
  duration_ms: number
  input_summary: string
  output_summary: string
  tokens?: { input: number; output: number }
  retry?: boolean
  metadata?: Record<string, unknown>
}

export interface PipelineCallbacks {
  onStep: (agent: string, extra?: Record<string, unknown>) => void
  onToken: (text: string) => void
  onRelated: (posts: { title: string; slug: string; description: string }[]) => void
  onSearchResults?: (results: SearchResult[]) => void
  onReasoning?: (info: { stage: string; text: string }) => void
}

export function initialState(): GraphState {
  return {
    messages: [],
    thread_id: crypto.randomUUID(),
    language: 'zh-TW',
    conversation_summary: undefined,
    config: {
      pipelineEngine: 'langgraph',
      defaultProvider: 'cloudflare',
      defaultModel: '@cf/meta/llama-4-scout-17b-16e-instruct',
      stageOverrides: {},
      fallbackProvider: null,
      fallbackModel: null,
      hydeEnabled: false,
      multiQueryEnabled: false,
      rerankerEnabled: false,
      criticEnabled: true,
      pageIndexEnabled: false,
      pageIndexMaxSteps: 5,
      bm25ShortCircuitEnabled: true,
      shadowModeEnabled: false,
      plannerEnabled: true,
      researchEnabled: true,
      writerEnabled: true,
  semanticCacheThreshold: 0.95,
  rerankerMinKeep: 3,
  mmrLambda: 0.7,
  checkpointThresholdRatio: 0.7,
  searchToolsEnabled: false,
  searchToolProviders: [...SUPPORTED_SEARCH_TOOL_PROVIDERS],
  searchToolMaxResults: 4,
  searchToolTimeoutMs: 8000,
  pageContextEnabled: false,
  },
    plan: { intent: 'factual', complexity: 'medium', needs_clarification: false, subtasks: [], search_keywords: [], specialists: [] },
    needs_web_search: false,
    search_results: [],
    retrieval_metrics: [],
    coverage_gaps: [],
    diagram: undefined,
    draft: '',
    validation: { passed: true, errors: [] },
    critique: { confidence: 1, answer_relevance: 1, intent_alignment: 1, drift_detected: false, ungrounded_claims: [], gaps: [] },
    iteration: 0,
    related_posts: [],
    final_response: '',
    langfuse_trace_id: '',
    token_usage: { input: 0, output: 0 },
    trace_steps: [],
    model_usage: [],
    native_trace: undefined,
  }
}
