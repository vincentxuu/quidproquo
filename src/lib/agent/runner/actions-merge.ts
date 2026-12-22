/**
 * Lands a finished routine run on main (ADR 0009, revision 2026-12-22): the Worker merges the run's
 * own `agent/<sessionId>` branch with the GitHub App, so the merge triggers the deploy workflow
 * (a push made with a workflow's own GITHUB_TOKEN would not) and the App credential never reaches
 * the runner VM.
 */
import type { Env } from '../../config/env'
import { createInstallationToken, findStoredGitHubRepository } from '../../github/app'
import { agentBranchFor, ROUTINE_RUNNER_REF, ROUTINE_RUNNER_REPO } from './actions-protocol'

export type MergeOutcome =
  | { merged: true; sha: string }
  | { merged: false; reason: string }

/** The flag is "true" for every routine, or a comma-separated list of routine ids. */
export function autoMergeEnabled(flag: string | undefined, routineId: string | null | undefined): boolean {
  const value = flag?.trim() ?? ''
  if (value === 'true') return true
  if (!routineId || !value || value === 'false') return false
  return value.split(',').map((id) => id.trim()).includes(routineId)
}

/** Only a successful run's own branch is merged, and only for routines the flag lets through. */
export function shouldAutoMerge(
  flag: string | undefined,
  routineId: string | null | undefined,
  status: string,
  branch: string | undefined,
  sessionId: string,
): boolean {
  return autoMergeEnabled(flag, routineId) && status === 'done' && branch === agentBranchFor(sessionId)
}

export async function mergeRunBranch(
  token: string,
  branch: string,
  sessionId: string,
  fetchImpl: typeof fetch = fetch,
): Promise<MergeOutcome> {
  const res = await fetchImpl(`https://api.github.com/repos/${ROUTINE_RUNNER_REPO}/merges`, {
    method: 'POST',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'quidproquo-routine-runner',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    body: JSON.stringify({ base: ROUTINE_RUNNER_REF, head: branch, commit_message: `chore(routine): 合併 ${sessionId} 的產出` }),
  })
  if (res.status === 201) {
    const body = (await res.json().catch(() => ({}))) as { sha?: string }
    return { merged: true, sha: body.sha ?? '' }
  }
  // 204: main already holds everything on the branch.
  if (res.status === 204) return { merged: false, reason: `${ROUTINE_RUNNER_REF} already contains ${branch}` }
  if (res.status === 409) return { merged: false, reason: `${branch} conflicts with ${ROUTINE_RUNNER_REF}` }
  if (res.status === 403) return { merged: false, reason: 'the GitHub App needs Contents: Read and write on this repository' }
  const detail = (await res.text().catch(() => '')).slice(0, 300)
  return { merged: false, reason: `merge failed: HTTP ${res.status} ${detail}`.trim() }
}

export async function autoMergeRunBranch(env: Env, sessionId: string, branch: string): Promise<MergeOutcome> {
  try {
    const stored = await findStoredGitHubRepository(env.DB, ROUTINE_RUNNER_REPO)
    if (!stored?.installationId) return { merged: false, reason: `the GitHub App is not installed on ${ROUTINE_RUNNER_REPO}` }
    const token = await createInstallationToken(env, stored.installationId)
    return await mergeRunBranch(token, branch, sessionId)
  } catch (error) {
    return { merged: false, reason: error instanceof Error ? error.message : String(error) }
  }
}
