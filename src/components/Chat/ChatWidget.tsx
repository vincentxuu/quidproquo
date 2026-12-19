import { useState, useRef, useEffect, useMemo, forwardRef, useImperativeHandle } from 'react'
import type { Message, StepEvent } from './types'
import { applyStepEvent } from './steps-reducer'
import { ChatThread } from './ChatThread'
import { CloudChatHistory } from './CloudChatHistory'
import { QuotaIndicator } from './QuotaIndicator'
import { ChatHeader, ChatHeaderToolbar } from './ChatHeader'
import { chatT, SUGGESTED_QUESTIONS_EN } from '@/i18n/chat'
import { buildVisibleSuggestions } from './suggestions'
import { readDailyQuota, writeDailyQuota } from './quota'
import { defaultLang, type Lang } from '@/i18n/ui'
import { ChatLocaleProvider } from './locale'
import {
  browserStorage,
  clearTranscript,
  readTranscript,
  toRequestHistory,
  writeTranscript,
} from './transcript'

const DAILY_LIMIT = 5
const SUGGESTED_QUESTIONS = [
  '你寫過哪些 AI agent 相關文章？',
  '幫我找 RAG 成本優化的文章',
  '這個部落格有哪些 Cloudflare 踩坑？',
  '推薦我 AI agent 入門閱讀路線',
  '有哪些 RAG 失敗模式相關文章？',
  '幫我找 prompt engineering 的文章',
  '有哪些 context engineering 文章？',
  '這個部落格寫過哪些 Claude Code 文章？',
  '有沒有 Cloudflare Workers AI 的筆記？',
  '幫我找 MCP 相關文章',
  '推薦 AI code review 相關文章',
  '有哪些本地 LLM 或 Ollama 文章？',
  '幫我找向量資料庫比較的文章',
  '有哪些 LangGraph 或 agent orchestration 文章？',
  '幫我整理 RAG evaluation 相關文章',
  '有哪些 AI observability 文章？',
  '推薦我 Cloudflare D1 相關踩坑',
  '幫我找 coding agent CLI 比較文章',
  '有哪些產品設計相關文章？',
  '這個部落格有哪些學習路線可以讀？',
  '幫我找 hybrid search、BM25、RRF 相關文章',
  '有哪些 chunking strategy 相關文章？',
  '推薦我讀 GraphRAG 和 knowledge graph 文章',
  '有哪些 agent memory system 文章？',
  '幫我找 harness engineering 相關文章',
  '這裡有沒有 Langfuse 或 tracing 的文章？',
  '有哪些 OpenAI Codex 相關文章？',
  '幫我找 Gemini CLI、opencode、Cursor 相關文章',
  '推薦我讀 MCP、CLI、API 工具介面比較',
  '有哪些 Cloudflare KV、R2、Workers、D1 文章？',
  '幫我找 Docker、Nginx、502 踩坑文章',
  '有哪些部落格 SEO、AEO、GEO 文章？',
  '推薦我產品建構者或 AI native team 的文章',
  '有哪些 daodao 或 nobodyclimb 產品文章？',
  '幫我找旅行保險相關文章',
  '有哪些 prompt caching 或 context window 文章？',
  '幫我找多模型 routing 相關文章',
  '有哪些 AI browser agent 文章？',
  '推薦我讀 PageIndex 或 vectorless RAG 文章',
  '有哪些知識管理與內容管線文章？',
]

/** 讀者正在看的文章，build 時由文章頁帶入。slug 是 D1 slug（檔案路徑），不是路由 id。 */
export interface ChatPage {
  slug: string
  title: string
  /** 這篇 frontmatter 的第一個 glossary 詞，用來產生「解釋〈詞〉」建議問題 */
  term?: string
  /** 目前捲動到的文章章節（純前端建議問題用，不送給 /api/chat） */
  section?: string
}

interface PendingMessage {
  id: number;
  text: string;
}

const WELCOME_ID = 'welcome'
const PAGE_CONTEXT_FLAG_KEY = 'chat_page_context_enabled'

function readStoredPageContextFlag(): boolean | null {
  try {
    const stored = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(PAGE_CONTEXT_FLAG_KEY) : null
    return stored === null ? null : stored === '1'
  } catch {
    return null
  }
}

// 文章頁是靜態頁，flag 只能在執行期問伺服器；同一個分頁問一次就好。
// 回傳 null 代表還沒問到：側欄快捷鍵會在 widget 掛載的同一輪送出訊息，
// 那時若把「未知」當成 false，第一則訊息就不帶 page_context（「這篇」變成全站問題）。
function usePageContextFlag(wanted: boolean): boolean | null {
  const [enabled, setEnabled] = useState<boolean | null>(() => (wanted ? readStoredPageContextFlag() : false))
  useEffect(() => {
    if (!wanted) {
      setEnabled(false)
      return
    }
    const stored = readStoredPageContextFlag()
    if (stored !== null) {
      setEnabled(stored)
      return
    }
    let cancelled = false
    fetch('/api/chat/config')
      .then(resp => (resp.ok ? resp.json() : { pageContext: false }) as Promise<{ pageContext?: boolean }>)
      .then(config => {
        if (cancelled) return
        const on = config.pageContext === true
        setEnabled(on)
        try { sessionStorage.setItem(PAGE_CONTEXT_FLAG_KEY, on ? '1' : '0') } catch { /* private mode */ }
      })
      // 問不到就當沒開，行為與現在相同
      .catch(() => { if (!cancelled) setEnabled(false) })
    return () => { cancelled = true }
  }, [wanted])
  return enabled
}

type ChatWidgetProps = {
  embedded?: boolean
  pendingMessage?: PendingMessage
  onClose?: () => void
  onExpandToggle?: () => void
  isExpanded?: boolean
  lang?: Lang
  page?: ChatPage
}

const ChatWidget = forwardRef<{ focusInput: () => void }, ChatWidgetProps>(({
  embedded = false,
  pendingMessage,
  onClose,
  onExpandToggle,
  isExpanded,
  lang = defaultLang,
  page,
}, ref) => {
  const t = useMemo(() => chatT(lang), [lang])
  // Mobile keyboards can shrink visualViewport without changing layout vh (iOS).
  useEffect(() => {
    const viewport = window.visualViewport;
    const root = document.documentElement;
    const update = () => {
      root.style.setProperty('--chat-viewport-height', `${viewport?.height ?? window.innerHeight}px`);
      root.style.setProperty('--chat-viewport-top', `${viewport?.offsetTop ?? 0}px`);
    };
    update();
    viewport?.addEventListener('resize', update);
    viewport?.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    return () => {
      viewport?.removeEventListener('resize', update);
      viewport?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      root.style.removeProperty('--chat-viewport-height');
      root.style.removeProperty('--chat-viewport-top');
    };
  }, []);

  const welcome = useMemo<Message>(() => ({ id: WELCOME_ID, role: 'assistant', content: t('chat.welcome') }), [t])
  const suggestionPool = lang === 'en' ? SUGGESTED_QUESTIONS_EN : SUGGESTED_QUESTIONS
  const [messages, setMessages] = useState<Message[]>(() => [welcome])
  const [loading, setLoading] = useState(false)
  const [remaining, setRemaining] = useState<number | null>(() =>
    typeof localStorage !== 'undefined' ? readDailyQuota(localStorage) : null,
  )
  const [suggestionPage, setSuggestionPage] = useState(0)
  const abortRef = useRef<AbortController | null>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const pageContextEnabled = usePageContextFlag(Boolean(page))
  // 讀者按掉 chip 後這個對話就回到全站模式；開新對話時 chip 重新出現
  const [pageDismissed, setPageDismissed] = useState(false)
  const pageContextResolved = pageContextEnabled !== null
  const activePage = page && pageContextEnabled && !pageDismissed ? page : undefined

  // 讓父元件（ChatSidebar）可聚焦輸入框：Ask AI 面板開啟時移焦至此
  useImperativeHandle(ref, () => ({
    focusInput: () => {
      inputRef.current?.focus()
    },
  }))
  const threadId = useRef(
    typeof localStorage !== 'undefined'
      ? (localStorage.getItem('chat_thread_id') ?? crypto.randomUUID())
      : crypto.randomUUID()
  )

  useEffect(() => {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('chat_thread_id', threadId.current)
    }
  }, [])

  // 逐字稿存在讀者自己的瀏覽器；還原完成前不寫回，否則初始的 [welcome] 會蓋掉存檔。
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const restored = readTranscript(browserStorage(), threadId.current)
    if (restored) setMessages([welcome, ...restored])
    setHydrated(true)
    // 只在掛載時還原一次；welcome 是當前語言的 i18n 字串，不當依賴
  }, [])

  useEffect(() => {
    if (!hydrated) return
    // 串流中每個 token 都會改 messages，逐字寫回太貴；等這一輪結束再一次寫
    if (messages.some(message => message.streaming)) return
    writeTranscript(browserStorage(), threadId.current, messages, WELCOME_ID)
  }, [messages, hydrated])

  const handleNewChat = () => {
    abortRef.current?.abort()
    abortRef.current = null
    const nextId = crypto.randomUUID()
    threadId.current = nextId
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('chat_thread_id', nextId)
    }
    // 「新對話」同時是使用者手上的清除控制項：畫面與存檔一起清掉
    clearTranscript(browserStorage())
    setMessages([welcome])
    setSuggestionPage(0)
    setPageDismissed(false)
  }

  const handleStop = () => {
    abortRef.current?.abort()
  }

  // droppedIds：重試時把已經從畫面拿掉的那組問答也排除在歷史之外
  const sendMessage = async (text: string, droppedIds?: string[]) => {
    const userMsg: Message = { id: crypto.randomUUID(), role: 'user', content: text }
    const assistantId = crypto.randomUUID()
    const assistantMsg: Message = {
      id: assistantId,
      role: 'assistant',
      content: '',
      steps: [],
      streaming: true,
    }

    setMessages(prev => [...prev, userMsg, assistantMsg])
    setLoading(true)

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    try {
      // 最近幾輪一起送：追問（「那正2呢？」）才有指涉對象。伺服器會再驗證與裁切。
      const history = toRequestHistory(
        droppedIds ? messages.filter(message => !droppedIds.includes(message.id)) : messages,
        WELCOME_ID,
      )
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          thread_id: threadId.current,
          ...(history.length > 0 ? { history } : {}),
          ...(activePage ? { page_context: { slug: activePage.slug } } : {}),
        }),
        signal: controller.signal,
      })

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({})) as { error?: string; message?: string }
        if (resp.status === 429 || err.error === 'rate_limit') {
          setRemaining(0)
          if (typeof localStorage !== 'undefined') writeDailyQuota(localStorage, 0)
        }
        setMessages(prev => prev.map(m =>
          m.id === assistantId
            ? { ...m, content: err.message ?? t('chat.error.generic'), streaming: false, error: err.error !== 'rate_limit' }
            : m
        ))
        return
      }

      const reader = resp.body!.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      // 伺服器正常收尾一定會送 done 或 error；兩者都沒有就是連線中途斷掉
      //（prod 遇過 Worker exceededMemory 被砍，串流乾淨關閉但一個字都沒有）。
      let terminated = false
      let gotText = false

      const processBlock = (block: string) => {
        const lines = block.split('\n')
        let eventType = 'token'
        let dataStr = ''
        for (const line of lines) {
          if (line.startsWith('event:')) eventType = line.slice(6).trim()
          else if (line.startsWith('data:')) dataStr = line.slice(5).trim()
        }
        if (!dataStr) return
        try {
          const data = JSON.parse(dataStr)
          if (eventType === 'token') {
            if (data.text) gotText = true
            setMessages(prev => prev.map(m =>
              m.id === assistantId ? { ...m, content: m.content + (data.text ?? '') } : m
            ))
          } else if (eventType === 'step') {
            const ev = data as StepEvent
            if (!ev || typeof ev.id !== 'string') return
            setMessages(prev => prev.map(m =>
              m.id === assistantId ? { ...m, steps: applyStepEvent(m.steps, ev) } : m
            ))
          } else if (eventType === 'sources') {
            setMessages(prev => prev.map(m =>
              m.id === assistantId ? { ...m, sources: data } : m
            ))
          } else if (eventType === 'related') {
            setMessages(prev => prev.map(m =>
              m.id === assistantId ? { ...m, related: data } : m
            ))
          } else if (eventType === 'done') {
            terminated = true
            setMessages(prev => prev.map(m =>
              m.id === assistantId ? { ...m, streaming: false } : m
            ))
            if (typeof data.remaining === 'number') {
              setRemaining(data.remaining)
              if (typeof localStorage !== 'undefined') writeDailyQuota(localStorage, data.remaining)
            }
          } else if (eventType === 'error') {
            terminated = true
            // 伺服器的 message 可能夾整段 stack trace，氣泡只給第一行，全文放進展開的步驟
            const detail = typeof data.message === 'string' ? data.message : ''
            const headline = detail.split('\n')[0].trim().slice(0, 200) || t('chat.error.short')
            const errorStep: StepEvent = { id: 'error', kind: 'check', label: t('chat.error.short'), status: 'error', reasoning: detail || undefined }
            setMessages(prev => prev.map(m =>
              m.id === assistantId
                ? { ...m, content: headline, streaming: false, error: true, steps: applyStepEvent(m.steps, errorStep) }
                : m
            ))
          }
        } catch { /* skip malformed */ }
      }

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const blocks = buffer.split('\n\n')
        buffer = blocks.pop() ?? ''
        for (const block of blocks) {
          if (block.trim()) processBlock(block)
        }
      }
      if (buffer.trim()) processBlock(buffer)
      if (!terminated) {
        const reason = gotText ? t('chat.error.interrupted') : t('chat.error.disconnected')
        const errorStep: StepEvent = { id: 'error', kind: 'check', label: t('chat.error.short'), status: 'error', reasoning: reason }
        setMessages(prev => prev.map(m =>
          m.id === assistantId
            ? { ...m, content: gotText ? m.content : reason, streaming: false, error: true, steps: applyStepEvent(m.steps, errorStep) }
            : m
        ))
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setMessages(prev => prev.map(m =>
          m.id === assistantId ? { ...m, content: m.content || t('chat.stopped'), streaming: false } : m
        ))
      } else {
        setMessages(prev => prev.map(m =>
          m.id === assistantId ? { ...m, content: m.content || t('chat.error.generic'), streaming: false, error: true } : m
        ))
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null
      setLoading(false)
      setMessages(prev => prev.map(m =>
        m.id === assistantId ? { ...m, streaming: false } : m
      ))
    }
  }

  // 重試：拿掉失敗的那組問答，用同一句重送（伺服器照常計次）
  const handleRetry = (assistantId: string) => {
    if (loading) return
    const index = messages.findIndex(m => m.id === assistantId)
    const question = index > 0 ? messages[index - 1] : undefined
    if (!question || question.role !== 'user') return
    setMessages(prev => prev.filter(m => m.id !== assistantId && m.id !== question.id))
    void sendMessage(question.content, [assistantId, question.id])
  }

  // 等 page context flag 有答案、也等逐字稿還原完，否則快捷鍵的第一則訊息會漏掉 page_context 或前幾輪
  const sentPendingId = useRef<number | null>(null)
  useEffect(() => {
    if (!hydrated) return
    if (!pendingMessage || !pageContextResolved || sentPendingId.current === pendingMessage.id) return
    sentPendingId.current = pendingMessage.id
    void sendMessage(pendingMessage.text)
  }, [pendingMessage?.id, pageContextResolved, hydrated])

  const containerStyle = embedded
    ? { display: 'flex', flexDirection: 'column' as const, flex: 1, overflow: 'hidden' }
    : {
        display: 'flex',
        flexDirection: 'column' as const,
        height: 'min(82vh, 760px)',
        minHeight: 'min(560px, calc(100vh - 7rem))',
        maxWidth: 860,
        margin: '0 auto',
        border: '1px solid var(--border)',
        borderRadius: 8,
        overflow: 'hidden',
        background: 'var(--bg-card)',
        boxShadow: 'var(--shadow-floating)',
      }
  // 在文章頁：前三題問眼前這篇（套模板，不呼叫 LLM），最後一題留給全站；「換題目」只換全站那題
  const pageQuestions = activePage
    ? [
        t('chat.page.q.summary'),
        activePage.section
          ? t('chat.page.q.section', { section: activePage.section })
          : activePage.term
            ? t('chat.page.q.term', { term: activePage.term })
            : t('chat.page.q.audience'),
        t('chat.page.q.related'),
      ]
    : []
  const visibleSuggestions = buildVisibleSuggestions(pageQuestions, suggestionPool, suggestionPage)

  // Suggested questions are a compact set of prompts, not full-width pill controls.
  const suggestions = messages.length === 1 && !loading ? (
    <section className="chat-suggestions" aria-label={t('chat.suggestions.title')}>
      <div className="chat-suggestions-heading">
        <span>{t('chat.suggestions.title')}</span>
        <button
          type="button"
          onClick={() => setSuggestionPage(page => page + 1)}
          className="chat-suggestions-refresh"
          aria-label={t('chat.suggestions.refreshAria')}
        >
          <RefreshCwIcon className="chat-suggestions-refresh-icon" />
          {t('chat.suggestions.refresh')}
        </button>
      </div>
      <div className="chat-suggestions-list">
        {visibleSuggestions.map((question) => (
          <button key={question} type="button" onClick={() => void sendMessage(question)} className="chat-suggestion">
            <span>{question}</span><span className="chat-suggestion-arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
    </section>
  ) : null

  // chip 整段對話都留著（不只空狀態），讀者隨時看得到 AI 以哪篇為脈絡、也隨時能拿掉
  // 放在輸入框正上方、跟輸入框同一塊底：它描述的是「這次問題帶什麼脈絡」，不是另一個區塊
  const pageChip = activePage ? (
    <div role="region" aria-label={`${t('chat.page.chip')} ${activePage.title}`} className="chat-page-chip">
      <svg className="chat-page-chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5M9 13h6M9 17h4" />
      </svg>
      <span className="chat-page-chip-label">{t('chat.page.chip')}</span>
      <span className="chat-page-chip-title" title={activePage.title}>{activePage.title}</span>
      <button
        type="button"
        onClick={() => setPageDismissed(true)}
        className="chat-page-chip-remove"
        aria-label={t('chat.page.remove')}
        title={t('chat.page.remove')}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  ) : null

  return (
    <ChatLocaleProvider lang={lang} pageSlug={activePage?.slug}>
    <div className={`chat-widget${embedded ? ' is-embedded' : ''}`} style={containerStyle}>
      <ChatHeader
        status={loading ? 'streaming' : 'idle'}
        subtitle={t('chat.widget.subtitle')}
        onExpandToggle={onExpandToggle}
        isExpanded={isExpanded}
        onClose={onClose}
        extraActions={<>
          <ChatHeaderToolbar
            messages={messages}
            onNewChat={handleNewChat}
          />
          <CloudChatHistory messages={messages} threadId={threadId.current} loading={loading} lang={lang} onLoad={transcript => {
        abortRef.current?.abort(); abortRef.current = null;
        threadId.current = transcript.threadId;
        try { browserStorage()?.setItem('chat_thread_id', transcript.threadId); } catch { /* local storage unavailable */ }
        setMessages([welcome, ...transcript.messages]); setRemaining(null); setPageDismissed(true);
      }} />
        </>
        }
      />
      <ChatThread
        messages={messages}
        loading={loading}
        onSend={sendMessage}
        onStop={handleStop}
        onRetry={handleRetry}
        beforeComposer={suggestions}
        composerTop={pageChip}
        footerNote={
          <>
            <span>{remaining === 0 ? t('chat.quota.exhausted') : t('chat.disclaimer')}</span>
            {remaining !== null && (
              <div className="ml-auto w-40 shrink-0">
                <QuotaIndicator remaining={remaining} limit={DAILY_LIMIT} />
              </div>
            )}
          </>
        }
        inputRef={inputRef}
        quotaExhausted={remaining === 0}
      />
    </div>
    </ChatLocaleProvider>
  )
})

export type { ChatWidgetProps }
export { ChatWidget }

function RefreshCwIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </svg>
  )
}

