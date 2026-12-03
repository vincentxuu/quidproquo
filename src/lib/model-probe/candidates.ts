import type { ExcludedCandidate, ProbeCandidate } from './types'

/**
 * 預設探測候選。2026-12-02 對照各家公開清單核對過 id，2026-12-03 依同一批清單補齊免費文字模型：
 * - OpenRouter：https://openrouter.ai/api/v1/models
 * - NVIDIA：https://integrate.api.nvidia.com/v1/models（公開清單不完整，查不到的標 unlisted 照樣探測）
 * - Runcrate：https://api.runcrate.ai/v1/models
 * - Workers AI：https://developers.cloudflare.com/workers-ai/llms.txt 與各模型頁
 * - Gemini：https://ai.google.dev/gemini-api/docs/models
 * Z.ai 的模型清單要金鑰才能讀，glm-4.5-flash 沒有核對。
 */

/**
 * agent 備援路由的複本（src/server/agents/session-do.ts 的 AGENT_FALLBACK_ROUTES，2026-12-02 origin/main）。
 * 刻意複製而非 import：那份清單正要搬到共用模組（ADR 0007），探測要量的是「目前在用的那份」。
 */
const AGENT_FALLBACK_COPY: Array<Pick<ProbeCandidate, 'provider' | 'model'>> = [
  { provider: 'gemini', model: 'gemini-3.8-flash' },
  { provider: 'gemini', model: 'gemini-3.5-flash-lite' },
  { provider: 'nvidia', model: 'nvidia/nemotron-3-ultra-550b-a55b' },
  { provider: 'openrouter', model: 'nvidia/nemotron-3-ultra-550b-a55b:free' },
  { provider: 'nvidia', model: 'nvidia/nemotron-3.5-super-vl-120b-a12b' },
  { provider: 'openrouter', model: 'nvidia/nemotron-3.5-super-vl:free' },
  { provider: 'nvidia', model: 'nvidia/nemotron-3.5-lightning-30b-a3b' },
  { provider: 'openrouter', model: 'nvidia/nemotron-3.5-lightning:free' },
  { provider: 'runcrate', model: 'openai/gpt-oss-120b' },
  { provider: 'cloudflare', model: '@cf/meta/llama-4-scout-17b-16e-instruct' },
  { provider: 'zai', model: 'glm-4.5-flash' },
]

const GEMINI_LLM = ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash', 'gemini-4-hydrogen']

/** OpenRouter 的 `:free` 文字模型；帶 refreshOpenRouterFree 時改用即時清單。 */
export const OPENROUTER_FREE_STATIC = [
  'nvidia/nemotron-3-ultra-550b-a55b:free',
  'nvidia/nemotron-3.5-super-vl:free',
  'nvidia/nemotron-3.5-lightning:free',
  'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',
  'google/gemma-4-31b-it:free',
  'google/gemma-4-26b-a4b-it:free',
  'baidu/ernie-5.5-flash-preview:free',
  'recursive/flint-v1.1:free',
  '~recursive/flint-latest:free',
  'scaledown/toolcall:free',
  'liquid/lfm-3-1.7b:free',
  'particle-ai/particle-1:free',
  'openrouter/free',
]

// Workers AI 的文字生成模型裡，有 function_calling 屬性的全部（2026-12-03 /ai/models/search）。
const WORKERS_AI_LLM = [
  '@cf/meta/llama-4-scout-17b-16e-instruct',
  '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
  '@cf/zai-org/glm-4.7-flash',
  '@cf/zai-org/glm-5.3',
  '@cf/google/gemma-4-26b-a4b-it',
  '@cf/openai/gpt-oss-120b',
  '@cf/openai/gpt-oss-20b',
  '@cf/deepseek-ai/deepseek-v4.1-flash-1017',
  '@cf/qwen/qwen3.8-27b',
  '@cf/mistralai/mistral-small-3.1-24b-instruct',
  '@cf/thinkingmachines/inkling-2-small',
  '@cf/ibm-granite/granite-4.0-h-micro',
  '@cf/utter-project/eurollm-9b-it',
  '@cf/swiss-ai/apertus-v1.5-8b',
  '@cf/daily-co/phonellm-mini-alpha-2',
]

// NVIDIA /v1/models（2026-12-03）裡的通用聊天模型；embedding、安全、翻譯、程式補全與特定領域模型不列。
const NVIDIA_LLM = [
  'moonshotai/kimi-k3.1-pro',
  'mistralai/mistral-large-4-1t-a52b',
  'minimaxai/minimax-m3.1-flash',
  'z-ai/glm-5.3-flash',
  'stepfun-ai/step-5-preview',
  'thinkingmachines/inkling-2-small',
  'poolside/laguna-xs-2.1',
  'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
  'nvidia/nemotron-3.5-bolt-e4b',
  'google/gemma-3-12b-it',
  'google/gemma-3-4b-it',
]

// opencode Zen（https://opencode.ai/zen/v1/models，2026-12-03）input／output 價格皆為 0 且支援工具呼叫的模型。
const OPENCODE_FREE = [
  'big-pickle',
  'deepseek-v4.1-flash-free',
  'mimo-v2.6-flash-free',
  'hy4-flash-free',
  'iceman-free',
  'flint-40b-free',
  'seaglass-alpha-free',
  'nemotron-3.5-super-vl-free',
  'nemotron-3.5-lightning-free',
]

const NON_LLM: ProbeCandidate[] = [
  // Rerank。Workers AI：https://developers.cloudflare.com/workers-ai/models/bge-reranker-base/
  { type: 'rerank', provider: 'cloudflare', model: '@cf/baai/bge-reranker-base' },
  // Jina：https://jina.ai/reranker/ （POST https://api.jina.ai/v1/rerank）。模型授權 CC-BY-NC 4.0。
  { type: 'rerank', provider: 'jina', model: 'jina-reranker-v3.5' },
  { type: 'rerank', provider: 'jina', model: 'jina-reranker-v2-base-multilingual' },

  // ASR。Workers AI：/workers-ai/models/whisper-large-v3-turbo/、/whisper/、/nova-3/
  { type: 'asr', provider: 'cloudflare', model: '@cf/openai/whisper-large-v3-turbo' },
  { type: 'asr', provider: 'cloudflare', model: '@cf/openai/whisper' },
  { type: 'asr', provider: 'cloudflare', model: '@cf/deepgram/nova-3' },
  // Gemini 讀音訊（generateContent inline_data），用現有 Gemini 金鑰
  { type: 'asr', provider: 'gemini', model: 'gemini-3.5-flash-lite' },

  // 圖像生成。Workers AI 模型頁：/flux-1-schnell/、/flux-2-klein-4b/、/flux-2-klein-9b/、/flux-2-dev/、/lucid-origin/、/phoenix-1.0/
  { type: 'image', provider: 'cloudflare', model: '@cf/black-forest-labs/flux-1-schnell' },
  { type: 'image', provider: 'cloudflare', model: '@cf/black-forest-labs/flux-2-klein-4b' },
  { type: 'image', provider: 'cloudflare', model: '@cf/black-forest-labs/flux-2-klein-9b' },
  { type: 'image', provider: 'cloudflare', model: '@cf/black-forest-labs/flux-2-dev' },
  { type: 'image', provider: 'cloudflare', model: '@cf/leonardo/lucid-origin' },
  { type: 'image', provider: 'cloudflare', model: '@cf/leonardo/phoenix-1.0' },

  // 內容安全。Workers AI：/llama-guard-3-8b/；NVIDIA：Nemotron 3.5 Content Safety 模型卡
  // （https://huggingface.co/nvidia/Nemotron-3.5-Content-Safety）
  { type: 'moderation', provider: 'cloudflare', model: '@cf/meta/llama-guard-3-8b' },
  { type: 'moderation', provider: 'nvidia', model: 'nvidia/nemotron-3.5-content-safety' },
  { type: 'moderation', provider: 'nvidia', model: 'nvidia/llama-3.1-nemotron-safety-guard-8b-v3' },
  {
    type: 'moderation', provider: 'nvidia', model: 'nvidia/llama-3.1-nemoguard-8b-content-safety', unlisted: true,
    note: '2026-08 免費端點可用；2026-12-02 公開 /v1/models 查不到',
  },

  // System One 決策模型：/workers-ai/models/clef/、/clef-flash/、/clef-omni/
  { type: 'decision', provider: 'cloudflare', model: '@cf/cloudflare/clef' },
  { type: 'decision', provider: 'cloudflare', model: '@cf/cloudflare/clef-flash' },
  { type: 'decision', provider: 'cloudflare', model: '@cf/cloudflare/clef-omni' },
  // Gemini Decisions API：https://aistudio.google.com/docs/decisions-api 、/docs/models/gemini-decision-1
  { type: 'decision', provider: 'gemini', model: 'gemini-decision-1' },

  // System One 抽取模型：/workers-ai/models/clairic/、/clairic-flash/
  { type: 'extraction', provider: 'cloudflare', model: '@cf/cloudflare/clairic' },
  { type: 'extraction', provider: 'cloudflare', model: '@cf/cloudflare/clairic-flash' },
]

/** 不探測的模型與理由，報告照列。 */
export const EXCLUDED_CANDIDATES: ExcludedCandidate[] = [
  { type: 'moderation', provider: 'openrouter', model: 'nvidia/nemotron-3.5-content-safety:free', reason: 'OpenRouter /api/v1/models 2026-12-02 查不到這個 id' },
  { type: 'llm', provider: 'cloudflare', model: '@cf/qwen/qwen3-30b-a3b-fp8', reason: 'Workers AI 2026-11-20 停用（2026-12-02 探測回 5028）' },
  { type: 'llm', provider: 'cloudflare', model: '@cf/aisingapore/gemma-sea-lion-v4-27b-it、@cf/qwen/qwen2.5-coder-32b-instruct、@cf/meta/llama-3.2-11b-vision-instruct、@cf/mistral/mistral-7b-instruct-v0.2-lora', reason: 'Workers AI 模型頁沒有 function_calling（2026-12-03）' },
  { type: 'llm', provider: 'opencode', model: 'jev-1.13-free', reason: '不支援工具呼叫，是替請求挑模型的路由器（opencode Zen 清單 2026-12-03）' },
  { type: 'image', provider: 'cloudflare', model: '@cf/stabilityai/stable-diffusion-xl-base-1.0', reason: 'Workers AI 模型頁標示 2026-11-20 停用' },
  { type: 'image', provider: 'cloudflare', model: '@cf/bytedance/stable-diffusion-xl-lightning', reason: 'Workers AI 模型頁標示 2026-11-20 停用' },
  { type: 'image', provider: 'cloudflare', model: '@cf/lykon/dreamshaper-8-lcm', reason: 'Workers AI 模型頁標示 2026-11-20 停用' },
  { type: 'asr', provider: 'cloudflare', model: '@cf/openai/whisper-tiny-en', reason: 'Workers AI 模型頁標示 2026-11-20 停用' },
  { type: 'asr', provider: 'cloudflare', model: '@cf/deepgram/flux', reason: '只有 WebSocket 串流介面，單次 HTTP 請求測不了' },
  { type: 'asr', provider: 'cloudflare', model: '(中文樣本) @cf/myshell-ai/melotts', reason: '中文 ASR 樣本要靠 MeloTTS 合成，模型頁標示 2026-11-20 停用；Aura 只有英文與西班牙文，所以只測英文轉錄' },
  { type: 'image', provider: 'gemini', model: 'gemini-3.1-flash-image / gemini-3-pro-image / gemini-2.5-flash-image', reason: 'Gemini API 定價頁 Free Tier 欄為 Not available（2026-12-02）' },
  { type: 'decision', provider: 'typesafe', model: 'Jev', reason: '第三方 System One 模型，需要 TypeSafe 金鑰，站上沒有' },
  { type: 'extraction', provider: 'berget', model: 'Laya', reason: '第三方 System One 模型，需要 Berget 金鑰，站上沒有' },
]

const NVIDIA_UNLISTED = new Set(['openai/gpt-oss-20b'])

function llm(provider: string, model: string): ProbeCandidate {
  const candidate: ProbeCandidate = { type: 'llm', provider, model }
  if (provider === 'nvidia' && NVIDIA_UNLISTED.has(model)) {
    candidate.unlisted = true
    candidate.note = 'NVIDIA 公開 /v1/models 2026-12-02 查不到'
  }
  return candidate
}

function dedupe(list: ProbeCandidate[]): ProbeCandidate[] {
  const seen = new Set<string>()
  return list.filter((c) => {
    const key = `${c.type}|${c.provider}|${c.model}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function defaultCandidates(openRouterFree: readonly string[] = OPENROUTER_FREE_STATIC): ProbeCandidate[] {
  return dedupe([
    ...AGENT_FALLBACK_COPY.map((r) => llm(r.provider, r.model)),
    ...GEMINI_LLM.map((m) => llm('gemini', m)),
    ...openRouterFree.map((m) => llm('openrouter', m)),
    ...WORKERS_AI_LLM.map((m) => llm('cloudflare', m)),
    ...NVIDIA_LLM.map((m) => llm('nvidia', m)),
    llm('nvidia', 'openai/gpt-oss-20b'),
    ...OPENCODE_FREE.map((m) => llm('opencode', m)),
    ...NON_LLM,
  ])
}

/** OpenRouter 公開模型清單裡、只輸出文字的 `:free` 模型（加上 openrouter/free 路由）。 */
export function pickOpenRouterFreeTextModels(payload: unknown): string[] {
  const data = (payload as { data?: unknown })?.data
  if (!Array.isArray(data)) return []
  const ids: string[] = []
  for (const item of data) {
    const record = item as { id?: unknown; architecture?: { output_modalities?: unknown } }
    if (typeof record.id !== 'string') continue
    if (!record.id.endsWith(':free') && record.id !== 'openrouter/free') continue
    const out = record.architecture?.output_modalities
    if (Array.isArray(out) && (out.length !== 1 || out[0] !== 'text')) continue
    ids.push(record.id)
  }
  return ids
}

export async function fetchOpenRouterFreeTextModels(signal?: AbortSignal): Promise<string[]> {
  const response = await fetch('https://openrouter.ai/api/v1/models', { signal })
  if (!response.ok) throw new Error(`OpenRouter models list returned ${response.status}`)
  return pickOpenRouterFreeTextModels(await response.json())
}
