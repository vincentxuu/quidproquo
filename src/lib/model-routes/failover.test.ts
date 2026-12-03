import { describe, expect, it } from 'vitest'
import { callWithRouteFailover, RouteFailoverError, type RouteFailoverState } from './failover'
import { getModelRoute, withPrimaryEntry, type ModelRouteEntry } from './defaults'

// Fake keys and models only.
const A = { provider: 'gemini', model: 'a' }
const B = { provider: 'nvidia', model: 'b' }
const C = { provider: 'cloudflare', model: 'c' }

function httpError(status: number, message = `${status} error`): Error {
  return Object.assign(new Error(message), { status })
}

type Script = Record<string, Array<'ok' | Error>>

/** 依「provider:model#key」依序回應；記下每次嘗試。 */
function scripted(script: Script) {
  const calls: string[] = []
  const attempt = async ({ entry, key }: { entry: { provider: string; model: string }; key: string | undefined }) => {
    const id = `${entry.provider}:${entry.model}#${key ?? '-'}`
    calls.push(id)
    const next = script[id]?.shift() ?? 'ok'
    if (next instanceof Error) throw next
    return id
  }
  return { calls, attempt }
}

const keys: Record<string, string[] | null> = { gemini: ['g1', 'g2'], nvidia: ['n1'], cloudflare: [] }
const keysFor = (e: { provider: string }) => keys[e.provider] ?? null

describe('callWithRouteFailover', () => {
  it('answers from the first entry when it works', async () => {
    const state: RouteFailoverState = { entryIndex: 0, keyIndex: 0 }
    const { calls, attempt } = scripted({})
    const out = await callWithRouteFailover({ entries: [A, B], state, keysFor, attempt })
    expect(out.value).toBe('gemini:a#g1')
    expect(out).toMatchObject({ entryIndex: 0, keyIndex: 0, attempts: 1, skipped: [] })
    expect(calls).toEqual(['gemini:a#g1'])
  })

  it('tries the next key on a key error, then the next entry once every key failed', async () => {
    const state: RouteFailoverState = { entryIndex: 0, keyIndex: 0 }
    const { calls, attempt } = scripted({ 'gemini:a#g1': [httpError(429)], 'gemini:a#g2': [httpError(402)] })
    const out = await callWithRouteFailover({ entries: [A, B], state, keysFor, attempt })
    expect(calls).toEqual(['gemini:a#g1', 'gemini:a#g2', 'nvidia:b#n1'])
    expect(out.entry).toEqual(B)
    expect(out.skipped.map((s) => [s.provider, s.keyIndex, s.reason])).toEqual([['gemini', 0, 'key'], ['gemini', 1, 'key']])
    expect(state).toEqual({ entryIndex: 1, keyIndex: 0 })
  })

  it('moves to the next entry on 5xx and timeouts without trying other keys', async () => {
    const state: RouteFailoverState = { entryIndex: 0, keyIndex: 0 }
    const { calls, attempt } = scripted({ 'gemini:a#g1': [httpError(503)], 'nvidia:b#n1': [new Error('Model call timed out after 10ms')] })
    const out = await callWithRouteFailover({ entries: [A, B, C], state, keysFor, attempt })
    expect(calls).toEqual(['gemini:a#g1', 'nvidia:b#n1', 'cloudflare:c#-'])
    expect(out.value).toBe('cloudflare:c#-')
    expect(out.skipped.map((s) => s.reason)).toEqual(['provider', 'provider'])
  })

  it('reads the AI SDK statusCode field as well as status', async () => {
    const state: RouteFailoverState = { entryIndex: 0, keyIndex: 0 }
    const sdkError = Object.assign(new Error('Service Unavailable'), { statusCode: 503 })
    const { calls, attempt } = scripted({ 'gemini:a#g1': [sdkError] })
    await callWithRouteFailover({ entries: [A, B], state, keysFor, attempt })
    expect(calls).toEqual(['gemini:a#g1', 'nvidia:b#n1'])
  })

  it('throws a request error on the starting entry and skips past it on a fallback entry', async () => {
    const bad = httpError(400, '400 invalid tool schema')
    const first = scripted({ 'gemini:a#g1': [bad] })
    await expect(callWithRouteFailover({ entries: [A, B], state: { entryIndex: 0, keyIndex: 0 }, keysFor, attempt: first.attempt })).rejects.toBe(bad)
    expect(first.calls).toEqual(['gemini:a#g1'])

    const later = scripted({ 'gemini:a#g1': [httpError(503)], 'nvidia:b#n1': [httpError(403, '403 forbidden')] })
    const out = await callWithRouteFailover({ entries: [A, B, C], state: { entryIndex: 0, keyIndex: 0 }, keysFor, attempt: later.attempt })
    expect(out.entry).toEqual(C)
    expect(out.skipped.map((s) => s.reason)).toEqual(['provider', 'request'])
  })

  it('skips entries without credentials and does not count them as attempts', async () => {
    const state: RouteFailoverState = { entryIndex: 0, keyIndex: 0 }
    const { calls, attempt } = scripted({})
    const noKey = { provider: 'zai', model: 'z' }
    const out = await callWithRouteFailover({ entries: [noKey, B], state, keysFor, attempt })
    expect(calls).toEqual(['nvidia:b#n1'])
    expect(out).toMatchObject({ entryIndex: 1, attempts: 1, skipped: [{ provider: 'zai', model: 'z', reason: 'no-key' }] })
  })

  it('stays on the entry that last answered and never goes back to earlier ones', async () => {
    const state: RouteFailoverState = { entryIndex: 1, keyIndex: 0 }
    const { calls, attempt } = scripted({})
    await callWithRouteFailover({ entries: [A, B, C], state, keysFor, attempt })
    expect(calls).toEqual(['nvidia:b#n1'])

    const next = scripted({ 'nvidia:b#n1': [httpError(500)] })
    await callWithRouteFailover({ entries: [A, B, C], state, keysFor, attempt: next.attempt })
    expect(next.calls).toEqual(['nvidia:b#n1', 'cloudflare:c#-'])
    expect(state).toEqual({ entryIndex: 2, keyIndex: 0 })
  })

  it('resumes from the key that last answered on the starting entry', async () => {
    const state: RouteFailoverState = { entryIndex: 0, keyIndex: 1 }
    const { calls, attempt } = scripted({})
    await callWithRouteFailover({ entries: [A, B], state, keysFor, attempt })
    expect(calls).toEqual(['gemini:a#g2'])
  })

  it('gives up after maxAttempts requests', async () => {
    const state: RouteFailoverState = { entryIndex: 0, keyIndex: 0 }
    const { calls, attempt } = scripted({ 'gemini:a#g1': [httpError(429)], 'gemini:a#g2': [httpError(429)], 'nvidia:b#n1': [httpError(429)] })
    const run = callWithRouteFailover({ entries: [A, B, C], state, keysFor, attempt, maxAttempts: 2 })
    await expect(run).rejects.toBeInstanceOf(RouteFailoverError)
    expect(calls).toEqual(['gemini:a#g1', 'gemini:a#g2'])
    expect(state).toEqual({ entryIndex: 0, keyIndex: 0 })
  })

  it('reports every failure when the whole route fails', async () => {
    const state: RouteFailoverState = { entryIndex: 0, keyIndex: 0 }
    const { attempt } = scripted({ 'nvidia:b#n1': [httpError(503)], 'cloudflare:c#-': [httpError(502)] })
    const error = await callWithRouteFailover({ entries: [B, C], state, keysFor, attempt }).catch((e: unknown) => e)
    expect(error).toBeInstanceOf(RouteFailoverError)
    expect((error as RouteFailoverError).message).toMatch(/^all providers failed: nvidia:b: 503 error \| cloudflare:c: 502 error$/)
    expect((error as RouteFailoverError).skipped).toHaveLength(2)
  })

  it('rethrows fatal errors (caller aborted) without trying other entries', async () => {
    class Aborted extends Error {}
    const aborted = new Aborted('aborted')
    const { calls, attempt } = scripted({ 'gemini:a#g1': [aborted] })
    const run = callWithRouteFailover({ entries: [A, B], state: { entryIndex: 0, keyIndex: 0 }, keysFor, attempt, isFatal: (e) => e instanceof Aborted })
    await expect(run).rejects.toBe(aborted)
    expect(calls).toEqual(['gemini:a#g1'])
  })
})

describe('model routes', () => {
  it('agent-tools keeps the verified order (Gemini first, Z.ai last)', () => {
    const route = getModelRoute('agent-tools')
    expect(route[0]).toEqual({ provider: 'gemini', model: 'gemini-3.8-flash' })
    expect(route.at(-1)).toEqual({ provider: 'zai', model: 'glm-4.5-flash' })
    expect(route).toHaveLength(11)
  })

  it('puts the primary first and drops its duplicate from the route', () => {
    const route: ModelRouteEntry[] = [{ provider: 'gemini', model: 'a' }, { provider: 'nvidia', model: 'b' }]
    expect(withPrimaryEntry(route, { provider: 'nvidia', model: 'b' })).toEqual([{ provider: 'nvidia', model: 'b' }, { provider: 'gemini', model: 'a' }])
    expect(withPrimaryEntry(route, null)).toEqual(route)
  })
})
