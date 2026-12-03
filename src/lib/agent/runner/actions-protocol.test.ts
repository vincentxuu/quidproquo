import { describe, expect, it } from 'vitest'
import {
  ACTIONS_RUN_DEADLINE_MS,
  actionsRunDeadline,
  agentBranchFor,
  parseRunnerIngest,
  resolvePushTarget,
  shouldRunOnActions,
  signRunnerToken,
  verifyRunnerToken,
} from './actions-protocol'

describe('shouldRunOnActions', () => {
  it('needs the flag on and this repository', () => {
    expect(shouldRunOnActions('true', 'vincentxuu/quidproquo')).toBe(true)
    expect(shouldRunOnActions(' TRUE ', 'https://github.com/vincentxuu/quidproquo.git')).toBe(true)
    expect(shouldRunOnActions('false', 'vincentxuu/quidproquo')).toBe(false)
    expect(shouldRunOnActions(undefined, 'vincentxuu/quidproquo')).toBe(false)
    expect(shouldRunOnActions('true', 'someone/else')).toBe(false)
    expect(shouldRunOnActions('true', null)).toBe(false)
  })
})

describe('runner token', () => {
  const secret = 'test-secret'
  const now = 1_700_000_000_000

  it('verifies a token for the same session before it expires', async () => {
    const token = await signRunnerToken(secret, 'sess_1', now + 1000)
    expect(await verifyRunnerToken(secret, 'sess_1', token, now)).toEqual({ ok: true, expiresAt: now + 1000 })
  })

  it('rejects another session, another secret, an expired token and a changed expiry', async () => {
    const token = await signRunnerToken(secret, 'sess_1', now + 1000)
    expect(await verifyRunnerToken(secret, 'sess_2', token, now)).toEqual({ ok: false, reason: 'bad_signature' })
    expect(await verifyRunnerToken('other', 'sess_1', token, now)).toEqual({ ok: false, reason: 'bad_signature' })
    expect(await verifyRunnerToken(secret, 'sess_1', token, now + 2000)).toEqual({ ok: false, reason: 'expired' })
    const extended = token.replace(/^\d+/, String(now + 999_999))
    expect(await verifyRunnerToken(secret, 'sess_1', extended, now)).toEqual({ ok: false, reason: 'bad_signature' })
  })

  it('rejects malformed tokens and an empty secret', async () => {
    expect(await verifyRunnerToken(secret, 'sess_1', 'abc', now)).toEqual({ ok: false, reason: 'malformed' })
    const token = await signRunnerToken(secret, 'sess_1', now + 1000)
    expect(await verifyRunnerToken('', 'sess_1', token, now)).toEqual({ ok: false, reason: 'malformed' })
    await expect(signRunnerToken('', 'sess_1', now)).rejects.toThrow()
  })

  it('derives the deadline from the session creation time', () => {
    expect(actionsRunDeadline(now)).toBe(now + ACTIONS_RUN_DEADLINE_MS)
  })
})

describe('parseRunnerIngest', () => {
  it('accepts transcript events and messages', () => {
    const parsed = parseRunnerIngest({
      op: 'append',
      items: [
        { kind: 'event', event: { type: 'assistant', content: 'hi', stopReason: 'stop' } },
        { kind: 'message', message: { role: 'tool_result', content: 'ok', toolCallId: 'c1', toolName: 'Bash', extra: 1 } },
      ],
    })
    expect(parsed).toEqual({
      ok: true,
      value: {
        op: 'append',
        items: [
          { kind: 'event', event: { type: 'assistant', content: 'hi', stopReason: 'stop' } },
          { kind: 'message', message: { role: 'tool_result', content: 'ok', toolCallId: 'c1', toolName: 'Bash' } },
        ],
      },
    })
  })

  it('rejects events the runner may not write and malformed items', () => {
    expect(parseRunnerIngest({ op: 'append', items: [{ kind: 'event', event: { type: 'control_response' } }] }).ok).toBe(false)
    expect(parseRunnerIngest({ op: 'append', items: [{ kind: 'message', message: { role: 'system', content: 'x' } }] }).ok).toBe(false)
    expect(parseRunnerIngest({ op: 'append', items: [] }).ok).toBe(false)
    expect(parseRunnerIngest({ op: 'append', items: Array.from({ length: 51 }, () => ({ kind: 'message', message: { role: 'user', content: 'x' } })) }).ok).toBe(false)
    expect(parseRunnerIngest(null).ok).toBe(false)
    expect(parseRunnerIngest({ op: 'delete' }).ok).toBe(false)
  })

  it('parses finish reports', () => {
    expect(parseRunnerIngest({ op: 'finish', status: 'done', branch: 'agent/sess_1' })).toEqual({
      ok: true,
      value: { op: 'finish', status: 'done', branch: 'agent/sess_1' },
    })
    expect(parseRunnerIngest({ op: 'finish', status: 'failed', error: 'x'.repeat(3000) })).toMatchObject({
      ok: true,
      value: { op: 'finish', status: 'failed', error: 'x'.repeat(2000) },
    })
    expect(parseRunnerIngest({ op: 'finish', status: 'cancelled' }).ok).toBe(false)
  })
})

describe('resolvePushTarget', () => {
  it('pushes the checked-out branch but never the default branch', () => {
    expect(resolvePushTarget('agent/sess_1', 'sess_1')).toBe('agent/sess_1')
    expect(resolvePushTarget('daily/2026-12-03', 'sess_1')).toBe('daily/2026-12-03')
    expect(resolvePushTarget('main', 'sess_1')).toBe(agentBranchFor('sess_1'))
    expect(resolvePushTarget('master', 'sess_1')).toBe('agent/sess_1')
    expect(resolvePushTarget('HEAD', 'sess_1')).toBe('agent/sess_1')
    expect(resolvePushTarget(' ', 'sess_1')).toBe('agent/sess_1')
  })
})
