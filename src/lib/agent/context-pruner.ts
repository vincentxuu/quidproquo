export interface ContextMessage {
  role: string
  content: string
}

export interface PruneResult {
  messages: ContextMessage[]
  dropped: number
  summary: string
}

export function estimateTokens(messages: ContextMessage[]): number {
  return Math.ceil(messages.reduce((total, message) => total + message.content.length, 0) / 4)
}

export function defaultPrune(messages: ContextMessage[], maxTokens: number, keepRecent = 8): PruneResult {
  if (estimateTokens(messages) <= maxTokens) {
    return { messages, dropped: 0, summary: '' }
  }
  const system = messages.find((message) => message.role === 'system')
  const recent = messages.slice(-keepRecent)
  const droppedMessages = messages.filter((message) => message !== system && !recent.includes(message))
  const summary = droppedMessages.map((message) => `${message.role}: ${message.content}`).join('\n').slice(0, 4000)
  const pruned = [
    ...(system ? [system] : []),
    { role: 'system', content: `Earlier context summary:\n${summary}` },
    ...recent,
  ]
  return { messages: pruned, dropped: droppedMessages.length, summary }
}

/**
 * Input budget for one agent model request, in estimated tokens. The smallest model in the
 * `agent-tools` route (Workers AI Llama 4 Scout) has 131k tokens of context and each request
 * reserves 4,096 for output; the rest leaves room for estimation error, since the estimate
 * below is a heuristic and not the provider's tokenizer.
 */
export const AGENT_INPUT_TOKEN_BUDGET = 100_000

/** Assistant turns at the end of the history whose tool results are cleared only as a last resort. */
export const KEEP_RECENT_TOOL_TURNS = 2

/** Results shorter than this are left alone: the placeholder would save almost nothing. */
const MIN_PRUNABLE_CHARS = 500

/**
 * Token estimate that does not undercount CJK text: ASCII at ~4 characters per token,
 * anything else at one token per character (CJK runs 1–2 tokens per character).
 */
export function estimateTextTokens(text: string): number {
  let ascii = 0
  let other = 0
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) < 0x80) ascii++
    else other++
  }
  return Math.ceil(ascii / 4) + other
}

export interface PrunableMessage extends ContextMessage {
  toolName?: string
  toolCalls?: unknown[]
}

function messageTokens(message: PrunableMessage): number {
  const calls = message.toolCalls?.length ? estimateTextTokens(JSON.stringify(message.toolCalls)) : 0
  return estimateTextTokens(message.content) + calls
}

export function clearedToolResult(originalChars: number, toolName?: string): string {
  return `[Earlier tool result cleared to save context: ${originalChars} chars from ${toolName ?? 'a tool'}. Call the tool again if you still need it.]`
}

export interface ToolResultPruneResult<T> {
  messages: T[]
  cleared: number
  estimatedTokens: number
}

/**
 * Fits a tool-calling history into `budgetTokens` by replacing the content of older tool
 * results with a short placeholder, oldest first. Unlike `defaultPrune`, no message is
 * dropped or added: every tool call keeps its result message (providers reject a call
 * without one), and user instructions and assistant turns stay as they were.
 *
 * Results from the last `keepRecentTurns` assistant turns are cleared only if the older
 * ones were not enough; the last turn's results are never cleared, since the model is
 * about to act on them. The input array is not modified.
 */
export function pruneOldToolResults<T extends PrunableMessage>(
  messages: T[],
  budgetTokens: number,
  keepRecentTurns = KEEP_RECENT_TOOL_TURNS,
): ToolResultPruneResult<T> {
  let total = messages.reduce((sum, message) => sum + messageTokens(message), 0)
  if (total <= budgetTokens) return { messages, cleared: 0, estimatedTokens: total }

  const assistantIndexes = messages.flatMap((message, index) => (message.role === 'assistant' ? [index] : []))
  const lastTurnStart = assistantIndexes.at(-1) ?? messages.length
  const protectedStart = assistantIndexes.at(-Math.max(1, keepRecentTurns)) ?? 0

  const result = [...messages]
  let cleared = 0
  const clearBefore = (end: number) => {
    for (let i = 0; i < end && total > budgetTokens; i++) {
      const message = result[i]
      if (message.role !== 'tool_result' || message.content.length < MIN_PRUNABLE_CHARS) continue
      const placeholder = clearedToolResult(message.content.length, message.toolName)
      total += estimateTextTokens(placeholder) - estimateTextTokens(message.content)
      result[i] = { ...message, content: placeholder }
      cleared++
    }
  }
  clearBefore(protectedStart)
  clearBefore(lastTurnStart)

  return { messages: cleared > 0 ? result : messages, cleared, estimatedTokens: total }
}

export interface HistoryPrunerLimits {
  /** Clear older tool results once the history passes this many estimated tokens. */
  triggerTokens: number
  /** How far down one clearing goes; the gap to `triggerTokens` is the room until the next one. */
  targetTokens: number
  /** Assistant turns at the end of the history whose tool results are left alone. */
  keepRecentTurns: number
}

/**
 * Limits for routine runs. Replaying two recorded runs (2026-12-20), 80k/40k cut uncached input
 * by 73% on the long one; lower triggers cleared more often and cost more again.
 */
export const ROUTINE_HISTORY_LIMITS: HistoryPrunerLimits = { triggerTokens: 80_000, targetTokens: 40_000, keepRecentTurns: 3 }

/**
 * Pruner for one run whose history only grows. Providers cache a request by its unchanged
 * prefix, and `pruneOldToolResults` alone clears a little more on nearly every turn once the
 * budget is reached, which breaks that prefix each time. This one clears a whole batch down to
 * `targetTokens`, then repeats exactly the same clearing until `triggerTokens` is passed again.
 */
export function createHistoryPruner<T extends PrunableMessage>(limits: HistoryPrunerLimits): (messages: T[]) => T[] {
  const placeholders = new Map<number, string>()
  return (messages) => {
    const current = placeholders.size === 0
      ? messages
      : messages.map((message, index) => {
          const content = placeholders.get(index)
          return content === undefined ? message : { ...message, content }
        })
    const total = current.reduce((sum, message) => sum + messageTokens(message), 0)
    if (total <= limits.triggerTokens) return current

    const turns = current.flatMap((message, index) => (message.role === 'assistant' ? [index] : []))
    const protectedStart = turns.at(-Math.max(1, limits.keepRecentTurns)) ?? 0
    const recentTokens = current.slice(protectedStart).reduce((sum, message) => sum + messageTokens(message), 0)
    const older = pruneOldToolResults(current.slice(0, protectedStart), limits.targetTokens - recentTokens)
    older.messages.forEach((message, index) => {
      if (message !== current[index]) placeholders.set(index, message.content)
    })
    return [...older.messages, ...current.slice(protectedStart)]
  }
}
