/**
 * Contract between the Worker and the GitHub Actions routine runner (ADR 0009): which runs go to
 * Actions, how the runner proves it belongs to a session, what it may write back, and where its
 * work is pushed. Pure functions only, so the Worker, the runner script and tests share one copy.
 */
import type { SessionEvent } from '../events'
import type { SessionMessageRow } from '../session-log'
import { normalizeGitHubRepoInput } from '../../github/app'
import { AGENT_BRANCH_PREFIX } from '../../github/agent-branch-cleanup'

export const ACTIONS_RUNNER_PROVIDER = 'actions'
/** The workflow checks out its own repository, so only routines working on it can run there. */
export const ROUTINE_RUNNER_REPO = 'vincentxuu/quidproquo'
export const ROUTINE_RUNNER_WORKFLOW = 'routine-run.yml'
export const ROUTINE_RUNNER_REF = 'main'
/**
 * A run that has not reported back this long after its session was created is failed by the cron
 * sweep. Covers queueing plus the workflow's 120-minute job timeout; it is also when the runner's
 * token expires.
 */
export const ACTIONS_RUN_DEADLINE_MS = 135 * 60 * 1000

export function actionsRunDeadline(sessionCreatedAt: number): number {
  return sessionCreatedAt + ACTIONS_RUN_DEADLINE_MS
}

export function isActionsRunnerEnabled(flag: string | undefined): boolean {
  return typeof flag === 'string' && flag.trim().toLowerCase() === 'true'
}

/** Runs go to Actions only when the flag is on and the routine works on this repository. */
export function shouldRunOnActions(flag: string | undefined, repo: string | null | undefined): boolean {
  if (!isActionsRunnerEnabled(flag) || !repo) return false
  return normalizeGitHubRepoInput(repo).toLowerCase() === ROUTINE_RUNNER_REPO
}

// ── Runner token: HMAC(secret, session id + expiry), so it is bound to one session and expires ──

const TOKEN_CONTEXT = 'routine-runner/v1'

async function hmacHex(secret: string, message: string): Promise<string> {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message))
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, '0')).join('')
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

/** `<expiresAt>.<hex hmac>`; the expiry is part of the signed message, so it cannot be extended. */
export async function signRunnerToken(secret: string, sessionId: string, expiresAt: number): Promise<string> {
  if (!secret) throw new Error('runner secret is empty')
  return `${expiresAt}.${await hmacHex(secret, `${TOKEN_CONTEXT}:${sessionId}:${expiresAt}`)}`
}

export type RunnerTokenCheck = { ok: true; expiresAt: number } | { ok: false; reason: 'malformed' | 'expired' | 'bad_signature' }

export async function verifyRunnerToken(
  secret: string,
  sessionId: string,
  token: string,
  now: number,
): Promise<RunnerTokenCheck> {
  const match = /^(\d{1,16})\.([0-9a-f]{64})$/.exec(token)
  if (!secret || !match) return { ok: false, reason: 'malformed' }
  const expiresAt = Number(match[1])
  const expected = await hmacHex(secret, `${TOKEN_CONTEXT}:${sessionId}:${expiresAt}`)
  if (!constantTimeEqual(expected, match[2])) return { ok: false, reason: 'bad_signature' }
  if (now > expiresAt) return { ok: false, reason: 'expired' }
  return { ok: true, expiresAt }
}

// ── Ingest payloads ──

/** Event types a runner may write; approvals and summaries stay with the Worker. */
const INGEST_EVENT_TYPES: ReadonlySet<SessionEvent['type']> = new Set([
  'system/init',
  'system/status',
  'user',
  'assistant',
  'tool_use',
  'result',
  'env_manager_log',
])
const MESSAGE_ROLES: ReadonlySet<SessionMessageRow['role']> = new Set(['user', 'assistant', 'tool_result'])
export const MAX_INGEST_ITEMS = 50

export type IngestItem = { kind: 'event'; event: SessionEvent } | { kind: 'message'; message: SessionMessageRow }

export type RunnerFinishStatus = 'done' | 'failed'

export type RunnerIngest =
  | { op: 'append'; items: IngestItem[] }
  | { op: 'finish'; status: RunnerFinishStatus; error?: string; branch?: string }

export type ParseResult<T> = { ok: true; value: T } | { ok: false; error: string }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function parseItem(raw: unknown, index: number): ParseResult<IngestItem> {
  if (!isRecord(raw)) return { ok: false, error: `items[${index}] is not an object` }
  if (raw.kind === 'event') {
    const event = raw.event
    if (!isRecord(event) || typeof event.type !== 'string' || !INGEST_EVENT_TYPES.has(event.type as SessionEvent['type'])) {
      return { ok: false, error: `items[${index}].event.type is not accepted` }
    }
    return { ok: true, value: { kind: 'event', event: event as unknown as SessionEvent } }
  }
  if (raw.kind === 'message') {
    const m = raw.message
    if (!isRecord(m) || !MESSAGE_ROLES.has(m.role as SessionMessageRow['role']) || typeof m.content !== 'string') {
      return { ok: false, error: `items[${index}].message needs a role and string content` }
    }
    return {
      ok: true,
      value: {
        kind: 'message',
        message: {
          role: m.role as SessionMessageRow['role'],
          content: m.content,
          ...(typeof m.toolCallId === 'string' ? { toolCallId: m.toolCallId } : {}),
          ...(typeof m.toolName === 'string' ? { toolName: m.toolName } : {}),
        },
      },
    }
  }
  return { ok: false, error: `items[${index}].kind must be event or message` }
}

export function parseRunnerIngest(body: unknown): ParseResult<RunnerIngest> {
  if (!isRecord(body)) return { ok: false, error: 'body must be an object' }
  if (body.op === 'append') {
    if (!Array.isArray(body.items) || body.items.length === 0) return { ok: false, error: 'items must be a non-empty array' }
    if (body.items.length > MAX_INGEST_ITEMS) return { ok: false, error: `at most ${MAX_INGEST_ITEMS} items per request` }
    const items: IngestItem[] = []
    for (const [i, raw] of body.items.entries()) {
      const parsed = parseItem(raw, i)
      if (!parsed.ok) return parsed
      items.push(parsed.value)
    }
    return { ok: true, value: { op: 'append', items } }
  }
  if (body.op === 'finish') {
    if (body.status !== 'done' && body.status !== 'failed') return { ok: false, error: 'status must be done or failed' }
    return {
      ok: true,
      value: {
        op: 'finish',
        status: body.status,
        ...(typeof body.error === 'string' && body.error ? { error: body.error.slice(0, 2000) } : {}),
        ...(typeof body.branch === 'string' && body.branch ? { branch: body.branch.slice(0, 200) } : {}),
      },
    }
  }
  return { ok: false, error: 'op must be append or finish' }
}

// ── Saving the run's work ──

export function agentBranchFor(sessionId: string): string {
  return `${AGENT_BRANCH_PREFIX}${sessionId}`
}

/**
 * The branch a run's work is pushed to: the branch checked out when the run ends, as in the
 * sandbox runner, except that the default branch (or a detached HEAD) goes to the run's own
 * `agent/<sessionId>` branch. The runner never pushes main itself; the Worker merges that branch
 * once the run succeeds, when AGENT_ROUTINE_AUTO_MERGE is on (`actions-merge.ts`).
 */
export function resolvePushTarget(currentBranch: string, sessionId: string, defaultBranch = ROUTINE_RUNNER_REF): string {
  const branch = currentBranch.trim()
  if (!branch || branch === 'HEAD' || branch === defaultBranch || branch === 'main' || branch === 'master') {
    return agentBranchFor(sessionId)
  }
  return branch
}

/** A per-routine flag: "true" for every routine, "false" or empty for none, or a comma-separated list of routine ids. */
export function routineFlagEnabled(flag: string | undefined, routineId: string | null | undefined): boolean {
  const value = flag?.trim() ?? ''
  if (value === 'true') return true
  if (!routineId || !value || value === 'false') return false
  return value.split(',').map((id) => id.trim()).includes(routineId)
}
