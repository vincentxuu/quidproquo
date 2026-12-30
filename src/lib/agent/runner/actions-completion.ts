/**
 * Decides what happens when a routine run's model answers without calling a tool. Models
 * sometimes announce the next step and stop, and a reply cut at the output limit loses its tool
 * call, so silence alone does not mean the work is done: the model has to say so.
 */
export const RUN_DONE_MARKER = 'ROUTINE_DONE'
export const RUN_NO_OUTPUT_MARKER = 'NO_OUTPUT:'
export const MAX_COMPLETION_NUDGES = 4

export const COMPLETION_SYSTEM_NOTE = [
  'Nobody reads your replies while you work. A reply without a tool call ends the run, so do not announce a step: call the tool for it in the same reply.',
  `When every deliverable is written and checked, end your final reply with a line that contains only ${RUN_DONE_MARKER}. If the task correctly produces no file at all, end it with one line "${RUN_NO_OUTPUT_MARKER} <reason>" instead.`,
].join('\n')

export interface StopContext {
  content: string
  stopReason: string
  /** The workspace has uncommitted changes or new commits. */
  hasChanges: boolean
  /** Nudges already sent in this run. */
  nudges: number
}

export type StopDecision =
  | { action: 'done' }
  | { action: 'continue'; message: string }
  | { action: 'fail'; error: string }

export function decideStop({ content, stopReason, hasChanges, nudges }: StopContext): StopDecision {
  const lines = content.split('\n').map((line) => line.trim().replace(/^[*`]+|[*`]+$/g, ''))
  const saysDone = lines.includes(RUN_DONE_MARKER)
  const saysNoOutput = lines.some((line) => line.startsWith(RUN_NO_OUTPUT_MARKER) && line.length > RUN_NO_OUTPUT_MARKER.length)
  const truncated = stopReason === 'length'

  if (!truncated && ((saysDone && hasChanges) || saysNoOutput)) return { action: 'done' }

  const problem = truncated
    ? 'Your last reply was cut off at the output limit, so any tool call in it was lost.'
    : saysDone
      ? `You wrote ${RUN_DONE_MARKER}, but the workspace has no changes.`
      : 'Your last reply had no tool call and did not say that the work is finished.'
  if (nudges >= MAX_COMPLETION_NUDGES) return { action: 'fail', error: `the model stopped before finishing: ${problem}` }

  const next = truncated
    ? 'Continue from there in smaller pieces: write a long file in several parts.'
    : 'Continue with the next step now by calling a tool.'
  return { action: 'continue', message: `[runner] ${problem} ${next}\n${COMPLETION_SYSTEM_NOTE}` }
}

export const MAX_FAILED_VERIFICATIONS = 4
const MAX_VERIFY_OUTPUT = 6_000

/**
 * The model saying it is done is not evidence, so the runner runs the repository's own checks on
 * the changed files and sends the failures back.
 */
export function decideVerification(check: { exitCode: number; output: string; failures: number }): StopDecision {
  if (check.exitCode === 0) return { action: 'done' }
  if (check.failures >= MAX_FAILED_VERIFICATIONS) {
    return { action: 'fail', error: `pnpm verify:staged still fails after ${check.failures} attempts to fix it` }
  }
  // Passing checks add nothing for the model to act on.
  const output = check.output.split('\n').filter((line) => !line.startsWith('✅')).join('\n').trim().slice(-MAX_VERIFY_OUTPUT)
  return {
    action: 'continue',
    message: `[runner] The work is not accepted yet: \`pnpm verify:staged\` fails on your changes. Fix the real problem without weakening a check, then end with ${RUN_DONE_MARKER}.\n\n${output}`,
  }
}
