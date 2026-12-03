// 後台讀者分析：向 Cloudflare、GA4、PostHog 拉數字，Clarity 只讀每日快照（見 clarity.ts）。
// 每個函式只負責一個工具、回傳已整理好的形狀；快取與合併在 report.ts。
// 不新增依賴：GA4 的 service account JWT 用 WebCrypto（RS256）在 Worker 內簽。

export interface Range {
  days: number
  /** YYYY-MM-DD（UTC），含當天 */
  start: string
  end: string
}

export function makeRange(days: number, now = new Date()): Range {
  const end = now.toISOString().slice(0, 10)
  const startDate = new Date(now.getTime() - (days - 1) * 86_400_000)
  return { days, start: startDate.toISOString().slice(0, 10), end }
}

/** 文章路徑統一成 /posts/x（去掉尾斜線、query、hash），方便跨工具合併。 */
export function normalizePath(input: string): string {
  let p = input.trim()
  try {
    if (/^https?:\/\//i.test(p)) p = new URL(p).pathname
  } catch {
    // 不是合法網址就照原字串處理
  }
  p = p.split(/[?#]/)[0] || '/'
  try {
    p = decodeURIComponent(p)
  } catch {
    // 保留原樣
  }
  if (p.length > 1) p = p.replace(/\/+$/, '')
  return p || '/'
}

export interface Breakdown {
  key: string
  count: number
  visits?: number
}

async function readJson(res: Response, tool: string): Promise<unknown> {
  const text = await res.text()
  if (!res.ok) throw new Error(`${tool} HTTP ${res.status}: ${text.slice(0, 200)}`)
  try {
    return JSON.parse(text)
  } catch {
    throw new Error(`${tool} 回應不是 JSON`)
  }
}

// ---------------------------------------------------------------- Cloudflare

export interface CloudflareData {
  totals: { pageViews: number; visits: number }
  trend: { date: string; pageViews: number; visits: number }[]
  paths: Breakdown[]
  referrers: Breakdown[]
  countries: Breakdown[]
  devices: Breakdown[]
}

type CfGroup = { count: number; sum?: { visits?: number }; dimensions: Record<string, string> }

const CF_QUERY = `query ($accountTag: string!, $siteTag: string!, $start: Date!, $end: Date!) {
  viewer {
    accounts(filter: { accountTag: $accountTag }) {
      trend: rumPageloadEventsAdaptiveGroups(limit: 100, orderBy: [date_ASC], filter: { siteTag: $siteTag, date_geq: $start, date_leq: $end, bot: 0 }) {
        count
        sum { visits }
        dimensions { date }
      }
      paths: rumPageloadEventsAdaptiveGroups(limit: 1000, orderBy: [count_DESC], filter: { siteTag: $siteTag, date_geq: $start, date_leq: $end, bot: 0 }) {
        count
        sum { visits }
        dimensions { requestPath }
      }
      referrers: rumPageloadEventsAdaptiveGroups(limit: 15, orderBy: [count_DESC], filter: { siteTag: $siteTag, date_geq: $start, date_leq: $end, bot: 0 }) {
        count
        sum { visits }
        dimensions { refererHost }
      }
      countries: rumPageloadEventsAdaptiveGroups(limit: 15, orderBy: [count_DESC], filter: { siteTag: $siteTag, date_geq: $start, date_leq: $end, bot: 0 }) {
        count
        sum { visits }
        dimensions { countryName }
      }
      devices: rumPageloadEventsAdaptiveGroups(limit: 10, orderBy: [count_DESC], filter: { siteTag: $siteTag, date_geq: $start, date_leq: $end, bot: 0 }) {
        count
        sum { visits }
        dimensions { deviceType }
      }
    }
  }
}`

export async function fetchCloudflare(
  opts: { accountId: string; siteTag: string; token: string },
  range: Range,
  fetcher: typeof fetch = fetch,
): Promise<CloudflareData> {
  const res = await fetcher('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${opts.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: CF_QUERY,
      variables: { accountTag: opts.accountId, siteTag: opts.siteTag, start: range.start, end: range.end },
    }),
  })
  const body = (await readJson(res, 'Cloudflare')) as {
    data?: { viewer?: { accounts?: Record<string, CfGroup[]>[] } }
    errors?: { message: string }[] | null
  }
  if (body.errors?.length) throw new Error(`Cloudflare GraphQL: ${body.errors.map((e) => e.message).join('; ')}`)
  const acct = body.data?.viewer?.accounts?.[0]
  if (!acct) throw new Error('Cloudflare GraphQL：找不到帳號資料（檢查 ANALYTICS_CF_ACCOUNT_ID 與 token 權限）')

  const groups = (name: string) => acct[name] ?? []
  const breakdown = (name: string, dim: string, emptyLabel: string): Breakdown[] =>
    groups(name).map((g) => ({ key: g.dimensions[dim] || emptyLabel, count: g.count, visits: g.sum?.visits ?? 0 }))

  const trend = groups('trend').map((g) => ({ date: g.dimensions.date, pageViews: g.count, visits: g.sum?.visits ?? 0 }))
  const totals = trend.reduce((acc, t) => ({ pageViews: acc.pageViews + t.pageViews, visits: acc.visits + t.visits }), { pageViews: 0, visits: 0 })

  return {
    totals,
    trend,
    paths: breakdown('paths', 'requestPath', '/').map((b) => ({ ...b, key: normalizePath(b.key) })),
    referrers: breakdown('referrers', 'refererHost', '（直接造訪）'),
    countries: breakdown('countries', 'countryName', '未知'),
    devices: breakdown('devices', 'deviceType', '未知'),
  }
}

// ---------------------------------------------------------------- GA4

interface ServiceAccount {
  client_email: string
  private_key: string
  token_uri?: string
}

function base64url(input: ArrayBuffer | string): string {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : new Uint8Array(input)
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function pemToPkcs8(pem: string): ArrayBuffer {
  const b64 = pem.replace(/-----(BEGIN|END) PRIVATE KEY-----/g, '').replace(/\\n/g, '').replace(/\s+/g, '')
  const bin = atob(b64)
  const buf = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i)
  return buf.buffer
}

export function parseServiceAccount(json: string): ServiceAccount {
  let sa: Partial<ServiceAccount>
  try {
    sa = JSON.parse(json)
  } catch {
    throw new Error('GA_SERVICE_ACCOUNT_JSON 不是合法 JSON')
  }
  if (!sa.client_email || !sa.private_key) throw new Error('GA_SERVICE_ACCOUNT_JSON 缺 client_email 或 private_key')
  return sa as ServiceAccount
}

/** 用 service account 換 OAuth access token（JWT bearer grant）。 */
export async function googleAccessToken(sa: ServiceAccount, fetcher: typeof fetch = fetch, now = Date.now()): Promise<{ token: string; expiresIn: number }> {
  const tokenUri = sa.token_uri || 'https://oauth2.googleapis.com/token'
  const iat = Math.floor(now / 1000)
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claims = base64url(JSON.stringify({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/analytics.readonly',
    aud: tokenUri,
    iat,
    exp: iat + 3600,
  }))
  const key = await crypto.subtle.importKey(
    'pkcs8',
    pemToPkcs8(sa.private_key),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(`${header}.${claims}`))
  const assertion = `${header}.${claims}.${base64url(signature)}`
  const res = await fetcher(tokenUri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }).toString(),
  })
  const body = (await readJson(res, 'Google OAuth')) as { access_token?: string; expires_in?: number }
  if (!body.access_token) throw new Error('Google OAuth 沒有回 access_token')
  return { token: body.access_token, expiresIn: body.expires_in ?? 3600 }
}

export interface GaData {
  totals: { users: number; sessions: number; pageViews: number; engagementRate: number; avgEngagementSeconds: number }
  trend: { date: string; users: number; sessions: number }[]
  pages: { path: string; views: number; avgEngagementSeconds: number }[]
}

type GaRow = { dimensionValues?: { value: string }[]; metricValues?: { value: string }[] }

async function runReport(propertyId: string, token: string, body: unknown, fetcher: typeof fetch): Promise<GaRow[]> {
  const res = await fetcher(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const json = (await readJson(res, 'GA4 Data API')) as { rows?: GaRow[] }
  return json.rows ?? []
}

const num = (v: string | undefined) => {
  const n = Number(v)
  return Number.isFinite(n) ? n : 0
}

export async function fetchGa(
  opts: { propertyId: string; token: string },
  range: Range,
  fetcher: typeof fetch = fetch,
): Promise<GaData> {
  const dateRanges = [{ startDate: range.start, endDate: range.end }]
  const [totalsRows, trendRows, pageRows] = await Promise.all([
    runReport(opts.propertyId, opts.token, {
      dateRanges,
      metrics: [{ name: 'totalUsers' }, { name: 'sessions' }, { name: 'screenPageViews' }, { name: 'engagementRate' }, { name: 'userEngagementDuration' }, { name: 'activeUsers' }],
    }, fetcher),
    runReport(opts.propertyId, opts.token, {
      dateRanges,
      dimensions: [{ name: 'date' }],
      metrics: [{ name: 'totalUsers' }, { name: 'sessions' }],
      orderBys: [{ dimension: { dimensionName: 'date' } }],
      limit: 400,
    }, fetcher),
    runReport(opts.propertyId, opts.token, {
      dateRanges,
      dimensions: [{ name: 'pagePath' }],
      metrics: [{ name: 'screenPageViews' }, { name: 'userEngagementDuration' }, { name: 'activeUsers' }],
      orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
      limit: 1000,
    }, fetcher),
  ])

  const t = totalsRows[0]?.metricValues ?? []
  const activeUsers = num(t[5]?.value)
  return {
    totals: {
      users: num(t[0]?.value),
      sessions: num(t[1]?.value),
      pageViews: num(t[2]?.value),
      engagementRate: num(t[3]?.value),
      avgEngagementSeconds: activeUsers ? num(t[4]?.value) / activeUsers : 0,
    },
    trend: trendRows.map((r) => {
      const d = r.dimensionValues?.[0]?.value ?? ''
      return {
        date: d.length === 8 ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}` : d,
        users: num(r.metricValues?.[0]?.value),
        sessions: num(r.metricValues?.[1]?.value),
      }
    }),
    // 同一路徑可能因尾斜線分成兩列，正規化後合併；平均參與時間＝總參與秒數／活躍使用者（GA 的定義）
    pages: mergePaths(pageRows.map((r) => ({
      path: normalizePath(r.dimensionValues?.[0]?.value ?? '/'),
      views: num(r.metricValues?.[0]?.value),
      engagement: num(r.metricValues?.[1]?.value),
      users: num(r.metricValues?.[2]?.value),
    }))).map((p) => ({ path: p.path, views: p.views, avgEngagementSeconds: p.users ? p.engagement / p.users : 0 })),
  }
}

function mergePaths(rows: { path: string; views: number; engagement: number; users: number }[]) {
  const map = new Map<string, { path: string; views: number; engagement: number; users: number }>()
  for (const r of rows) {
    const cur = map.get(r.path)
    if (cur) {
      cur.views += r.views
      cur.engagement += r.engagement
      cur.users += r.users
    } else {
      map.set(r.path, { ...r })
    }
  }
  return [...map.values()]
}

// ---------------------------------------------------------------- PostHog

export interface PosthogData {
  totals: { pageViews: number; users: number }
  trend: { date: string; pageViews: number }[]
  pages: { path: string; pageViews: number }[]
}

async function hogql(opts: { host: string; projectId: string; key: string }, name: string, query: string, fetcher: typeof fetch): Promise<unknown[][]> {
  const res = await fetcher(`${opts.host}/api/projects/${encodeURIComponent(opts.projectId)}/query/`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${opts.key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: { kind: 'HogQLQuery', query }, name }),
  })
  const body = (await readJson(res, 'PostHog')) as { results?: unknown[][] }
  return body.results ?? []
}

export async function fetchPosthog(
  opts: { host: string; projectId: string; key: string },
  range: Range,
  fetcher: typeof fetch = fetch,
): Promise<PosthogData> {
  // range.days 由 API 白名單限定為 7／30／90，直接內插不會有注入
  const where = `event = '$pageview' AND timestamp >= now() - INTERVAL ${Math.trunc(range.days)} DAY`
  const [totals, trend, pages] = await Promise.all([
    hogql(opts, 'qpq-admin-totals', `SELECT count() AS pageviews, count(DISTINCT person_id) AS users FROM events WHERE ${where} LIMIT 1`, fetcher),
    hogql(opts, 'qpq-admin-trend', `SELECT toString(toDate(timestamp)) AS day, count() AS pageviews FROM events WHERE ${where} GROUP BY day ORDER BY day LIMIT 400`, fetcher),
    hogql(opts, 'qpq-admin-pages', `SELECT properties.$pathname AS path, count() AS pageviews FROM events WHERE ${where} GROUP BY path ORDER BY pageviews DESC LIMIT 1000`, fetcher),
  ])
  const merged = new Map<string, number>()
  for (const row of pages) {
    const path = normalizePath(String(row[0] ?? '/'))
    merged.set(path, (merged.get(path) ?? 0) + Number(row[1] ?? 0))
  }
  return {
    totals: { pageViews: Number(totals[0]?.[0] ?? 0), users: Number(totals[0]?.[1] ?? 0) },
    trend: trend.map((r) => ({ date: String(r[0]), pageViews: Number(r[1] ?? 0) })),
    pages: [...merged].map(([path, pageViews]) => ({ path, pageViews })),
  }
}
