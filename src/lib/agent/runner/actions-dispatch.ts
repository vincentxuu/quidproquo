/**
 * Starts a routine run on GitHub Actions (ADR 0009) by dispatching `routine-run.yml`.
 * The run's instructions stay in D1; the workflow only receives ids, so nothing private
 * shows up in the public repository's run page.
 */
import { ROUTINE_RUNNER_REF, ROUTINE_RUNNER_REPO, ROUTINE_RUNNER_WORKFLOW } from './actions-protocol'

export interface RoutineWorkflowInputs {
  sessionId: string
  routineId: string
  expiresAt: number
}

export function buildWorkflowDispatchRequest(token: string, inputs: RoutineWorkflowInputs): { url: string; init: RequestInit } {
  return {
    url: `https://api.github.com/repos/${ROUTINE_RUNNER_REPO}/actions/workflows/${ROUTINE_RUNNER_WORKFLOW}/dispatches`,
    init: {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'quidproquo-routine-runner',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      body: JSON.stringify({
        ref: ROUTINE_RUNNER_REF,
        // workflow_dispatch inputs are strings.
        inputs: { session_id: inputs.sessionId, routine_id: inputs.routineId, expires_at: String(inputs.expiresAt) },
      }),
    },
  }
}

export async function dispatchRoutineWorkflow(
  token: string | undefined,
  inputs: RoutineWorkflowInputs,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  if (!token) throw new Error('ROUTINE_RUNNER_GITHUB_TOKEN is not set')
  const { url, init } = buildWorkflowDispatchRequest(token, inputs)
  const res = await fetchImpl(url, init)
  // GitHub answers 204 (or 200 when run details are returned) once the run is queued.
  if (res.status !== 204 && res.status !== 200) {
    const detail = (await res.text().catch(() => '')).slice(0, 300)
    throw new Error(`workflow dispatch failed: HTTP ${res.status} ${detail}`.trim())
  }
}
