import { describe, expect, it, vi } from 'vitest'
import { buildWorkflowDispatchRequest, dispatchRoutineWorkflow } from './actions-dispatch'

const inputs = { sessionId: 'sess_1', routineId: 'r1', expiresAt: 1234 }

describe('buildWorkflowDispatchRequest', () => {
  it('targets routine-run.yml on main with ids only', () => {
    const { url, init } = buildWorkflowDispatchRequest('tok', inputs)
    expect(url).toBe('https://api.github.com/repos/vincentxuu/quidproquo/actions/workflows/routine-run.yml/dispatches')
    expect(init.method).toBe('POST')
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer tok')
    expect(JSON.parse(String(init.body))).toEqual({
      ref: 'main',
      inputs: { session_id: 'sess_1', routine_id: 'r1', expires_at: '1234' },
    })
  })
})

describe('dispatchRoutineWorkflow', () => {
  it('fails without a token', async () => {
    await expect(dispatchRoutineWorkflow(undefined, inputs)).rejects.toThrow('ROUTINE_RUNNER_GITHUB_TOKEN')
  })

  it('accepts 204 and reports other statuses', async () => {
    const ok = vi.fn(async () => new Response(null, { status: 204 }))
    await expect(dispatchRoutineWorkflow('tok', inputs, ok as unknown as typeof fetch)).resolves.toBeUndefined()
    const denied = vi.fn(async () => new Response('Resource not accessible', { status: 403 }))
    await expect(dispatchRoutineWorkflow('tok', inputs, denied as unknown as typeof fetch)).rejects.toThrow('HTTP 403')
  })
})
