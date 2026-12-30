/**
 * Caps one tool result before it enters the conversation history. Every turn resends the
 * whole history, so an uncapped result (a full web page, `git log --stat`) is paid for on
 * every later turn and alone can push a request past a provider's per-minute input quota.
 *
 * 20,000 characters sits under Claude Code's own caps (Bash output 30,000 characters, MCP
 * output 25,000 tokens) because this agent's smallest backup model has ~131k tokens of
 * context: at worst one token per CJK character, one capped result stays near a fifth of
 * the input budget in `context-pruner.ts`.
 */
export const MAX_TOOL_RESULT_CHARS = 20_000

/** Share of the cap kept from the end of the output, where errors and summaries usually are. */
const TAIL_SHARE = 0.2

function narrowingHint(toolName: string | undefined): string {
  switch (toolName) {
    case 'Read':
      return "Read has no offset/limit parameters; use Bash with sed -n 'START,ENDp' FILE, head, or grep -n to read only the lines you need."
    case 'Bash':
      return 'Narrow the command: pipe through head, tail or grep, or use terser flags (e.g. git log --oneline instead of --stat).'
    case 'Grep':
    case 'Glob':
      return 'Use a more specific pattern or path.'
    default:
      return "Use a more specific query, or the tool's own limit/paging parameters if it has any."
  }
}

/** Moves a cut point off the middle of a UTF-16 surrogate pair. */
function safeCut(text: string, index: number): number {
  const code = text.charCodeAt(index - 1)
  return code >= 0xd800 && code <= 0xdbff ? index - 1 : index
}

export function limitToolResult(content: string, toolName?: string, maxChars = MAX_TOOL_RESULT_CHARS): string {
  if (content.length <= maxChars) return content
  const tailLength = Math.floor(maxChars * TAIL_SHARE)
  const headEnd = safeCut(content, maxChars - tailLength)
  const tailStart = safeCut(content, content.length - tailLength)
  const omitted = tailStart - headEnd
  return [
    content.slice(0, headEnd),
    `\n\n[Output truncated: original ${content.length} chars; ${omitted} chars omitted between the first ${headEnd} and the last ${content.length - tailStart}. ${narrowingHint(toolName)}]\n\n`,
    content.slice(tailStart),
  ].join('')
}
