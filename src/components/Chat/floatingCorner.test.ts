import { describe, it, expect } from 'vitest'
import {
  normalizeSelectionText,
  buildSelectionPrompt,
  computeSelectionPopupPos,
  SELECTION_MAX_LENGTH,
} from './floatingCorner'

describe('floatingCorner selection helpers', () => {
  it('ignores short or whitespace-only selections', () => {
    expect(normalizeSelectionText('')).toBeNull()
    expect(normalizeSelectionText('   \n\t  ')).toBeNull()
    expect(normalizeSelectionText('short')).toBeNull()
  })

  it('collapses internal whitespace and preserves readable quotes', () => {
    expect(normalizeSelectionText('  hybrid   search\nwith  BM25  ')).toBe('hybrid search with BM25')
  })

  it('truncates long selections with an ellipsis', () => {
    const longText = 'a'.repeat(SELECTION_MAX_LENGTH + 50)
    const normalized = normalizeSelectionText(longText)
    expect(normalized).not.toBeNull()
    expect(normalized!.endsWith('…')).toBe(true)
    expect(normalized!.length).toBe(SELECTION_MAX_LENGTH + 1)
  })

  it('interpolates the quote into the prompt template', () => {
    expect(buildSelectionPrompt('Explain:\n"{quote}"', 'test quote')).toBe('Explain:\n"test quote"')
  })

  it('places the popup above the selection when there is room', () => {
    const pos = computeSelectionPopupPos(
      { left: 300, top: 200, right: 500, bottom: 224, width: 200, height: 24 },
      1200,
      800,
    )
    expect(pos.left).toBe(400)
    expect(pos.top).toBe(160)
  })

  it('flips below the selection near the top edge and clamps horizontally', () => {
    const pos = computeSelectionPopupPos(
      { left: 4, top: 10, right: 44, bottom: 30, width: 40, height: 20 },
      800,
      600,
    )
    expect(pos.left).toBe(60)
    expect(pos.top).toBe(38)
  })
})
