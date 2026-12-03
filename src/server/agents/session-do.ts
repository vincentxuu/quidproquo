import { DurableObject } from 'cloudflare:workers'
import type { Env } from '../../lib/config/env'
import { runLoop, type LoopMessage, type LoopState } from '../../lib/agent/durable-agent'
import { createKernel } from '../../lib/agent/kernel'
import { createSessionManager } from '../../lib/agent/session-manager'
import type { SessionEvent } from '../../lib/agent/events'
import { fromSessionEvent } from '../../lib/agent/events'
import { AIMessage, HumanMessage, SystemMessage, ToolMessage } from '@langchain/core/messages'
import type { BaseMessageLike } from '@langchain/core/messages'
import { createRawModel, type ProviderApiKeys } from '../../lib/retrieval/model'
import {
  providerKeyList,
  resolveProviderKeySets,
  withProviderKey,
  type ProviderApiKeyLists,
} from '../../lib/retrieval/provider-key-store'
import { callWithRouteFailover } from '../../lib/model-routes/failover'
import { getModelRoute, withPrimaryEntry } from '../../lib/model-routes/defaults'
import { initialState, type RagRuntimeConfig } from '../../lib/retrieval/state'
import { listDefaultSyscalls } from '../../lib/agent/tools/register-defaults'
import { SandboxProvider } from '../../lib/agent/runner/sandbox'
import type { RunnerHandle } from '../../lib/agent/runner/types'
import { resolveCloneUrl } from '../../lib/github/app'
import { loadServers, discoverTools, mcpServerCredential } from '../../lib/mcp-proxy/registry'
import { callTool as mcpCallTool } from '../../lib/mcp-proxy/client'
import type { McpServerConfig, McpToolDefinition } from '../../lib/mcp-proxy/types'
import { dispatchRoutineNotification } from '../../lib/notification/routine-hook'
import { recordRoutineRunStatus } from '../../lib/agent/routine-run'
import { AGENT_DEFAULT_MODEL } from '../../lib/agent/default-model'
import { toGeminiToolDefs } from '../../lib/agent/gemini-tool-schema'
import { createToolNameCodec, type ToolNameCodec } from '../../lib/agent/tool-name-codec'
import { AGENT_INPUT_TOKEN_BUDGET, estimateTextTokens, pruneOldToolResults } from '../../lib/agent/context-pruner'

type StartRunOptions = {
  skill?: string
  mode?: 'auto' | 'default' | 'plan'
  model?: string
  repo?: string
  branch?: string
  runnerProvider?: string
  trigger?: string
}

type ModelProvider = RagRuntimeConfig['defaultProvider']

const DEFAULT_PROVIDER: ModelProvider = AGENT_DEFAULT_MODEL.provider
const DEFAULT_MODEL: string = AGENT_DEFAULT_MODEL.model
const PROVIDER_ALIASES: Record<string, ModelProvider> = {
  'llm.openai': 'openai',
  'llm.anthropic': 'anthropic',
  'llm.gemini': 'gemini',
  'llm.openrouter': 'openrouter',
  openai: 'openai',
  anthropic: 'anthropic',
  google: 'google',
  gemini: 'gemini',
  cloudflare: 'cloudflare',
  openrouter: 'openrouter',
  opencode: 'opencode',
  nvidia: 'nvidia',
  runcrate: 'runcrate',
  zai: 'zai',
}

function defaultModelForProvider(provider: ModelProvider): string {
  const defaults: Partial<Record<ModelProvider, string>> = {
    openai: 'gpt-4.1-mini',
    google: DEFAULT_MODEL,
    gemini: DEFAULT_MODEL,
    openrouter: 'nvidia/nemotron-3-ultra-550b-a55b:free',
    opencode: 'deepseek-v4-flash',
    nvidia: 'nvidia/nemotron-3-ultra-550b-a55b',
    runcrate: 'openai/gpt-oss-120b',
    zai: 'glm-4.5-flash',
    cloudflare: '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
  }
  return defaults[provider] ?? DEFAULT_MODEL
}

function resolveModelConfig(raw: string | undefined): RagRuntimeConfig {
  const base = initialState().config
  if (!raw) {
    return { ...base, defaultProvider: DEFAULT_PROVIDER, defaultModel: DEFAULT_MODEL }
  }

  const trimmed = raw.trim()
  const providerOnly = PROVIDER_ALIASES[trimmed]
  if (providerOnly) {
    return {
      ...base,
      defaultProvider: providerOnly,
      defaultModel: defaultModelForProvider(providerOnly),
    }
  }

  const separator = trimmed.indexOf(':')
  if (separator > 0) {
    const providerRaw = trimmed.slice(0, separator)
    const model = trimmed.slice(separator + 1).trim()
    const provider = PROVIDER_ALIASES[providerRaw]
    if (provider && model) {
      return { ...base, defaultProvider: provider, defaultModel: model }
    }
  }

  return { ...base, defaultProvider: DEFAULT_PROVIDER, defaultModel: trimmed }
}

function stringifyModelContent(content: unknown): string {
  if (typeof content === 'string') return content
  if (Array.isArray(content)) {
    return content.map((part) => {
      if (typeof part === 'string') return part
      // Function calls are returned separately as tool_calls.
      if (part && typeof part === 'object' && ('functionCall' in part || (part as { type?: unknown }).type === 'functionCall')) return ''
      if (part && typeof part === 'object' && 'text' in part) {
        return String((part as { text?: unknown }).text ?? '')
      }
      return JSON.stringify(part)
    }).filter(Boolean).join('\n')
  }
  return content == null ? '' : JSON.stringify(content)
}

function truncateForPrompt(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength)}\n...[truncated]`
}

function shellSingleQuote(value: string): string {
  return `'${value.replace(/'/g, `'\\''`)}'`
}

async function buildRepoContext(runner: RunnerHandle, repo: string, branch?: string): Promise<string> {
  const overviewScript = [
    'cd /workspace',
    'printf "Repository: "',
    'printf "%s\\n" ' + shellSingleQuote(repo),
    branch ? 'printf "Requested branch: "' : '',
    branch ? 'printf "%s\\n" ' + shellSingleQuote(branch) : '',
    'printf "Current branch: "',
    'git rev-parse --abbrev-ref HEAD 2>/dev/null || true',
    'printf "Latest commit: "',
    'git log -1 --oneline 2>/dev/null || true',
    'echo ""',
    'echo "Top-level files:"',
    'find . -maxdepth 2 -type f | sed "s#^./##" | sort | head -120',
  ].filter(Boolean).join('\n')

  const docsScript = [
    'cd /workspace',
    'for file in README.md readme.md README package.json pnpm-workspace.yaml pyproject.toml Cargo.toml go.mod deno.json deno.jsonc wrangler.toml wrangler.jsonc; do',
    '  if [ -f "$file" ]; then',
    '    echo ""',
    '    echo "----- $file -----"',
    '    sed -n "1,120p" "$file"',
    '  fi',
    'done',
  ].join('\n')

  const [overview, docs] = await Promise.all([
    runner.exec(['sh', '-lc', overviewScript]).catch((error) => ({ exitCode: 1, stdout: '', stderr: String(error) })),
    runner.exec(['sh', '-lc', docsScript]).catch((error) => ({ exitCode: 1, stdout: '', stderr: String(error) })),
  ])

  const overviewText = overview.stdout || overview.stderr
  const docsText = docs.stdout || docs.stderr
  return truncateForPrompt([
    'A GitHub repository is already cloned at /workspace for this session.',
    'Use this repository context when answering. If the request needs details not shown here, say which file or command is needed instead of claiming no repository context exists.',
    'You are on this session\'s own branch. Your changes are committed and pushed to the branch checked out when the run ends; switch branches only when the instructions name a branch to push to.',
    '',
    '--- Repository overview ---',
    overviewText,
    '',
    '--- Entry files ---',
    docsText || 'No common entry files found.',
  ].join('\n'), 18_000)
}

function loopMessageToLangChain(m: LoopMessage, wireToolName: (name: string) => string = (name) => name): BaseMessageLike {
  if (m.role === 'user') return new HumanMessage(m.content)
  if (m.role === 'tool_result' && m.toolCallId) return new ToolMessage({ content: m.content, tool_call_id: m.toolCallId })
  if (m.role === 'assistant') {
    if (m.toolCalls?.length) {
      return new AIMessage({
        content: m.content || '',
        tool_calls: m.toolCalls.map((tc) => ({
          id: tc.id,
          name: wireToolName(tc.name),
          args: (typeof tc.input === 'object' && tc.input !== null ? tc.input : {}) as Record<string, unknown>,
        })),
        additional_kwargs: m.providerMetadata ?? {},
      })
    }
    return new AIMessage({ content: m.content, additional_kwargs: m.providerMetadata ?? {} })
  }
  return new SystemMessage(m.content)
}

type LangChainToolDef = { type: 'function'; function: { name: string; description: string; parameters: Record<string, unknown> } }

const SANDBOX_TOOL_DEFS: LangChainToolDef[] = [
  {
    type: 'function',
    function: {
      name: 'Bash',
      description: 'Execute a shell command in the sandbox and return stdout/stderr/exitCode.',
      parameters: {
        type: 'object',
        required: ['command'],
        properties: {
          command: { type: 'string', description: 'The shell command to execute' },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'Read',
      description: 'Read the contents of a file at the given path.',
      parameters: {
        type: 'object',
        required: ['file_path'],
        properties: {
          file_path: { type: 'string', description: 'Absolute path to the file' },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'Write',
      description: 'Write content to a file, creating or overwriting it.',
      parameters: {
        type: 'object',
        required: ['file_path', 'content'],
        properties: {
          file_path: { type: 'string', description: 'Absolute path to the file' },
          content: { type: 'string', description: 'Content to write' },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'Glob',
      description: 'List files matching a glob pattern.',
      parameters: {
        type: 'object',
        required: ['pattern'],
        properties: {
          pattern: { type: 'string', description: 'Glob pattern (e.g. "src/**/*.ts")' },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'Grep',
      description: 'Search for a pattern in files.',
      parameters: {
        type: 'object',
        required: ['pattern'],
        properties: {
          pattern: { type: 'string', description: 'Search pattern (regex)' },
          path: { type: 'string', description: 'Directory or file to search in', default: '.' },
        },
      },
    },
  },
]

type McpToolEntry = { server: McpServerConfig; tool: McpToolDefinition }

interface EnabledComponents {
  skillCatalog: string
  snapshotToolDefs: LangChainToolDef[]
  snapshotToolRoutes: Map<string, { serverUrl: string; toolName: string; serverName: string }>
}

async function loadEnabledComponents(
  db: D1Database,
  subjectId: string,
): Promise<EnabledComponents | null> {
  // Query enablement for this session, falling back to workspace default
  let rows: { component_type: string; component_id: string }[] = []
  try {
    const result = await db.prepare(`
      SELECT component_type, component_id FROM enablement
      WHERE enabled = 1 AND (
        (subject_type = 'session' AND subject_id = ?)
        OR (subject_type = 'workspace' AND subject_id = 'default')
      )
      ORDER BY component_type
    `).bind(subjectId).all<{ component_type: string; component_id: string }>()
    rows = result.results ?? []
  } catch { return null }

  if (rows.length === 0) return null

  const skillIds = rows.filter(r => r.component_type === 'skill').map(r => r.component_id)
  const toolIds = rows.filter(r => r.component_type === 'tool').map(r => r.component_id)

  let skillCatalog = ''
  if (skillIds.length > 0) {
    try {
      const placeholders = skillIds.map(() => '?').join(',')
      const skillRows = await db.prepare(`
        SELECT s.slug, sv.description
        FROM skill s JOIN skill_version sv ON sv.id = s.latest_version_id
        WHERE s.id IN (${placeholders}) AND sv.status = 'published'
      `).bind(...skillIds).all<{ slug: string; description: string }>()
      if (skillRows.results?.length) {
        skillCatalog = 'Available skills (use the skill.read tool to load one by name):\n' +
          skillRows.results.map((r) => `- ${r.slug}: ${r.description}`).join('\n')
      }
    } catch { /* non-fatal */ }
  }

  const snapshotToolDefs: LangChainToolDef[] = []
  const snapshotToolRoutes = new Map<string, { serverUrl: string; toolName: string; serverName: string }>()
  if (toolIds.length > 0) {
    try {
      const placeholders = toolIds.map(() => '?').join(',')
      const toolRows = await db.prepare(`
        SELECT ts.qualified_key, ts.tool_name, ts.description, ts.input_schema, ms.url, ms.name AS server_name
        FROM tool_snapshot ts
        JOIN mcp_server_v2 ms ON ms.id = ts.server_id
        WHERE ms.id IN (${placeholders}) AND ts.removed_at IS NULL AND ms.enabled = 1
      `).bind(...toolIds).all<{
        qualified_key: string; tool_name: string; description: string;
        input_schema: string; url: string | null; server_name: string
      }>()
      for (const row of toolRows.results ?? []) {
        snapshotToolDefs.push({
          type: 'function',
          function: {
            name: row.qualified_key,
            description: row.description,
            parameters: JSON.parse(row.input_schema || '{"type":"object","properties":{}}') as Record<string, unknown>,
          },
        })
        if (row.url) {
          snapshotToolRoutes.set(row.qualified_key, { serverUrl: row.url, toolName: row.tool_name, serverName: row.server_name })
        }
      }
    } catch { /* non-fatal */ }
  }

  return { skillCatalog, snapshotToolDefs, snapshotToolRoutes }
}

function buildToolDefinitions(
  hasSandbox: boolean,
  mcpTools?: Map<string, McpToolEntry>,
  enabledToolDefs?: LangChainToolDef[],
): LangChainToolDef[] {
  const syscallDefs = listDefaultSyscalls().map((syscall) => ({
    type: 'function' as const,
    function: {
      name: syscall.name,
      description: syscall.description,
      parameters: syscall.inputSchema as Record<string, unknown>,
    },
  }))

  const mcpDefs: LangChainToolDef[] = []
  if (mcpTools) {
    for (const [qualifiedName, entry] of mcpTools) {
      mcpDefs.push({
        type: 'function',
        function: {
          name: qualifiedName,
          description: entry.tool.description || `MCP tool from ${entry.server.name}`,
          parameters: (entry.tool.inputSchema as Record<string, unknown>) || { type: 'object', properties: {} },
        },
      })
    }
  }

  return [
    ...syscallDefs,
    ...(hasSandbox ? SANDBOX_TOOL_DEFS : []),
    ...mcpDefs,
    ...(enabledToolDefs ?? []),
  ]
}

type ToolCallResult = { id: string; name: string; input: unknown }

/** What one run sends with every model request: wire-safe tool names and the room left for history. */
interface ModelRequestPlan {
  toolNames: ToolNameCodec
  wireToolDefs: LangChainToolDef[]
  /** AGENT_INPUT_TOKEN_BUDGET minus the system prompts and tool definitions sent every turn. */
  historyBudget: number
}

function planModelRequests(toolDefs: LangChainToolDef[], systemTexts: string[]): ModelRequestPlan {
  const toolNames = createToolNameCodec(toolDefs.map((def) => def.function.name))
  const wireToolDefs = toolDefs.map((def) => ({ ...def, function: { ...def.function, name: toolNames.encode(def.function.name) } }))
  const fixedTokens = estimateTextTokens(systemTexts.join('\n') + JSON.stringify(wireToolDefs))
  return { toolNames, wireToolDefs, historyBudget: Math.max(0, AGENT_INPUT_TOKEN_BUDGET - fixedTokens) }
}

/** History as sent to the model: older tool results cleared to fit the budget, tool names on the wire. */
function toModelMessages(sessionId: string, msgs: LoopMessage[], plan: ModelRequestPlan): BaseMessageLike[] {
  const pruned = pruneOldToolResults(msgs, plan.historyBudget)
  if (pruned.cleared > 0) {
    console.info(`[agent] ${sessionId}: cleared ${pruned.cleared} older tool results, history ~${pruned.estimatedTokens} tokens (budget ${plan.historyBudget})`)
  }
  return pruned.messages.map((m) => loopMessageToLangChain(m, plan.toolNames.encode))
}

function withOriginalToolNames(result: ModelInvokeResult, plan: ModelRequestPlan): ModelInvokeResult {
  if (!result.toolCalls?.length) return result
  return { ...result, toolCalls: result.toolCalls.map((tc) => ({ ...tc, name: plan.toolNames.decode(tc.name) })) }
}

interface ModelInvokeResult {
  content: string
  toolCalls?: ToolCallResult[]
  stopReason: string
  providerMetadata?: Record<string, unknown>
}

interface ModelFailover {
  /** Route that last answered; a run stays on it. */
  routeIndex: number
  /** Key of that route's provider that last answered; the next call starts from it. */
  keyIndex: number
}

async function invokeModelWithTools(
  modelConfig: RagRuntimeConfig,
  apiKeys: ProviderApiKeys,
  keyLists: ProviderApiKeyLists,
  lcMessages: BaseMessageLike[],
  toolDefs: LangChainToolDef[],
  failover: ModelFailover = { routeIndex: 0, keyIndex: 0 },
): Promise<ModelInvokeResult> {
  // The configured model first, then the shared `agent-tools` route (src/lib/model-routes).
  const primary = { provider: modelConfig.defaultProvider, model: modelConfig.defaultModel }
  const routes = withPrimaryEntry(getModelRoute('agent-tools'), primary)
  // A run stays on the provider that last answered: switching back mid-conversation
  // would send one provider's tool calls to another (Gemini rejects unsigned ones).
  const state = { entryIndex: failover.routeIndex, keyIndex: failover.keyIndex }
  const { value } = await callWithRouteFailover({
    entries: routes,
    state,
    keysFor: (route) => providerKeyList(keyLists, route.provider),
    attempt: ({ entry, key }) => invokeRoute(entry, key !== undefined ? withProviderKey(apiKeys, entry.provider, key) : apiKeys, lcMessages, toolDefs),
    onFailure: ({ label, step, error }) => {
      if (step === 'throw') return
      const msg = error instanceof Error ? error.message : String(error)
      console.warn(`[agent] ${label} unavailable, trying ${step === 'next-key' ? 'next key' : 'next provider'}`, msg.slice(0, 200))
    },
  })
  failover.routeIndex = state.entryIndex
  failover.keyIndex = state.keyIndex
  return value
}

async function invokeRoute(
  route: { provider: ModelProvider; model: string },
  apiKeys: ProviderApiKeys,
  lcMessages: BaseMessageLike[],
  toolDefs: LangChainToolDef[],
): Promise<ModelInvokeResult> {
  const rawModel = createRawModel(4096, { route: { ...route, fallback: false }, apiKeys })

  let model = rawModel
  if (toolDefs.length > 0 && typeof rawModel.bindTools === 'function') {
    const isGemini = route.provider === 'google' || route.provider === 'gemini'
    model = rawModel.bindTools(isGemini ? toGeminiToolDefs(toolDefs) : toolDefs) as typeof rawModel
  }

  const response = await model.invoke(lcMessages as Parameters<typeof model.invoke>[0])
  const aiMsg = response as unknown as AIMessage

  const content = stringifyModelContent(aiMsg.content)
  const extra = aiMsg.additional_kwargs
  const providerMetadata = extra && Object.keys(extra).length > 0 ? (extra as Record<string, unknown>) : undefined
  const rawCalls = (aiMsg as unknown as { tool_calls?: Array<{ id?: string; name: string; args: Record<string, unknown> }> }).tool_calls
  if (rawCalls && rawCalls.length > 0) {
    return {
      content,
      toolCalls: rawCalls.map((tc) => ({
        id: tc.id || `call_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        name: tc.name,
        input: tc.args,
      })),
      stopReason: 'tool_use',
      providerMetadata,
    }
  }
  return { content, stopReason: 'stop', providerMetadata }
}

export class AgentSessionDO extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env)
    this.ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(
        'CREATE TABLE IF NOT EXISTS pending (requestId TEXT PRIMARY KEY, payload TEXT)',
      )
    })
  }

  override async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url)
    if (request.headers.get('Upgrade') === 'websocket') {
      const pair = new WebSocketPair()
      const [client, server] = Object.values(pair) as [WebSocket, WebSocket]
      this.ctx.acceptWebSocket(server)
      return new Response(null, { status: 101, webSocket: client })
    }
    if (url.pathname.endsWith('/run') && request.method === 'POST') {
      const body = (await request.json().catch(() => ({}))) as {
        prompt?: string
        skill?: string
        sessionId?: string
        mode?: 'auto' | 'default' | 'plan'
        model?: string
        repo?: string
        branch?: string
        runner_provider?: string
      }
      const sessionId = body.sessionId ?? url.searchParams.get('sessionId') ?? `sess_${Date.now()}`
      const prompt = body.prompt ?? 'hello'
      // The run outlives the request: callers stop waiting after their own waitUntil
      // window (30s), so the DO owns the run and records its failure itself.
      const run = this.startRun(sessionId, prompt, {
        skill: body.skill,
        mode: body.mode,
        model: body.model,
        repo: body.repo,
        branch: body.branch,
        runnerProvider: body.runner_provider,
        trigger: 'manual',
      }).catch(async (error) => {
        const msg = error instanceof Error ? error.message : String(error)
        console.error('[session-do] run failed', sessionId, msg)
        const failedEvent: SessionEvent = { type: 'result', content: `Session failed: ${msg}`, totalTokens: 0, totalCostUsd: 0 }
        await this.persistEventToD1(sessionId, failedEvent).catch(() => {})
        this.broadcast(failedEvent)
        await createSessionManager(this.env.DB).transition(sessionId, 'failed').catch(() => {})
        await recordRoutineRunStatus(this.env.DB, sessionId, 'failed').catch(() => {})
      })
      this.ctx.waitUntil(run)
      return Response.json({ sessionId }, { status: 202 })
    }
    if (url.pathname.endsWith('/approve') && request.method === 'POST') {
      const body = (await request.json().catch(() => ({}))) as { requestId?: string; decision?: string }
      if (body.requestId) {
        this.ctx.storage.sql.exec('DELETE FROM pending WHERE requestId = ?', body.requestId)
        const responseEvent: SessionEvent = {
          type: 'control_response',
          requestId: body.requestId,
          behavior: (body.decision ?? 'allow') as 'allow' | 'deny',
        }
        this.broadcast(responseEvent)
        await this.ctx.storage.setAlarm(Date.now() + 100)
      }
      return Response.json({ ok: true })
    }
    if (url.pathname.endsWith('/resume') && request.method === 'POST') {
      const body = (await request.json().catch(() => ({}))) as {
        sessionId?: string
        message?: string
      }
      const sessionId = body.sessionId ?? url.searchParams.get('sessionId')
      const message = body.message
      if (!sessionId || !message) {
        return Response.json({ error: 'sessionId and message required' }, { status: 400 })
      }
      try {
        await this.resumeRun(sessionId, message)
      } catch (error) {
        // resumeRun marks the session running first; a failure must not leave it there.
        await createSessionManager(this.env.DB).transition(sessionId, 'failed').catch(() => {})
        await recordRoutineRunStatus(this.env.DB, sessionId, 'failed').catch(() => {})
        throw error
      }
      return Response.json({ ok: true, sessionId })
    }
    if (url.pathname.endsWith('/stop') && request.method === 'POST') {
      const sessionId = url.searchParams.get('sessionId')
      if (sessionId) {
        const mgr = createSessionManager(this.env.DB)
        await mgr.stop(sessionId)
        await this.env.SESSION.put(`session:${sessionId}:cancel`, '1', { expirationTtl: 300 })
        this.broadcast({ type: 'result', content: 'Session cancelled', totalTokens: 0, totalCostUsd: 0 } satisfies SessionEvent)
      }
      return Response.json({ ok: true })
    }
    return new Response('AgentSessionDO ok', { status: 200 })
  }

  override async webSocketMessage(_ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    const text = typeof message === 'string' ? message : new TextDecoder().decode(message)
    try {
      const data = JSON.parse(text) as {
        type?: string
        prompt?: string
        skill?: string
        sessionId?: string
        mode?: 'auto' | 'default' | 'plan'
        model?: string
        repo?: string
        branch?: string
        runner_provider?: string
      }
      if (data.type === 'prompt' && data.prompt) {
        const sessionId = data.sessionId ?? `sess_${Date.now()}`
        await this.startRun(sessionId, data.prompt, {
          skill: data.skill,
          mode: data.mode,
          model: data.model,
          repo: data.repo,
          branch: data.branch,
          runnerProvider: data.runner_provider,
          trigger: 'ws',
        })
      } else if (data.type === 'approve' && (data as unknown as { requestId?: string }).requestId) {
        const reqId = (data as unknown as { requestId: string }).requestId
        this.ctx.storage.sql.exec('DELETE FROM pending WHERE requestId = ?', reqId)
        this.broadcast({ type: 'control_response', requestId: reqId, behavior: 'allow' } satisfies SessionEvent)
        await this.ctx.storage.setAlarm(Date.now() + 100)
      }
    } catch {
      // ignore malformed
    }
  }

  override async webSocketClose(_ws: WebSocket): Promise<void> {
    // hibernation keeps state; nothing to do
  }

  override async alarm(): Promise<void> {
    const row = this.ctx.storage.sql.exec<{ payload: string }>('SELECT payload FROM pending LIMIT 1').toArray()[0]
    if (row) {
      this.broadcast({ type: 'tool_progress', toolCallId: '', toolName: 'resume', progress: row.payload } satisfies SessionEvent)
    }
  }

  private broadcast(event: SessionEvent | unknown): void {
    const msg = JSON.stringify(event)
    for (const ws of this.ctx.getWebSockets()) {
      try {
        ws.send(msg)
      } catch {
        // ignore closed
      }
    }
  }

  private async persistEventToD1(sessionId: string, event: SessionEvent): Promise<void> {
    const seqRow = await this.env.DB.prepare('SELECT COALESCE(MAX(seq), -1) + 1 AS n FROM agent_events WHERE session_id = ?')
      .bind(sessionId)
      .first<{ n: number }>()
    const seq = seqRow?.n ?? 0
    const row = fromSessionEvent(sessionId, seq, event)

    const result = await this.env.DB.prepare(
      'INSERT INTO agent_events (session_id, seq, type, payload_json, created_at, event_id) VALUES (?, ?, ?, ?, ?, NULL)',
    )
      .bind(row.session_id, row.seq, row.type, row.payload_json, row.created_at)
      .run()

    const eventId = result.meta?.last_row_id
    if (eventId) {
      await this.env.DB.prepare('UPDATE agent_events SET event_id = ? WHERE session_id = ? AND seq = ?')
        .bind(eventId, sessionId, seq)
        .run()
      await this.env.SESSION.put(`session:${sessionId}:last_event`, String(eventId))
    }
  }

  private async startRun(sessionId: string, prompt: string, options: StartRunOptions = {}): Promise<void> {
    const mgr = createSessionManager(this.env.DB)
    let session = await mgr.get(sessionId)
    if (!session) {
      session = await mgr.create({
        id: sessionId,
        instruction: prompt,
        model: options.model,
        mode: options.mode,
        repo: options.repo,
        runnerProvider: options.runnerProvider,
        trigger: options.trigger ?? 'manual',
      })
    }
    await mgr.transition(session.id, 'running')

    const initEvent: SessionEvent = {
      type: 'system/init',
      sessionId: session.id,
      model: options.model ?? session.model ?? 'default',
      mode: options.mode ?? (session.mode as 'auto' | 'default' | 'plan') ?? 'auto',
      tools: listDefaultSyscalls().map((s) => s.name),
    }
    await this.persistEventToD1(session.id, initEvent)
    this.broadcast(initEvent)

    const userEvent: SessionEvent = { type: 'user', content: prompt }
    await this.persistEventToD1(session.id, userEvent)

    const userMsg: LoopMessage = { role: 'user', content: prompt }
    await this.persistMessage(session.id, userMsg)

    let skillContext = ''
    if (options.skill) {
      const row = await this.env.DB.prepare('SELECT content FROM user_skills WHERE name = ?')
        .bind(options.skill)
        .first<{ content: string }>()
      if (row?.content) skillContext = row.content.slice(0, 8000)
    }

    const kernel = createKernel(this.env)
    const modelConfig = resolveModelConfig(options.model)
    const { apiKeys, keyLists } = await resolveProviderKeySets(this.env.DB)
    const failover: ModelFailover = { routeIndex: 0, keyIndex: 0 }
    let runner: RunnerHandle | undefined
    let saveError: unknown
    let repoContext = ''

    if (options.repo && (options.runnerProvider ?? session.runner_provider) === 'sandbox' && this.env.SANDBOX) {
      const cloneUrl = await resolveCloneUrl(this.env, options.repo)
      const sandbox = new SandboxProvider(this.env.SANDBOX)
      runner = await sandbox.provision(
        { ...session, repo: cloneUrl },
        {
          runnerProvider: 'sandbox',
          networkMode: 'trusted',
        },
        options.branch,
      )
      repoContext = await buildRepoContext(runner, options.repo, options.branch)
    }

    // Dynamic component loading: enablement table → tool_snapshot + skills
    const enabled = await loadEnabledComponents(this.env.DB, session.id)
    let snapshotToolRoutes = new Map<string, { serverUrl: string; toolName: string; serverName: string }>()

    // MCP server discovery (live) — supplements enablement-based snapshots
    let mcpTools = new Map<string, McpToolEntry>()
    try {
      const servers = await loadServers(this.env.DB)
      if (servers.length) {
        mcpTools = await discoverTools(servers, apiKeys as Record<string, string>)
      }
    } catch { /* MCP discovery failure is non-fatal */ }

    const toolDefs = buildToolDefinitions(!!runner, mcpTools, enabled?.snapshotToolDefs)
    if (enabled) snapshotToolRoutes = enabled.snapshotToolRoutes

    // Skill catalog: enablement-derived first, then direct query fallback
    let skillCatalog = enabled?.skillCatalog ?? ''
    if (!skillCatalog) {
      try {
        const rows = await this.env.DB.prepare(`
          SELECT s.slug, sv.description
          FROM skill s JOIN skill_version sv ON sv.id = s.latest_version_id
          WHERE sv.status = 'published' ORDER BY s.slug
        `).all<{ slug: string; description: string }>()
        if (rows.results?.length) {
          skillCatalog = 'Available skills (use the skill.read tool to load one by name):\n' +
            rows.results.map((r) => `- ${r.slug}: ${r.description}`).join('\n')
        }
        if (!skillCatalog) {
          const legacy = await this.env.DB.prepare('SELECT name, description FROM user_skills ORDER BY name').all<{ name: string; description: string }>()
          if (legacy.results?.length) {
            skillCatalog = 'Available skills (use the skill.read tool to load one by name):\n' +
              legacy.results.map((r) => `- ${r.name}: ${r.description}`).join('\n')
          }
        }
      } catch { /* non-fatal */ }
    }

    const systemTexts = [
      ...(skillContext ? [`Skill ${options.skill}:\n${skillContext}`] : []),
      ...(repoContext ? [repoContext] : []),
      ...(skillCatalog ? [skillCatalog] : []),
    ]
    const requestPlan = planModelRequests(toolDefs, systemTexts)

    let loopState: LoopState | undefined
    try {
      loopState = await runLoop(
        [userMsg],
        {
          sessionId: session.id,
          db: this.env.DB,
          kv: this.env.SESSION,
          runner,
          modelInvoke: async (msgs) => {
            try {
              const lcMessages: BaseMessageLike[] = [
                ...systemTexts.map((text) => new SystemMessage(text)),
                ...toModelMessages(session.id, msgs, requestPlan),
              ]
              const result = await invokeModelWithTools(modelConfig, apiKeys, keyLists, lcMessages, requestPlan.wireToolDefs, failover)
              return withOriginalToolNames(result, requestPlan)
            } catch (e) {
              // A model failure ends the run as failed instead of passing for an answer.
              const msg = e instanceof Error ? e.message : String(e)
              throw new Error(`model error: ${msg}`)
            }
          },
          syscall: async (name, input) => {
            // Route enablement-based tool snapshot calls
            const snapshotRoute = snapshotToolRoutes.get(name)
            if (snapshotRoute) {
              const headers: Record<string, string> = {}
              const cred = (apiKeys as Record<string, string>)[snapshotRoute.serverName]
              if (cred) headers['Authorization'] = `Bearer ${cred}`
              const result = await mcpCallTool(
                { url: snapshotRoute.serverUrl, headers },
                snapshotRoute.toolName,
                (input ?? {}) as Record<string, unknown>,
              )
              if (result.isError) return `mcp error: ${result.content}`
              return result.content
            }

            // Route live-discovered MCP tool calls
            const mcpEntry = mcpTools.get(name)
            if (mcpEntry && mcpEntry.server.url) {
              const headers: Record<string, string> = {}
              const cred = mcpServerCredential(mcpEntry.server, apiKeys as Record<string, string>)
              if (cred) headers['Authorization'] = `Bearer ${cred}`
              const result = await mcpCallTool(
                { url: mcpEntry.server.url, headers },
                mcpEntry.tool.name,
                (input ?? {}) as Record<string, unknown>,
              )
              if (result.isError) return `mcp error: ${result.content}`
              return result.content
            }

            try {
              const r = await kernel.tools.syscall(
                { agentId: 'console', runId: session.id } as unknown as never,
                name as never,
                input as never,
              )
              return r
            } catch (e) {
              return `tool:${name} error ${e instanceof Error ? e.message : String(e)}`
            }
          },
          persistMessage: (m) => this.persistMessage(session.id, m),
          persistEvent: (type, payload) => this.persistLegacyEvent(session.id, type, payload),
          broadcast: (e) => this.broadcast(e as SessionEvent),
        },
      )
    } finally {
      // stop() commits and pushes the workspace; its failure means the run's changes were lost.
      if (runner) {
        saveError = await runner.stop().then(() => undefined, (e: unknown) => e)
        if (saveError) console.error('[session-do] workspace save failed', session.id, saveError instanceof Error ? saveError.message : saveError)
      }
    }
    if (saveError) throw saveError

    const finalStatus = loopState?.hitMaxTurns ? 'failed' : 'done'
    await mgr.transition(session.id, finalStatus)
    await recordRoutineRunStatus(this.env.DB, session.id, finalStatus).catch(() => {})
    await dispatchRoutineNotification(this.env.DB, this.env, session.id)

    const resultEvent: SessionEvent = { type: 'result', content: 'Session complete', totalTokens: 0, totalCostUsd: 0 }
    await this.persistEventToD1(session.id, resultEvent)
    this.broadcast(resultEvent)
  }

  private async resumeRun(sessionId: string, message: string): Promise<void> {
    const mgr = createSessionManager(this.env.DB)
    const session = await mgr.get(sessionId)
    if (!session) throw new Error('session not found')

    await mgr.transition(session.id, 'running')

    const historyRows = await this.env.DB.prepare(
      'SELECT role, content_json, tool_call_id, tool_name FROM agent_messages WHERE session_id = ? ORDER BY seq',
    )
      .bind(sessionId)
      .all<{ role: string; content_json: string; tool_call_id: string | null; tool_name: string | null }>()

    const history: LoopMessage[] = (historyRows.results ?? []).map((row) => ({
      role: row.role as 'user' | 'assistant' | 'tool_result',
      content: (() => {
        try {
          const parsed = JSON.parse(row.content_json)
          return typeof parsed === 'string' ? parsed : (parsed.text ?? JSON.stringify(parsed))
        } catch {
          return row.content_json
        }
      })(),
      ...(row.tool_call_id ? { toolCallId: row.tool_call_id } : {}),
      ...(row.tool_name ? { toolName: row.tool_name } : {}),
    }))

    const userMsg: LoopMessage = { role: 'user', content: message }
    await this.persistMessage(sessionId, userMsg)
    history.push(userMsg)

    const userEvent: SessionEvent = { type: 'user', content: message }
    await this.persistEventToD1(sessionId, userEvent)
    this.broadcast(userEvent)

    const kernel = createKernel(this.env)
    const modelConfig = resolveModelConfig(session.model ?? undefined)
    const { apiKeys, keyLists } = await resolveProviderKeySets(this.env.DB)

    const enabled = await loadEnabledComponents(this.env.DB, sessionId)
    let snapshotToolRoutes = new Map<string, { serverUrl: string; toolName: string; serverName: string }>()

    let mcpTools = new Map<string, McpToolEntry>()
    try {
      const servers = await loadServers(this.env.DB)
      if (servers.length) {
        mcpTools = await discoverTools(servers, apiKeys as Record<string, string>)
      }
    } catch { /* non-fatal */ }

    const toolDefs = buildToolDefinitions(false, mcpTools, enabled?.snapshotToolDefs)
    if (enabled) snapshotToolRoutes = enabled.snapshotToolRoutes
    const failover: ModelFailover = { routeIndex: 0, keyIndex: 0 }
    const requestPlan = planModelRequests(toolDefs, [])

    let loopState: LoopState | undefined
    try {
      loopState = await runLoop(
        history,
        {
          sessionId,
          db: this.env.DB,
          kv: this.env.SESSION,
          modelInvoke: async (msgs) => {
            try {
              const lcMessages = toModelMessages(sessionId, msgs, requestPlan)
              const result = await invokeModelWithTools(modelConfig, apiKeys, keyLists, lcMessages, requestPlan.wireToolDefs, failover)
              return withOriginalToolNames(result, requestPlan)
            } catch (e) {
              const msg = e instanceof Error ? e.message : String(e)
              throw new Error(`model error: ${msg}`)
            }
          },
          syscall: async (name, input) => {
            const snapshotRoute = snapshotToolRoutes.get(name)
            if (snapshotRoute) {
              const headers: Record<string, string> = {}
              const cred = (apiKeys as Record<string, string>)[snapshotRoute.serverName]
              if (cred) headers['Authorization'] = `Bearer ${cred}`
              const result = await mcpCallTool(
                { url: snapshotRoute.serverUrl, headers },
                snapshotRoute.toolName,
                (input ?? {}) as Record<string, unknown>,
              )
              if (result.isError) return `mcp error: ${result.content}`
              return result.content
            }

            const mcpEntry = mcpTools.get(name)
            if (mcpEntry && mcpEntry.server.url) {
              const headers: Record<string, string> = {}
              const cred = mcpServerCredential(mcpEntry.server, apiKeys as Record<string, string>)
              if (cred) headers['Authorization'] = `Bearer ${cred}`
              const result = await mcpCallTool(
                { url: mcpEntry.server.url, headers },
                mcpEntry.tool.name,
                (input ?? {}) as Record<string, unknown>,
              )
              if (result.isError) return `mcp error: ${result.content}`
              return result.content
            }

            try {
              return await kernel.tools.syscall(
                { agentId: 'console', runId: sessionId } as unknown as never,
                name as never,
                input as never,
              )
            } catch (e) {
              return `tool:${name} error ${e instanceof Error ? e.message : String(e)}`
            }
          },
          persistMessage: (m) => this.persistMessage(sessionId, m),
          persistEvent: (type, payload) => this.persistLegacyEvent(sessionId, type, payload),
          broadcast: (e) => this.broadcast(e as SessionEvent),
        },
      )
    } catch {
      // runLoop error handled by transition below
    }

    const finalStatus = loopState?.hitMaxTurns ? 'failed' : 'done'
    await mgr.transition(session.id, finalStatus)
    await recordRoutineRunStatus(this.env.DB, session.id, finalStatus).catch(() => {})
    await dispatchRoutineNotification(this.env.DB, this.env, session.id)

    const resultEvent: SessionEvent = { type: 'result', content: 'Session complete', totalTokens: 0, totalCostUsd: 0 }
    await this.persistEventToD1(sessionId, resultEvent)
    this.broadcast(resultEvent)
  }

  private async persistMessage(sessionId: string, msg: LoopMessage): Promise<void> {
    const seqRow = await this.env.DB.prepare('SELECT COALESCE(MAX(seq), -1) + 1 AS n FROM agent_messages WHERE session_id = ?')
      .bind(sessionId)
      .first<{ n: number }>()
    const seq = seqRow?.n ?? 0
    await this.env.DB.prepare(
      'INSERT INTO agent_messages (session_id, seq, role, content_json, tool_call_id, tool_name, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    )
      .bind(sessionId, seq, msg.role, JSON.stringify(msg.content), msg.toolCallId ?? null, msg.toolName ?? null, Date.now())
      .run()
  }

  private async persistLegacyEvent(sessionId: string, type: string, payload: unknown): Promise<void> {
    const seqRow = await this.env.DB.prepare('SELECT COALESCE(MAX(seq), -1) + 1 AS n FROM agent_events WHERE session_id = ?')
      .bind(sessionId)
      .first<{ n: number }>()
    const seq = seqRow?.n ?? 0
    await this.env.DB.prepare(
      'INSERT INTO agent_events (session_id, seq, type, payload_json, created_at) VALUES (?, ?, ?, ?, ?)',
    )
      .bind(sessionId, seq, type, JSON.stringify(payload), Date.now())
      .run()
  }
}
