import { describe, expect, it, vi } from 'vitest'
import { ChatOpenAI } from '@langchain/openai'
import { MAX_REASONING_CHARS, attachFallbackChain, createModel, extractReasoningText, isRetryableModelError } from './model'
import type { ChatModelResponse } from './model'

function makeResponse(extra: Record<string, unknown>, content: ChatModelResponse['content'] = ''): ChatModelResponse {
  return { content, ...extra } as unknown as ChatModelResponse
}

describe('extractReasoningText', () => {
  it('reads reasoning_content from additional_kwargs', () => {
    const response = makeResponse({
      additional_kwargs: { reasoning_content: '先想想使用者要什麼…' },
    })
    expect(extractReasoningText(response)).toBe('先想想使用者要什麼…')
  })

  it('reads reasoning blocks from array content', () => {
    const response = makeResponse({}, [
      { type: 'reasoning', text: 'hypothesis one' },
      { type: 'text', text: 'final answer' },
    ])
    expect(extractReasoningText(response)).toBe('hypothesis one')
  })

  it('returns empty when no reasoning is present', () => {
    expect(extractReasoningText(makeResponse({}))).toBe('')
    expect(extractReasoningText(makeResponse({ additional_kwargs: {} }, 'answer'))).toBe('')
    expect(extractReasoningText(makeResponse({}, [{ type: 'text', text: 'answer' }]))).toBe('')
  })

  it('truncates overly long reasoning', () => {
    const long = 'x'.repeat(MAX_REASONING_CHARS + 100)
    const response = makeResponse({ additional_kwargs: { reasoning_content: long } })
    const result = extractReasoningText(response)
    expect(result.length).toBeLessThanOrEqual(MAX_REASONING_CHARS + 1)
    expect(result.endsWith('…')).toBe(true)
  })
})


describe('isRetryableModelError and attachFallbackChain', () => {
  it('classifies retryable vs non-retryable errors accurately', () => {
    expect(isRetryableModelError({ status: 429 })).toBe(true)
    expect(isRetryableModelError({ statusCode: 503 })).toBe(true)
    expect(isRetryableModelError(new Error('network timeout'))).toBe(true)
    expect(isRetryableModelError({ status: 400 })).toBe(false)
    expect(isRetryableModelError({ status: 401 })).toBe(false)
    expect(isRetryableModelError(new Error('Invalid API key'))).toBe(false)
  })

  it('does not retry non-retryable 400/401 errors', async () => {
    const invoke = vi.fn().mockRejectedValue(Object.assign(new Error('Bad request'), { status: 400 }))
    const wrapped = attachFallbackChain({ invoke } as never, [], 3)
    await expect(wrapped.invoke(['hi'])).rejects.toThrow('Bad request')
    expect(invoke).toHaveBeenCalledTimes(1)
  })

  it('retries 429 errors up to maxRetries and succeeds when recovered', async () => {
    const invoke = vi.fn()
      .mockRejectedValueOnce(Object.assign(new Error('Rate limit'), { status: 429 }))
      .mockResolvedValueOnce({ content: 'ok' })
    const wrapped = attachFallbackChain({ invoke } as never, [], 3)
    await expect(wrapped.invoke(['hi'])).resolves.toEqual({ content: 'ok' })
    expect(invoke).toHaveBeenCalledTimes(2)
  })

  it('preserves selective retry on bindTools output', async () => {
    const boundInvoke = vi.fn().mockRejectedValue(Object.assign(new Error('Unauthorized'), { status: 401 }))
    const base = { invoke: vi.fn(), bindTools: vi.fn(() => ({ invoke: boundInvoke })) }
    const wrapped = attachFallbackChain(base as never, [], 3)
    const bound = (wrapped as { bindTools: (tools: unknown[]) => { invoke: (m: unknown[]) => Promise<unknown> } }).bindTools([])
    await expect(bound.invoke(['hi'])).rejects.toThrow('Unauthorized')
    expect(boundInvoke).toHaveBeenCalledTimes(1)
  })
})

describe('createModel cancellation', () => {
  it('forwards the caller abort signal through the adapter to the provider', async () => {
    const spy = vi.spyOn(ChatOpenAI.prototype, 'invoke').mockResolvedValue({ content: 'result' } as never)
    try {
      const controller = new AbortController()
      const model = createModel(4000, {
        route: { provider: 'openai', model: 'gpt-4.1-mini', fallback: false },
        apiKeys: { openai: 'test-key' },
      })
      await model.invoke(['hello'], { signal: controller.signal })
      expect(spy).toHaveBeenCalledWith(['hello'], { signal: controller.signal })
    } finally { spy.mockRestore() }
  })
})
