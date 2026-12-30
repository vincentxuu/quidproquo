import type { McpToolDefinition, McpToolCallResult } from './types'

const CALL_TIMEOUT_MS = 30_000

// Streamable HTTP servers reject requests that do not accept both formats (406), and some
// edges block requests without a User-Agent.
const BASE_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json',
  Accept: 'application/json, text/event-stream',
  'User-Agent': 'quidproquo-agent-mcp/1.0',
}

export interface McpClientOptions {
  url: string
  headers?: Record<string, string>
}

interface JsonRpcResponse<T> {
  id?: number | string | null
  result?: T
  error?: { message: string }
}

/** A Streamable HTTP reply is either one JSON object or an SSE stream whose events carry JSON-RPC messages. */
async function readJsonRpcResponse<T>(res: Response, id: number): Promise<JsonRpcResponse<T>> {
  const contentType = res.headers.get('content-type') ?? ''
  if (!contentType.includes('text/event-stream')) return await res.json() as JsonRpcResponse<T>

  const text = await res.text()
  let last: JsonRpcResponse<T> | undefined
  for (const event of text.split(/\r?\n\r?\n/)) {
    const data = event
      .split(/\r?\n/)
      .filter((line) => line.startsWith('data:'))
      .map((line) => line.slice(5).trimStart())
      .join('\n')
    if (!data) continue
    let message: JsonRpcResponse<T>
    try {
      message = JSON.parse(data) as JsonRpcResponse<T>
    } catch {
      continue
    }
    if (message.id === id) return message
    if (message.result !== undefined || message.error !== undefined) last = message
  }
  if (last) return last
  throw new Error('MCP response stream carried no JSON-RPC result')
}

export async function listTools(opts: McpClientOptions): Promise<McpToolDefinition[]> {
  const res = await fetch(opts.url, {
    method: 'POST',
    headers: { ...BASE_HEADERS, ...opts.headers },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }),
  })
  if (!res.ok) throw new Error(`MCP tools/list failed: ${res.status}`)
  const body = await readJsonRpcResponse<{ tools?: McpToolDefinition[] }>(res, 1)
  if (body.error) throw new Error(`MCP error: ${body.error.message}`)
  return body.result?.tools ?? []
}

export async function callTool(
  opts: McpClientOptions,
  toolName: string,
  input: Record<string, unknown>,
): Promise<McpToolCallResult> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), CALL_TIMEOUT_MS)

  try {
    const res = await fetch(opts.url, {
      method: 'POST',
      headers: { ...BASE_HEADERS, ...opts.headers },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/call',
        params: { name: toolName, arguments: input },
      }),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`MCP tools/call failed: ${res.status}`)
    const body = await readJsonRpcResponse<McpToolCallResult>(res, 1)
    if (body.error) return { content: body.error.message, isError: true }
    return body.result ?? { content: null }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return { content: `MCP tool call timed out after ${CALL_TIMEOUT_MS}ms`, isError: true }
    }
    return { content: String(err), isError: true }
  } finally {
    clearTimeout(timer)
  }
}
