export const prerender = false

/**
 * 模型能力探測（只限管理員）。一次只探測少數候選，讓單一請求遠低於 Worker 限制；
 * 瀏覽器端的 scripts/model-probe-runner.js 逐一呼叫並收集結果。
 *
 * GET（或 POST 不帶 candidates）：回傳預設候選、排除清單、各類型的測試與缺少的金鑰，不呼叫任何模型。
 * POST { candidates, tests?, repeat? }：跑探測。
 */
import type { APIRoute } from 'astro'
import { env } from 'cloudflare:workers'
import { requireAdmin } from '@/lib/auth/admin'
import { json } from '@/lib/api/response'
import type { Env } from '@/lib/config/env'
import { resolveProviderApiKeys } from '@/lib/retrieval/provider-key-store'
import { defaultCandidates, EXCLUDED_CANDIDATES, fetchOpenRouterFreeTextModels, OPENROUTER_FREE_STATIC } from '@/lib/model-probe/candidates'
import { PROBE_TYPES, TESTS_BY_TYPE, type ProbeCandidate, type ProbeType } from '@/lib/model-probe/types'

const MAX_CANDIDATES_PER_REQUEST = 3
const MAX_REPEAT = 5

function parseCandidate(value: unknown): ProbeCandidate | null {
  if (!value || typeof value !== 'object') return null
  const { type, provider, model } = value as Record<string, unknown>
  if (typeof type !== 'string' || !(PROBE_TYPES as readonly string[]).includes(type)) return null
  if (typeof provider !== 'string' || !/^[a-z0-9-]{1,32}$/.test(provider)) return null
  if (typeof model !== 'string' || model.length === 0 || model.length > 200) return null
  return { type: type as ProbeType, provider, model }
}

async function listing(refreshOpenRouterFree: boolean) {
  const db = (env as unknown as Env).DB
  const apiKeys = await resolveProviderApiKeys(db)
  const { missingKeyFor, probeContext } = await import('@/lib/model-probe/run')
  let openRouterFree: readonly string[] = OPENROUTER_FREE_STATIC
  let openRouterSource = 'static'
  if (refreshOpenRouterFree) {
    try {
      openRouterFree = await fetchOpenRouterFreeTextModels(AbortSignal.timeout(10_000))
      openRouterSource = 'live'
    } catch (error) {
      openRouterSource = `static (refresh failed: ${error instanceof Error ? error.message.slice(0, 120) : 'unknown'})`
    }
  }
  const candidates = defaultCandidates(openRouterFree)
  const ctx = probeContext(apiKeys, 1)
  const missingKeys = Array.from(new Set(candidates.map((c) => missingKeyFor(c, ctx)).filter((m): m is string => m !== null)))
  if (!apiKeys.CLOUDFLARE_API_TOKEN || !apiKeys.CLOUDFLARE_ACCOUNT_ID) missingKeys.push('CLOUDFLARE_API_TOKEN/CLOUDFLARE_ACCOUNT_ID (Workers AI tool_call)')
  return json({ candidates, excluded: EXCLUDED_CANDIDATES, testsByType: TESTS_BY_TYPE, missingKeys, openRouterSource })
}

export const GET: APIRoute = async ({ cookies, request, url }) => {
  const auth = await requireAdmin(cookies, request)
  if (!auth.ok) return auth.response
  return listing(url.searchParams.get('refreshOpenRouterFree') === '1')
}

export const POST: APIRoute = async ({ cookies, request }) => {
  const auth = await requireAdmin(cookies, request)
  if (!auth.ok) return auth.response

  let body: Record<string, unknown>
  try {
    const parsed = await request.json()
    body = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as Record<string, unknown> : {}
  } catch {
    return json({ ok: false, error: 'Invalid JSON' }, 400)
  }

  if (body.candidates === undefined) return listing(body.refreshOpenRouterFree === true)

  if (!Array.isArray(body.candidates) || body.candidates.length === 0 || body.candidates.length > MAX_CANDIDATES_PER_REQUEST) {
    return json({ ok: false, error: `candidates must be an array of 1–${MAX_CANDIDATES_PER_REQUEST} items` }, 400)
  }
  const candidates = body.candidates.map(parseCandidate)
  if (candidates.some((c) => c === null)) return json({ ok: false, error: 'each candidate needs type, provider and model' }, 400)

  const tests = Array.isArray(body.tests) ? body.tests.filter((t): t is string => typeof t === 'string') : undefined
  const repeatRaw = typeof body.repeat === 'number' ? Math.floor(body.repeat) : 3
  const repeat = Math.min(Math.max(repeatRaw, 1), MAX_REPEAT)

  const db = (env as unknown as Env).DB
  const apiKeys = await resolveProviderApiKeys(db)
  const { probeCandidate, probeContext } = await import('@/lib/model-probe/run')
  const ctx = probeContext(apiKeys, repeat)
  const startedAt = new Date().toISOString()
  const results = []
  for (const candidate of candidates as ProbeCandidate[]) {
    results.push(await probeCandidate(candidate, tests, ctx))
  }
  return json({ ok: true, startedAt, results })
}
