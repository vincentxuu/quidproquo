// Routine runner for GitHub Actions (ADR 0009). Two steps of .github/workflows/routine-run.yml:
//   run   — fetch the session from the Worker, run the agent loop on this VM, stream the transcript
//           back through the ingest API, and write the outcome to $OUTCOME_FILE. Holds model keys,
//           never a GitHub token.
//   save  — commit and push the workspace to the run's branch, then report the final status.
//           Holds the push token, never model keys.
// Usage: node --import tsx --import ./scripts/routine-runner/register.mjs scripts/routine-runner/main.ts <run|save>
//
// The repository is public, so job logs are public: print ids and status only, never the
// instruction, model output or tool results.
import { readFile, writeFile } from 'node:fs/promises'
import { runLoop, type LoopMessage, type LoopState } from '../../src/lib/agent/durable-agent'
import type { SessionEvent } from '../../src/lib/agent/events'
import { resolveProviderKeySets } from '../../src/lib/retrieval/provider-key-store'
import { discoverTools, mcpServerCredential } from '../../src/lib/mcp-proxy/registry'
import { callTool as mcpCallTool } from '../../src/lib/mcp-proxy/client'
import { buildRepoContext } from '../../src/lib/agent/repo-context'
import {
  invokeModelWithTools,
  planModelRequests,
  resolveModelConfig,
  toModelMessages,
  withOriginalToolNames,
  type ModelFailover,
} from '../../src/lib/agent/model-request'
import { SystemMessage } from '@langchain/core/messages'
import {
  agentBranchFor,
  resolvePushTarget,
  signRunnerToken,
  type IngestItem,
  type RunnerFinishStatus,
} from '../../src/lib/agent/runner/actions-protocol'
import {
  ACTIONS_RUNNER_SYSTEM_NOTE,
  WORKSPACE_TOOL_DEFS,
  mcpToolDefs,
  scrubEnv,
  toMcpServerConfig,
  type RunnerMcpServer,
} from '../../src/lib/agent/runner/actions-tools'
import { LocalRunnerHandle, runCommand } from './local-runner'

interface Bootstrap {
  sessionId: string
  routineId: string | null
  instruction: string
  model: string | null
  repo: string | null
  mcpServers: RunnerMcpServer[]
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
    expiresAt: Number(requireEnv('EXPIRES_AT')),
    secret: requireEnv('ROUTINE_RUNNER_SECRET'),
    apiBase: (process.env.ROUTINE_RUNNER_API_BASE || 'https://quidproquo.cc').replace(/\/$/, ''),
    workspace: process.env.ROUTINE_WORKSPACE || '/workspace',
    outcomeFile: requireEnv('OUTCOME_FILE'),
  }
}

type Config = ReturnType<typeof config>

function createApi(cfg: Config, token: string) {
  const url = `${cfg.apiBase}/api/admin/sessions/${encodeURIComponent(cfg.sessionId)}/runner`
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'quidproquo-routine-runner' }

  async function request(method: 'GET' | 'POST', body?: unknown, attempts = 4): Promise<unknown> {
    const init: RequestInit = body === undefined ? { method, headers } : { method, headers, body: JSON.stringify(body) }
    let lastError: Error = new Error('ingest API not called')
    for (let attempt = 1; attempt <= attempts; attempt++) {
      let res: Response
      try {
        res = await fetch(url, init)
      } catch (error) {
        // Network errors are worth retrying.
        lastError = error instanceof Error ? error : new Error(String(error))
        await new Promise((r) => setTimeout(r, 1000 * 2 ** (attempt - 1)))
        continue
      }
      if (res.status === 409) throw new SessionClosedError('session is no longer running (cancelled or closed)')
      if (res.ok) return await res.json()
      const detail = (await res.text().catch(() => '')).slice(0, 200)
      lastError = new Error(`ingest API ${method} HTTP ${res.status} ${detail}`.trim())
      // 4xx other than 429 will not succeed on retry.
      if (res.status < 500 && res.status !== 429) throw lastError
      await new Promise((r) => setTimeout(r, 1000 * 2 ** (attempt - 1)))
    }
    throw lastError
  }

  // Writes stay in call order: the loop awaits each one, and D1 assigns seq on arrival.
  return {
    bootstrap: () => request('GET') as Promise<Bootstrap>,
    append: (items: IngestItem[]) => request('POST', { op: 'append', items }),
    finish: (status: RunnerFinishStatus, error?: string, branch?: string) => request('POST', { op: 'finish', status, error, branch }),
  }
}

async function git(workspace: string, args: string[], env: Record<string, string> = scrubEnv(process.env)) {
  return runCommand(['git', '-C', workspace, ...args], { cwd: workspace, env, timeoutMs: 5 * 60 * 1000 })
}

function redact(text: string): string {
  return text.replace(/\/\/[^/@\s]+@/g, '//***@').replace(/(AUTHORIZATION: basic )\S+/gi, '$1***').trim().slice(0, 500)
}

async function run(): Promise<number> {
  const cfg = config()
  const token = await signRunnerToken(cfg.secret, cfg.sessionId, cfg.expiresAt)
  const api = createApi(cfg, token)
  const outcome: Outcome = { status: 'failed', error: 'runner stopped before the loop finished' }

  try {
    const session = await api.bootstrap()
    console.log(`[routine-runner] session ${cfg.sessionId} (routine ${session.routineId ?? '-'}) started`)

    const childEnv = scrubEnv(process.env)
    const runner = new LocalRunnerHandle(cfg.sessionId, cfg.workspace, childEnv)
    const checkout = await git(cfg.workspace, ['checkout', '-b', agentBranchFor(cfg.sessionId)])
    if (checkout.exitCode !== 0) throw new Error(`agent branch failed: ${redact(checkout.stderr)}`)
    outcome.baseCommit = (await git(cfg.workspace, ['rev-parse', 'HEAD'])).stdout.trim()

    const { apiKeys, keyLists } = await resolveProviderKeySets(null)
    const credentials = apiKeys as Record<string, string>
    const mcpTools = await discoverTools(session.mcpServers.map(toMcpServerConfig), credentials).catch(() => new Map())
    const toolDefs = [...WORKSPACE_TOOL_DEFS, ...mcpToolDefs(mcpTools)]
    const repoContext = await buildRepoContext(runner, session.repo ?? '')
    const systemTexts = [repoContext, ACTIONS_RUNNER_SYSTEM_NOTE]
    const requestPlan = planModelRequests(toolDefs, systemTexts)
    const modelConfig = resolveModelConfig(session.model ?? undefined)
    const failover: ModelFailover = { routeIndex: 0, keyIndex: 0 }

    const emit = (event: SessionEvent) => api.append([{ kind: 'event', event }]).then(() => undefined)
    await emit({
      type: 'system/init',
      sessionId: cfg.sessionId,
      model: session.model ?? 'default',
      mode: 'auto',
      tools: toolDefs.map((d) => d.function.name),
    })

    const userMsg: LoopMessage = { role: 'user', content: session.instruction }
    const state: LoopState = await runLoop([userMsg], {
      sessionId: cfg.sessionId,
      runner,
      emitSessionEvent: emit,
      modelInvoke: async (msgs) => {
        try {
          const lcMessages = [...systemTexts.map((text) => new SystemMessage(text)), ...toModelMessages(cfg.sessionId, msgs, requestPlan)]
          const result = await invokeModelWithTools(modelConfig, apiKeys, keyLists, lcMessages, requestPlan.wireToolDefs, failover)
          return withOriginalToolNames(result, requestPlan)
        } catch (e) {
          throw new Error(`model error: ${e instanceof Error ? e.message : String(e)}`)
        }
      },
      // The loop runs Bash/Read/Write/Glob/Grep on `runner`; everything else lands here.
      syscall: async (name, input) => {
        const args = (input ?? {}) as Record<string, unknown>
        if (name === 'Edit') {
          return runner.edit(String(args.file_path ?? ''), String(args.old_string ?? ''), String(args.new_string ?? ''), args.replace_all === true)
        }
        const mcpEntry = mcpTools.get(name)
        if (mcpEntry?.server.url) {
          const headers: Record<string, string> = {}
          const cred = mcpServerCredential(mcpEntry.server, credentials)
          if (cred) headers['Authorization'] = `Bearer ${cred}`
          const result = await mcpCallTool({ url: mcpEntry.server.url, headers }, mcpEntry.tool.name, args)
          return result.isError ? `mcp error: ${result.content}` : result.content
        }
        return `tool:${name} is not available on the GitHub Actions runner`
      },
      persistMessage: (m) => api.append([{ kind: 'message', message: { role: m.role, content: m.content, toolCallId: m.toolCallId, toolName: m.toolName } }]).then(() => undefined),
      persistEvent: async () => {},
    })

    if (state.hitMaxTurns) {
      outcome.status = 'failed'
      outcome.error = `Max turns reached (${state.turnCount})`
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
  const token = await signRunnerToken(cfg.secret, cfg.sessionId, cfg.expiresAt)
  const api = createApi(cfg, token)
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
