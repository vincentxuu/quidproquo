export const prerender = false

import type { APIRoute } from 'astro'
import { env } from 'cloudflare:workers'
import type { Env } from '@/lib/config/env'
import { badRequest, json, unauthorized } from '@/lib/api/response'
import { getRequestSource } from '@/lib/auth/scheduled-auth'
import { createKernel } from '@/lib/agent/kernel'
import { registerAgentDefinitions } from '@/lib/agent/registry'
import { ConcurrencyExceededError } from '@/lib/agent/scheduler'
import { scheduledAgentEntries, type ScheduledAgentEntry } from '@/lib/agent/scheduler/cron-registry'
import { createRoutineTrigger } from '@/lib/agent/routine-trigger'
import { getWaitUntil } from '@/lib/agent/routine-run'
import { failExpiredActionsRuns } from '@/lib/agent/runner/actions-runs'
import { ensureAgentOsEnabled } from './_guard'

interface ScheduledAgentRequestBody {
  agentId?: string
  cronExpression?: string
  input?: Record<string, unknown>
  /** Fires only the routines that are due; sent by the 15-minute cron tick. */
  routinesOnly?: boolean
}

export const POST: APIRoute = async ({ request, cookies, locals }) => {
  const source = await getRequestSource(cookies, request, env as unknown as Env)
  if (!source) return unauthorized()
  const disabled = ensureAgentOsEnabled()
  if (disabled) return disabled

  const body = await request.json().catch(() => ({})) as ScheduledAgentRequestBody
  if (body.routinesOnly) {
    // Close GitHub Actions runs whose runner died without reporting (ADR 0009).
    const expiredActionsRuns = await failExpiredActionsRuns(env as unknown as Env).catch((error) => {
      console.error('[scheduled] actions run sweep failed', error instanceof Error ? error.message : error)
      return []
    })
    const routineTrigger = createRoutineTrigger(env as unknown as Env, getWaitUntil(locals))
    const routines = await routineTrigger.triggerDueRoutines()
    return json({ ok: true, source, runs: [], routines, expiredActionsRuns })
  }
  const entries = resolveEntries(body)
  if (entries.length === 0) return badRequest('agentId or cronExpression is required')

  const kernel = createKernel(env as unknown as Env)
  await registerAgentDefinitions(kernel)
  const sessionId = `cron-${new Date().toISOString()}`
  const results = []

  for (const entry of entries) {
    try {
      const input = normalizeInput(body.input ?? entry.input)
      const { runId } = await kernel.scheduler.dispatchRun({
        agentId: entry.agentId,
        trigger: 'cron',
        input,
        userId: 'system',
        sessionId,
      })
      const run = await kernel.storage.runs.get(runId)
      results.push({ agentId: entry.agentId, runId, status: run?.status ?? 'running' })
    } catch (error) {
      if (error instanceof ConcurrencyExceededError) {
        results.push({ agentId: entry.agentId, status: 'rejected', error: 'concurrency_exceeded' })
      } else {
        results.push({ agentId: entry.agentId, status: 'failed', error: error instanceof Error ? error.message : String(error) })
      }
    }
  }

  return json({ ok: true, source, runs: results })
}

function resolveEntries(body: ScheduledAgentRequestBody): ScheduledAgentEntry[] {
  if (body.agentId) {
    const configured = scheduledAgentEntries.find(entry => entry.agentId === body.agentId)
    return [configured ?? {
      agentId: body.agentId,
      cron: body.cronExpression ?? 'manual-scheduled',
      input: body.input,
    }]
  }
  if (body.cronExpression) {
    return scheduledAgentEntries.filter(entry => entry.cron === body.cronExpression)
  }
  return []
}

function normalizeInput(input: unknown): Record<string, unknown> {
  if (!input) return {}
  if (typeof input !== 'object' || Array.isArray(input)) return {}
  return input as Record<string, unknown>
}
