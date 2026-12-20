import { describe, expect, it } from 'vitest'
import { isTruncatedReply } from './model-request'

describe('isTruncatedReply', () => {
  it('recognises the output limit of OpenAI-compatible providers and Gemini', () => {
    expect(isTruncatedReply({ finish_reason: 'length' })).toBe(true)
    expect(isTruncatedReply({ finishReason: 'MAX_TOKENS' })).toBe(true)
    expect(isTruncatedReply({ finish_reason: 'stop' })).toBe(false)
    expect(isTruncatedReply(undefined)).toBe(false)
  })
})
