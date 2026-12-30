import { HumanMessage } from '@langchain/core/messages'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { invokeModelWithTools, resolveModelConfig, toSystemMessages, type LangChainToolDef } from './model-request'

const writeTool: LangChainToolDef = { type: 'function', function: { name: 'Write', description: 'w', parameters: { type: 'object', properties: {} } } }
const toolCall = (id: string, args: string) => ({ id, type: 'function', function: { name: 'Write', arguments: args } })

/** Answers the real OpenAI-compatible client with one canned completion. */
async function invokeWith(finish_reason: string, message: Record<string, unknown>) {
  const fetchMock = vi.fn(async (_url: unknown, _init?: { body?: unknown }) => Response.json({
    id: 'x', object: 'chat.completion', created: 1, model: 'hy4-flash-1116',
    choices: [{ index: 0, finish_reason, message: { role: 'assistant', content: '', ...message } }],
    usage: { prompt_tokens: 100, completion_tokens: 20, total_tokens: 120, prompt_tokens_details: { cached_tokens: 60 } },
  }))
  vi.stubGlobal('fetch', fetchMock)
  const result = await invokeModelWithTools(resolveModelConfig('opencode-go:hy4-flash'), { opencode: 'k', OPENCODE_API_KEY: 'k' }, {}, [new HumanMessage('hi')], [writeTool], undefined, 's1')
  return { result, body: JSON.parse(String(fetchMock.mock.calls[0][1]?.body)) as { max_tokens?: number; max_completion_tokens?: number } }
}

afterEach(() => vi.unstubAllGlobals())

describe('invokeModelWithTools', () => {
  it('reports who answered, the usage and room for a long file', async () => {
    const { result, body } = await invokeWith('tool_calls', { tool_calls: [toolCall('a', '{"x":1}')] })
    expect(result).toMatchObject({ stopReason: 'tool_use', answeredBy: 'opencode-go:hy4-flash', responseModel: 'hy4-flash-1116', usage: { inputTokens: 100, outputTokens: 20, cacheReadTokens: 60 } })
    expect(body.max_tokens ?? body.max_completion_tokens).toBe(32_000)
  })

  it('marks a cut-off reply even when one of its tool calls is intact', async () => {
    const { result } = await invokeWith('length', { tool_calls: [toolCall('a', '{"x":1}'), toolCall('b', '{"file_path":"/w')] })
    expect(result.stopReason).toBe('length')
    expect(result.toolCalls?.map((tc) => tc.id)).toEqual(['a'])
  })

  it('marks a reply whose only tool call was cut off', async () => {
    const { result } = await invokeWith('length', { content: '現在寫中文文章。', tool_calls: [toolCall('a', '{"file_path":"/w')] })
    expect(result).toMatchObject({ stopReason: 'length', content: '現在寫中文文章。' })
    expect(result.toolCalls).toBeUndefined()
  })

  it('in strict mode fails instead of asking a fallback provider', async () => {
    const fetchMock = vi.fn(async () => Response.json({ error: { message: 'usage limit reached' } }, { status: 429 }))
    vi.stubGlobal('fetch', fetchMock)
    const keys = { opencode: 'k', OPENCODE_API_KEY: 'k', gemini: 'g', GEMINI_API_KEY: 'g' }
    await expect(invokeModelWithTools(resolveModelConfig('opencode-go:hy4-flash'), keys, {}, [new HumanMessage('hi')], [], undefined, 's1', { strict: true })).rejects.toThrow()
    const hosts = new Set(fetchMock.mock.calls.map((call: unknown[]) => new URL(String(call[0])).host))
    expect([...hosts]).toEqual(['opencode.ai'])
  })
})

describe('toSystemMessages', () => {
  it('joins every system prompt into one message, since Gemini rejects a second one', () => {
    const messages = toSystemMessages(['skill', '', 'repo'])
    expect(messages).toHaveLength(1)
    expect((messages[0] as { content: string }).content).toBe('skill\n\nrepo')
  })

  it('sends no system message when there is no prompt', () => {
    expect(toSystemMessages([])).toEqual([])
  })
})
