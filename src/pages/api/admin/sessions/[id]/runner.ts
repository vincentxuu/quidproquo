export const prerender = false

/**
 * The GitHub Actions routine runner's only way into D1 (ADR 0009).
 * GET hands the runner its session (instruction, model, MCP servers); POST appends transcript
 * rows or finishes the run. Auth is the per-session HMAC token from actions-protocol.ts, so the
 * runner never holds a Cloudflare credential.
 */
import type { APIRoute } from 'astro'
import { env } from 'cloudflare:workers'
import type { Env } from '@/lib/config/env'
import { badRequest, json, notFound, unauthorized } from '@/lib/api/response'
import { createSessionManager, type SessionRecord } from '@/lib/agent/session-manager'
import { appendSessionEvent, appendSessionMessage } from '@/lib/agent/session-log'
import {
  ACTIONS_RUNNER_PROVIDER,
  actionsRunDeadline,
  parseRunnerIngest,
  verifyRunnerToken,
} from '@/lib/agent/runner/actions-protocol'
import { finishActionsRun } from '@/lib/agent/runner/actions-runs'
import { loadServers } from '@/lib/mcp-proxy/registry'

type Authorized = { ok: true; session: SessionRecord } | { ok: false; response: Response }

async function authorize(e: Env, sessionId: string, request: Request): Promise<Authorized> {
  const header = request.headers.get('Authorization') ?? ''
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : ''
  if (!token || !e.ROUTINE_RUNNER_SECRET) return { ok: false, response: unauthorized() }
  const check = await verifyRunnerToken(e.ROUTINE_RUNNER_SECRET, sessionId, token, Date.now())
  if (!check.ok) return { ok: false, response: unauthorized() }

  const session = await createSessionManager(e.DB).get(sessionId)
  if (!session || session.runner_provider !== ACTIONS_RUNNER_PROVIDER) return { ok: false, response: notFound('session not found') }
  // Anyone holding the shared secret could mint a token; it still cannot outlive the run's deadline.
  if (check.expiresAt > actionsRunDeadline(session.created_at)) return { ok: false, response: unauthorized() }
  return { ok: true, session }
}

function notRunning(session: SessionRecord): Response {
  // The runner stops its loop on 409: the run was cancelled or already closed.
  return json({ error: 'session_not_running', status: session.status }, 409)
}

export const GET: APIRoute = async ({ params, request }) => {
  const e = env as unknown as Env
  const sessionId = params.id!
  const auth = await authorize(e, sessionId, request)
  if (!auth.ok) return auth.response
  const { session } = auth
  if (session.status !== 'pending' && session.status !== 'running') return notRunning(session)

  if (session.status === 'pending') {
    await e.DB
      .prepare(`UPDATE agent_sessions SET status = 'running', updated_at = ? WHERE id = ? AND status = 'pending'`)
      .bind(Date.now(), sessionId)
      .run()
  }

  const first = await e.DB
    .prepare(`SELECT content_json FROM agent_messages WHERE session_id = ? AND role = 'user' ORDER BY seq ASC LIMIT 1`)
    .bind(sessionId)
    .first<{ content_json: string }>()
  if (!first) return badRequest('session has no instruction')
  let instruction: string
  try {
    const parsed = JSON.parse(first.content_json) as unknown
    instruction = typeof parsed === 'string' ? parsed : JSON.stringify(parsed)
  } catch {
    instruction = first.content_json
  }

  // Server config only: credentials are the runner's own GitHub secrets, looked up by authKey.
  const servers = await loadServers(e.DB).catch(() => [])
  const mcpServers = servers
    .filter((s) => (s.type === 'http' || s.type === 'sse') && s.url)
    .map((s) => ({ id: s.id, name: s.name, type: s.type, url: s.url, tools: s.tools ?? null, authKey: s.env?.authKey ?? null }))

  return json({
    sessionId,
    routineId: session.routine_id,
    instruction,
    model: session.model,
    repo: session.repo,
    mcpServers,
  })
}

export const POST: APIRoute = async ({ params, request }) => {
  const e = env as unknown as Env
  const sessionId = params.id!
  const auth = await authorize(e, sessionId, request)
  if (!auth.ok) return auth.response

  const parsed = parseRunnerIngest(await request.json().catch(() => null))
  if (!parsed.ok) return badRequest(parsed.error)
  const ingest = parsed.value

  if (ingest.op === 'finish') {
    const changed = await finishActionsRun(e, sessionId, ingest.status, ingest.error)
    if (ingest.branch) {
      await e.DB.prepare('UPDATE agent_sessions SET git_ref = ?, updated_at = ? WHERE id = ?')
        .bind(ingest.branch, Date.now(), sessionId)
        .run()
    }
    return json({ ok: true, changed })
  }

  if (auth.session.status !== 'running') return notRunning(auth.session)
  for (const item of ingest.items) {
    if (item.kind === 'event') await appendSessionEvent(e.DB, sessionId, item.event, e.SESSION)
    else await appendSessionMessage(e.DB, sessionId, item.message)
  }
  return json({ ok: true, appended: ingest.items.length })
}
