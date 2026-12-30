import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AGENT_ADAPTER_META, AGENT_FRAMEWORKS, type AgentFramework } from '@/lib/agent-runtime/types'
import { SUPPORTED_PROVIDERS, type RagProvider } from '@/lib/retrieval/providers'

interface CatalogModel {
  provider: string
  model: string
  displayName?: string
  enabled?: boolean
}

const CUSTOM_MODEL_OPTION = '__custom__'

function matchesSelectedProvider(modelProvider: string, selected: RagProvider | ''): boolean {
  if (!selected) return true
  if (selected === 'google' || selected === 'gemini') {
    return modelProvider === 'google' || modelProvider === 'gemini'
  }
  return modelProvider === selected
}

interface RunMeta {
  engine: string
  framework: string | null
  model: string | null
  routeEntry: number | null
  isFallback: boolean
  disableFallback: boolean
  durationMs: number
  turns: number | null
  toolCalls: number | null
  forcedFinish: boolean | null
}

interface LabResult {
  framework: AgentFramework
  status: 'pending' | 'running' | 'success' | 'error'
  text: string
  steps: string[]
  error?: string
  usage?: { input: number; output: number }
  meta?: RunMeta
}

const PRESET_QUERIES = [
  '幫我整理這個部落格談 RAG 評估的核心重點',
  '這個部落格寫過哪些 Cloudflare D1 或 Workers 踩坑？',
  '比較 LangGraph 與手寫 agent loop 的取捨',
]

function parseSseBlock(block: string): { type: string; data: unknown } | null {
  const lines = block.split('\n')
  let type = 'token'
  let raw = ''
  for (const line of lines) {
    if (line.startsWith('event:')) type = line.slice(6).trim()
    else if (line.startsWith('data:')) raw = line.slice(5).trim()
  }
  if (!raw) return null
  try {
    return { type, data: JSON.parse(raw) }
  } catch {
    return null
  }
}

export function AgentLab() {
  const [query, setQuery] = useState(PRESET_QUERIES[0])
  const [selected, setSelected] = useState<AgentFramework[]>(['native', 'ai-sdk'])
  const [provider, setProvider] = useState<RagProvider | ''>('')
  const [model, setModel] = useState('')
  const [customModelMode, setCustomModelMode] = useState(false)
  const [catalogModels, setCatalogModels] = useState<CatalogModel[]>([])
  const [catalogLoading, setCatalogLoading] = useState(true)
  const [disableFallback, setDisableFallback] = useState(true)
  const [running, setRunning] = useState(false)
  const [results, setResults] = useState<LabResult[]>([])
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/admin/settings/models')
      .then(resp => (resp.ok ? resp.json() : null) as Promise<{ catalog?: { models?: CatalogModel[] } } | null>)
      .then(payload => {
        if (cancelled || !Array.isArray(payload?.catalog?.models)) return
        setCatalogModels(payload.catalog.models)
      })
      .catch(() => { /* keep custom input available */ })
      .finally(() => {
        if (!cancelled) setCatalogLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  const modelOptions = useMemo(() => {
    const seen = new Set<string>()
    const list: CatalogModel[] = []
    const sorted = [...catalogModels].sort((a, b) => Number(b.enabled !== false) - Number(a.enabled !== false))
    for (const item of sorted) {
      if (!matchesSelectedProvider(item.provider, provider)) continue
      if (seen.has(item.model)) continue
      seen.add(item.model)
      list.push(item)
    }
    return list
  }, [catalogModels, provider])

  const toggleFramework = (fw: AgentFramework) => {
    setSelected(prev =>
      prev.includes(fw) ? prev.filter(item => item !== fw) : [...prev, fw],
    )
  }

  const updateResult = (framework: AgentFramework, patch: (prev: LabResult) => LabResult) => {
    setResults(prev => prev.map(item => (item.framework === framework ? patch(item) : item)))
  }

  const runSingle = async (framework: AgentFramework, message: string, signal: AbortSignal) => {
    updateResult(framework, r => ({ ...r, status: 'running', text: '', steps: [], error: undefined }))
    const resp = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        thread_id: `agent-lab-${framework}-${crypto.randomUUID()}`,
        pipelineEngine: 'agent',
        agentFramework: framework,
        cacheMode: 'bypass',
        ...(provider ? { provider } : {}),
        ...(model.trim() ? { model: model.trim() } : {}),
        ...(disableFallback ? { disableFallback: true } : {}),
      }),
      signal,
    })

    if (!resp.ok) {
      const payload = (await resp.json().catch(() => ({}))) as { message?: string; error?: string }
      throw new Error(payload.message ?? payload.error ?? `HTTP ${resp.status}`)
    }
    if (!resp.body) throw new Error('Empty response stream')

    const reader = resp.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    let terminated = false

    const handleEvent = (ev: { type: string; data: unknown }) => {
      const data = ev.data as Record<string, unknown>
      if (ev.type === 'token' && typeof data.text === 'string') {
        const chunk = data.text
        updateResult(framework, r => ({ ...r, text: r.text + chunk }))
      } else if (ev.type === 'step' && typeof data.agent === 'string') {
        const label = data.agent
        updateResult(framework, r => ({ ...r, steps: [...r.steps, label] }))
      } else if (ev.type === 'done') {
        terminated = true
        const usage = data.usage as { input: number; output: number } | undefined
        const meta = data.run_meta as RunMeta | undefined
        updateResult(framework, r => ({ ...r, status: 'success', usage, meta }))
      } else if (ev.type === 'error') {
        terminated = true
        const msg = typeof data.message === 'string' ? data.message.split('\n')[0] : 'Stream error'
        updateResult(framework, r => ({ ...r, status: 'error', error: msg }))
      }
    }

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      const blocks = buffer.split('\n\n')
      buffer = blocks.pop() ?? ''
      for (const block of blocks) {
        const ev = parseSseBlock(block)
        if (ev) handleEvent(ev)
      }
    }
    if (buffer.trim()) {
      const ev = parseSseBlock(buffer)
      if (ev) handleEvent(ev)
    }
    if (!terminated) {
      updateResult(framework, r => ({
        ...r,
        status: 'error',
        error: '串流在收到 done 事件前中斷',
      }))
    }
  }

  const handleRun = useCallback(async () => {
    const message = query.trim()
    if (!message || selected.length === 0 || running) return
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setRunning(true)
    setResults(selected.map(framework => ({ framework, status: 'pending', text: '', steps: [] })))

    try {
      // 依序執行，避免同時打爆免費模型配額
      for (const framework of selected) {
        if (controller.signal.aborted) break
        try {
          await runSingle(framework, message, controller.signal)
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') {
            updateResult(framework, r => ({ ...r, status: 'error', error: '已取消' }))
            break
          }
          const msg = err instanceof Error ? err.message : String(err)
          updateResult(framework, r => ({ ...r, status: 'error', error: msg }))
        }
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null
      setRunning(false)
    }
  }, [query, selected, provider, model, disableFallback, running])

  const handleStop = () => {
    abortRef.current?.abort()
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-border bg-card p-5 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-foreground">測試條件（僅影響本次請求，不改動全域設定）</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            透過 <code>POST /api/chat</code> 的管理員單次覆寫依序執行，自動繞過 semantic cache；勾選「鎖定模型／引擎」可避免備援掩蓋真實差異。
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor="agent-lab-query" className="block text-sm font-medium text-foreground">測試問題</label>
          <textarea
            id="agent-lab-query"
            rows={2}
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          />
          <div className="flex flex-wrap gap-2">
            {PRESET_QUERIES.map(preset => (
              <button
                key={preset}
                type="button"
                onClick={() => setQuery(preset)}
                className="rounded-md border border-border bg-muted px-2.5 py-1 text-xs text-foreground transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-foreground">選擇要比較的 Agent 框架（來自 AGENT_ADAPTER_META）</legend>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {AGENT_FRAMEWORKS.map(fw => {
              const meta = AGENT_ADAPTER_META[fw]
              const checked = selected.includes(fw)
              return (
                <label
                  key={fw}
                  className={`flex cursor-pointer items-start gap-2.5 rounded-md border p-3 text-sm transition-colors ${
                    checked ? 'border-primary bg-muted/60' : 'border-border bg-background hover:border-primary/60'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleFramework(fw)}
                    className="mt-0.5"
                  />
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 font-medium text-foreground">
                      <span>{meta.label}</span>
                      <span className="rounded bg-muted px-1.5 py-0.5 text-xs font-normal text-muted-foreground">{fw}</span>
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">{meta.summary}</span>
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="agent-lab-provider" className="mb-1 block text-xs font-medium text-muted-foreground">
              指定 Provider（選填）
            </label>
            <select
              id="agent-lab-provider"
              value={provider}
              onChange={e => {
                setProvider(e.target.value as RagProvider | '')
                setModel('')
                setCustomModelMode(false)
              }}
              className="w-full rounded-md border border-border bg-background px-2.5 py-2 text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <option value="">依路由預設</option>
              {SUPPORTED_PROVIDERS.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label htmlFor="agent-lab-model" className="block text-xs font-medium text-muted-foreground">
              指定 Model（選填）
            </label>
            <select
              id="agent-lab-model"
              value={customModelMode ? CUSTOM_MODEL_OPTION : model}
              onChange={e => {
                const value = e.target.value
                if (value === CUSTOM_MODEL_OPTION) {
                  setCustomModelMode(true)
                  return
                }
                setCustomModelMode(false)
                setModel(value)
              }}
              className="w-full rounded-md border border-border bg-background px-2.5 py-2 text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <option value="">{catalogLoading ? '載入模型清單中…' : '依 Provider 預設'}</option>
              {modelOptions.map(item => (
                <option key={`${item.provider}:${item.model}`} value={item.model}>
                  {item.displayName && item.displayName !== item.model
                    ? `${item.displayName} (${item.model})`
                    : item.model}
                  {item.enabled === false ? ' [停用]' : ''}
                </option>
              ))}
              <option value={CUSTOM_MODEL_OPTION}>自訂模型 ID…</option>
            </select>
            {customModelMode && (
              <input
                type="text"
                aria-label="自訂 Model ID"
                value={model}
                onChange={e => setModel(e.target.value)}
                placeholder="例如 gemini-3.8-flash"
                className="w-full rounded-md border border-border bg-background px-2.5 py-2 text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              />
            )}
          </div>
          <div className="flex items-start sm:pt-6">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
              <input
                type="checkbox"
                checked={disableFallback}
                onChange={e => setDisableFallback(e.target.checked)}
              />
              鎖定模型／引擎（停用備援）
            </label>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void handleRun()}
            disabled={running || selected.length === 0 || !query.trim()}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {running ? '比較執行中…' : `並排執行比較（${selected.length}）`}
          </button>
          {running && (
            <button
              type="button"
              onClick={handleStop}
              className="rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              停止
            </button>
          )}
          <span className="text-xs text-muted-foreground">
            自建新框架步驟見 <code>src/lib/agent-runtime/adapters/README.md</code>
          </span>
        </div>
      </section>

      {results.length > 0 && (
        <section className="grid gap-4 lg:grid-cols-2" aria-live="polite">
          {results.map(res => {
            const meta = AGENT_ADAPTER_META[res.framework]
            return (
              <article key={res.framework} className="flex flex-col rounded-lg border border-border bg-card p-4 space-y-3">
                <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{meta.label} <span className="font-mono text-xs font-normal text-muted-foreground">{res.framework}</span></h3>
                  </div>
                  <span className="rounded bg-muted px-2 py-0.5 text-xs text-foreground">
                    {res.status === 'pending' && '排隊中'}
                    {res.status === 'running' && '執行中…'}
                    {res.status === 'success' && '完成'}
                    {res.status === 'error' && '失敗'}
                  </span>
                </header>

                {res.meta && (
                  <dl className="grid grid-cols-2 gap-x-3 gap-y-1 rounded-md bg-muted/50 p-2.5 text-xs sm:grid-cols-3">
                    <div className="col-span-2 sm:col-span-3">
                      <dt className="inline text-muted-foreground">模型：</dt>
                      <dd className="inline font-mono text-foreground">{res.meta.model ?? '—'}</dd>
                      {res.meta.isFallback && (
                        <span className="ml-1.5 rounded bg-destructive/15 px-1.5 py-0.5 text-xs font-medium text-destructive">
                          已觸發備援
                        </span>
                      )}
                    </div>
                    <div>
                      <dt className="inline text-muted-foreground">耗時：</dt>
                      <dd className="inline text-foreground">{(res.meta.durationMs / 1000).toFixed(2)}s</dd>
                    </div>
                    <div>
                      <dt className="inline text-muted-foreground">Turns：</dt>
                      <dd className="inline text-foreground">{res.meta.turns ?? '—'}</dd>
                    </div>
                    <div>
                      <dt className="inline text-muted-foreground">Tools：</dt>
                      <dd className="inline text-foreground">{res.meta.toolCalls ?? '—'}</dd>
                    </div>
                    <div>
                      <dt className="inline text-muted-foreground">Tokens：</dt>
                      <dd className="inline text-foreground">{res.usage ? `${res.usage.input}/${res.usage.output}` : '—'}</dd>
                    </div>
                    <div>
                      <dt className="inline text-muted-foreground">強制收尾：</dt>
                      <dd className="inline text-foreground">{res.meta.forcedFinish === null ? '—' : res.meta.forcedFinish ? '是' : '否'}</dd>
                    </div>
                  </dl>
                )}

                {res.steps.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {res.steps.map((step, i) => (
                      <span key={`${step}-${i}`} className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
                        {step}
                      </span>
                    ))}
                  </div>
                )}

                {res.error && (
                  <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                    {res.error}
                  </p>
                )}

                <div className="max-h-72 overflow-y-auto whitespace-pre-wrap rounded-md bg-background p-3 text-sm leading-relaxed text-foreground">
                  {res.text || (res.status === 'running' ? '等待回覆…' : res.status === 'pending' ? '尚未開始' : '（無輸出）')}
                </div>
              </article>
            )
          })}
        </section>
      )}
    </div>
  )
}
