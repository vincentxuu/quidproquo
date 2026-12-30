import { describe, expect, it } from 'vitest'
import { limitToolResult, MAX_TOOL_RESULT_CHARS } from './tool-result-limit'

describe('limitToolResult', () => {
  it('returns results within the cap unchanged', () => {
    const text = 'x'.repeat(MAX_TOOL_RESULT_CHARS)
    expect(limitToolResult(text, 'Bash')).toBe(text)
  })

  it('keeps the head and tail of a long result and says how long it was', () => {
    const text = `HEAD${'a'.repeat(50_000)}TAIL`
    const out = limitToolResult(text, 'mcp__groundlane__web_fetch')
    expect(out.startsWith('HEAD')).toBe(true)
    expect(out.endsWith('TAIL')).toBe(true)
    expect(out).toContain(`original ${text.length} chars`)
    expect(out.length).toBeLessThan(MAX_TOOL_RESULT_CHARS + 500)
  })

  it('points Read at line ranges, since Read has no offset/limit', () => {
    const out = limitToolResult('y'.repeat(30_000), 'Read')
    expect(out).toContain("sed -n 'START,ENDp'")
  })

  it('does not split a surrogate pair at a cut point', () => {
    const text = '😀'.repeat(20_000)
    const out = limitToolResult(text, 'Bash', 1_001)
    expect(out).not.toMatch(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/)
    expect(out).not.toMatch(/(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/)
  })
})
