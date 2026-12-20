import { describe, expect, it, vi } from 'vitest'
import { runLoop, type LoopDeps } from './durable-agent'

function deps(replies: Array<Awaited<ReturnType<LoopDeps['modelInvoke']>>>, extra: Partial<LoopDeps> = {}) {
  const syscall = vi.fn(async () => 'ok')
  return {
    syscall,
    loop: { sessionId: 's', modelInvoke: async () => replies.shift()!, syscall, persistMessage: async () => {}, persistEvent: async () => {}, ...extra } satisfies LoopDeps,
  }
}
const call = { id: 'c1', name: 'Edit', input: {} }
const start = [{ role: 'user' as const, content: 'go' }]

describe('runLoop', () => {
  it('does not run tool calls from a cut-off reply and lets the model send them again', async () => {
    const { loop, syscall } = deps([
      { content: '', stopReason: 'length', toolCalls: [call] },
      { content: '', stopReason: 'tool_use', toolCalls: [{ ...call, id: 'c2' }] },
      { content: 'done', stopReason: 'stop' },
    ])
    const state = await runLoop([...start], loop)
    expect(syscall).toHaveBeenCalledTimes(1)
    expect(state.messages[2]).toMatchObject({ role: 'tool_result', toolCallId: 'c1', content: expect.stringContaining('was not run') })
  })

  it('gives up when every reply is cut off', async () => {
    const { loop } = deps(Array.from({ length: 5 }, () => ({ content: '', stopReason: 'length', toolCalls: [call] })))
    await expect(runLoop([...start], loop)).rejects.toThrow('cut off')
  })

  it('goes on with the text onStop returns', async () => {
    const onStop = vi.fn().mockResolvedValueOnce('continue').mockResolvedValueOnce(undefined)
    const { loop } = deps([{ content: 'next', stopReason: 'stop' }, { content: 'done', stopReason: 'stop' }], { onStop })
    const state = await runLoop([...start], loop)
    expect(state.messages.map((m) => m.content)).toEqual(['go', 'next', 'continue', 'done'])
  })
})
