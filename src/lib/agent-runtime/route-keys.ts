import type { ModelRouteEntry } from '../model-routes/defaults'
import { PROVIDER_KEY_NAMES, providerKeyList, type ProviderApiKeyLists } from '../retrieval/provider-key-store'
import type { RouteKeysFor } from './route'

/**
 * 每個路由項目可用的金鑰（給 callWithRouteFailover 的 `keysFor`）。
 *
 * - 有多把金鑰清單（provider-key-store 的 `#2`…`#10`）就依序輪換；
 * - 沒有清單就用 `apiKeys` 裡該 provider 的那一把；
 * - 都沒有就回 null，該項目被跳過。
 * - Workers AI 不用輪換的金鑰：AI SDK 系走 `AI` binding，LangChain 系走 OpenAI 相容
 *   REST 端點（需要 CLOUDFLARE_API_TOKEN 與 CLOUDFLARE_ACCOUNT_ID），條件不符就跳過。
 */

export type WorkersAiAccess = 'binding' | 'rest'

export interface RouteKeyContext {
  apiKeys: Partial<Record<string, string>>
  keyLists?: ProviderApiKeyLists
  workersAi: WorkersAiAccess
  hasWorkersAiBinding: boolean
}

function singleKey(apiKeys: Partial<Record<string, string>>, provider: string): string | undefined {
  const names = [provider, ...(PROVIDER_KEY_NAMES[provider] ?? [])]
  if (provider === 'gemini' || provider === 'google') names.push('google', 'gemini')
  for (const name of names) {
    const value = apiKeys[name]
    if (value) return value
  }
  return undefined
}

export function routeKeysFor(entry: ModelRouteEntry, ctx: RouteKeyContext): string[] | null {
  if (entry.provider === 'cloudflare') {
    if (ctx.workersAi === 'binding') return ctx.hasWorkersAiBinding ? [] : null
    return ctx.apiKeys.CLOUDFLARE_API_TOKEN && ctx.apiKeys.CLOUDFLARE_ACCOUNT_ID ? [] : null
  }
  const list = ctx.keyLists ? providerKeyList(ctx.keyLists, entry.provider) : []
  if (list.length > 0) return list
  const key = singleKey(ctx.apiKeys, entry.provider)
  return key ? [key] : null
}

export function createRouteKeysFor(ctx: RouteKeyContext): RouteKeysFor {
  return (entry) => routeKeysFor(entry, ctx)
}
