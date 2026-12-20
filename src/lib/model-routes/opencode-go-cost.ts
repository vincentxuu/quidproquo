/**
 * Estimates what a call takes out of the OpenCode Go allowance, from OpenCode's public price list.
 * Peak-hour multipliers and long-context surcharges are not applied, so those calls read low.
 */
import { OPENAI_COMPATIBLE_BASE_URLS } from './providers'

interface GoPrice {
  input: number
  output: number
  cacheRead: number
}

const PRICE_TTL_MS = 60 * 60 * 1000
const GO_PREFIX = 'opencode-go:'
let cached: { at: number; prices: Map<string, GoPrice> } | undefined

async function goPrices(): Promise<Map<string, GoPrice>> {
  if (cached && Date.now() - cached.at < PRICE_TTL_MS) return cached.prices
  const prices = new Map<string, GoPrice>()
  try {
    const url = OPENAI_COMPATIBLE_BASE_URLS['opencode-go'].replace(/\/openai\/v1$/, '/v1/models')
    const res = await fetch(url, { signal: AbortSignal.timeout(5_000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const body = (await res.json()) as { data?: Array<{ id?: string; cost?: { text?: { input?: { price?: number; cache?: { read?: number } }; output?: { price?: number } } } }> }
    for (const { id, cost } of body.data ?? []) {
      const input = cost?.text?.input?.price
      const output = cost?.text?.output?.price
      if (id && typeof input === 'number' && typeof output === 'number') {
        prices.set(id, { input, output, cacheRead: cost?.text?.input?.cache?.read ?? input })
      }
    }
  } catch (error) {
    // A missing price must not fail the model call; the empty list is kept so it is not refetched every turn.
    console.warn('[opencode-go] price list unavailable', error instanceof Error ? error.message : String(error))
  }
  cached = { at: Date.now(), prices }
  return prices
}

export async function estimateGoCost(
  answeredBy: string,
  usage: { inputTokens: number; outputTokens: number; cacheReadTokens?: number },
): Promise<number | undefined> {
  if (!answeredBy.startsWith(GO_PREFIX)) return undefined
  const price = (await goPrices()).get(answeredBy.slice(GO_PREFIX.length))
  if (!price) return undefined
  const cacheRead = Math.min(usage.cacheReadTokens ?? 0, usage.inputTokens)
  return ((usage.inputTokens - cacheRead) * price.input + cacheRead * price.cacheRead + usage.outputTokens * price.output) / 1_000_000
}
