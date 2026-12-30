import { expect, it, vi } from 'vitest'
import { estimateGoCost } from './opencode-go-cost'

it('prices Go calls with the cache discount and leaves unknown models unpriced', async () => {
  const fetchMock = vi.fn(async (_url: string) => Response.json({ data: [{ id: 'hy4-flash', cost: { text: { input: { price: 0.07, cache: { read: 0.003 } }, output: { price: 0.281 } } } }] }))
  vi.stubGlobal('fetch', fetchMock)
  const usage = { inputTokens: 2_000_000, cacheReadTokens: 1_000_000, outputTokens: 1_000_000 }
  expect(await estimateGoCost('opencode-go:hy4-flash', usage)).toBeCloseTo(0.07 + 0.003 + 0.281)
  expect(await estimateGoCost('opencode-go:unknown', usage)).toBeUndefined()
  expect(await estimateGoCost('gemini:gemini-3.8-flash', usage)).toBeUndefined()
  expect(fetchMock).toHaveBeenCalledTimes(1)
  expect(fetchMock.mock.calls[0][0]).toBe('https://opencode.ai/inference/go/v1/models')
  vi.unstubAllGlobals()
})
