/**
 * OpenAI 相容 provider 的 API 端點，LangChain（retrieval/model.ts）與 AI SDK
 * （agent-runtime）兩邊共用。Gemini 與 Workers AI 走各自的 client，不在這裡。
 */
export const OPENAI_COMPATIBLE_BASE_URLS = {
  openai: 'https://api.openai.com/v1',
  openrouter: 'https://openrouter.ai/api/v1',
  opencode: 'https://opencode.ai/zen/v1',
  nvidia: 'https://integrate.api.nvidia.com/v1',
  runcrate: 'https://api.runcrate.ai/v1',
  zai: 'https://api.z.ai/api/paas/v4',
  anthropic: 'https://api.anthropic.com/v1',
} as const

export function openAiCompatibleBaseUrl(provider: string): string | undefined {
  return (OPENAI_COMPATIBLE_BASE_URLS as Record<string, string>)[provider]
}

/** Workers AI 的 OpenAI 相容端點（工具呼叫走這裡，需要 API token） */
export function workersAiOpenAiBaseUrl(accountId: string): string {
  return `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/v1`
}
