import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

export const FLOATING_CORNER_ID = 'floating-corner'
export const ASK_AI_STORAGE_KEY = 'chat_sidebar_open'
export const SELECTION_MIN_LENGTH = 8
export const SELECTION_MAX_LENGTH = 400

export function CornerPortal({ children }: { children: ReactNode }) {
  const [container, setContainer] = useState<HTMLElement | null>(() =>
    typeof document !== 'undefined' ? document.getElementById(FLOATING_CORNER_ID) : null
  )

  useEffect(() => {
    if (!container) {
      setContainer(document.getElementById(FLOATING_CORNER_ID))
    }
  }, [container])

  return container ? createPortal(children, container) : <div className="floating-corner">{children}</div>
}

export function SparkleIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z" />
    </svg>
  )
}

export function getShortcutHint(): string {
  if (typeof navigator === 'undefined') return 'Ask AI (⌘/Ctrl+I)'
  const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent)
  return isApple ? 'Ask AI (⌘I)' : 'Ask AI (Ctrl+I)'
}

export function useAskAiShortcut(onToggle: () => void) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return
      if (e.key.toLowerCase() !== 'i') return
      const target = e.target as HTMLElement | null
      const inAskPanel = !!target?.closest('.chat-sidebar-panel, .chat-floating-panel')
      const isEditable =
        !!target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      if (isEditable && !inAskPanel) return
      e.preventDefault()
      onToggle()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onToggle])
}

export function normalizeSelectionText(raw: string): string | null {
  const cleaned = raw.replace(/\s+/g, ' ').trim()
  if (cleaned.length < SELECTION_MIN_LENGTH) return null
  if (cleaned.length <= SELECTION_MAX_LENGTH) return cleaned
  return `${cleaned.slice(0, SELECTION_MAX_LENGTH).trimEnd()}…`
}

export function buildSelectionPrompt(template: string, quote: string): string {
  return template.replace('{quote}', quote)
}

export interface SelectionPopupRect {
  left: number
  top: number
  right: number
  bottom: number
  width: number
  height: number
}

export function computeSelectionPopupPos(
  rect: SelectionPopupRect,
  viewportWidth: number,
  viewportHeight: number,
  popupHalfWidth = 48,
  popupHeight = 32,
  margin = 12,
): { left: number; top: number } {
  const centerX = rect.left + rect.width / 2
  const minX = margin + popupHalfWidth
  const maxX = Math.max(minX, viewportWidth - margin - popupHalfWidth)
  const left = Math.min(maxX, Math.max(minX, centerX))

  const aboveTop = rect.top - popupHeight - 8
  const belowTop = Math.min(viewportHeight - popupHeight - margin, rect.bottom + 8)
  const top = aboveTop >= margin ? aboveTop : belowTop

  return { left, top }
}
