import { describe, expect, it } from 'vitest'
import { intentHeadToHead, mergeResults, proposeRoutes } from './classify'
import type { CandidateResult, TestResult } from './types'

function ok(latencyMs: number, detail: Record<string, unknown> = {}): TestResult {
  return { ok: true, latencyMs, detail }
}
function fail(detail: Record<string, unknown> = {}): TestResult {
  return { ok: false, latencyMs: 0, errorClass: 'quota', detail }
}

const llm = (model: string, tests: Record<string, TestResult>): CandidateResult => ({ candidate: { type: 'llm', provider: 'x', model }, tests })

describe('proposeRoutes', () => {
  it('applies the route rules', () => {
    const routes = proposeRoutes([
      llm('fast-tools', {
        tool_call: ok(900), json: ok(500, { passRate: 1 }), latency: ok(800),
        zh_tw: ok(2000, { simplifiedChars: 0, phraseChanges: 1, mainlandTermCount: 0 }),
        long_output: ok(9000, { cjkChars: 820 }),
      }),
      llm('slow-writer', {
        tool_call: fail(), json: ok(4000, { passRate: 1 / 3 }), latency: ok(9000),
        zh_tw: ok(1500, { simplifiedChars: 0, phraseChanges: 0, mainlandTermCount: 0 }),
        long_output: fail({ truncated: true }),
      }),
    ])
    expect(routes['agent-tools'].map((r) => r.model)).toEqual(['fast-tools'])
    expect(routes['chat-light'].map((r) => r.model)).toEqual(['fast-tools'])
    expect(routes['chat-writer'].map((r) => r.model)).toEqual(['slow-writer', 'fast-tools'])
    expect(routes.digest.map((r) => r.model)).toEqual(['fast-tools'])
  })

  it('ranks non-LLM types by pass then latency', () => {
    const routes = proposeRoutes([
      { candidate: { type: 'rerank', provider: 'a', model: 'slow' }, tests: { rerank: ok(300) } },
      { candidate: { type: 'rerank', provider: 'a', model: 'fast' }, tests: { rerank: ok(100) } },
      { candidate: { type: 'rerank', provider: 'a', model: 'wrong' }, tests: { rerank: { ok: false, latencyMs: 50, detail: {} } } },
    ])
    expect(routes.rerank.map((r) => r.model)).toEqual(['fast', 'slow'])
  })
})

describe('mergeResults', () => {
  it('merges per-test runs of the same candidate', () => {
    const merged = mergeResults([llm('m', { json: ok(1, { passRate: 1 }) }), llm('m', { latency: ok(2) })])
    expect(merged).toHaveLength(1)
    expect(Object.keys(merged[0].tests).sort()).toEqual(['json', 'latency'])
  })
})

describe('intentHeadToHead', () => {
  it('lists decision models first, then the most accurate LLMs', () => {
    const rows = intentHeadToHead([
      { candidate: { type: 'decision', provider: 'cloudflare', model: 'clef' }, tests: { decision: ok(200, { labelAccuracy: 5 / 6, pageAccuracy: 1, meanConfidence: 0.8 }) } },
      llm('a', { intent: ok(1200, { labelAccuracy: 1, pageAccuracy: 0.75 }) }),
      llm('b', { intent: { ok: false, latencyMs: 900, detail: { labelAccuracy: 0.5, pageAccuracy: 0.5 } } }),
      llm('c', { intent: fail() }),
    ], 5)
    expect(rows.map((r) => r.model)).toEqual(['clef', 'a', 'b'])
    expect(rows[0].meanConfidence).toBe(0.8)
  })
})
