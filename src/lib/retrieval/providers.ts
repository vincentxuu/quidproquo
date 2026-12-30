export const SUPPORTED_PROVIDERS = [
  'openai',
  'google',
  'anthropic',
  'gemini',
  'cloudflare',
  'nvidia',
  'openrouter',
  'opencode',
  'opencode-go',
  'runcrate',
  'zai',
] as const

export type RagProvider = (typeof SUPPORTED_PROVIDERS)[number]

export function isRagProvider(value: unknown): value is RagProvider {
  return typeof value === 'string' && (SUPPORTED_PROVIDERS as readonly string[]).includes(value)
}
