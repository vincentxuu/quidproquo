import type { RagProvider } from '../retrieval/providers'

/**
 * 全站共用的具名模型路由（ADR 0007）。呼叫端只用路由名稱，備援順序集中在這裡。
 * 純資料，不 import 任何 provider 套件。
 */

export interface ModelRouteEntry {
  provider: RagProvider
  model: string
}

export const MODEL_ROUTE_NAMES = ['agent-tools'] as const
export type ModelRouteName = (typeof MODEL_ROUTE_NAMES)[number]

// Backups for when the configured model is unavailable (rate limited, overloaded, out of
// credit). Each provider's client already retries with backoff before giving up.
// Grouped by model: the same model on another provider comes before a different model, so a
// provider outage or quota does not also change how the run behaves. Only Google serves
// Gemini free, so it comes first.
// All routes have free tiers with tool calling; the others were tested on 2026-11-27.
const AGENT_TOOLS_ROUTE: readonly ModelRouteEntry[] = [
  // Gemini 4's high-volume model; Carbon and Neon have no free tier. Added 2026-12-20 at the owner's request, replacing the flash models.
  { provider: 'gemini', model: 'gemini-helium' },
  { provider: 'nvidia', model: 'nvidia/nemotron-3-ultra-550b-a55b' },
  { provider: 'openrouter', model: 'nvidia/nemotron-3-ultra-550b-a55b:free' },
  { provider: 'nvidia', model: 'nvidia/nemotron-3.5-super-vl-120b-a12b' },
  { provider: 'openrouter', model: 'nvidia/nemotron-3.5-super-vl:free' },
  { provider: 'nvidia', model: 'nvidia/nemotron-3.5-lightning-30b-a3b' },
  { provider: 'openrouter', model: 'nvidia/nemotron-3.5-lightning:free' },
  // One route each for providers whose free allowance is account-wide (Runcrate, Workers AI):
  // when it runs out, every model of that provider fails the same way.
  { provider: 'runcrate', model: 'openai/gpt-oss-120b' },
  // Workers AI: tool calls via its OpenAI-compatible endpoint.
  { provider: 'cloudflare', model: '@cf/meta/llama-4-scout-17b-16e-instruct' },
  // Z.ai: only glm-4.5-flash answers reliably on the free tier; glm-4.7-flash is usually overloaded.
  { provider: 'zai', model: 'glm-4.5-flash' },
]

export const MODEL_ROUTES: Readonly<Record<ModelRouteName, readonly ModelRouteEntry[]>> = {
  /** 需要工具呼叫：routine／後台 agent、Ask AI agent 引擎 */
  'agent-tools': AGENT_TOOLS_ROUTE,
}

export function getModelRoute(name: ModelRouteName): ModelRouteEntry[] {
  return MODEL_ROUTES[name].map((entry) => ({ ...entry }))
}

/**
 * 呼叫端指定的模型（routine 的 `model` 參數、後台 `rag_stage_overrides`）排第一，
 * 其後接路由，去掉與它相同的項目。
 */
export function withPrimaryEntry(route: readonly ModelRouteEntry[], primary?: ModelRouteEntry | null): ModelRouteEntry[] {
  if (!primary) return route.map((entry) => ({ ...entry }))
  return [{ ...primary }, ...route.filter((r) => r.provider !== primary.provider || r.model !== primary.model).map((entry) => ({ ...entry }))]
}
