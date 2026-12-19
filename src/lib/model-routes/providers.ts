/**
 * OpenAI 相容 provider 的 API 端點，LangChain（retrieval/model.ts）與 AI SDK
 * （agent-runtime）兩邊共用。Gemini 與 Workers AI 走各自的 client，不在這裡。
 */
export const OPENAI_COMPATIBLE_BASE_URLS = {
  openai: 'https://api.openai.com/v1',
  openrouter: 'https://openrouter.ai/api/v1',
  opencode: 'https://opencode.ai/zen/v1',
  'opencode-go': 'https://opencode.ai/inference/go/openai/v1',
  nvidia: 'https://integrate.api.nvidia.com/v1',
  runcrate: 'https://api.runcrate.ai/v1',
  zai: 'https://api.z.ai/api/paas/v4',
  anthropic: 'https://api.anthropic.com/v1',
} as const

/**
 * OpenCode Go 只接受自報身分的 coding agent 流量：自己的 User-Agent，加上每段對話固定的
 * `x-opencode-session`（https://opencode.ai/docs/go/）。
 */
export function opencodeHeaders(sessionId?: string): Record<string, string> {
  return { 'User-Agent': 'quidproquo-agent/1.0', ...(sessionId ? { 'x-opencode-session': sessionId } : {}) }
}

export function openAiCompatibleBaseUrl(provider: string): string | undefined {
  return (OPENAI_COMPATIBLE_BASE_URLS as Record<string, string>)[provider]
}

/** Workers AI 的 OpenAI 相容端點（工具呼叫走這裡，需要 API token） */
export function workersAiOpenAiBaseUrl(accountId: string): string {
  return `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/v1`
}
