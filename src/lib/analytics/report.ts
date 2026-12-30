// 後台讀者分析報表：依各工具的設定狀態拉數字（KV 快取 1 小時），再把每篇文章的數字合併成一張表。
// 一個工具失敗不影響其他工具；錯誤訊息只回後台，不含任何 secret。
import { analyticsToolStatus, type AnalyticsVars, type ToolId, type ToolStatus } from './config'
import {
  fetchCloudflare, fetchGa, fetchPosthog, googleAccessToken, makeRange, parseServiceAccount,
  type CloudflareData, type GaData, type PosthogData, type Range,
} from './sources'
import { readClaritySnapshots, summarizeClarity, type ClaritySummary } from './clarity'

export const ALLOWED_DAYS = [7, 30, 90] as const
const CACHE_TTL = 3600
const CACHE_PREFIX = 'analytics:cache:v1:'

export interface ReportEnv {
  RATE?: KVNamespace
  DB?: D1Database
}

export interface Section<T> {
  status: ToolStatus
  state: 'unconfigured' | 'ok' | 'error'
  data?: T
  error?: string
  cachedAt?: string
}

export interface ClarityReport {
  latest?: { date: string; summary: ClaritySummary }
  snapshotDays: number
}

export interface PostRow {
  path: string
  title?: string
  cfViews?: number
  gaViews?: number
  gaAvgEngagementSeconds?: number
  posthogViews?: number
  clarityScrollDepth?: number
}

export interface AnalyticsReport {
  range: Range
  generatedAt: string
  sections: {
    cloudflare: Section<CloudflareData>
    ga: Section<GaData>
    posthog: Section<PosthogData>
    clarity: Section<ClarityReport>
  }
  posts: PostRow[]
}

async function cached<T>(kv: KVNamespace | undefined, key: string, load: () => Promise<T>, ttl = CACHE_TTL): Promise<{ value: T; cachedAt: string }> {
  if (kv) {
    const hit = await kv.get<{ value: T; cachedAt: string }>(CACHE_PREFIX + key, 'json').catch(() => null)
    if (hit) return hit
  }
  const entry = { value: await load(), cachedAt: new Date().toISOString() }
  if (kv) await kv.put(CACHE_PREFIX + key, JSON.stringify(entry), { expirationTtl: ttl }).catch(() => {})
  return entry
}

async function section<T>(status: ToolStatus, kv: KVNamespace | undefined, key: string, load: () => Promise<T>): Promise<Section<T>> {
  if (!status.pullReady) return { status, state: 'unconfigured' }
  try {
    const { value, cachedAt } = await cached(kv, key, load)
    return { status, state: 'ok', data: value, cachedAt }
  } catch (error) {
    return { status, state: 'error', error: error instanceof Error ? error.message : String(error) }
  }
}

function datesBetween(range: Range): string[] {
  const out: string[] = []
  const end = Date.parse(`${range.end}T00:00:00Z`)
  for (let i = range.days - 1; i >= 0; i--) out.push(new Date(end - i * 86_400_000).toISOString().slice(0, 10))
  return out
}

/** D1 posts.slug 是檔案路徑去 .md；網址的 post.id 經 slugify 會去掉「.」並轉小寫，兩邊都做同樣處理再對。 */
const slugKey = (s: string) => s.toLowerCase().replace(/\./g, '')

async function loadTitles(db: D1Database | undefined): Promise<Map<string, string>> {
  const map = new Map<string, string>()
  if (!db) return map
  try {
    const rows = await db.prepare('SELECT slug, title FROM posts LIMIT 10000').all<{ slug: string; title: string }>()
    for (const r of rows.results ?? []) map.set(slugKey(r.slug), r.title)
  } catch {
    // posts 表不存在時只少標題，不影響數字
  }
  return map
}

const isPostPath = (p: string) => /^\/(?:en\/)?posts\/.+/.test(p)

export async function buildAnalyticsReport(bindings: ReportEnv, days: number, fetcher: typeof fetch = fetch): Promise<AnalyticsReport> {
  const env = bindings as unknown as AnalyticsVars
  const range = makeRange(days)
  const status = analyticsToolStatus(env)
  const kv = bindings.RATE
  const key = (tool: ToolId) => `${tool}:${range.start}:${range.end}`

  const [cloudflare, ga, posthog, clarity, titles] = await Promise.all([
    section(status.cloudflare, kv, key('cloudflare'), () => fetchCloudflare({
      accountId: env.ANALYTICS_CF_ACCOUNT_ID!.trim(),
      siteTag: env.ANALYTICS_CF_SITE_TAG!.trim(),
      token: env.CF_ANALYTICS_API_TOKEN!.trim(),
    }, range, fetcher)),
    section(status.ga, kv, key('ga'), async () => {
      const sa = parseServiceAccount(env.GA_SERVICE_ACCOUNT_JSON!)
      // access token 有效 1 小時，存 55 分鐘避免每次報表都重簽
      const { value: token } = await cached(kv, `ga-token:${sa.client_email}`, async () => (await googleAccessToken(sa, fetcher)).token, 55 * 60)
      return fetchGa({ propertyId: env.ANALYTICS_GA_PROPERTY_ID!.trim(), token }, range, fetcher)
    }),
    section(status.posthog, kv, key('posthog'), () => fetchPosthog({
      host: env.ANALYTICS_POSTHOG_API_HOST!.trim().replace(/\/+$/, ''),
      projectId: env.ANALYTICS_POSTHOG_PROJECT_ID!.trim(),
      key: env.POSTHOG_PERSONAL_API_KEY!.trim(),
    }, range, fetcher)),
    clarityReport(status.clarity, kv, range),
    loadTitles(bindings.DB),
  ])

  return {
    range,
    generatedAt: new Date().toISOString(),
    sections: { cloudflare, ga, posthog, clarity: clarity.section },
    posts: mergePosts({ cloudflare: cloudflare.data, ga: ga.data, posthog: posthog.data, clarityScroll: clarity.scrollByPath, titles }),
  }
}

async function clarityReport(status: ToolStatus, kv: KVNamespace | undefined, range: Range): Promise<{ section: Section<ClarityReport>; scrollByPath: Map<string, number> }> {
  const scrollByPath = new Map<string, number>()
  if (!status.pullReady) return { section: { status, state: 'unconfigured' }, scrollByPath }
  if (!kv) return { section: { status, state: 'error', error: '找不到 RATE KV binding' }, scrollByPath }
  try {
    const snapshots = await readClaritySnapshots(kv, datesBetween(range))
    // 每篇的捲動深度＝區間內各日快照的平均（只算有資料的日子）
    const acc = new Map<string, { sum: number; n: number }>()
    for (const s of snapshots) {
      for (const [path, metrics] of Object.entries(s.urls)) {
        const depth = summarizeClarity(metrics).scrollDepth
        if (typeof depth !== 'number') continue
        const cur = acc.get(path) ?? { sum: 0, n: 0 }
        cur.sum += depth
        cur.n += 1
        acc.set(path, cur)
      }
    }
    for (const [path, { sum, n }] of acc) scrollByPath.set(path, sum / n)
    const latest = snapshots.at(-1)
    return {
      section: {
        status,
        state: 'ok',
        data: { snapshotDays: snapshots.length, latest: latest ? { date: latest.date, summary: summarizeClarity(latest.site) } : undefined },
      },
      scrollByPath,
    }
  } catch (error) {
    return { section: { status, state: 'error', error: error instanceof Error ? error.message : String(error) }, scrollByPath }
  }
}

function mergePosts(input: {
  cloudflare?: CloudflareData
  ga?: GaData
  posthog?: PosthogData
  clarityScroll: Map<string, number>
  titles: Map<string, string>
}): PostRow[] {
  const rows = new Map<string, PostRow>()
  const row = (path: string) => {
    let r = rows.get(path)
    if (!r) {
      r = { path }
      rows.set(path, r)
    }
    return r
  }
  for (const p of input.cloudflare?.paths ?? []) if (isPostPath(p.key)) row(p.key).cfViews = (row(p.key).cfViews ?? 0) + p.count
  for (const p of input.ga?.pages ?? []) {
    if (!isPostPath(p.path)) continue
    const r = row(p.path)
    r.gaViews = p.views
    r.gaAvgEngagementSeconds = p.avgEngagementSeconds
  }
  for (const p of input.posthog?.pages ?? []) if (isPostPath(p.path)) row(p.path).posthogViews = p.pageViews
  for (const [path, depth] of input.clarityScroll) if (isPostPath(path)) row(path).clarityScrollDepth = depth

  for (const r of rows.values()) {
    const slug = r.path.replace(/^\/(?:en\/)?posts\//, '')
    r.title = input.titles.get(slugKey(slug))
  }
  return [...rows.values()].sort((a, b) => (b.cfViews ?? b.gaViews ?? b.posthogViews ?? 0) - (a.cfViews ?? a.gaViews ?? a.posthogViews ?? 0))
}
