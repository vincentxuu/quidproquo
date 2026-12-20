/**
 * Worker-side lifecycle of routine runs executed on GitHub Actions (ADR 0009): closing a run when
 * the runner reports, and failing runs whose runner died without reporting.
 */
import type { Env } from '../../config/env'
import type { SessionEvent } from '../events'
import { appendSessionEvent } from '../session-log'
import { recordRoutineRunStatus } from '../routine-run'
import { dispatchRoutineNotification } from '../../notification/routine-hook'
import { ACTIONS_RUN_DEADLINE_MS, ACTIONS_RUNNER_PROVIDER, type RunnerFinishStatus } from './actions-protocol'

/**
 * Ends a run once: only a session still pending or running changes, so a late report from the
 * runner cannot overwrite a cancel or the deadline sweep, and vice versa. Returns whether it did.
 */
export async function finishActionsRun(
  env: Env,
  sessionId: string,
  status: RunnerFinishStatus,
  detail?: string,
): Promise<boolean> {
  const now = Date.now()
  const update = await env.DB
    .prepare(`UPDATE agent_sessions SET status = ?, finished_at = ?, updated_at = ? WHERE id = ? AND status IN ('pending', 'running')`)
    .bind(status, now, now, sessionId)
    .run()
  if (!update.meta?.changes) return false

  await recordRoutineRunStatus(env.DB, sessionId, status).catch(() => {})
  const row = await env.DB.prepare('SELECT total_tokens, total_cost_usd FROM agent_sessions WHERE id = ?')
    .bind(sessionId)
    .first<{ total_tokens: number | null; total_cost_usd: number | null }>()
    .catch(() => null)
  const resultEvent: SessionEvent = {
    type: 'result',
    content: status === 'done' ? 'Session complete' : `Session failed: ${detail ?? 'unknown error'}`,
    totalTokens: row?.total_tokens ?? 0,
    totalCostUsd: row?.total_cost_usd ?? 0,
  }
  await appendSessionEvent(env.DB, sessionId, resultEvent, env.SESSION).catch(() => {})
  await dispatchRoutineNotification(env.DB, env, sessionId)
  return true
}

/** Fails Actions runs past their deadline: the job was killed, never started, or lost its network. */
export async function failExpiredActionsRuns(env: Env, now = Date.now()): Promise<string[]> {
  const rows = await env.DB
    .prepare(
      `SELECT id FROM agent_sessions
       WHERE runner_provider = ? AND status IN ('pending', 'running') AND created_at < ?
       ORDER BY created_at ASC LIMIT 20`,
    )
    .bind(ACTIONS_RUNNER_PROVIDER, now - ACTIONS_RUN_DEADLINE_MS)
    .all<{ id: string }>()
  const failed: string[] = []
  for (const { id } of rows.results ?? []) {
    const changed = await finishActionsRun(env, id, 'failed', 'the GitHub Actions runner did not report back before the deadline')
    if (changed) failed.push(id)
  }
  return failed
}
