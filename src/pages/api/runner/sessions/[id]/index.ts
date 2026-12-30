export const prerender = false

/**
 * The GitHub Actions routine runner's only way into D1 (ADR 0009).
 * GET hands the runner its session (instruction, model, MCP tool definitions); POST appends
 * transcript rows or finishes the run. Auth is the per-session HMAC token issued by ./token.ts.
 * Not under /api/admin: Cloudflare Access redirects that path to its login page.
 */
import type { APIRoute } from 'astro'
import { env } from 'cloudflare:workers'
import type { Env } from '@/lib/config/env'
import { badRequest, json } from '@/lib/api/response'
import { appendSessionEvent, appendSessionMessage } from '@/lib/agent/session-log'
import { parseRunnerIngest } from '@/lib/agent/runner/actions-protocol'
import { authorizeRunner, sessionNotRunning } from '@/lib/agent/runner/actions-auth'
import { listBrokeredMcpTools } from '@/lib/agent/runner/actions-broker'
import { finishActionsRun } from '@/lib/agent/runner/actions-runs'
import { autoMergeRunBranch, shouldAutoMerge } from '@/lib/agent/runner/actions-merge'

export const GET: APIRoute = async ({ params, request }) => {
  const e = env as unknown as Env
  const sessionId = params.id!
  const auth = await authorizeRunner(e, sessionId, request)
  if (!auth.ok) return auth.response
  const { session } = auth
  if (session.status !== 'pending' && session.status !== 'running') return sessionNotRunning(session)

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

  const mcpToolDefs = await listBrokeredMcpTools(e).catch(() => [])

  return json({
    sessionId,
    routineId: session.routine_id,
    instruction,
    model: session.model,
    repo: session.repo,
    mcpToolDefs,
  })
}

export const POST: APIRoute = async ({ params, request }) => {
  const e = env as unknown as Env
  const sessionId = params.id!
  const auth = await authorizeRunner(e, sessionId, request)
  if (!auth.ok) return auth.response

  const parsed = parseRunnerIngest(await request.json().catch(() => null))
  if (!parsed.ok) return badRequest(parsed.error)
  const ingest = parsed.value

  if (ingest.op === 'finish') {
    let status = ingest.status
    let detail = ingest.error
    // Merge before closing the run, so the notification says whether the work went live.
    if (auth.session.status === 'running' && shouldAutoMerge(e.AGENT_ROUTINE_AUTO_MERGE, auth.session.routine_id, status, ingest.branch, sessionId)) {
      const merge = await autoMergeRunBranch(e, sessionId, ingest.branch!)
      const message = merge.merged ? `Merged ${ingest.branch} into main (${merge.sha.slice(0, 9)})` : `Not merged: ${merge.reason}`
      await appendSessionEvent(e.DB, sessionId, { type: 'system/status', state: merge.merged ? 'finished' : 'error', message }, e.SESSION)
      if (!merge.merged && !merge.reason.includes('already contains')) {
        status = 'failed'
        detail = `the work is saved on ${ingest.branch} but did not go live: ${merge.reason}`
      }
    }
    const changed = await finishActionsRun(e, sessionId, status, detail)
    if (ingest.branch) {
      await e.DB.prepare('UPDATE agent_sessions SET git_ref = ?, updated_at = ? WHERE id = ?')
        .bind(ingest.branch, Date.now(), sessionId)
        .run()
    }
    return json({ ok: true, changed })
  }

  if (auth.session.status !== 'running') return sessionNotRunning(auth.session)
  for (const item of ingest.items) {
    if (item.kind === 'event') await appendSessionEvent(e.DB, sessionId, item.event, e.SESSION)
    else await appendSessionMessage(e.DB, sessionId, item.message)
  }
  return json({ ok: true, appended: ingest.items.length })
}
