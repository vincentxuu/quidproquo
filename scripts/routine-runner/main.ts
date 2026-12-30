// Routine runner for GitHub Actions (ADR 0009). Two steps of .github/workflows/routine-run.yml:
//   run   — fetch the session from the Worker, run the agent loop on this VM, stream the transcript
//           back through the ingest API, and write the outcome to $OUTCOME_FILE. The Worker makes
//           the model and MCP calls, so this step holds no model key and no push token.
//   save  — commit and push the workspace to the run's branch, then report the final status.
//           Holds the push token.
// Usage: node --import tsx --import ./scripts/routine-runner/register.mjs scripts/routine-runner/main.ts <run|save>
//
// The repository is public, so job logs are public: print ids and status only, never the
// instruction, model output or tool results.
import { readFile, writeFile } from 'node:fs/promises'
import { runLoop, type LoopMessage, type LoopState } from '../../src/lib/agent/durable-agent'
import type { SessionEvent } from '../../src/lib/agent/events'
import { buildRepoContext } from '../../src/lib/agent/repo-context'
import { planModelRequests, type LangChainToolDef, type ModelFailover } from '../../src/lib/agent/model-request'
import { CLEARED_RESULTS_SYSTEM_NOTE, createHistoryPruner, ROUTINE_HISTORY_LIMITS } from '../../src/lib/agent/context-pruner'
import type { RunnerModelRequest, RunnerModelResponse } from '../../src/lib/agent/runner/actions-broker'
import { runnerAudience } from '../../src/lib/agent/runner/github-oidc'
import {
  agentBranchFor,
  resolvePushTarget,
  type IngestItem,
  type RunnerFinishStatus,
} from '../../src/lib/agent/runner/actions-protocol'
import {
  ACTIONS_RUNNER_SYSTEM_NOTE,
  WORKSPACE_TOOL_DEFS,
  scrubEnv,
} from '../../src/lib/agent/runner/actions-tools'
import { COMPLETION_SYSTEM_NOTE, decideStop, decideVerification } from '../../src/lib/agent/runner/actions-completion'
import { LocalRunnerHandle, runCommand } from './local-runner'

interface Bootstrap {
  sessionId: string
  routineId: string | null
  instruction: string
  model: string | null
  repo: string | null
  mcpToolDefs: LangChainToolDef[]
}

interface Outcome {
  status: RunnerFinishStatus | 'cancelled'
  error?: string
  baseCommit?: string
}

class SessionClosedError extends Error {}

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`${name} is not set`)
  return value
}

function config() {
  return {
    sessionId: requireEnv('SESSION_ID'),
    apiBase: (process.env.ROUTINE_RUNNER_API_BASE || 'https://quidproquo.cc').replace(/\/$/, ''),
    workspace: process.env.ROUTINE_WORKSPACE || '/workspace',
    outcomeFile: requireEnv('OUTCOME_FILE'),
  }
}

type Config = ReturnType<typeof config>

function sessionUrl(cfg: Config): string {
  return `${cfg.apiBase}/api/runner/sessions/${encodeURIComponent(cfg.sessionId)}`
}

/** Asks GitHub for this job's ID token, then swaps it for the session's runner token. */
async function connect(cfg: Config) {
  const idTokenUrl = new URL(requireEnv('ACTIONS_ID_TOKEN_REQUEST_URL'))
  idTokenUrl.searchParams.set('audience', runnerAudience(cfg.sessionId))
  const idTokenRes = await fetch(idTokenUrl, { headers: { Authorization: `Bearer ${requireEnv('ACTIONS_ID_TOKEN_REQUEST_TOKEN')}` } })
  if (!idTokenRes.ok) throw new Error(`GitHub ID token HTTP ${idTokenRes.status}`)
  const idToken = ((await idTokenRes.json()) as { value: string }).value
  const { token } = (await createApi(cfg, idToken).exchange()) as { token: string }
  return createApi(cfg, token)
}

function createApi(cfg: Config, token: string) {
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'quidproquo-routine-runner' }

  async function request(method: 'GET' | 'POST', body?: unknown, path = '', attempts = 4): Promise<unknown> {
    const init: RequestInit = body === undefined ? { method, headers } : { method, headers, body: JSON.stringify(body) }
    let lastError: Error = new Error('ingest API not called')
    for (let attempt = 1; attempt <= attempts; attempt++) {
      let res: Response
      try {
        res = await fetch(`${sessionUrl(cfg)}${path}`, { ...init, redirect: 'error' })
        // Read inside the try: a connection cut halfway through a long model turn is retried too.
        if (res.ok) return await res.json()
      } catch (error) {
        // Network errors are worth retrying.
        lastError = error instanceof Error ? error : new Error(String(error))
        await new Promise((r) => setTimeout(r, 1000 * 2 ** (attempt - 1)))
        continue
      }
      if (res.status === 409) throw new SessionClosedError('session is no longer running (cancelled or closed)')
      const detail = (await res.text().catch(() => '')).slice(0, 200)
      lastError = new Error(`ingest API ${method} HTTP ${res.status} ${detail}`.trim())
      // 4xx other than 429 will not succeed on retry.
      if (res.status < 500 && res.status !== 429) throw lastError
      await new Promise((r) => setTimeout(r, 1000 * 2 ** (attempt - 1)))
    }
    throw lastError
  }

  /** Model and MCP answers carry failures in the body, because their status is sent before the work ends. */
  async function call<T>(path: string, body: unknown): Promise<T> {
    const reply = (await request('POST', body, path)) as { ok: true; value: T } | { ok: false; error: string }
    if (!reply.ok) throw new Error(reply.error)
    return reply.value
  }

  // Writes stay in call order: the loop awaits each one, and D1 assigns seq on arrival.
  return {
    exchange: () => request('POST', {}, '/token'),
    model: (body: RunnerModelRequest) => call<RunnerModelResponse>('/model', body),
    mcp: (tool: string, input: Record<string, unknown>) => call<unknown>('/mcp', { tool, input }),
    bootstrap: () => request('GET') as Promise<Bootstrap>,
    append: (items: IngestItem[]) => request('POST', { op: 'append', items }),
    finish: (status: RunnerFinishStatus, error?: string, branch?: string) => request('POST', { op: 'finish', status, error, branch }),
  }
}

async function git(workspace: string, args: string[], env: Record<string, string> = scrubEnv(process.env)) {
  return runCommand(['git', '-C', workspace, ...args], { cwd: workspace, env, timeoutMs: 5 * 60 * 1000 })
}

async function hasChanges(workspace: string, baseCommit: string | undefined): Promise<boolean> {
  const status = await git(workspace, ['status', '--porcelain'])
  if (status.stdout.trim()) return true
  return (await git(workspace, ['rev-parse', 'HEAD'])).stdout.trim() !== baseCommit
}

/** Runs the pre-commit checks on everything the run changed, committed or not. */
async function verifyChanges(workspace: string, baseCommit: string | undefined, env: Record<string, string>) {
  const mustGit = async (args: string[]) => {
    const result = await git(workspace, args)
    if (result.exitCode !== 0) throw new Error(`git ${args[0]} failed before verify: ${redact(result.stderr)}`)
    return result.stdout.trim()
  }
  await mustGit(['add', '-A'])
  const head = await mustGit(['rev-parse', 'HEAD'])
  // `verify:staged` compares the index with HEAD, so HEAD moves to the base while it runs; files and index stay as they are.
  if (baseCommit && head !== baseCommit) await mustGit(['reset', '--soft', baseCommit])
  try {
    const result = await runCommand(['pnpm', 'verify:staged'], { cwd: workspace, env })
    return { exitCode: result.exitCode, output: `${result.stdout}\n${result.stderr}` }
  } finally {
    if (baseCommit && head !== baseCommit) await mustGit(['reset', '--soft', head])
  }
}

function redact(text: string): string {
  return text.replace(/\/\/[^/@\s]+@/g, '//***@').replace(/(AUTHORIZATION: basic )\S+/gi, '$1***').trim().slice(0, 500)
}

async function run(): Promise<number> {
  const cfg = config()
  const api = await connect(cfg)
  const outcome: Outcome = { status: 'failed', error: 'runner stopped before the loop finished' }

  try {
    const session = await api.bootstrap()
    console.log(`[routine-runner] session ${cfg.sessionId} (routine ${session.routineId ?? '-'}) started`)

    const childEnv = scrubEnv(process.env)
    const runner = new LocalRunnerHandle(cfg.sessionId, cfg.workspace, childEnv)
    const checkout = await git(cfg.workspace, ['checkout', '-b', agentBranchFor(cfg.sessionId)])
    if (checkout.exitCode !== 0) throw new Error(`agent branch failed: ${redact(checkout.stderr)}`)
    outcome.baseCommit = (await git(cfg.workspace, ['rev-parse', 'HEAD'])).stdout.trim()

    const mcpToolNames = new Set(session.mcpToolDefs.map((def) => def.function.name))
    const toolDefs = [...WORKSPACE_TOOL_DEFS, ...session.mcpToolDefs]
    const repoContext = await buildRepoContext(runner, session.repo ?? '')
    const systemTexts = [repoContext, ACTIONS_RUNNER_SYSTEM_NOTE, COMPLETION_SYSTEM_NOTE, CLEARED_RESULTS_SYSTEM_NOTE]
    const requestPlan = planModelRequests(toolDefs, systemTexts)
    // Cleared in batches so the provider's prompt cache keeps matching between turns.
    const pruneHistory = createHistoryPruner<LoopMessage>({
      ...ROUTINE_HISTORY_LIMITS,
      triggerTokens: Math.min(ROUTINE_HISTORY_LIMITS.triggerTokens, requestPlan.historyBudget),
    })
    let failover: ModelFailover = { routeIndex: 0, keyIndex: 0 }

    const emit = (event: SessionEvent) => api.append([{ kind: 'event', event }]).then(() => undefined)
    await emit({
      type: 'system/init',
      sessionId: cfg.sessionId,
      model: session.model ?? 'default',
      mode: 'auto',
      tools: toolDefs.map((d) => d.function.name),
    })

    let nudges = 0
    let failedVerifications = 0
    let incomplete: string | undefined
    const userMsg: LoopMessage = { role: 'user', content: session.instruction }
    const state: LoopState = await runLoop([userMsg], {
      sessionId: cfg.sessionId,
      runner,
      emitSessionEvent: emit,
      modelInvoke: async (msgs) => {
        try {
          const messages = pruneHistory(msgs)
          const reply = await api.model({ messages, toolDefs, systemTexts, failover })
          failover = reply.failover
          return reply.result
        } catch (e) {
          if (e instanceof SessionClosedError) throw e
          throw new Error(`model error: ${e instanceof Error ? e.message : String(e)}`)
        }
      },
      onStop: async ({ content, stopReason }) => {
        const changed = await hasChanges(cfg.workspace, outcome.baseCommit)
        let decision = decideStop({ content, stopReason, nudges, hasChanges: changed })
        if (decision.action === 'done' && changed) {
          const check = await verifyChanges(cfg.workspace, outcome.baseCommit, childEnv)
          console.log(`[routine-runner] verify ${check.exitCode === 0 ? 'passed' : 'failed'}`)
          decision = decideVerification({ ...check, failures: failedVerifications })
          if (decision.action === 'continue') {
            failedVerifications++
            return decision.message
          }
        }
        if (decision.action === 'continue') {
          nudges++
          return decision.message
        }
        if (decision.action === 'fail') incomplete = decision.error
        return undefined
      },
      // The loop runs Bash/Read/Write/Glob/Grep on `runner`; everything else lands here.
      syscall: async (name, input) => {
        const args = (input ?? {}) as Record<string, unknown>
        if (name === 'Edit') {
          return runner.edit(String(args.file_path ?? ''), String(args.old_string ?? ''), String(args.new_string ?? ''), args.replace_all === true)
        }
        if (mcpToolNames.has(name)) return api.mcp(name, args)
        return `tool:${name} is not available on the GitHub Actions runner`
      },
      persistMessage: (m) => api.append([{ kind: 'message', message: { role: m.role, content: m.content, toolCallId: m.toolCallId, toolName: m.toolName } }]).then(() => undefined),
      persistEvent: async () => {},
    })

    if (state.hitMaxTurns) {
      outcome.status = 'failed'
      outcome.error = `Max turns reached (${state.turnCount})`
    } else if (incomplete) {
      outcome.status = 'failed'
      outcome.error = incomplete
    } else {
      outcome.status = 'done'
      delete outcome.error
    }
  } catch (error) {
    if (error instanceof SessionClosedError) {
      outcome.status = 'cancelled'
      outcome.error = error.message
    } else {
      outcome.status = 'failed'
      outcome.error = error instanceof Error ? error.message : String(error)
    }
  }

  await writeFile(cfg.outcomeFile, JSON.stringify(outcome))
  console.log(`[routine-runner] loop ${outcome.status}${outcome.status === 'done' ? '' : ' (details in the session page)'}`)
  return outcome.status === 'failed' ? 1 : 0
}

async function save(): Promise<number> {
  const cfg = config()
  const api = await connect(cfg)
  const outcome: Outcome = await readFile(cfg.outcomeFile, 'utf8')
    .then((raw) => JSON.parse(raw) as Outcome)
    .catch(() => ({ status: 'failed', error: 'the run step stopped before reporting (step timeout or crash)' }))

  let branch: string | undefined
  let saveError: string | undefined
  try {
    branch = await pushWorkspace(cfg, outcome.baseCommit)
  } catch (error) {
    saveError = error instanceof Error ? error.message : String(error)
  }

  const status: RunnerFinishStatus = outcome.status === 'done' && !saveError ? 'done' : 'failed'
  const detail = [outcome.status === 'done' ? undefined : outcome.error, saveError ? `workspace save failed: ${saveError}` : undefined]
    .filter(Boolean)
    .join('; ') || undefined
  try {
    await api.finish(status, detail, branch)
  } catch (error) {
    // A cancelled session answers 409; the deadline sweep closes anything else left open.
    if (!(error instanceof SessionClosedError)) throw error
  }
  console.log(`[routine-runner] finished ${status}${branch ? ` on ${branch}` : ''}`)
  return status === 'done' ? 0 : 1
}

/** Commits leftover changes and pushes; returns the branch pushed, or undefined when there was nothing to push. */
async function pushWorkspace(cfg: Config, baseCommit: string | undefined): Promise<string | undefined> {
  const ghToken = requireEnv('GH_TOKEN')
  const repository = requireEnv('GITHUB_REPOSITORY')
  const status = await git(cfg.workspace, ['status', '--porcelain'])
  if (status.exitCode !== 0) throw new Error(`workspace status failed: ${redact(status.stderr)}`)

  if (status.stdout.trim()) {
    const add = await git(cfg.workspace, ['add', '-A'])
    if (add.exitCode !== 0) throw new Error(`git add failed: ${redact(add.stderr)}`)
    const commit = await git(cfg.workspace, ['commit', '-m', 'auto-save'])
    if (commit.exitCode !== 0) throw new Error(`auto-save commit failed: ${redact(commit.stderr || commit.stdout)}`)
  } else {
    // An untouched checkout has nothing to push; commits the agent made itself still do.
    const head = (await git(cfg.workspace, ['rev-parse', 'HEAD'])).stdout.trim()
    if (!baseCommit || head === baseCommit) return undefined
  }

  const current = (await git(cfg.workspace, ['rev-parse', '--abbrev-ref', 'HEAD'])).stdout.trim()
  const target = resolvePushTarget(current, cfg.sessionId)
  const basic = Buffer.from(`x-access-token:${ghToken}`).toString('base64')
  const push = await git(cfg.workspace, [
    '-c', `http.https://github.com/.extraheader=AUTHORIZATION: basic ${basic}`,
    'push', `https://github.com/${repository}.git`, `HEAD:refs/heads/${target}`,
  ])
  if (push.exitCode !== 0) throw new Error(`push failed: ${redact(push.stderr || push.stdout)}`)
  return target
}

const command = process.argv[2]
const main = command === 'run' ? run : command === 'save' ? save : null
if (!main) {
  console.error('usage: main.ts <run|save>')
  process.exit(2)
}
main().then(
  (code) => process.exit(code),
  (error) => {
    console.error('[routine-runner] fatal:', error instanceof Error ? error.message : String(error))
    process.exit(1)
  },
)
