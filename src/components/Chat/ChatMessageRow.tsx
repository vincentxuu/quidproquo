import { type CSSProperties, type ReactNode, useEffect, useMemo, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { CheckIcon, CopyIcon, RotateCcwIcon } from 'lucide-react'
import { ActivityLine } from './Activity'
import { useChatLocale } from './locale'
import type { Message as ChatMessage } from './types'

type LinkLike =
  | string
  | {
      title?: unknown
      label?: unknown
      url?: unknown
      source_url?: unknown
      slug?: unknown
      description?: unknown
    }

interface NormalizedLink {
  title: string
  url: string
  description?: string
}

export function ChatMessageRow({ message: msg, onRetry }: { message: ChatMessage; onRetry?: () => void }) {
  const isAssistant = msg.role === 'assistant'
  // 歡迎語（id 'welcome'）與串流中的回答不給動作列
  const showActions = isAssistant && !msg.streaming && msg.id !== 'welcome' && (Boolean(msg.content) || Boolean(onRetry))

  return (
    <div className={`chat-msg ${isAssistant ? 'chat-msg-assistant' : 'chat-msg-user'}`}>
      {/* 寬版：頭像在左欄；窄版：頭像＋名字收成回答上方一行，正文鐵滿整欄（切換見 chat.css 的 container query） */}
      {isAssistant && (
        <div className="chat-msg-author">
          <Avatar role="assistant" />
          <span className="chat-msg-name" aria-hidden="true">Ask AI</span>
        </div>
      )}
      <div className={isAssistant ? 'chat-msg-panel' : 'chat-msg-bubble'}>
        {isAssistant && (
          <ActivityLine steps={msg.steps} streaming={msg.streaming === true} hasContent={Boolean(msg.content)} />
        )}
        <div className="chat-msg-content">
          {msg.content ? <MarkdownContent content={msg.content} role={msg.role} /> : null}
          {msg.sources && msg.sources.length > 0 && <LinkSection countKey="chat.sources.count" links={msg.sources} />}
          {msg.related && msg.related.length > 0 && <LinkSection countKey="chat.related.count" links={msg.related} />}
        </div>
        {showActions && <MessageActions content={msg.error ? '' : msg.content} onRetry={onRetry} />}
      </div>
      {!isAssistant && <Avatar role="user" />}
    </div>
  )
}

function MessageActions({ content, onRetry }: { content: string; onRetry?: () => void }) {
  const { t } = useChatLocale()
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (copyState === 'idle') return
    const timer = setTimeout(() => setCopyState('idle'), 1800)
    return () => clearTimeout(timer)
  }, [copyState])

  const copy = () => {
    if (!navigator.clipboard?.writeText) {
      setCopyState('failed')
      return
    }
    navigator.clipboard.writeText(content).then(
      () => setCopyState('copied'),
      () => setCopyState('failed'),
    )
  }

  const copyStatusText = copyState === 'copied'
    ? t('chat.action.copied')
    : copyState === 'failed'
      ? t('chat.action.copyFailed')
      : ''

  return (
    <div className="chat-message-actions">
      {onRetry && (
        <button type="button" className="chat-message-action" onClick={onRetry}>
          <RotateCcwIcon className="size-3.5" aria-hidden="true" />
          {t('chat.action.retry')}
        </button>
      )}
      {content && (
        <button
          type="button"
          className="chat-message-action"
          onClick={copy}
          aria-label={copyStatusText || t('chat.action.copyAnswer')}
          title={copyStatusText || t('chat.action.copyAnswer')}
        >
          {copyState === 'copied' ? <CheckIcon className="size-3.5" aria-hidden="true" /> : <CopyIcon className="size-3.5" aria-hidden="true" />}
          {copyStatusText && <span>{copyStatusText}</span>}
        </button>
      )}
      <span className="sr-only" role="status">{copyStatusText}</span>
    </div>
  )
}

function Avatar({ role }: { role: 'user' | 'assistant' }) {
  // DiceBear 產生後存成本地檔（public/chat/），不再每次打第三方
  const src = role === 'user' ? '/chat/avatar-reader.svg' : '/chat/avatar-ask-ai.svg'
  const alt = role === 'user' ? 'You' : 'Ask AI'

  return <img src={src} alt={alt} className="chat-msg-avatar" loading="lazy" referrerPolicy="no-referrer" />
}

interface LinkFallbacks {
  source: string
  post: string
}

function MarkdownContent({ content, role }: { content: string; role: 'user' | 'assistant' }) {
  const { t } = useChatLocale()
  const fallbacks = useMemo<LinkFallbacks>(() => ({ source: t('chat.link.source'), post: t('chat.link.post') }), [t])
  const normalized = useMemo(() => normalizeMarkdownInput(content, fallbacks), [content, fallbacks])
  const linkColor = role === 'user' ? 'var(--brand-700)' : 'var(--brand-500)'

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      skipHtml
      components={{
        a: ({ href, children }) => (
          <a href={href} target="_blank" rel="noopener noreferrer" style={{ ...styles.link, color: linkColor }}>
            {formatLinkChildren(href, children, fallbacks)}
          </a>
        ),
        strong: ({ children }) => <strong style={styles.strong}>{children}</strong>,
        em: ({ children }) => <em style={styles.emphasis}>{children}</em>,
        blockquote: ({ children }) => <blockquote style={styles.blockquote}>{children}</blockquote>,
        table: ({ children }) => (
          <div style={styles.tableScroller}>
            <table style={styles.table}>{children}</table>
          </div>
        ),
        th: ({ children }) => <th style={styles.tableHeader}>{children}</th>,
        td: ({ children }) => <td style={styles.tableCell}>{children}</td>,
        code: ({ children, className }) => {
          const isBlock = Boolean(className)
          return (
            <code style={isBlock ? styles.codeBlock : styles.inlineCode} className={className}>
              {children}
            </code>
          )
        },
        pre: ({ children }) => <pre style={styles.pre}>{children}</pre>,
      }}
    >
      {normalized}
    </ReactMarkdown>
  )
}

function LinkSection({ countKey, links }: { countKey: 'chat.sources.count' | 'chat.related.count'; links: LinkLike[] }) {
  const { t, pageSlug } = useChatLocale()
  const isCurrent = (link: NormalizedLink) => Boolean(pageSlug) && link.url.replace(/\/+$/, '').endsWith(`/posts/${pageSlug}`)
  const allLinks = normalizeLinks(links)
  // 目前文章排第一，讀者一眼確認 AI 真的讀了眼前這篇
  const normalizedLinks = [...allLinks.filter(isCurrent), ...allLinks.filter(link => !isCurrent(link))]
  if (normalizedLinks.length === 0) return null

  // 預設收合成一行「參考了 N 篇文章」，點開才列卡片
  return (
    <details className="chat-msg-links">
      <summary>{t(countKey, { n: normalizedLinks.length })}</summary>
      <div style={styles.linkList}>
        {normalizedLinks.map((link, index) => (
          <a key={`${link.url}:${link.title}`} href={link.url} target="_blank" rel="noopener noreferrer" style={styles.linkCard}>
            <span style={styles.linkIndex}>{String(index + 1).padStart(2, '0')}</span>
            <span style={styles.linkBody}>
              <span style={styles.linkTitle}>{link.title}</span>
              {isCurrent(link) && <small style={styles.linkCurrent}>{t('chat.sources.current')}</small>}
              {link.description && <small style={styles.linkDescription}>{link.description}</small>}
            </span>
          </a>
        ))}
      </div>
    </details>
  )
}

const styles: Record<string, CSSProperties> = {
  strong: {
    fontWeight: 700,
  },
  emphasis: {
    color: 'inherit',
  },
  link: {
    textDecoration: 'underline',
    textUnderlineOffset: '0.18em',
    fontWeight: 600,
  },
  blockquote: {
    margin: '0 0 0.9rem',
    padding: '0.05rem 0 0.05rem 0.85rem',
    borderLeft: '3px solid var(--brand-300)',
    color: 'var(--text-secondary)',
  },
  pre: {
    margin: '0 0 0.9rem',
    maxWidth: '100%',
    overflowX: 'auto' as const,
    borderRadius: 8,
    background: 'var(--bg-code)',
    border: '1px solid var(--border)',
  },
  codeBlock: {
    display: 'block',
    padding: '0.9rem',
    color: 'var(--code-text)',
    fontSize: '0.82rem',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    whiteSpace: 'pre' as const,
  },
  inlineCode: {
    padding: '0.12rem 0.3rem',
    borderRadius: 4,
    background: 'var(--bg-subtle)',
    color: 'var(--text-primary)',
    fontSize: '0.9em',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
  tableScroller: {
    maxWidth: '100%',
    overflowX: 'auto',
    margin: '0 0 0.95rem',
    border: '1px solid var(--border)',
    borderRadius: 8,
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.88rem',
    lineHeight: 1.55,
  },
  tableHeader: {
    padding: '0.55rem 0.65rem',
    textAlign: 'left',
    background: 'var(--bg-subtle)',
    borderBottom: '1px solid var(--border)',
    fontWeight: 700,
    whiteSpace: 'nowrap',
  },
  tableCell: {
    padding: '0.55rem 0.65rem',
    borderTop: '1px solid var(--border)',
    verticalAlign: 'top',
  },
  linkList: {
    marginTop: '0.55rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '0.5rem',
    minWidth: 0,
    maxWidth: '100%',
  },
  linkCard: {
    display: 'grid',
    gridTemplateColumns: '2rem minmax(0, 1fr)',
    gap: '0.55rem',
    minWidth: 0,
    maxWidth: '100%',
    padding: '0.65rem',
    borderRadius: 8,
    background: 'var(--bg-subtle)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    textDecoration: 'none',
    overflowWrap: 'anywhere' as const,
  },
  linkIndex: {
    color: 'var(--text-muted)',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    fontSize: '0.76rem',
    lineHeight: 1.45,
  },
  linkBody: {
    minWidth: 0,
  },
  linkTitle: {
    display: 'block',
    color: 'var(--text-primary)',
    fontWeight: 700,
    lineHeight: 1.45,
  },
  linkCurrent: {
    display: 'inline-block',
    marginTop: '0.2rem',
    color: 'var(--brand-700)',
    fontSize: '0.7rem',
    fontWeight: 700,
  },
  linkDescription: {
    display: 'block',
    marginTop: '0.2rem',
    color: 'var(--text-secondary)',
    fontWeight: 400,
    lineHeight: 1.45,
  },
}

function normalizeMarkdownInput(content: string, fallbacks: LinkFallbacks): string {
  return compactBareUrls(htmlFragmentsToMarkdown(decodeHtmlEntities(content)), fallbacks).trim()
}

function htmlFragmentsToMarkdown(input: string): string {
  return input
    .replace(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_match, href, text) => {
      const label = stripTags(String(text)).trim() || String(href)
      return `[${label}](${href})`
    })
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, '**$2**')
    .replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, '*$2*')
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, '`$1`')
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<\/li>/gi, '')
    .replace(/<\/?(ul|ol)\b[^>]*>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/?(p|div)\b[^>]*>/gi, '\n\n')
    .replace(/<\/?[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
}

function stripTags(value: string): string {
  return decodeHtmlEntities(value).replace(/<\/?[^>]+>/g, '')
}

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

function compactBareUrls(input: string, fallbacks: LinkFallbacks): string {
  return input.replace(/(^|[\s(])((?:https?:\/\/|\/posts\/)[^\s<>)\]]+)/g, (match, prefix, url, offset, fullText) => {
    if (prefix === '(' && fullText[offset - 1] === ']') return match
    const trailing = String(url).match(/[.,;:!?]+$/)?.[0] ?? ''
    const cleanUrl = String(url).slice(0, String(url).length - trailing.length)
    if (!cleanUrl) return match
    return `${prefix}[${linkTextFromUrl(cleanUrl, fallbacks)}](${cleanUrl})${trailing}`
  })
}

function formatLinkChildren(href: string | undefined, children: ReactNode, fallbacks: LinkFallbacks): ReactNode {
  const text = reactText(children).trim()
  if (!href || !isUrlLike(text)) return children

  return linkTextFromUrl(href, fallbacks)
}

function reactText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(reactText).join('')
  return ''
}

function isUrlLike(value: string): boolean {
  return /^(https?:\/\/|\/posts\/)/.test(value)
}

function linkTextFromUrl(value: string, fallbacks: LinkFallbacks): string {
  try {
    const url = value.startsWith('/posts/') ? new URL(value, 'https://quidproquo.cc') : new URL(value)
    const postSlug = url.pathname.match(/\/posts\/(?:[^/]+\/)?([^/]+)\/?$/)?.[1]
    if (postSlug) return slugToTitle(postSlug, fallbacks.post)
    return url.hostname.replace(/^www\./, '')
  } catch {
    return fallbacks.source
  }
}

function slugToTitle(slug: string, fallback: string): string {
  return slug
    .replace(/^\d{4}-\d{2}-\d{2}-/, '')
    .split('-')
    .filter(Boolean)
    .map((part) => (part.length <= 3 ? part.toUpperCase() : part[0].toUpperCase() + part.slice(1)))
    .join(' ') || fallback
}

function normalizeLinks(items: LinkLike[]): NormalizedLink[] {
  return items
    .map((item) => {
      if (typeof item === 'string') return linkFromString(item)
      if (!item || typeof item !== 'object') return null
      const url = stringValue(item.url) || stringValue(item.source_url) || slugToPostUrl(stringValue(item.slug))
      if (!url) return null
      return {
        title: stringValue(item.title) || stringValue(item.label) || url,
        url,
        description: stringValue(item.description),
      }
    })
    .filter((link): link is NormalizedLink => Boolean(link))
}

function linkFromString(value: string): NormalizedLink | null {
  const markdownLink = value.match(/\[([^\]]+)\]\(([^)]+)\)/)
  if (markdownLink) return { title: markdownLink[1], url: markdownLink[2] }
  const trimmed = value.trim()
  if (!trimmed) return null
  if (/^https?:\/\//.test(trimmed) || trimmed.startsWith('/')) return { title: trimmed, url: trimmed }
  return { title: trimmed, url: `#` }
}

function slugToPostUrl(slug: string): string {
  if (!slug) return ''
  return slug.startsWith('/posts/') ? slug : `/posts/${slug}`
}

function stringValue(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

