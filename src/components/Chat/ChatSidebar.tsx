import { useState, useEffect, useCallback, useRef } from 'react'
import { ChatWidget, type ChatPage } from './ChatWidget'
import { pickActiveSection } from './suggestions'
import {
  ASK_AI_STORAGE_KEY,
  CornerPortal,
  SparkleIcon,
  buildSelectionPrompt,
  computeSelectionPopupPos,
  getShortcutHint,
  normalizeSelectionText,
  useAskAiShortcut,
} from './floatingCorner'
import { chatT } from '@/i18n/chat'
import { defaultLang, type Lang } from '@/i18n/ui'

const BODY_CLASS = 'has-chat-sidebar'

function readInitialOpen(slug?: string): boolean {
  if (!slug || typeof sessionStorage === 'undefined') return false
  try {
    return sessionStorage.getItem(ASK_AI_STORAGE_KEY) === slug
  } catch {
    return false
  }
}

export function ChatSidebar({ lang = defaultLang, page }: { lang?: Lang; page?: ChatPage }) {
  const t = chatT(lang)
  // client:only="react": read sessionStorage synchronously on first render to avoid layout flash.
  const [open, setOpen] = useState<boolean>(() => readInitialOpen(page?.slug))
  const [pendingMessage, setPendingMessage] = useState<{ id: number; text: string } | undefined>()
  const [selectionPopup, setSelectionPopup] = useState<{ text: string; left: number; top: number } | null>(null)
  const [activeSection, setActiveSection] = useState<string | undefined>()
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const chatWidgetRef = useRef<{ focusInput: () => void } | null>(null)

  // 開關時同步 body 類名與 sessionStorage（記目前 slug，切到別篇文章時不誤開）
  useEffect(() => {
    document.body.classList.toggle(BODY_CLASS, open)
    try {
      if (open && page?.slug) {
        sessionStorage.setItem(ASK_AI_STORAGE_KEY, page.slug)
      } else {
        sessionStorage.removeItem(ASK_AI_STORAGE_KEY)
      }
    } catch {
      /* private mode: ignore */
    }
    return () => { document.body.classList.remove(BODY_CLASS) }
  }, [open, page?.slug])

  // 面板開啟時將焦點移到輸入框（等 DOM 渲染完成後再聚焦）
  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => {
      chatWidgetRef.current?.focusInput()
    }, 0)
    return () => clearTimeout(timer)
  }, [open])

  const close = useCallback(() => {
    setOpen(false)
    // 關閉時焦點回到觸發鈕，避免鍵盤使用者「丟失」焦點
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

  // ── 鍵盤：⌘/Ctrl + I 切換、Esc 關閉 ──
  useAskAiShortcut(toggle)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (selectionPopup) {
        setSelectionPopup(null)
        return
      }
      if (open) close()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, selectionPopup, close])

  // ── 點擊面板外關閉（排除觸發按鈕與面板內部）──
  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (triggerRef.current?.contains(target)) return
      if (panelRef.current?.contains(target)) return
      if ((target as Element | null)?.closest?.('.chat-selection-ask')) return
      setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [open])

  // ── 文章反白選取 → 浮出「問 AI」──
  useEffect(() => {
    if (!page) return
    let timer: number | undefined

    const updateSelectionPopup = () => {
      const sel = window.getSelection()
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        setSelectionPopup(null)
        return
      }
      const prose = document.querySelector('.post-main .content')
      if (!prose) {
        setSelectionPopup(null)
        return
      }
      const range = sel.getRangeAt(0)
      if (!prose.contains(range.commonAncestorContainer)) {
        setSelectionPopup(null)
        return
      }
      const text = normalizeSelectionText(sel.toString())
      if (!text) {
        setSelectionPopup(null)
        return
      }
      const rect = range.getBoundingClientRect()
      if (rect.width === 0 && rect.height === 0) {
        setSelectionPopup(null)
        return
      }
      const pos = computeSelectionPopupPos(rect, window.innerWidth, window.innerHeight)
      setSelectionPopup({ text, left: pos.left, top: pos.top })
    }

    const scheduleCheck = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(updateSelectionPopup, 120)
    }
    const hide = () => {
      window.clearTimeout(timer)
      setSelectionPopup(null)
    }

    document.addEventListener('selectionchange', scheduleCheck)
    window.addEventListener('scroll', hide, { passive: true })
    window.addEventListener('resize', hide)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('selectionchange', scheduleCheck)
      window.removeEventListener('scroll', hide)
      window.removeEventListener('resize', hide)
    }
  }, [page?.slug])

  // ── 依目前捲動章節動態調整空狀態建議問題 ──
  useEffect(() => {
    if (!page) {
      setActiveSection(undefined)
      return
    }
    let raf = 0
    const updateActiveSection = () => {
      raf = 0
      const nodes = Array.from(document.querySelectorAll('.post-main .content h2, .post-main .content h3'))
      const next = pickActiveSection(
        nodes.map(el => ({
          text: el.textContent ?? '',
          top: el.getBoundingClientRect().top,
        })),
      )
      setActiveSection(prev => (prev === next ? prev : next))
    }
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(updateActiveSection)
    }
    updateActiveSection()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [page?.slug])

  const askAboutSelection = useCallback(() => {
    if (!selectionPopup) return
    const prompt = buildSelectionPrompt(t('chat.selection.prompt'), selectionPopup.text)
    window.getSelection()?.removeAllRanges()
    setSelectionPopup(null)
    setOpen(true)
    setPendingMessage({ id: Date.now(), text: prompt })
  }, [selectionPopup, t])

  return (
    <>
      {/* Trigger button portaled into #floating-corner so it stacks cleanly below #scroll-top */}
      {!open && (
        <CornerPortal>
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            className="chat-sidebar-trigger"
            aria-expanded={false}
            aria-label={t('chat.sidebar.open')}
            title={getShortcutHint()}
          >
            <SparkleIcon />
            Ask AI
          </button>
        </CornerPortal>
      )}

      {/* Selection popup */}
      {selectionPopup && (
        <button
          type="button"
          className="chat-selection-ask"
          style={{ left: selectionPopup.left, top: selectionPopup.top }}
          onMouseDown={(e) => e.preventDefault()}
          onClick={askAboutSelection}
          aria-label={t('chat.selection.askAria')}
        >
          <SparkleIcon size={12} />
          {t('chat.selection.ask')}
        </button>
      )}

      {/* Sidebar panel (kept outside #floating-corner so z-index: 200 isn't trapped) */}
      {open && (
        <aside
          ref={panelRef}
          className="chat-sidebar-panel"
          aria-label={t('chat.sidebar.subtitle')}
        >
          <ChatWidget
            ref={chatWidgetRef}
            embedded
            pendingMessage={pendingMessage}
            onClose={close}
            lang={lang}
            page={page ? { ...page, section: activeSection } : undefined}
          />
        </aside>
      )}
    </>
  )
}
