export const prerender = false

import type { APIRoute } from 'astro'
import { env } from 'cloudflare:workers'
import { requireAdmin } from '@/lib/auth/admin'
import { badRequest, json } from '@/lib/api/response'
import { ALLOWED_DAYS, buildAnalyticsReport, type ReportEnv } from '@/lib/analytics/report'

// 後台讀者分析報表（/admin/settings/site/analytics 使用）。各工具結果在 KV 快取 1 小時；
// Clarity 只讀每日快照，這裡不會呼叫 Clarity API。
export const GET: APIRoute = async ({ cookies, request, url }) => {
  const auth = await requireAdmin(cookies, request)
  if (!auth.ok) return auth.response

  const days = Number(url.searchParams.get('days') ?? '30')
  if (!(ALLOWED_DAYS as readonly number[]).includes(days)) return badRequest('days 只接受 7、30、90')

  const report = await buildAnalyticsReport(env as unknown as ReportEnv, days)
  const response = json(report)
  response.headers.set('Cache-Control', 'private, no-store')
  return response
}
