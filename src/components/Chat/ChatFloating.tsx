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

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setTimeout(() => triggerRef.current?.focus(), 0)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <>
      {open && (
        <div className={`chat-floating-panel${expanded ? ' is-expanded' : ''}`}>
          <ChatWidget
            embedded
            onClose={() => {
              setOpen(false)
              setTimeout(() => triggerRef.current?.focus(), 0)
            }}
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
