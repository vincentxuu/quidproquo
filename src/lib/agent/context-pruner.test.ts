import { describe, expect, it } from 'vitest'
import { createHistoryPruner, estimateTextTokens, pruneOldToolResults, type PrunableMessage } from './context-pruner'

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

describe('createHistoryPruner', () => {
  const turn = (n: number): PrunableMessage[] => [
    { role: 'assistant', content: `step ${n}`, toolCalls: [{ id: `c${n}`, name: 'Read', input: {} }] },
    { role: 'tool_result', toolName: 'Read', toolCallId: `c${n}`, content: `${n}`.repeat(4_000) },
  ]
  const history = (turns: number): PrunableMessage[] => [
    { role: 'user', content: 'go' },
    ...Array.from({ length: turns }, (_, i) => turn((i % 9) + 1)).flat(),
  ]
  const limits = { triggerTokens: 10_000, targetTokens: 5_000, minimumSavings: 2_000, keepRecentTurns: 2 }

  it('leaves a history under the trigger alone', () => {
    const messages = history(5)
    expect(createHistoryPruner(limits)(messages)).toBe(messages)
  })

  it('keeps the sent prefix unchanged between clearings', () => {
    const prune = createHistoryPruner(limits)
    let previous: PrunableMessage[] = []
    let broken = 0
    for (let turns = 1; turns <= 30; turns++) {
      const sent = prune(history(turns))
      if (previous.some((message, i) => message.content !== sent[i].content)) broken++
      previous = sent
    }
    // About five new 1k results fit between target and trigger, so roughly one clearing every five or six turns.
    expect(broken).toBeGreaterThan(1)
    expect(broken).toBeLessThanOrEqual(6)
  })

  it('clears in one batch, keeps every message and the most recent results', () => {
    const messages = history(12)
    const sent = createHistoryPruner(limits)(messages)
    expect(sent).toHaveLength(messages.length)
    expect(sent.reduce((sum, m) => sum + estimateTextTokens(m.content), 0)).toBeLessThanOrEqual(limits.targetTokens)
    expect(sent.slice(-4)).toEqual(messages.slice(-4))
    expect(messages[2].content).toHaveLength(4_000)
  })

  it('never clears a skill file', () => {
    const skill: PrunableMessage[] = [
      { role: 'assistant', content: '', toolCalls: [{ id: 'skill', name: 'Read', input: { file_path: '/workspace/.agents/skills/post/SKILL.md' } }] },
      { role: 'tool_result', toolName: 'Read', toolCallId: 'skill', content: 'r'.repeat(4_000) },
    ]
    const sent = createHistoryPruner(limits)([...skill, ...history(12)])
    expect(sent[1].content).toHaveLength(4_000)
    expect(sent[4].content).toContain('cleared to save context')
  })

  it('skips a clearing that would save too little', () => {
    const messages = history(12)
    expect(createHistoryPruner({ ...limits, minimumSavings: 50_000 })(messages)).toBe(messages)
  })
})
