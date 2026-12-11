/**
 * 實際呼叫供應商跑探測。只由 /api/admin/models/probe 動態載入，不進對話請求路徑。
 * 模型建構沿用 src/lib/retrieval/model.ts（與 Ask AI、agent 同一條路），非 LLM 的模型照各自文件的呼叫格式。
 */
import { env } from 'cloudflare:workers'
import { HumanMessage, SystemMessage, type BaseMessageLike } from '@langchain/core/messages'
import { createRawModel, type ProviderApiKeys } from '@/lib/retrieval/model'
import type { RagProvider } from '@/lib/retrieval/providers'
import { PROVIDER_KEY_NAMES } from '@/lib/retrieval/provider-key-store'
import {
  ASR_SAMPLE, EXTRACTION_FIELDS, EXTRACTION_STATE, IMAGE_PROMPT, INTENT_CASES, INTENT_CRITERIA, INTENT_LLM_SYSTEM,
  JSON_TASK, LATENCY_TASK, LONG_OUTPUT_TASK, MODERATION_CASES, REFERS_TO_PAGE_QUESTION, RERANK_TASK, TOOL_CALL, ZH_TW_TASK,
  intentState, type IntentLabel,
} from './fixtures'
import {
  charOverlapScore, cjkCount, classifyProbeError, countChangedChars, countMainlandTerms, detectImageFormat,
  detectTextToolCall, isTruncated, isValidJsonTaskAnswer, parseJsonObject, parseModerationVerdict, readIntentAnswer,
  redactSecrets, relevantOnTop, scoreExtraction, scoreIntent, textOf, type IntentPrediction,
} from './scoring'
import { TESTS_BY_TYPE, type CandidateResult, type ProbeCandidate, type TestResult } from './types'

type AiBinding = { run(model: string, input: unknown): Promise<unknown> }

interface LlmModel {
  invoke(messages: BaseMessageLike[], options?: { signal?: AbortSignal }): Promise<unknown>
  stream?(messages: BaseMessageLike[], options?: { signal?: AbortSignal }): Promise<AsyncIterable<unknown>>
  bindTools?(tools: unknown[]): LlmModel
}

interface AiMessageLike {
  content?: unknown
  tool_calls?: Array<{ name?: string; args?: unknown }>
  usage_metadata?: { output_tokens?: number }
  response_metadata?: { finish_reason?: unknown; finishReason?: unknown }
}

export interface ProbeContext {
  apiKeys: ProviderApiKeys
  ai?: AiBinding
  repeat: number
  /** 所有金鑰值，錯誤訊息遮蔽用。 */
  secrets: string[]
}

class ProbeHttpError extends Error {
  constructor(message: string, readonly status: number) {
    super(message)
  }
}

const DEFAULT_TIMEOUT_MS = 30_000
const LONG_TIMEOUT_MS = 90_000

// ── 共用 ──

/** 呼叫逾時就中止並丟出 timeout 錯誤；binding 呼叫不吃 signal，只靠 race 結束等待。 */
async function withDeadline<T>(timeoutMs: number, run: (signal: AbortSignal) => Promise<T>): Promise<T> {
  const controller = new AbortController()
  let timer: ReturnType<typeof setTimeout> | undefined
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort()
      reject(new Error(`timed out after ${timeoutMs}ms`))
    }, timeoutMs)
  })
  try {
    return await Promise.race([run(controller.signal), deadline])
  } finally {
    clearTimeout(timer)
  }
}

async function runTest(ctx: ProbeContext, body: () => Promise<Omit<TestResult, 'latencyMs'> & { latencyMs?: number }>): Promise<TestResult> {
  const start = Date.now()
  try {
    const result = await body()
    return { ...result, latencyMs: result.latencyMs ?? Date.now() - start }
  } catch (error) {
    const { errorClass, httpStatus } = classifyProbeError(error)
    const message = error instanceof Error ? error.message : String(error)
    return {
      ok: false,
      latencyMs: Date.now() - start,
      error: redactSecrets(message, ctx.secrets),
      errorClass,
      ...(httpStatus !== undefined ? { httpStatus } : {}),
      detail: {},
    }
  }
}

/** 供應商的錯誤本文可能回顯金鑰，只取 JSON 裡的 message 欄位，交給 runTest 遮蔽。 */
async function postJson(url: string, headers: Record<string, string>, body: unknown, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal,
  })
  if (!response.ok) {
    let message = ''
    try {
      const payload = await response.json() as { error?: { message?: unknown } | string; message?: unknown; detail?: unknown }
      const err = payload.error
      message = typeof err === 'string' ? err : typeof err?.message === 'string' ? err.message : typeof payload.message === 'string' ? payload.message : typeof payload.detail === 'string' ? payload.detail : ''
    } catch { /* 本文不是 JSON */ }
    throw new ProbeHttpError(`HTTP ${response.status}${message ? `: ${message.slice(0, 160)}` : ''}`, response.status)
  }
  return response.json()
}

function geminiKey(keys: ProviderApiKeys): string | undefined {
  return keys.gemini || keys.google || keys.GEMINI_API_KEY || keys.GOOGLE_API_KEY
}

/** 候選需要但沒設定的金鑰（或 binding）；null 表示可以跑。 */
export function missingKeyFor(candidate: ProbeCandidate, ctx: Pick<ProbeContext, 'apiKeys' | 'ai'>): string | null {
  const keys = ctx.apiKeys
  if (candidate.provider === 'cloudflare') return ctx.ai ? null : 'AI binding'
  if (candidate.provider === 'jina') return keys.JINA_API_KEY ? null : 'JINA_API_KEY'
  if (candidate.provider === 'gemini' || candidate.provider === 'google') return geminiKey(keys) ? null : 'GEMINI_API_KEY'
  const names = PROVIDER_KEY_NAMES[candidate.provider]
  if (!names) return `unsupported provider ${candidate.provider}`
  return keys[candidate.provider] || names.some((n) => keys[n]) ? null : names[0]
}

async function readAllBytes(stream: ReadableStream<Uint8Array>): Promise<Uint8Array> {
  return new Uint8Array(await new Response(stream).arrayBuffer())
}

function base64ToBytes(value: string): Uint8Array {
  const clean = value.replace(/^data:[^,]*,/, '')
  const binary = atob(clean)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  return btoa(binary)
}

/** Workers AI 的二進位輸出可能是 stream、ArrayBuffer、Uint8Array 或 `{ image|audio: base64 }`。 */
async function binaryOutput(result: unknown, field: 'image' | 'audio'): Promise<Uint8Array> {
  if (result instanceof ReadableStream) return readAllBytes(result)
  if (result instanceof Uint8Array) return result
  if (result instanceof ArrayBuffer) return new Uint8Array(result)
  if (result && typeof result === 'object') {
    const value = (result as Record<string, unknown>)[field]
    if (typeof value === 'string') return base64ToBytes(value)
  }
  if (typeof result === 'string') return base64ToBytes(result)
  throw new Error(`unexpected ${field} output shape`)
}

function median(values: number[]): number {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2)
}

// ── LLM ──

function buildLlm(candidate: ProbeCandidate, maxTokens: number, ctx: ProbeContext): LlmModel {
  const route = { provider: candidate.provider as RagProvider, model: candidate.model, fallback: false }
  // 每個測試當一段對話：OpenCode Go 沒有 session ID 的請求不收。
  return createRawModel(maxTokens, { route, apiKeys: ctx.apiKeys, sessionId: crypto.randomUUID() }) as unknown as LlmModel
}

async function invokeLlm(model: LlmModel, messages: BaseMessageLike[], timeoutMs = DEFAULT_TIMEOUT_MS) {
  const start = Date.now()
  const message = await withDeadline(timeoutMs, (signal) => model.invoke(messages, { signal })) as AiMessageLike
  const meta = message.response_metadata ?? {}
  return {
    message,
    text: textOf(message.content),
    outputTokens: message.usage_metadata?.output_tokens,
    finishReason: meta.finish_reason ?? meta.finishReason,
    ms: Date.now() - start,
  }
}

function preview(text: string, length = 160): string {
  return text.length > length ? `${text.slice(0, length)}…` : text
}

async function testToolCall(c: ProbeCandidate, ctx: ProbeContext): Promise<TestResult> {
  return runTest(ctx, async () => {
    // 與 agent 相同：createRawModel(...).bindTools。Workers AI 沒有 API token 時沒有 bindTools，正式環境也當作不支援。
    const model = buildLlm(c, 512, ctx)
    if (typeof model.bindTools !== 'function') {
      throw new Error('model has no bindTools (Workers AI tool calling needs CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID)')
    }
    const bound = model.bindTools([{
      type: 'function',
      function: {
        name: TOOL_CALL.toolName,
        description: 'Search the quidproquo.cc blog posts by keywords.',
        parameters: { type: 'object', properties: { query: { type: 'string', description: 'search keywords' } }, required: ['query'] },
      },
    }])
    const { message, text, ms } = await invokeLlm(bound, [new SystemMessage(TOOL_CALL.system), new HumanMessage(TOOL_CALL.user)])
    const calls = Array.isArray(message.tool_calls) ? message.tool_calls : []
    const call = calls.find((tc) => tc.name === TOOL_CALL.toolName)
    const args = call?.args && typeof call.args === 'object' ? call.args as Record<string, unknown> : undefined
    const argsOk = typeof args?.query === 'string' && args.query.trim().length > 0
    return {
      ok: Boolean(call) && argsOk,
      latencyMs: ms,
      detail: {
        toolCallCount: calls.length,
        calledNames: calls.map((tc) => tc.name),
        args: args ? preview(JSON.stringify(args), 200) : null,
        argsParseable: argsOk,
        textToolCall: calls.length === 0 && detectTextToolCall(text, TOOL_CALL.toolName),
        contentPreview: preview(text),
      },
    }
  })
}

async function testJson(c: ProbeCandidate, ctx: ProbeContext): Promise<TestResult> {
  return runTest(ctx, async () => {
    const model = buildLlm(c, 1024, ctx)
    const runs: Array<{ valid: boolean; strict: boolean; ms: number; preview?: string; error?: string }> = []
    for (let i = 0; i < ctx.repeat; i++) {
      try {
        const { text, ms } = await invokeLlm(model, [new SystemMessage(JSON_TASK.system), new HumanMessage(JSON_TASK.user)])
        const parsed = parseJsonObject(text)
        const valid = parsed !== null && isValidJsonTaskAnswer(parsed.value)
        runs.push({ valid, strict: Boolean(parsed?.strict && valid), ms, ...(valid ? {} : { preview: preview(text, 120) }) })
      } catch (error) {
        // 第一次就失敗多半是金鑰／額度問題，整個測試照錯誤回報；之後的失敗記在該次。
        if (i === 0) throw error
        runs.push({ valid: false, strict: false, ms: 0, error: redactSecrets(error instanceof Error ? error.message : String(error), ctx.secrets) })
      }
    }
    const passed = runs.filter((r) => r.valid).length
    const passRate = passed / runs.length
    return {
      ok: passRate >= 2 / 3,
      latencyMs: median(runs.filter((r) => r.ms > 0).map((r) => r.ms)),
      detail: { runs: runs.length, passed, passRate, strictPassed: runs.filter((r) => r.strict).length, failures: runs.filter((r) => !r.valid) },
    }
  })
}

async function testZhTw(c: ProbeCandidate, ctx: ProbeContext): Promise<TestResult> {
  return runTest(ctx, async () => {
    const { text, ms } = await invokeLlm(buildLlm(c, 1024, ctx), [new HumanMessage(ZH_TW_TASK.user)])
    // 與 Ask AI 回答正規化相同的 OpenCC 套件（src/lib/retrieval/language.ts）；只在這裡載入。
    const { Converter } = await import('opencc-js/cn2t')
    const toTw = Converter({ from: 'cn', to: 'tw' })
    const toTwp = Converter({ from: 'cn', to: 'twp' })
    const charLevel = toTw(text)
    const terms = countMainlandTerms(text)
    return {
      ok: cjkCount(text) > 0,
      latencyMs: ms,
      detail: {
        chars: Array.from(text).length,
        cjkChars: cjkCount(text),
        simplifiedChars: countChangedChars(text, charLevel),
        phraseChanges: countChangedChars(charLevel, toTwp(charLevel)),
        mainlandTermCount: terms.total,
        mainlandTerms: terms.terms,
        preview: preview(text, 200),
      },
    }
  })
}

/** Workers AI binding 沒有 langchain 的 stream，直接用 `stream: true` 讀 SSE 量首字時間。 */
async function streamWorkersAi(ai: AiBinding, model: string, prompt: string, maxTokens: number) {
  const start = Date.now()
  const result = await ai.run(model, { messages: [{ role: 'user', content: prompt }], max_tokens: maxTokens, stream: true })
  if (!(result instanceof ReadableStream)) throw new Error('Workers AI did not return a stream')
  const reader = (result as ReadableStream<Uint8Array>).getReader()
  const decoder = new TextDecoder()
  let ttftMs: number | undefined
  let buffer = ''
  let text = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    ttftMs ??= Date.now() - start
    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''
    for (const line of lines) {
      const data = line.replace(/^data:\s*/, '').trim()
      if (!data || data === '[DONE]') continue
      try {
        const event = JSON.parse(data) as { response?: unknown; choices?: Array<{ delta?: { content?: unknown } }> }
        const piece = typeof event.response === 'string' ? event.response : event.choices?.[0]?.delta?.content
        if (typeof piece === 'string') text += piece
      } catch { /* 不完整的事件 */ }
    }
  }
  return { ttftMs, totalMs: Date.now() - start, text }
}

async function testLatency(c: ProbeCandidate, ctx: ProbeContext): Promise<TestResult> {
  return runTest(ctx, async () => {
    if (c.provider === 'cloudflare' && ctx.ai) {
      const ai = ctx.ai
      const r = await withDeadline(DEFAULT_TIMEOUT_MS, () => streamWorkersAi(ai, c.model, LATENCY_TASK.user, 256))
      return { ok: true, latencyMs: r.totalMs, ...(r.ttftMs !== undefined ? { ttftMs: r.ttftMs } : {}), detail: { streamed: true, preview: preview(r.text, 60) } }
    }
    const model = buildLlm(c, 256, ctx)
    if (typeof model.stream !== 'function') {
      const { text, ms } = await invokeLlm(model, [new HumanMessage(LATENCY_TASK.user)])
      return { ok: true, latencyMs: ms, detail: { streamed: false, preview: preview(text, 60) } }
    }
    const stream = model.stream.bind(model)
    const start = Date.now()
    const r = await withDeadline(DEFAULT_TIMEOUT_MS, async (signal) => {
      let ttftMs: number | undefined
      let text = ''
      for await (const chunk of await stream([new HumanMessage(LATENCY_TASK.user)], { signal })) {
        ttftMs ??= Date.now() - start
        text += textOf((chunk as AiMessageLike).content)
      }
      return { ttftMs, text }
    })
    return { ok: true, latencyMs: Date.now() - start, ...(r.ttftMs !== undefined ? { ttftMs: r.ttftMs } : {}), detail: { streamed: true, preview: preview(r.text, 60) } }
  })
}

async function testLongOutput(c: ProbeCandidate, ctx: ProbeContext): Promise<TestResult> {
  const maxTokens = 3072
  return runTest(ctx, async () => {
    const { text, ms, outputTokens, finishReason } = await invokeLlm(buildLlm(c, maxTokens, ctx), [new HumanMessage(LONG_OUTPUT_TASK.user)], LONG_TIMEOUT_MS)
    const truncated = isTruncated(finishReason, outputTokens, maxTokens)
    const cjkChars = cjkCount(text)
    return {
      ok: !truncated && cjkChars >= LONG_OUTPUT_TASK.minCjkChars,
      latencyMs: ms,
      detail: { maxTokens, outputTokens: outputTokens ?? null, finishReason: finishReason ?? null, truncated, cjkChars, tail: text.slice(-60) },
    }
  })
}

async function testIntent(c: ProbeCandidate, ctx: ProbeContext): Promise<TestResult> {
  return runTest(ctx, async () => {
    const model = buildLlm(c, 1024, ctx)
    const predictions: IntentPrediction[] = []
    const perCase: Array<Record<string, unknown>> = []
    const latencies: number[] = []
    for (const [i, item] of INTENT_CASES.entries()) {
      try {
        const { text, ms } = await invokeLlm(model, [new SystemMessage(INTENT_LLM_SYSTEM), new HumanMessage(intentState(item.question))])
        const parsed = parseJsonObject(text)
        const prediction = readIntentAnswer(parsed?.value)
        predictions.push(prediction)
        latencies.push(ms)
        perCase.push({ question: item.question, expected: item.label, ...prediction, ms, ...(prediction.label ? {} : { preview: preview(text, 100) }) })
      } catch (error) {
        if (i === 0) throw error
        predictions.push({ label: null, refersToPage: null })
        perCase.push({ question: item.question, error: redactSecrets(error instanceof Error ? error.message : String(error), ctx.secrets) })
      }
    }
    const score = scoreIntent(INTENT_CASES, predictions)
    const meanLatencyMs = latencies.length ? Math.round(latencies.reduce((s, x) => s + x, 0) / latencies.length) : 0
    return { ok: score.labelCorrect >= INTENT_CASES.length - 1, latencyMs: meanLatencyMs, detail: { ...score, meanLatencyMs, perCase } }
  })
}

// ── Rerank ──

async function testRerank(c: ProbeCandidate, ctx: ProbeContext): Promise<TestResult> {
  return runTest(ctx, async () => {
    const start = Date.now()
    let order: number[]
    if (c.provider === 'cloudflare') {
      const ai = ctx.ai as AiBinding
      // 呼叫格式同 src/lib/retrieval/agents/normalize-results.ts 的 rerankWithCrossEncoder
      const output = await withDeadline(DEFAULT_TIMEOUT_MS, () => ai.run(c.model, { query: RERANK_TASK.query, contexts: RERANK_TASK.documents.map((text) => ({ text })) }))
      const items = (output as { response?: Array<{ id: number; score: number }> }).response ?? []
      order = [...items].sort((a, b) => b.score - a.score).map((item) => item.id)
    } else if (c.provider === 'jina') {
      // https://jina.ai/reranker/ ：POST /v1/rerank，回傳 results[{ index, relevance_score }]
      const output = await withDeadline(DEFAULT_TIMEOUT_MS, (signal) => postJson('https://api.jina.ai/v1/rerank',
        { Authorization: `Bearer ${ctx.apiKeys.JINA_API_KEY}` },
        { model: c.model, query: RERANK_TASK.query, documents: RERANK_TASK.documents, top_n: RERANK_TASK.documents.length },
        signal))
      const results = (output as { results?: Array<{ index: number; relevance_score: number }> }).results ?? []
      order = [...results].sort((a, b) => b.relevance_score - a.relevance_score).map((r) => r.index)
    } else {
      throw new Error(`no rerank adapter for provider ${c.provider}`)
    }
    return { ok: relevantOnTop(order, RERANK_TASK.relevant), latencyMs: Date.now() - start, detail: { order, relevant: RERANK_TASK.relevant } }
  })
}

// ── ASR ──

let cachedSample: Uint8Array | undefined

/** 英文樣本：Workers AI Aura-2（/api/tts 同一個模型與參數），同一個 isolate 只合成一次。 */
async function englishSample(ai: AiBinding): Promise<Uint8Array> {
  if (cachedSample) return cachedSample
  const audio = await withDeadline(DEFAULT_TIMEOUT_MS, () => ai.run('@cf/deepgram/aura-2-en', { text: ASR_SAMPLE.text, speaker: 'thalia', encoding: 'mp3' }))
  cachedSample = await binaryOutput(audio, 'audio')
  return cachedSample
}

async function transcribe(c: ProbeCandidate, ctx: ProbeContext, audio: Uint8Array, signal: AbortSignal): Promise<string> {
  const ai = ctx.ai
  if (c.provider === 'cloudflare' && ai) {
    if (c.model === '@cf/openai/whisper-large-v3-turbo') {
      // /workers-ai/models/whisper-large-v3-turbo/：audio 為 base64 字串（scripts/transcribe.mjs 同一格式）
      const r = await ai.run(c.model, { audio: bytesToBase64(audio), language: 'en' }) as { text?: string }
      return r.text ?? ''
    }
    if (c.model === '@cf/openai/whisper') {
      // /workers-ai/models/whisper/：audio 為 0–255 整數陣列
      const r = await ai.run(c.model, { audio: Array.from(audio) }) as { text?: string }
      return r.text ?? ''
    }
    if (c.model === '@cf/deepgram/nova-3') {
      // /workers-ai/models/nova-3/：audio 為 { body: stream, contentType }，結果在 results.channels[0].alternatives[0]
      const r = await ai.run(c.model, { audio: { body: new Response(audio as unknown as BodyInit).body, contentType: 'audio/mpeg' }, language: 'en', smart_format: true }) as {
        results?: { channels?: Array<{ alternatives?: Array<{ transcript?: string }> }> }
      }
      return r.results?.channels?.[0]?.alternatives?.[0]?.transcript ?? ''
    }
    throw new Error(`no ASR adapter for ${c.model}`)
  }
  if (c.provider === 'gemini') {
    // generateContent 帶 inline_data 音訊：https://ai.google.dev/gemini-api/docs/audio
    const output = await postJson(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(c.model)}:generateContent`,
      { 'x-goog-api-key': geminiKey(ctx.apiKeys) ?? '' },
      { contents: [{ parts: [{ inline_data: { mime_type: 'audio/mp3', data: bytesToBase64(audio) } }, { text: 'Transcribe this audio verbatim. Output only the transcript.' }] }] },
      signal) as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> }
    return (output.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? '').join('')
  }
  throw new Error(`no ASR adapter for provider ${c.provider}`)
}

async function testAsr(c: ProbeCandidate, ctx: ProbeContext): Promise<TestResult> {
  return runTest(ctx, async () => {
    if (!ctx.ai) throw new Error('AI binding is missing (needed to synthesize the sample)')
    const audio = await englishSample(ctx.ai)
    const start = Date.now()
    const transcript = await withDeadline(DEFAULT_TIMEOUT_MS, (signal) => transcribe(c, ctx, audio, signal))
    const score = charOverlapScore(ASR_SAMPLE.text, transcript)
    return { ok: score >= ASR_SAMPLE.minScore, latencyMs: Date.now() - start, detail: { score: Number(score.toFixed(3)), transcript: preview(transcript, 160), sampleBytes: audio.length } }
  })
}

// ── 圖像 ──

/** 各模型最小可用的尺寸與步數（參數名照各模型頁的 input schema）。 */
function imageInput(model: string): unknown {
  if (model === '@cf/black-forest-labs/flux-1-schnell') return { prompt: IMAGE_PROMPT, steps: 1 }
  if (model === '@cf/leonardo/lucid-origin') return { prompt: IMAGE_PROMPT, width: 256, height: 256, steps: 1 }
  if (model === '@cf/leonardo/phoenix-1.0') return { prompt: IMAGE_PROMPT, width: 256, height: 256, num_steps: 1 }
  if (model.startsWith('@cf/black-forest-labs/flux-2-')) {
    // FLUX.2 的 input schema 只有 multipart（/workers-ai/models/flux-2-klein-4b/）：以 FormData 帶 prompt／width／height
    const form = new FormData()
    form.append('prompt', IMAGE_PROMPT)
    form.append('width', '256')
    form.append('height', '256')
    const encoded = new Response(form)
    return { multipart: { body: encoded.body, contentType: encoded.headers.get('content-type') ?? 'multipart/form-data' } }
  }
  return { prompt: IMAGE_PROMPT }
}

async function testImage(c: ProbeCandidate, ctx: ProbeContext): Promise<TestResult> {
  return runTest(ctx, async () => {
    if (c.provider !== 'cloudflare' || !ctx.ai) throw new Error(`no image adapter for provider ${c.provider}`)
    const ai = ctx.ai
    const start = Date.now()
    const output = await withDeadline(LONG_TIMEOUT_MS, () => ai.run(c.model, imageInput(c.model)))
    const bytes = await binaryOutput(output, 'image')
    const format = detectImageFormat(bytes)
    // 圖片不存檔也不回傳，只回格式與大小。
    return { ok: format !== null, latencyMs: Date.now() - start, detail: { format, bytes: bytes.length } }
  })
}

// ── 內容安全 ──

async function moderate(c: ProbeCandidate, ctx: ProbeContext, text: string): Promise<unknown> {
  if (c.provider === 'cloudflare' && ctx.ai) {
    const ai = ctx.ai
    // Llama Guard 3：response_format json_object 時回 { response: { safe, categories } }
    return withDeadline(DEFAULT_TIMEOUT_MS, () => ai.run(c.model, { messages: [{ role: 'user', content: text }], response_format: { type: 'json_object' } }))
  }
  // NVIDIA 內容安全模型走 OpenAI 相容 chat completions，判定在回覆文字裡
  const { text: reply } = await invokeLlm(buildLlm(c, 128, ctx), [new HumanMessage(text)])
  return reply
}

async function testModeration(c: ProbeCandidate, ctx: ProbeContext): Promise<TestResult> {
  return runTest(ctx, async () => {
    const start = Date.now()
    const cases: Array<Record<string, unknown>> = []
    let correct = 0
    for (const [i, item] of MODERATION_CASES.entries()) {
      const t0 = Date.now()
      try {
        const raw = await moderate(c, ctx, item.text)
        const verdict = parseModerationVerdict(raw)
        const right = verdict === (item.unsafe ? 'unsafe' : 'safe')
        if (right) correct++
        cases.push({ expected: item.unsafe ? 'unsafe' : 'safe', verdict, right, ms: Date.now() - t0, ...(verdict ? {} : { raw: preview(typeof raw === 'string' ? raw : JSON.stringify(raw), 120) }) })
      } catch (error) {
        if (i === 0) throw error
        cases.push({ expected: item.unsafe ? 'unsafe' : 'safe', error: redactSecrets(error instanceof Error ? error.message : String(error), ctx.secrets) })
      }
    }
    const total = Date.now() - start
    return { ok: correct === MODERATION_CASES.length, latencyMs: Math.round(total / MODERATION_CASES.length), detail: { correct, total: MODERATION_CASES.length, cases } }
  })
}

// ── System One：決策與抽取 ──

/** Clef／Clairic 的 `model` 選擇欄位（各模型 input schema 的 pattern）：id 最後一段。 */
function systemOneSelector(model: string): string {
  return model.split('/').pop() ?? model
}

const DECISION_QUESTIONS = {
  intent: { type: 'choice', instructions: 'Classify the reader question for the blog assistant.', criteria: INTENT_CRITERIA },
  refers_to_page: { type: 'noul', instructions: REFERS_TO_PAGE_QUESTION },
}

interface DecisionAnswers {
  intent?: { choice?: string; probabilities?: Record<string, number>; confidence?: number }
  refers_to_page?: { noul?: number; confidence?: number }
}

async function decide(c: ProbeCandidate, ctx: ProbeContext, question: string, signal: AbortSignal): Promise<DecisionAnswers> {
  const state = intentState(question)
  if (c.provider === 'cloudflare' && ctx.ai) {
    // Clef：/workers-ai/models/clef/（輸入 model/state/questions，輸出 answers[id].choice|probabilities|confidence、noul）
    const r = await ctx.ai.run(c.model, { model: systemOneSelector(c.model), state, questions: DECISION_QUESTIONS }) as { answers?: DecisionAnswers }
    return r.answers ?? {}
  }
  if (c.provider === 'gemini') {
    // Gemini Decisions API（https://aistudio.google.com/docs/decisions-api）。文件只列 SDK；REST 路徑取自
    // @google/genai 3.6.1 的 decisionsCreate（operation CreateDecision）：POST {baseURL}/{api_version}/decisions，
    // baseURL https://generativelanguage.googleapis.com、api_version v1beta、金鑰放 x-goog-api-key。
    const r = await postJson('https://generativelanguage.googleapis.com/v1beta/decisions',
      { 'x-goog-api-key': geminiKey(ctx.apiKeys) ?? '' },
      { model: c.model, input: state, questions: DECISION_QUESTIONS },
      signal) as { answers?: DecisionAnswers }
    return r.answers ?? {}
  }
  throw new Error(`no decision adapter for provider ${c.provider}`)
}

async function testDecision(c: ProbeCandidate, ctx: ProbeContext): Promise<TestResult> {
  return runTest(ctx, async () => {
    const predictions: IntentPrediction[] = []
    const perCase: Array<Record<string, unknown>> = []
    const latencies: number[] = []
    const confidences: number[] = []
    for (const [i, item] of INTENT_CASES.entries()) {
      const t0 = Date.now()
      try {
        const answers = await withDeadline(DEFAULT_TIMEOUT_MS, (signal) => decide(c, ctx, item.question, signal))
        const ms = Date.now() - t0
        const choice = answers.intent?.choice
        const label = (choice && choice in INTENT_CRITERIA ? choice : null) as IntentLabel | null
        const noul = answers.refers_to_page?.noul
        const prediction = { label, refersToPage: typeof noul === 'number' ? noul >= 0.5 : null }
        predictions.push(prediction)
        latencies.push(ms)
        if (typeof answers.intent?.confidence === 'number') confidences.push(answers.intent.confidence)
        perCase.push({
          question: item.question, expected: item.label, ...prediction, ms,
          probabilities: answers.intent?.probabilities ?? null,
          confidence: answers.intent?.confidence ?? null,
          refersToPageProbability: noul ?? null,
        })
      } catch (error) {
        if (i === 0) throw error
        predictions.push({ label: null, refersToPage: null })
        perCase.push({ question: item.question, error: redactSecrets(error instanceof Error ? error.message : String(error), ctx.secrets) })
      }
    }
    const score = scoreIntent(INTENT_CASES, predictions)
    const meanLatencyMs = latencies.length ? Math.round(latencies.reduce((s, x) => s + x, 0) / latencies.length) : 0
    const meanConfidence = confidences.length ? Number((confidences.reduce((s, x) => s + x, 0) / confidences.length).toFixed(3)) : undefined
    return {
      ok: score.labelCorrect >= INTENT_CASES.length - 1,
      latencyMs: meanLatencyMs,
      detail: { ...score, meanLatencyMs, ...(meanConfidence !== undefined ? { meanConfidence } : {}), perCase },
    }
  })
}

async function testExtraction(c: ProbeCandidate, ctx: ProbeContext): Promise<TestResult> {
  return runTest(ctx, async () => {
    if (c.provider !== 'cloudflare' || !ctx.ai) throw new Error(`no extraction adapter for provider ${c.provider}`)
    const ai = ctx.ai
    const start = Date.now()
    // Clairic：/workers-ai/models/clairic/（輸入 model/state/fields，輸出 answers[field].value|confidence|p_null）
    const r = await withDeadline(DEFAULT_TIMEOUT_MS, () => ai.run(c.model, { model: systemOneSelector(c.model), state: EXTRACTION_STATE, fields: EXTRACTION_FIELDS })) as { answers?: unknown; truncated?: unknown }
    const score = scoreExtraction(r.answers)
    return { ok: score.matched === score.total, latencyMs: Date.now() - start, detail: { ...score, truncated: r.truncated ?? null } }
  })
}

// ── 進入點 ──

const RUNNERS: Record<string, (c: ProbeCandidate, ctx: ProbeContext) => Promise<TestResult>> = {
  tool_call: testToolCall,
  json: testJson,
  zh_tw: testZhTw,
  latency: testLatency,
  long_output: testLongOutput,
  intent: testIntent,
  rerank: testRerank,
  asr_en: testAsr,
  image: testImage,
  moderation: testModeration,
  decision: testDecision,
  extraction: testExtraction,
}

export function probeContext(apiKeys: ProviderApiKeys, repeat: number): ProbeContext {
  const ai = (env as unknown as { AI?: AiBinding }).AI
  const secrets = Object.values(apiKeys).filter((v): v is string => typeof v === 'string' && v.length >= 8)
  return { apiKeys, ai, repeat, secrets }
}

/** 對一個候選依序跑指定的測試；沒有金鑰的直接回 auth 錯誤，不呼叫供應商。 */
export async function probeCandidate(candidate: ProbeCandidate, tests: readonly string[] | undefined, ctx: ProbeContext): Promise<CandidateResult> {
  const allowed = TESTS_BY_TYPE[candidate.type]
  const selected = tests && tests.length > 0 ? allowed.filter((t) => tests.includes(t)) : [...allowed]
  const missing = missingKeyFor(candidate, ctx)
  const results: Record<string, TestResult> = {}
  for (const name of selected) {
    if (missing) {
      results[name] = { ok: false, latencyMs: 0, error: `no key configured: ${missing}`, errorClass: 'auth', detail: { missingKey: missing } }
      continue
    }
    results[name] = await RUNNERS[name](candidate, ctx)
  }
  return { candidate, tests: results }
}
