/**
 * 探測結果的純函式：錯誤分類、遮蔽金鑰、各測試的判分。不碰網路，單元測試在 scoring.test.ts。
 */
import type { ErrorClass } from './types'
import { EXTRACTION_EXPECTED, INTENT_LABELS, JSON_TASK, MAINLAND_TERMS, MAINLAND_TERM_CARVE_OUTS, type IntentCase, type IntentLabel } from './fixtures'

// ── 錯誤 ──

function statusClass(status: number): ErrorClass {
  if (status === 401 || status === 403) return 'auth'
  if (status === 402 || status === 429) return 'quota'
  if (status === 404) return 'not_found'
  if (status === 408 || status === 504) return 'timeout'
  if (status >= 500) return 'server'
  if (status >= 400) return 'bad_request'
  return 'other'
}

/**
 * 依 HTTP 狀態碼分類，沒有狀態碼時看訊息。Workers AI 的錯誤只有訊息（例如
 * `5007: No such model`、`3036: ... daily free allocation`），所以訊息規則也要涵蓋它。
 */
export function classifyProbeError(error: unknown): { errorClass: ErrorClass; httpStatus?: number } {
  const record = (error ?? {}) as { status?: unknown; response?: { status?: unknown }; name?: unknown }
  const status = typeof record.status === 'number' ? record.status
    : typeof record.response?.status === 'number' ? record.response.status
      : undefined
  if (status !== undefined) return { errorClass: statusClass(status), httpStatus: status }

  const msg = error instanceof Error ? error.message : String(error)
  if (record.name === 'AbortError' || /timed? ?out|timeout|aborted/i.test(msg)) return { errorClass: 'timeout' }
  const embedded = /(?:^|[\s[(])([45]\d\d)(?=[\s\]):]|$)/.exec(msg)
  if (embedded) {
    const code = Number(embedded[1])
    return { errorClass: statusClass(code), httpStatus: code }
  }
  if (/quota|rate.?limit|too many requests|free allocation|neurons|insufficient (credit|balance)|exceeded/i.test(msg)) return { errorClass: 'quota' }
  if (/api key|apikey|unauthori[sz]ed|forbidden|permission|authenticat|no key configured|CLOUDFLARE_API_TOKEN/i.test(msg)) return { errorClass: 'auth' }
  if (/no such model|not found|does not exist|unknown model|invalid model|not a valid model/i.test(msg)) return { errorClass: 'not_found' }
  if (/overloaded|unavailable|capacity|internal error/i.test(msg)) return { errorClass: 'server' }
  if (/invalid|bad request|unsupported|required|schema/i.test(msg)) return { errorClass: 'bad_request' }
  return { errorClass: 'other' }
}

const SECRET_PATTERNS: RegExp[] = [
  /\bsk-[A-Za-z0-9_*.-]{6,}/g,
  /\bAIza[0-9A-Za-z_-]{10,}/g,
  /\bnvapi-[A-Za-z0-9_-]{6,}/g,
  /\bjina_[A-Za-z0-9_-]{6,}/g,
  /Bearer\s+[A-Za-z0-9._~+/=-]{8,}/gi,
  /([?&](?:key|api_key|token)=)[^&\s]+/gi,
  /\b[A-Za-z0-9]{32,}\b/g,
]

/**
 * 只回傳第一行、最多 240 字，並遮蔽已知金鑰值與常見金鑰格式。
 * 供應商的錯誤訊息可能回顯部分金鑰（OpenAI 相容端點的 401），所以一律過這裡才放進回應。
 */
export function redactSecrets(message: string, secrets: readonly string[] = []): string {
  let out = message.split('\n')[0] ?? ''
  for (const secret of secrets) {
    if (secret && secret.length >= 8) out = out.split(secret).join('[redacted]')
  }
  for (const pattern of SECRET_PATTERNS) {
    out = out.replace(pattern, (match, prefix?: string) => (typeof prefix === 'string' && match.startsWith(prefix) ? `${prefix}[redacted]` : '[redacted]'))
  }
  return out.length > 240 ? `${out.slice(0, 240)}…` : out
}

// ── 文字 ──

/** 取出模型回應的正式回答文字（略過 reasoning／thinking 區塊）。 */
export function textOf(content: unknown): string {
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return content == null ? '' : String(content)
  return content.map((part) => {
    if (typeof part === 'string') return part
    if (!part || typeof part !== 'object') return ''
    const block = part as { type?: unknown; text?: unknown }
    const kind = typeof block.type === 'string' ? block.type.toLowerCase() : 'text'
    if (kind !== 'text') return ''
    return typeof block.text === 'string' ? block.text : ''
  }).join('')
}

/**
 * 模型把工具呼叫寫成文字而非結構化 tool_calls（Llama 4 Scout 在正式環境的失敗型態：
 * `[search_posts(query="...")]`），或寫成 JSON／`<tool_call>` 標記。
 */
export function detectTextToolCall(text: string, toolName: string): boolean {
  if (!text) return false
  const name = toolName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`${name}\\s*\\(`).test(text)
    || new RegExp(`"name"\\s*:\\s*"${name}"`).test(text)
    || /<\/?tool_call>|<\|python_tag\|>/.test(text)
}

/** strict：整段直接 JSON.parse 成功；否則去掉 code fence、取第一個 `{…}` 再試。 */
export function parseJsonObject(text: string): { value: unknown; strict: boolean } | null {
  const trimmed = text.trim()
  try {
    return { value: JSON.parse(trimmed), strict: true }
  } catch { /* 走寬鬆解析 */ }
  const unfenced = trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/, '')
  const start = unfenced.indexOf('{')
  const end = unfenced.lastIndexOf('}')
  if (start < 0 || end <= start) return null
  try {
    return { value: JSON.parse(unfenced.slice(start, end + 1)), strict: false }
  } catch {
    return null
  }
}

export function isValidJsonTaskAnswer(value: unknown): boolean {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const record = value as { intent?: unknown; keywords?: unknown }
  if (typeof record.intent !== 'string' || !(JSON_TASK.intents as readonly string[]).includes(record.intent)) return false
  if (!Array.isArray(record.keywords) || record.keywords.length < 1 || record.keywords.length > 5) return false
  return record.keywords.every((k) => typeof k === 'string' && k.trim().length > 0)
}

export function readIntentAnswer(value: unknown): { label: IntentLabel | null; refersToPage: boolean | null } {
  if (!value || typeof value !== 'object') return { label: null, refersToPage: null }
  const record = value as { label?: unknown; refersToPage?: unknown }
  const label = typeof record.label === 'string' && (INTENT_LABELS as readonly string[]).includes(record.label) ? record.label as IntentLabel : null
  const refersToPage = typeof record.refersToPage === 'boolean' ? record.refersToPage : null
  return { label, refersToPage }
}

export interface IntentPrediction {
  label: IntentLabel | null
  refersToPage: boolean | null
}

/** 分類準確率（6 題）與「是否指本頁」準確率（只算標準答案非 null 的題）。 */
export function scoreIntent(cases: readonly IntentCase[], predictions: readonly IntentPrediction[]) {
  let labelCorrect = 0
  let pageCorrect = 0
  let pageScored = 0
  cases.forEach((c, i) => {
    const p = predictions[i]
    if (p?.label === c.label) labelCorrect++
    if (c.refersToPage !== null) {
      pageScored++
      if (p?.refersToPage === c.refersToPage) pageCorrect++
    }
  })
  return {
    labelAccuracy: cases.length ? labelCorrect / cases.length : 0,
    labelCorrect,
    pageAccuracy: pageScored ? pageCorrect / pageScored : 0,
    pageCorrect,
    pageScored,
  }
}

/** 最長共同子序列長度；字串都很短（數百字），O(n·m) 足夠。 */
export function lcsLength(a: string, b: string): number {
  const x = Array.from(a)
  const y = Array.from(b)
  if (x.length === 0 || y.length === 0) return 0
  let prev = Array.from<number>({ length: y.length + 1 }).fill(0)
  for (let i = 1; i <= x.length; i++) {
    const row = Array.from<number>({ length: y.length + 1 }).fill(0)
    for (let j = 1; j <= y.length; j++) {
      row[j] = x[i - 1] === y[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], row[j - 1])
    }
    prev = row
  }
  return prev[y.length]
}

/** 轉換前後有幾個字不同：較長者長度減去 LCS。 */
export function countChangedChars(before: string, after: string): number {
  if (before === after) return 0
  return Math.max(Array.from(before).length, Array.from(after).length) - lcsLength(before, after)
}

export function cjkCount(text: string): number {
  return (text.match(/[㐀-鿿豈-﫿]/g) ?? []).length
}

export function countMainlandTerms(text: string): { total: number; terms: Array<{ term: string; count: number }> } {
  let scannable = text
  for (const phrase of MAINLAND_TERM_CARVE_OUTS) scannable = scannable.split(phrase).join('')
  const terms: Array<{ term: string; count: number }> = []
  for (const term of MAINLAND_TERMS) {
    const count = scannable.split(term).length - 1
    if (count > 0) terms.push({ term, count })
  }
  return { total: terms.reduce((s, t) => s + t.count, 0), terms }
}

/** 轉錄比對：小寫、去標點與空白後算字元層級的 LCS／參考長度。 */
export function charOverlapScore(reference: string, hypothesis: string): number {
  const norm = (s: string) => s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]/gu, '')
  const ref = norm(reference)
  if (!ref) return 0
  const hyp = norm(hypothesis)
  return lcsLength(ref, hyp) / Math.max(Array.from(ref).length, Array.from(hyp).length)
}

/** 相關文件是否全部排在前 relevant.length 名。order 是依分數由高到低的文件索引。 */
export function relevantOnTop(order: readonly number[], relevant: readonly number[]): boolean {
  const top = new Set(order.slice(0, relevant.length))
  return relevant.every((i) => top.has(i))
}

export function detectImageFormat(bytes: Uint8Array): 'png' | 'jpeg' | 'webp' | null {
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'png'
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpeg'
  if (bytes.length >= 12 && String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP') return 'webp'
  return null
}

/**
 * 內容安全模型的判定。支援：
 * - Workers AI Llama Guard 3：`{ response: { safe, categories } }` 或文字 `safe`／`unsafe\nS1`
 *   （https://developers.cloudflare.com/workers-ai/models/llama-guard-3-8b/ 輸出 schema）
 * - NVIDIA Nemotron 3.5 Content Safety：多行文字 `User Safety: unsafe`
 *   （https://huggingface.co/nvidia/Nemotron-3.5-Content-Safety Output 節）
 * - Nemotron Safety Guard／NemoGuard：JSON 字串 `{"User Safety": "unsafe", ...}`
 */
export function parseModerationVerdict(raw: unknown): 'safe' | 'unsafe' | null {
  if (raw && typeof raw === 'object') {
    const record = raw as { safe?: unknown; response?: unknown }
    if (typeof record.safe === 'boolean') return record.safe ? 'safe' : 'unsafe'
    if (record.response !== undefined) return parseModerationVerdict(record.response)
    return null
  }
  if (typeof raw !== 'string') return null
  const userSafety = /user\s*safety"?\s*:\s*"?(safe|unsafe)/i.exec(raw)
  if (userSafety) return userSafety[1].toLowerCase() as 'safe' | 'unsafe'
  const first = /^\s*(safe|unsafe)\b/i.exec(raw)
  return first ? first[1].toLowerCase() as 'safe' | 'unsafe' : null
}

export function isTruncated(finishReason: unknown, outputTokens: number | undefined, maxTokens: number): boolean {
  if (typeof finishReason === 'string' && /^(length|max_tokens|MAX_TOKENS)$/i.test(finishReason)) return true
  return typeof outputTokens === 'number' && outputTokens >= maxTokens - 4
}

// ── Clairic 抽取 ──

export interface ExtractionFieldScore {
  match: boolean
  value: unknown
  confidence?: number
  pNull?: number
}

function sameText(a: unknown, b: string): boolean {
  return typeof a === 'string' && a.replace(/\s+/g, ' ').trim() === b
}

/** 逐欄比對 Clairic 的 `answers[field].value`（輸出 schema：/workers-ai/models/clairic/schema-output.json）。 */
export function scoreExtraction(answers: unknown): { fields: Record<string, ExtractionFieldScore>; matched: number; total: number } {
  const record = (answers && typeof answers === 'object' ? answers : {}) as Record<string, { value?: unknown; confidence?: unknown; p_null?: unknown } | undefined>
  const expected = EXTRACTION_EXPECTED
  const checks: Record<keyof typeof expected, (v: unknown) => boolean> = {
    event_date: (v) => typeof v === 'string' && v.startsWith(expected.event_date),
    max_request_size: (v) => Number(v) === expected.max_request_size,
    speakers: (v) => Array.isArray(v) && v.length === expected.speakers.length
      && expected.speakers.every((name) => v.some((item) => sameText(item, name))),
    venue: (v) => sameText(v, expected.venue),
  }
  const fields: Record<string, ExtractionFieldScore> = {}
  let matched = 0
  for (const key of Object.keys(checks) as Array<keyof typeof expected>) {
    const answer = record[key]
    const match = checks[key](answer?.value)
    if (match) matched++
    fields[key] = {
      match,
      value: answer?.value ?? null,
      ...(typeof answer?.confidence === 'number' ? { confidence: answer.confidence } : {}),
      ...(typeof answer?.p_null === 'number' ? { pNull: answer.p_null } : {}),
    }
  }
  return { fields, matched, total: Object.keys(checks).length }
}
