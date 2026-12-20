/** Session lookup and token check shared by the /api/runner routes (ADR 0009). */
import type { Env } from '../../config/env'
import { json, notFound, unauthorized } from '../../api/response'
import { createSessionManager, type SessionRecord } from '../session-manager'
import { ACTIONS_RUNNER_PROVIDER, actionsRunDeadline, verifyRunnerToken } from './actions-protocol'

export type RunnerAuth = { ok: true; session: SessionRecord } | { ok: false; response: Response }

export function bearerToken(request: Request): string {
  const header = request.headers.get('Authorization') ?? ''
  return header.startsWith('Bearer ') ? header.slice(7).trim() : ''
}

export async function loadActionsSession(e: Env, sessionId: string): Promise<SessionRecord | null> {
  const session = await createSessionManager(e.DB).get(sessionId)
  return session && session.runner_provider === ACTIONS_RUNNER_PROVIDER ? session : null
}

export async function authorizeRunner(e: Env, sessionId: string, request: Request): Promise<RunnerAuth> {
  const token = bearerToken(request)
  if (!token || !e.ROUTINE_RUNNER_SECRET) return { ok: false, response: unauthorized() }
  const check = await verifyRunnerToken(e.ROUTINE_RUNNER_SECRET, sessionId, token, Date.now())
  if (!check.ok) return { ok: false, response: unauthorized() }
  const session = await loadActionsSession(e, sessionId)
  if (!session) return { ok: false, response: notFound('session not found') }
  if (check.expiresAt > actionsRunDeadline(session.created_at)) return { ok: false, response: unauthorized() }
  return { ok: true, session }
}

/** Like authorizeRunner, for calls that spend model or search quota: only a running session may. */
export async function authorizeRunningSession(e: Env, sessionId: string, request: Request): Promise<RunnerAuth> {
  const auth = await authorizeRunner(e, sessionId, request)
  if (auth.ok && auth.session.status !== 'running') return { ok: false, response: sessionNotRunning(auth.session) }
  return auth
}

export function sessionNotRunning(session: SessionRecord): Response {
  // The runner stops its loop on 409: the run was cancelled or already closed.
  return json({ error: 'session_not_running', status: session.status }, 409)
}
