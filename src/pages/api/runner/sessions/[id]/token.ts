export const prerender = false

/** Swaps the workflow's GitHub ID token for this session's runner token (ADR 0009, broker mode). */
import type { APIRoute } from 'astro'
import { env } from 'cloudflare:workers'
import type { Env } from '@/lib/config/env'
import { json, notFound, serverError, unauthorized } from '@/lib/api/response'
import { actionsRunDeadline, signRunnerToken } from '@/lib/agent/runner/actions-protocol'
import { bearerToken, loadActionsSession } from '@/lib/agent/runner/actions-auth'
import { verifyRunnerOidcToken } from '@/lib/agent/runner/github-oidc'

export const POST: APIRoute = async ({ params, request }) => {
  const e = env as unknown as Env
  const sessionId = params.id!
  if (!e.ROUTINE_RUNNER_SECRET) return unauthorized()
  let check: Awaited<ReturnType<typeof verifyRunnerOidcToken>>
  try {
    check = await verifyRunnerOidcToken(bearerToken(request), sessionId, Date.now())
  } catch (error) {
    console.error('[runner-token] verification failed', error instanceof Error ? error.message : error)
    return serverError('could not verify the GitHub token')
  }
  if (!check.ok) {
    console.warn('[runner-token] rejected', sessionId, check.reason)
    return unauthorized()
  }
  // A closed session still gets a token: the save step reports after a cancel and is told so there.
  const session = await loadActionsSession(e, sessionId)
  if (!session) return notFound('session not found')
  const deadline = actionsRunDeadline(session.created_at)
  if (Date.now() > deadline) return unauthorized()
  return json({ token: await signRunnerToken(e.ROUTINE_RUNNER_SECRET, sessionId, deadline) })
}
