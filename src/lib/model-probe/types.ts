/**
 * 模型能力探測（/api/admin/models/probe）的共用型別。
 * 探測結果用來把候選模型分到 ADR 0007 的路由（agent-tools、chat-writer、chat-light、digest），
 * 以及另外管理的 rerank、ASR、圖像、內容安全、System One 決策與抽取模型。
 */

export const PROBE_TYPES = ['llm', 'rerank', 'asr', 'image', 'moderation', 'decision', 'extraction'] as const
export type ProbeType = (typeof PROBE_TYPES)[number]

/** 每種模型類型可跑的測試；請求沒指定 tests 時全跑。 */
export const TESTS_BY_TYPE: Record<ProbeType, readonly string[]> = {
  llm: ['tool_call', 'json', 'zh_tw', 'latency', 'long_output', 'intent'],
  rerank: ['rerank'],
  asr: ['asr_en'],
  image: ['image'],
  moderation: ['moderation'],
  decision: ['decision'],
  extraction: ['extraction'],
}

export interface ProbeCandidate {
  type: ProbeType
  /** model.ts 的 provider 名稱；`jina` 只用於 rerank。 */
  provider: string
  model: string
  /** 公開模型清單查不到這個 id（仍保留，由探測結果決定去留）。 */
  unlisted?: boolean
  note?: string
}

export interface ExcludedCandidate {
  type: ProbeType
  provider: string
  model: string
  reason: string
}

export type ErrorClass = 'quota' | 'auth' | 'not_found' | 'bad_request' | 'server' | 'timeout' | 'other'

export interface TestResult {
  ok: boolean
  latencyMs: number
  ttftMs?: number
  error?: string
  errorClass?: ErrorClass
  httpStatus?: number
  detail: Record<string, unknown>
}

export interface CandidateResult {
  candidate: ProbeCandidate
  tests: Record<string, TestResult>
}
