import { describe, expect, it } from 'vitest'
import { MAX_COMPLETION_NUDGES, MAX_FAILED_VERIFICATIONS, decideStop, decideVerification } from './actions-completion'

const base = { content: '', stopReason: 'stop', hasChanges: true, nudges: 0 }

describe('decideStop', () => {
  it('continues when the model only announces the next step', () => {
    const decision = decideStop({ ...base, content: '現在寫中文文章。', hasChanges: false })
    expect(decision.action).toBe('continue')
  })

  it('does not take partial work as finished', () => {
    expect(decideStop({ ...base, content: '中文版寫好了，接著寫英文版。' }).action).toBe('continue')
  })

  it('finishes on the marker only when there is something to save', () => {
    expect(decideStop({ ...base, content: '完成。\nROUTINE_DONE' }).action).toBe('done')
    expect(decideStop({ ...base, content: '完成。\n**ROUTINE_DONE**' }).action).toBe('done')
    expect(decideStop({ ...base, content: 'ROUTINE_DONE', hasChanges: false })).toMatchObject({ action: 'continue', message: expect.stringContaining('no changes') })
    expect(decideStop({ ...base, content: 'I will write ROUTINE_DONE later' }).action).toBe('continue')
  })

  it('accepts a run without output only with a reason', () => {
    expect(decideStop({ ...base, content: 'NO_OUTPUT: nothing new today', hasChanges: false }).action).toBe('done')
    expect(decideStop({ ...base, content: 'NO_OUTPUT:', hasChanges: false }).action).toBe('continue')
  })

  it('treats a cut-off reply as unfinished', () => {
    expect(decideStop({ ...base, content: 'ROUTINE_DONE', stopReason: 'length' })).toMatchObject({ action: 'continue', message: expect.stringContaining('smaller pieces') })
  })

  it('fails once the nudges are used up', () => {
    expect(decideStop({ ...base, content: 'next', nudges: MAX_COMPLETION_NUDGES }).action).toBe('fail')
  })
})

describe('decideVerification', () => {
  it('sends only the failures back, then gives up', () => {
    const failing = { exitCode: 1, output: '✅ lint\n🔴 check:tw\n     fix this', failures: 0 }
    const decision = decideVerification(failing)
    expect(decision).toMatchObject({ action: 'continue', message: expect.stringContaining('check:tw') })
    expect(decision.action === 'continue' && decision.message).not.toContain('✅')
    expect(decideVerification({ ...failing, failures: MAX_FAILED_VERIFICATIONS }).action).toBe('fail')
    expect(decideVerification({ ...failing, exitCode: 0 }).action).toBe('done')
  })
})
