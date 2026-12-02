/**
 * 從探測結果提出路由分類（ADR 0007）。只是建議清單，寫進路由要站主確認。
 * 不 import 任何 Worker 專用模組：scripts/model-probe-report.mjs 用 tsx 在 Node 直接載入。
 */
import type { CandidateResult, ProbeType, TestResult } from './types'

/** chat-light 要「快」：latency 測試（短回覆）總時間上限。 */
export const CHAT_LIGHT_MAX_MS = 6000
export const CHAT_LIGHT_MIN_JSON_RATE = 2 / 3

export interface RouteEntry {
  provider: string
  model: string
  latencyMs: number
  why: string
  /** chat-writer 的排序鍵：繁中問題數（簡體字＋詞彙轉換＋中國用語），越少越前面。 */
  zhTwIssues?: number
}

export type ProposedRoutes = Record<'agent-tools' | 'chat-light' | 'chat-writer' | 'digest' | Exclude<ProbeType, 'llm'>, RouteEntry[]>

export interface IntentRow {
  kind: 'decision' | 'llm'
  provider: string
  model: string
  labelAccuracy: number
  pageAccuracy: number
  latencyMs: number
  meanConfidence?: number
}

function num(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

function entry(result: CandidateResult, latencyMs: number, why: string): RouteEntry {
  return { provider: result.candidate.provider, model: result.candidate.model, latencyMs: Math.round(latencyMs), why }
}

function byLatency(a: RouteEntry, b: RouteEntry) {
  return a.latencyMs - b.latencyMs
}

/** 同一候選跑過多次（runner 一次一個測試）時合併成一筆，後到的測試結果覆蓋先到的。 */
export function mergeResults(results: readonly CandidateResult[]): CandidateResult[] {
  const merged = new Map<string, CandidateResult>()
  for (const r of results) {
    const key = `${r.candidate.type}|${r.candidate.provider}|${r.candidate.model}`
    const existing = merged.get(key)
    if (existing) Object.assign(existing.tests, r.tests)
    else merged.set(key, { candidate: { ...r.candidate }, tests: { ...r.tests } })
  }
  return [...merged.values()]
}

function zhTwPenalty(t: TestResult): number {
  const d = t.detail
  return (num(d.simplifiedChars) ?? 0) + (num(d.phraseChanges) ?? 0) + (num(d.mainlandTermCount) ?? 0)
}

function meanLatency(tests: TestResult[]): number {
  if (tests.length === 0) return Number.POSITIVE_INFINITY
  return tests.reduce((s, t) => s + t.latencyMs, 0) / tests.length
}

export function proposeRoutes(input: readonly CandidateResult[]): ProposedRoutes {
  const results = mergeResults(input)
  const routes: ProposedRoutes = {
    'agent-tools': [], 'chat-light': [], 'chat-writer': [], digest: [],
    rerank: [], asr: [], image: [], moderation: [], decision: [], extraction: [],
  }

  for (const r of results) {
    const t = r.tests
    if (r.candidate.type === 'llm') {
      if (t.tool_call?.ok) routes['agent-tools'].push(entry(r, t.tool_call.latencyMs, 'structured tool call'))

      const rate = num(t.json?.detail.passRate)
      const fastMs = t.latency?.ok ? t.latency.latencyMs : undefined
      if (rate !== undefined && rate >= CHAT_LIGHT_MIN_JSON_RATE && fastMs !== undefined && fastMs <= CHAT_LIGHT_MAX_MS) {
        routes['chat-light'].push(entry(r, fastMs, `json ${Math.round(rate * 100)}%`))
      }

      if (t.zh_tw?.ok) {
        const penalty = zhTwPenalty(t.zh_tw)
        routes['chat-writer'].push({ ...entry(r, t.zh_tw.latencyMs, `zh-TW issues ${penalty}`), zhTwIssues: penalty })
      }

      if (t.long_output?.ok) routes.digest.push(entry(r, t.long_output.latencyMs, `${num(t.long_output.detail.cjkChars) ?? '?'} CJK chars, not truncated`))
      continue
    }

    const tests = Object.values(t)
    if (tests.length === 0) continue
    const passed = tests.filter((x) => x.ok)
    if (passed.length !== tests.length) continue
    const why = tests.length > 1 ? `${passed.length}/${tests.length} tests passed` : 'passed'
    routes[r.candidate.type].push(entry(r, meanLatency(passed), why))
  }

  for (const key of Object.keys(routes) as Array<keyof ProposedRoutes>) {
    if (key === 'chat-writer') {
      routes[key].sort((a, b) => ((a.zhTwIssues ?? 0) - (b.zhTwIssues ?? 0)) || byLatency(a, b))
    } else {
      routes[key].sort(byLatency)
    }
  }
  return routes
}

/** 決策模型的 decision 測試與 LLM 的 intent 測試正面比較；LLM 只取準確率最高的前 limit 名。 */
export function intentHeadToHead(input: readonly CandidateResult[], limit = 5): IntentRow[] {
  const results = mergeResults(input)
  const rows: IntentRow[] = []
  const llmRows: IntentRow[] = []
  for (const r of results) {
    const test = r.candidate.type === 'decision' ? r.tests.decision : r.candidate.type === 'llm' ? r.tests.intent : undefined
    // 準確率沒過門檻（ok=false）也要列出來比較；只略過沒跑完的。
    if (!test || num(test.detail.labelAccuracy) === undefined) continue
    const row: IntentRow = {
      kind: r.candidate.type === 'decision' ? 'decision' : 'llm',
      provider: r.candidate.provider,
      model: r.candidate.model,
      labelAccuracy: num(test.detail.labelAccuracy) ?? 0,
      pageAccuracy: num(test.detail.pageAccuracy) ?? 0,
      latencyMs: Math.round(num(test.detail.meanLatencyMs) ?? test.latencyMs),
      ...(num(test.detail.meanConfidence) !== undefined ? { meanConfidence: num(test.detail.meanConfidence) } : {}),
    }
    if (row.kind === 'decision') rows.push(row)
    else llmRows.push(row)
  }
  const rank = (a: IntentRow, b: IntentRow) => (b.labelAccuracy - a.labelAccuracy) || (b.pageAccuracy - a.pageAccuracy) || (a.latencyMs - b.latencyMs)
  return [...rows.sort(rank), ...llmRows.sort(rank).slice(0, limit)]
}
