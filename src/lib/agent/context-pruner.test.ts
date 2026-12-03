import { describe, expect, it } from 'vitest'
import { estimateTextTokens, pruneOldToolResults, type PrunableMessage } from './context-pruner'

type Msg = PrunableMessage & { toolCallId?: string }

function turn(id: string, resultChars: number): Msg[] {
  return [
    { role: 'assistant', content: '', toolCalls: [{ id, name: 'Bash', input: { command: 'ls' } }] },
    { role: 'tool_result', content: 'r'.repeat(resultChars), toolCallId: id, toolName: 'Bash' },
  ]
}

describe('estimateTextTokens', () => {
  it('counts ASCII at four characters per token and CJK at one per character', () => {
    expect(estimateTextTokens('abcdefgh')).toBe(2)
    expect(estimateTextTokens('中文字')).toBe(3)
  })
})

describe('pruneOldToolResults', () => {
  const history: Msg[] = [
    { role: 'user', content: 'run the daily digest' },
    ...turn('a', 40_000),
    ...turn('b', 40_000),
    ...turn('c', 40_000),
    ...turn('d', 40_000),
  ]

  it('returns the same array when the history fits', () => {
    const out = pruneOldToolResults(history, 1_000_000)
    expect(out.messages).toBe(history)
    expect(out.cleared).toBe(0)
  })

  it('clears the oldest results first and keeps the recent turns whole', () => {
    const out = pruneOldToolResults(history, 25_000)
    const results = out.messages.filter((m) => m.role === 'tool_result')
    expect(results[0].content).toContain('cleared to save context')
    expect(results[0].content).toContain('40000 chars from Bash')
    expect(results[2].content).toHaveLength(40_000)
    expect(results[3].content).toHaveLength(40_000)
    expect(out.estimatedTokens).toBeLessThanOrEqual(25_000)
  })

  it('keeps every message, the user instruction and the tool calls', () => {
    const out = pruneOldToolResults(history, 25_000)
    expect(out.messages).toHaveLength(history.length)
    expect(out.messages[0]).toEqual(history[0])
    out.messages.forEach((m, i) => {
      expect(m.role).toBe(history[i].role)
      expect(m.toolCalls).toEqual(history[i].toolCalls)
      expect((m as Msg).toolCallId).toBe(history[i].toolCallId)
    })
  })

  it('clears recent turns only when older ones are not enough, never the last turn', () => {
    const out = pruneOldToolResults(history, 1_000)
    const results = out.messages.filter((m) => m.role === 'tool_result')
    expect(results[2].content).toContain('cleared to save context')
    expect(results[3].content).toHaveLength(40_000)
  })

  it('does not modify the input', () => {
    const before = JSON.stringify(history)
    pruneOldToolResults(history, 1_000)
    expect(JSON.stringify(history)).toBe(before)
  })
})
