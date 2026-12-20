/**
 * Model and MCP calls the Worker makes for a routine runner (ADR 0009, broker mode), so no model
 * or search key leaves the Worker. The runner sends the conversation and tool definitions; the
 * model comes from the session and the MCP servers from D1, never from the runner.
 */
import { SystemMessage } from '@langchain/core/messages'
import type { Env } from '../../config/env'
import type { LoopMessage } from '../durable-agent'
import {
  invokeModelWithTools,
  planModelRequests,
  resolveModelConfig,
  toModelMessages,
  withOriginalToolNames,
  type LangChainToolDef,
  type ModelFailover,
  type ModelInvokeResult,
} from '../model-request'
import { resolveProviderKeySets } from '../../retrieval/provider-key-store'
import { discoverTools, getToolPermission, loadServers, mcpServerCredential } from '../../mcp-proxy/registry'
import { callTool } from '../../mcp-proxy/client'
import { estimateGoCost } from '../../model-routes/opencode-go-cost'
import type { ParseResult } from './actions-protocol'
import { mcpToolDefs } from './actions-tools'

export interface RunnerModelRequest {
  messages: LoopMessage[]
  toolDefs: LangChainToolDef[]
  systemTexts: string[]
  failover: ModelFailover
}

export interface RunnerModelResponse {
  result: ModelInvokeResult
  failover: ModelFailover
}

export interface RunnerMcpRequest {
  tool: string
  input: Record<string, unknown>
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isLoopMessage(value: unknown): value is LoopMessage {
  return isRecord(value) && typeof value.content === 'string' && ['user', 'assistant', 'tool_result'].includes(String(value.role))
}

function isToolDef(value: unknown): value is LangChainToolDef {
  return isRecord(value) && value.type === 'function' && isRecord(value.function) && typeof value.function.name === 'string'
}

function isIndex(value: unknown): value is number {
  return Number.isInteger(value) && (value as number) >= 0
}

export function parseRunnerModelRequest(body: unknown): ParseResult<RunnerModelRequest> {
  if (!isRecord(body)) return { ok: false, error: 'body must be an object' }
  const { messages, toolDefs, systemTexts, failover } = body
  if (!Array.isArray(messages) || messages.length === 0 || !messages.every(isLoopMessage)) return { ok: false, error: 'messages must be a non-empty array of loop messages' }
  if (!Array.isArray(toolDefs) || !toolDefs.every(isToolDef)) return { ok: false, error: 'toolDefs must be function tool definitions' }
  if (!Array.isArray(systemTexts) || !systemTexts.every((t) => typeof t === 'string')) return { ok: false, error: 'systemTexts must be strings' }
  if (!isRecord(failover) || !isIndex(failover.routeIndex) || !isIndex(failover.keyIndex)) return { ok: false, error: 'failover needs routeIndex and keyIndex' }
  return { ok: true, value: { messages, toolDefs, systemTexts: systemTexts as string[], failover: { routeIndex: failover.routeIndex, keyIndex: failover.keyIndex } } }
}

export function parseRunnerMcpRequest(body: unknown): ParseResult<RunnerMcpRequest> {
  if (!isRecord(body) || typeof body.tool !== 'string' || !body.tool) return { ok: false, error: 'tool is required' }
  if (!isRecord(body.input)) return { ok: false, error: 'input must be an object' }
  return { ok: true, value: { tool: body.tool, input: body.input } }
}

export async function runBrokeredModel(
  env: Env,
  session: { id: string; model?: string | null },
  request: RunnerModelRequest,
): Promise<RunnerModelResponse> {
  const { apiKeys, keyLists } = await resolveProviderKeySets(env.DB)
  const plan = planModelRequests(request.toolDefs, request.systemTexts)
  const failover = { ...request.failover }
  // One system message: Gemini rejects a second one, which silently took it out of the failover route.
  const system = request.systemTexts.length > 0 ? [new SystemMessage(request.systemTexts.join('\n\n'))] : []
  const messages = [...system, ...toModelMessages(session.id, request.messages, plan)]
  const result = await invokeModelWithTools(resolveModelConfig(session.model ?? undefined), apiKeys, keyLists, messages, plan.wireToolDefs, failover, session.id)
  if (result.usage && result.answeredBy) result.usage.costUsd = await estimateGoCost(result.answeredBy, result.usage)
  const tokens = (result.usage?.inputTokens ?? 0) + (result.usage?.outputTokens ?? 0)
  if (tokens > 0) {
    await env.DB.prepare('UPDATE agent_sessions SET total_tokens = total_tokens + ?, total_cost_usd = total_cost_usd + ? WHERE id = ?')
      .bind(tokens, result.usage?.costUsd ?? 0, session.id)
      .run()
      .catch((error: unknown) => console.warn(`[agent] ${session.id}: token count not saved`, error))
  }
  return { result: withOriginalToolNames(result, plan), failover }
}

async function brokeredMcpTools(env: Env) {
  const [servers, { apiKeys }] = await Promise.all([loadServers(env.DB), resolveProviderKeySets(env.DB)])
  const credentials = apiKeys as Record<string, string>
  const tools = await discoverTools(servers, credentials)
  // Nobody is there to approve a call, so only tools that need no approval are offered.
  for (const [name, entry] of tools) {
    if (getToolPermission(entry.server, entry.tool.name) !== 'always_allow') tools.delete(name)
  }
  return { tools, credentials }
}

/** Tool definitions for the runner's model: names and schemas only, no server URL or credential. */
export async function listBrokeredMcpTools(env: Env): Promise<LangChainToolDef[]> {
  return mcpToolDefs((await brokeredMcpTools(env)).tools)
}

export async function callBrokeredMcpTool(env: Env, request: RunnerMcpRequest): Promise<unknown> {
  const { tools, credentials } = await brokeredMcpTools(env)
  const entry = tools.get(request.tool)
  if (!entry?.server.url) return `tool:${request.tool} is not available`
  const credential = mcpServerCredential(entry.server, credentials)
  const result = await callTool(
    { url: entry.server.url, headers: credential ? { Authorization: `Bearer ${credential}` } : {} },
    entry.tool.name,
    request.input,
  )
  return result.isError ? `mcp error: ${typeof result.content === 'string' ? result.content : JSON.stringify(result.content)}` : result.content
}

const KEEPALIVE_MS = 15_000

/**
 * Answers with JSON once `work` settles, sending whitespace meanwhile: a model turn can take
 * minutes, and an idle connection would be cut first. JSON parsers skip leading whitespace. The
 * status is already sent by then, so a failure travels in the body as `{ ok: false, error }`.
 */
export function keepAliveJson(work: Promise<unknown>, intervalMs = KEEPALIVE_MS): Response {
  const encoder = new TextEncoder()
  let timer: ReturnType<typeof setInterval> | undefined
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      controller.enqueue(encoder.encode(' '))
      timer = setInterval(() => controller.enqueue(encoder.encode(' ')), intervalMs)
      const payload = await work.then(
        (value) => ({ ok: true, value }),
        (error: unknown) => ({ ok: false, error: error instanceof Error ? error.message : String(error) }),
      )
      clearInterval(timer)
      try {
        controller.enqueue(encoder.encode(JSON.stringify(payload)))
        controller.close()
      } catch { /* the runner hung up */ }
    },
    cancel() {
      clearInterval(timer)
    },
  })
  return new Response(body, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })
}
