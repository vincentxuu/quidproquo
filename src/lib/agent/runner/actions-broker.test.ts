import { afterEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({ callTool: vi.fn(), invoke: vi.fn(), servers: [] as unknown[] }))
vi.mock('../../retrieval/provider-key-store', async (original) => ({
  ...(await original<typeof import('../../retrieval/provider-key-store')>()),
  resolveProviderKeySets: async () => ({ apiKeys: { GROUNDLANE_AUTH_TOKEN: 'secret-token' }, keyLists: {} }),
}))
vi.mock('../../mcp-proxy/client', () => ({
  callTool: mocks.callTool,
  listTools: async () => [{ name: 'web_search' }, { name: 'web_fetch' }, { name: 'corpus_delete' }],
}))
vi.mock('../../mcp-proxy/registry', async (original) => ({
  ...(await original<typeof import('../../mcp-proxy/registry')>()),
  loadServers: async () => mocks.servers,
}))

vi.mock('../model-request', async (original) => ({
  ...(await original<typeof import('../model-request')>()),
  invokeModelWithTools: mocks.invoke,
}))

import type { Env } from '../../config/env'
import { callBrokeredMcpTool, keepAliveJson, listBrokeredMcpTools, parseRunnerMcpRequest, parseRunnerModelRequest, runBrokeredModel } from './actions-broker'

const env = {} as Env
mocks.servers = [{
  id: 's1', name: 'groundlane', type: 'http', url: 'https://example.test/mcp', command: null,
  env: { authKey: 'GROUNDLANE_AUTH_TOKEN' }, tools: ['web_search', 'web_fetch'], toolPermissions: { web_fetch: 'always_ask' }, enabled: true,
}]

afterEach(() => mocks.callTool.mockReset())

describe('brokered MCP tools', () => {
  it('offers only allowlisted tools that need no approval, without the URL or credential', async () => {
    const defs = await listBrokeredMcpTools(env)
    expect(defs.map((d) => d.function.name)).toEqual(['mcp__groundlane__web_search'])
    expect(JSON.stringify(defs)).not.toMatch(/example\.test|secret-token/)
  })

  it('adds the credential on the Worker and refuses tools that were not offered', async () => {
    mocks.callTool.mockResolvedValue({ content: 'found' })
    expect(await callBrokeredMcpTool(env, { tool: 'mcp__groundlane__web_search', input: { query: 'x' } })).toBe('found')
    expect(mocks.callTool).toHaveBeenCalledWith({ url: 'https://example.test/mcp', headers: { Authorization: 'Bearer secret-token' } }, 'web_search', { query: 'x' })
    mocks.callTool.mockClear()
    expect(await callBrokeredMcpTool(env, { tool: 'mcp__groundlane__corpus_delete', input: {} })).toContain('not available')
    expect(await callBrokeredMcpTool(env, { tool: 'mcp__groundlane__web_fetch', input: {} })).toContain('not available')
    expect(mocks.callTool).not.toHaveBeenCalled()
  })
})

describe('brokered model calls', () => {
  it('sends a single system message, which Gemini requires', async () => {
    mocks.invoke.mockResolvedValue({ content: 'ok', stopReason: 'stop' })
    await runBrokeredModel(env, { id: 's1', model: 'opencode-go:hy4-flash' }, {
      messages: [{ role: 'user', content: 'hi' }], toolDefs: [], systemTexts: ['a', 'b'], failover: { routeIndex: 0, keyIndex: 0 },
    })
    const messages = mocks.invoke.mock.calls[0][3] as Array<{ getType(): string; content: string }>
    expect(messages.map((m) => [m.getType(), m.content])).toEqual([['system', 'a\n\nb'], ['human', 'hi']])
  })

  it('keeps routines listed in AGENT_ROUTINE_STRICT_MODEL on their own model', async () => {
    mocks.invoke.mockReset().mockResolvedValue({ content: 'ok', stopReason: 'stop' })
    const strictEnv = { AGENT_ROUTINE_STRICT_MODEL: 'rt_test' } as Env
    const request = { messages: [{ role: 'user' as const, content: 'hi' }], toolDefs: [], systemTexts: [], failover: { routeIndex: 0, keyIndex: 0 } }
    await runBrokeredModel(strictEnv, { id: 's1', model: 'opencode-go:hy4-flash', routine_id: 'rt_test' }, request)
    await runBrokeredModel(strictEnv, { id: 's2', model: 'opencode-go:hy4-flash', routine_id: 'rt_daily' }, request)
    expect(mocks.invoke.mock.calls.map((call) => call[7])).toEqual([{ strict: true }, { strict: false }])
  })
})

describe('request parsing', () => {
  const valid = { messages: [{ role: 'user', content: 'hi' }], toolDefs: [], systemTexts: ['s'], failover: { routeIndex: 0, keyIndex: 0 } }

  it('keeps the fields a model turn needs and drops a model chosen by the runner', () => {
    expect(parseRunnerModelRequest({ ...valid, model: 'openai:expensive' })).toEqual({ ok: true, value: valid })
  })

  it.each([
    null,
    { ...valid, messages: [] },
    { ...valid, messages: [{ role: 'system', content: 'x' }] },
    { ...valid, toolDefs: [{ name: 'x' }] },
    { ...valid, systemTexts: [1] },
    { ...valid, failover: { routeIndex: -1, keyIndex: 0 } },
  ])('rejects a malformed model request %#', (body) => {
    expect(parseRunnerModelRequest(body).ok).toBe(false)
  })

  it('checks MCP requests', () => {
    expect(parseRunnerMcpRequest({ tool: 't', input: { a: 1 } })).toEqual({ ok: true, value: { tool: 't', input: { a: 1 } } })
    expect(parseRunnerMcpRequest({ tool: 't' }).ok).toBe(false)
    expect(parseRunnerMcpRequest({ input: {} }).ok).toBe(false)
  })
})

describe('keepAliveJson', () => {
  it('pads with whitespace while waiting and still parses as JSON', async () => {
    const res = keepAliveJson(new Promise((r) => setTimeout(() => r({ a: 1 }), 60)), 10)
    const text = await res.text()
    expect(text.length - text.trimStart().length).toBeGreaterThan(2)
    expect(JSON.parse(text)).toEqual({ ok: true, value: { a: 1 } })
  })

  it('reports a failure in the body', async () => {
    expect(await keepAliveJson(Promise.reject(new Error('quota')), 10).json()).toEqual({ ok: false, error: 'quota' })
  })
})
