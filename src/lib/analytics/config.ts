// 讀者分析的設定解析：四個工具各自一個 flag，前台腳本與後台拉數字分開判斷。
// 前台：flag 為 "true" 且公開 ID 非空才輸出該工具的腳本（ID 是公開值，放 wrangler.jsonc vars）。
// 後台：除了公開 ID，還要對應的 secret 存在才拉數字；缺什麼就回報什麼，頁面顯示「未設定」。
// 設定步驟見 docs/product/analytics/analytics-setup.md。

export type AnalyticsVars = Partial<Record<string, string | undefined>>

const on = (v: string | undefined) => v === 'true'
const has = (v: string | undefined) => typeof v === 'string' && v.trim() !== ''
const trimSlash = (v: string) => v.trim().replace(/\/+$/, '')

export interface ClientAnalyticsConfig {
  ga?: { measurementId: string }
  clarity?: { projectId: string }
  posthog?: { key: string; host: string; recording: boolean }
}

/** 前台要載入哪些工具。全部關閉時回空物件，頁面不輸出任何腳本。 */
export function clientAnalyticsConfig(vars: AnalyticsVars): ClientAnalyticsConfig {
  const out: ClientAnalyticsConfig = {}
  if (on(vars.ANALYTICS_GA_ENABLED) && has(vars.ANALYTICS_GA_MEASUREMENT_ID)) {
    out.ga = { measurementId: vars.ANALYTICS_GA_MEASUREMENT_ID!.trim() }
  }
  if (on(vars.ANALYTICS_CLARITY_ENABLED) && has(vars.ANALYTICS_CLARITY_PROJECT_ID)) {
    out.clarity = { projectId: vars.ANALYTICS_CLARITY_PROJECT_ID!.trim() }
  }
  if (on(vars.ANALYTICS_POSTHOG_ENABLED) && has(vars.ANALYTICS_POSTHOG_PROJECT_KEY) && has(vars.ANALYTICS_POSTHOG_INGEST_HOST)) {
    out.posthog = {
      key: vars.ANALYTICS_POSTHOG_PROJECT_KEY!.trim(),
      host: trimSlash(vars.ANALYTICS_POSTHOG_INGEST_HOST!),
      recording: on(vars.ANALYTICS_POSTHOG_SESSION_RECORDING),
    }
  }
  return out
}

export type ToolId = 'cloudflare' | 'ga' | 'clarity' | 'posthog'

export interface ToolStatus {
  id: ToolId
  label: string
  /** 前台腳本是否會輸出（Cloudflare 由邊緣注入，固定 true） */
  collecting: boolean
  /** 後台能否拉數字 */
  pullReady: boolean
  /** 缺少的 var／secret 名稱 */
  missing: string[]
  dashboardUrl: string
}

/** 後台每個工具的狀態；只回報名稱與是否存在，不回傳任何 secret 值。 */
export function analyticsToolStatus(env: AnalyticsVars): Record<ToolId, ToolStatus> {
  const need = (names: string[]) => names.filter((n) => !has(env[n]))
  const client = clientAnalyticsConfig(env)

  const cfMissing = need(['ANALYTICS_CF_ACCOUNT_ID', 'ANALYTICS_CF_SITE_TAG', 'CF_ANALYTICS_API_TOKEN'])
  const gaMissing = need(['ANALYTICS_GA_PROPERTY_ID', 'GA_SERVICE_ACCOUNT_JSON'])
  const clarityMissing = need(['CLARITY_API_TOKEN'])
  const phMissing = need(['ANALYTICS_POSTHOG_PROJECT_ID', 'ANALYTICS_POSTHOG_API_HOST', 'POSTHOG_PERSONAL_API_KEY'])

  const gaClientMissing = [
    ...(on(env.ANALYTICS_GA_ENABLED) ? [] : ['ANALYTICS_GA_ENABLED=true']),
    ...need(['ANALYTICS_GA_MEASUREMENT_ID']),
  ]
  const clarityClientMissing = [
    ...(on(env.ANALYTICS_CLARITY_ENABLED) ? [] : ['ANALYTICS_CLARITY_ENABLED=true']),
    ...need(['ANALYTICS_CLARITY_PROJECT_ID']),
  ]
  const phClientMissing = [
    ...(on(env.ANALYTICS_POSTHOG_ENABLED) ? [] : ['ANALYTICS_POSTHOG_ENABLED=true']),
    ...need(['ANALYTICS_POSTHOG_PROJECT_KEY', 'ANALYTICS_POSTHOG_INGEST_HOST']),
  ]

  const cfAccount = env.ANALYTICS_CF_ACCOUNT_ID?.trim()
  const gaProperty = env.ANALYTICS_GA_PROPERTY_ID?.trim()
  const clarityProject = env.ANALYTICS_CLARITY_PROJECT_ID?.trim()
  const phHost = has(env.ANALYTICS_POSTHOG_API_HOST) ? trimSlash(env.ANALYTICS_POSTHOG_API_HOST!) : ''
  const phProject = env.ANALYTICS_POSTHOG_PROJECT_ID?.trim()

  return {
    cloudflare: {
      id: 'cloudflare',
      label: 'Cloudflare Web Analytics',
      collecting: true,
      pullReady: cfMissing.length === 0,
      missing: cfMissing,
      dashboardUrl: cfAccount ? `https://dash.cloudflare.com/${cfAccount}/web-analytics` : 'https://dash.cloudflare.com/?to=/:account/web-analytics',
    },
    ga: {
      id: 'ga',
      label: 'Google Analytics 4',
      collecting: Boolean(client.ga),
      pullReady: gaMissing.length === 0,
      missing: [...gaClientMissing, ...gaMissing],
      dashboardUrl: gaProperty ? `https://analytics.google.com/analytics/web/#/p${gaProperty}/reports/intelligenthome` : 'https://analytics.google.com/',
    },
    clarity: {
      id: 'clarity',
      label: 'Microsoft Clarity',
      collecting: Boolean(client.clarity),
      pullReady: clarityMissing.length === 0,
      missing: [...clarityClientMissing, ...clarityMissing],
      dashboardUrl: clarityProject ? `https://clarity.microsoft.com/projects/view/${clarityProject}/dashboard` : 'https://clarity.microsoft.com/',
    },
    posthog: {
      id: 'posthog',
      label: 'PostHog',
      collecting: Boolean(client.posthog),
      pullReady: phMissing.length === 0,
      missing: [...phClientMissing, ...phMissing],
      dashboardUrl: phHost && phProject ? `${phHost}/project/${phProject}/web` : 'https://app.posthog.com/',
    },
  }
}

/** 前台腳本不該跑的路徑：後台、登入、個人頁、分享連結（網址含 token，不送第三方）。 */
export const ANALYTICS_EXCLUDED_PATH = /^\/(?:admin|login|auth|account|vocabulary|en\/vocabulary|shared|dev)(?:\/|$)/

/** 只有正式網域會載入；preview、本機、CI 一律不載。 */
export const ANALYTICS_PRODUCTION_HOSTS = ['quidproquo.cc', 'www.quidproquo.cc']
