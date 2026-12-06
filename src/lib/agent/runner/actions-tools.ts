/**
 * Tools the GitHub Actions runner gives the model (ADR 0009). The job runs on a full VM with the
 * repository checked out and dependencies installed, so file and shell tools run for real;
 * site syscalls that need Worker bindings are not offered there.
 */
import type { LangChainToolDef } from '../model-request'
import type { McpServerConfig, McpToolDefinition } from '../../mcp-proxy/types'
import { UNIQUE_PROVIDER_KEYS } from '../../retrieval/provider-key-store'

function tool(name: string, description: string, required: string[], properties: Record<string, unknown>): LangChainToolDef {
  return { type: 'function', function: { name, description, parameters: { type: 'object', required, properties } } }
}

export const WORKSPACE_TOOL_DEFS: LangChainToolDef[] = [
  tool('Bash', 'Run a shell command (bash) in /workspace and return stdout, stderr and exitCode. Node, pnpm and the repo dependencies are installed.', ['command'], {
    command: { type: 'string', description: 'The shell command to execute' },
  }),
  tool('Read', 'Read a text file. Relative paths are resolved against /workspace.', ['file_path'], {
    file_path: { type: 'string', description: 'Path to the file' },
  }),
  tool('Write', 'Write content to a file, creating parent directories and overwriting an existing file.', ['file_path', 'content'], {
    file_path: { type: 'string', description: 'Path to the file' },
    content: { type: 'string', description: 'Content to write' },
  }),
  tool('Edit', 'Replace an exact string in a file. old_string must occur exactly once unless replace_all is true.', ['file_path', 'old_string', 'new_string'], {
    file_path: { type: 'string', description: 'Path to the file' },
    old_string: { type: 'string', description: 'Exact text to replace' },
    new_string: { type: 'string', description: 'Replacement text' },
    replace_all: { type: 'boolean', description: 'Replace every occurrence' },
  }),
  tool('Glob', 'List files matching a glob pattern, relative to /workspace (e.g. "src/**/*.ts").', ['pattern'], {
    pattern: { type: 'string', description: 'Glob pattern' },
  }),
  tool('Grep', 'Search file contents with an extended regular expression; returns file, line and text.', ['pattern'], {
    pattern: { type: 'string', description: 'Search pattern (extended regex)' },
    path: { type: 'string', description: 'Directory or file to search in', default: '.' },
  }),
]

/** Explains to the model where it runs; sent with the repository overview. */
export const ACTIONS_RUNNER_SYSTEM_NOTE = [
  'This run executes on a GitHub Actions runner (ubuntu-latest) with the repository checked out at /workspace and `pnpm install` already done.',
  'You have no git push credentials: commit if you like, and the runner pushes the checked-out branch when you finish (the default branch is never pushed; that work goes to agent/<session id>).',
  'Site tools that need the Cloudflare Worker (search.posts, skill.read, model.invoke and similar) are not available here: read the repository files directly instead, for example .agents/skills/<name>/SKILL.md or src/content/posts/.',
].join('\n')

export type EditResult = { ok: true; content: string; replaced: number } | { ok: false; error: string }

export function applyEdit(content: string, oldString: string, newString: string, replaceAll = false): EditResult {
  if (!oldString) return { ok: false, error: 'old_string is empty' }
  if (oldString === newString) return { ok: false, error: 'old_string and new_string are the same' }
  const count = content.split(oldString).length - 1
  if (count === 0) return { ok: false, error: 'old_string not found in file' }
  if (count > 1 && !replaceAll) return { ok: false, error: `old_string occurs ${count} times; add context or set replace_all` }
  return { ok: true, content: content.split(oldString).join(newString), replaced: replaceAll ? count : 1 }
}

/** Secret names the runner itself needs, beyond the provider keys. */
const RUNNER_OWN_SECRETS = ['ROUTINE_RUNNER_SECRET', 'GITHUB_TOKEN', 'GH_TOKEN', 'ACTIONS_RUNTIME_TOKEN', 'ACTIONS_ID_TOKEN_REQUEST_TOKEN']

/**
 * The environment for the model's shell commands: the job's environment without any credential,
 * so a command cannot echo a key into the transcript. This does not isolate the process: see ADR 0009.
 */
export function scrubEnv(env: Record<string, string | undefined>, extraNames: readonly string[] = []): Record<string, string> {
  const blocked = new Set([...UNIQUE_PROVIDER_KEYS, 'OPENCODE_ZEN_API_KEY', ...RUNNER_OWN_SECRETS, ...extraNames])
  const out: Record<string, string> = {}
  for (const [name, value] of Object.entries(env)) {
    if (value === undefined || blocked.has(name)) continue
    if (/(?:_API_KEY|_AUTH_TOKEN|_SECRET|_PASSWORD)$/.test(name)) continue
    out[name] = value
  }
  return out
}

/** Tool definitions for live-discovered MCP tools, named `mcp__<server>__<tool>` as on the Worker. */
export function mcpToolDefs(mcpTools: Map<string, { server: McpServerConfig; tool: McpToolDefinition }>): LangChainToolDef[] {
  return [...mcpTools].map(([qualifiedName, entry]) => ({
    type: 'function' as const,
    function: {
      name: qualifiedName,
      description: entry.tool.description || `MCP tool from ${entry.server.name}`,
      parameters: (entry.tool.inputSchema as Record<string, unknown>) || { type: 'object', properties: {} },
    },
  }))
}

/** MCP server config as the bootstrap API returns it: no credentials, only the secret's name. */
export interface RunnerMcpServer {
  id: string
  name: string
  type: 'http' | 'sse'
  url: string
  tools: string[] | null
  authKey: string | null
}

export function toMcpServerConfig(server: RunnerMcpServer): McpServerConfig {
  return {
    id: server.id,
    name: server.name,
    type: server.type,
    url: server.url,
    command: null,
    env: server.authKey ? { authKey: server.authKey } : {},
    tools: server.tools,
    toolPermissions: {},
    enabled: true,
  }
}
