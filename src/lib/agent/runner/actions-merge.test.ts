import { describe, expect, it, vi } from 'vitest'
import { autoMergeEnabled, mergeRunBranch, shouldAutoMerge } from './actions-merge'

describe('shouldAutoMerge', () => {
  it('merges only a successful run of its own branch while the flag is on', () => {
    expect(shouldAutoMerge('true', 'r1', 'done', 'agent/sess_1', 'sess_1')).toBe(true)
    expect(shouldAutoMerge('false', 'r1', 'done', 'agent/sess_1', 'sess_1')).toBe(false)
    expect(shouldAutoMerge(undefined, 'r1', 'done', 'agent/sess_1', 'sess_1')).toBe(false)
    expect(shouldAutoMerge('true', 'r1', 'failed', 'agent/sess_1', 'sess_1')).toBe(false)
    expect(shouldAutoMerge('true', 'r1', 'done', undefined, 'sess_1')).toBe(false)
    expect(shouldAutoMerge('true', 'r1', 'done', 'agent/sess_2', 'sess_1')).toBe(false)
    expect(shouldAutoMerge('true', 'r1', 'done', 'feature/x', 'sess_1')).toBe(false)
  })
})

describe('autoMergeEnabled', () => {
  it('accepts true for every routine or a list of routine ids', () => {
    expect(autoMergeEnabled('true', null)).toBe(true)
    expect(autoMergeEnabled('r1, r2', 'r2')).toBe(true)
    expect(autoMergeEnabled('r1,r2', 'r3')).toBe(false)
    expect(autoMergeEnabled('r1', null)).toBe(false)
    expect(autoMergeEnabled('', 'r1')).toBe(false)
    expect(autoMergeEnabled('false', 'false')).toBe(false)
  })
})

describe('mergeRunBranch', () => {
  const reply = (status: number, body: unknown = {}) =>
    vi.fn(async () => new Response(status === 204 ? null : JSON.stringify(body), { status }))

  it('merges the branch into main', async () => {
    const fetchImpl = reply(201, { sha: 'abc' })
    await expect(mergeRunBranch('tok', 'agent/sess_1', 'sess_1', fetchImpl)).resolves.toEqual({ merged: true, sha: 'abc' })
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toBe('https://api.github.com/repos/vincentxuu/quidproquo/merges')
    expect(JSON.parse(String(init.body))).toMatchObject({ base: 'main', head: 'agent/sess_1' })
  })

  it('reports why nothing was merged', async () => {
    await expect(mergeRunBranch('tok', 'agent/s', 's', reply(204))).resolves.toMatchObject({ merged: false, reason: expect.stringContaining('already contains') })
    await expect(mergeRunBranch('tok', 'agent/s', 's', reply(409))).resolves.toMatchObject({ merged: false, reason: expect.stringContaining('conflicts') })
    await expect(mergeRunBranch('tok', 'agent/s', 's', reply(403))).resolves.toMatchObject({ merged: false, reason: expect.stringContaining('Contents') })
    await expect(mergeRunBranch('tok', 'agent/s', 's', reply(500, { message: 'x' }))).resolves.toMatchObject({ merged: false, reason: expect.stringContaining('HTTP 500') })
  })
})
