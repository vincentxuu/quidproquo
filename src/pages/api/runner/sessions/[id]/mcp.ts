export const prerender = false

/** Calls one allowlisted MCP tool for a routine runner with the Worker's credentials (ADR 0009, broker mode). */
import type { APIRoute } from 'astro'
import { env } from 'cloudflare:workers'
import type { Env } from '@/lib/config/env'
import { badRequest } from '@/lib/api/response'
import { authorizeRunningSession } from '@/lib/agent/runner/actions-auth'
import { callBrokeredMcpTool, keepAliveJson, parseRunnerMcpRequest } from '@/lib/agent/runner/actions-broker'

export const POST: APIRoute = async ({ params, request }) => {
  const e = env as unknown as Env
  const auth = await authorizeRunningSession(e, params.id!, request)
  if (!auth.ok) return auth.response
  const parsed = parseRunnerMcpRequest(await request.json().catch(() => null))
  if (!parsed.ok) return badRequest(parsed.error)
  return keepAliveJson(callBrokeredMcpTool(e, parsed.value))
}
