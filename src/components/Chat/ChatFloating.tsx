import { useState, useCallback, useEffect, useRef } from 'react'
import { ChatWidget, type ChatPage } from './ChatWidget'
import { CornerPortal, SparkleIcon, getShortcutHint, useAskAiShortcut } from './floatingCorner'
import { chatT } from '@/i18n/chat'
import { defaultLang, type Lang } from '@/i18n/ui'

export function ChatFloating({ lang = defaultLang, page }: { lang?: Lang; page?: ChatPage }) {
  const t = chatT(lang)
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const chatWidgetRef = useRef<{ focusInput: () => void } | null>(null)

  const close = useCallback(() => {
    setOpen(false)
    setTimeout(() => triggerRef.current?.focus(), 0)
  }, [])

  const toggle = useCallback(() => {
    setOpen(prev => {
      if (prev) {
        setTimeout(() => triggerRef.current?.focus(), 0)
        return false
      }
      return true
    })
  }, [])

  useAskAiShortcut(toggle)

  // 開啟面板時自動聚焦輸入框，與文章側欄行為對齊
  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => {
      chatWidgetRef.current?.focusInput()
    }, 0)
    return () => clearTimeout(timer)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (triggerRef.current?.contains(target)) return
      if (panelRef.current?.contains(target)) return
      setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onMouseDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onMouseDown)
    }
  }, [open, close])

  return (
    <>
      {open && (
        <div ref={panelRef} className={`chat-floating-panel${expanded ? ' is-expanded' : ''}`}>
          <ChatWidget
            ref={chatWidgetRef}
            embedded
            onClose={close}
            onExpandToggle={() => setExpanded(v => !v)}
            isExpanded={expanded}
            lang={lang}
            page={page}
          />
        </div>
      )}
      <CornerPortal>
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(v => !v)}
          aria-expanded={open}
          aria-label={open ? t('chat.float.close') : t('chat.float.open')}
          title={open ? t('chat.float.close') : getShortcutHint()}
          className={open ? 'chat-float-button is-open' : 'chat-float-button'}
        >
          {open ? (
            <span className="chat-float-close" aria-hidden="true" />
          ) : (
            <>
              <SparkleIcon />
              Ask AI
            </>
          )}
        </button>
      </CornerPortal>
    </>
  )
}
