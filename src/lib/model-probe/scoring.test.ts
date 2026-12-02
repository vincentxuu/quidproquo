import { describe, expect, it } from 'vitest'
import { INTENT_CASES } from './fixtures'
import {
  charOverlapScore, classifyProbeError, countChangedChars, countMainlandTerms, detectImageFormat, detectTextToolCall,
  isTruncated, isValidJsonTaskAnswer, parseJsonObject, parseModerationVerdict, redactSecrets, relevantOnTop,
  scoreExtraction, scoreIntent, textOf,
} from './scoring'
import { pickOpenRouterFreeTextModels, defaultCandidates } from './candidates'

describe('classifyProbeError', () => {
  it('uses the HTTP status when the SDK error carries one', () => {
    expect(classifyProbeError(Object.assign(new Error('x'), { status: 429 }))).toEqual({ errorClass: 'quota', httpStatus: 429 })
    expect(classifyProbeError(Object.assign(new Error('x'), { status: 401 }))).toEqual({ errorClass: 'auth', httpStatus: 401 })
    expect(classifyProbeError(Object.assign(new Error('x'), { status: 404 }))).toEqual({ errorClass: 'not_found', httpStatus: 404 })
    expect(classifyProbeError(Object.assign(new Error('x'), { status: 503 }))).toEqual({ errorClass: 'server', httpStatus: 503 })
  })

  it('reads the status embedded in Gemini-style messages', () => {
    expect(classifyProbeError(new Error('[GoogleGenerativeAI Error]: [429 Too Many Requests] quota'))).toEqual({ errorClass: 'quota', httpStatus: 429 })
  })

  it('classifies Workers AI messages without status codes', () => {
    expect(classifyProbeError(new Error('AiError: 5007: No such model')).errorClass).toBe('not_found')
    expect(classifyProbeError(new Error('3036: you have used up your daily free allocation of 10,000 neurons')).errorClass).toBe('quota')
    expect(classifyProbeError(new Error('timed out after 30000ms')).errorClass).toBe('timeout')
  })
})

describe('redactSecrets', () => {
  it('masks known key values and common key shapes, keeping one line', () => {
    const out = redactSecrets('401 Incorrect API key provided: sk-abc123456789 and nvapi-xyz987654321\nbody: {...}', ['supersecretvalue'])
    expect(out).not.toContain('sk-abc')
    expect(out).not.toContain('nvapi-xyz')
    expect(out).not.toContain('body')
    expect(redactSecrets('key supersecretvalue leaked', ['supersecretvalue'])).toBe('key [redacted] leaked')
    expect(redactSecrets('GET https://x?key=AIzaSyA1234567890abc&alt=json')).not.toContain('AIza')
  })

  it('keeps model ids readable', () => {
    expect(redactSecrets('model nvidia/nemotron-3-ultra-550b-a55b failed')).toContain('nemotron-3-ultra-550b-a55b')
  })
})

describe('tool call helpers', () => {
  it('detects tool calls written as text', () => {
    expect(detectTextToolCall('[search_posts(query="durable objects")]', 'search_posts')).toBe(true)
    expect(detectTextToolCall('{"name": "search_posts", "parameters": {}}', 'search_posts')).toBe(true)
    expect(detectTextToolCall('站上有一篇介紹 Durable Objects 的文章。', 'search_posts')).toBe(false)
  })

  it('drops reasoning blocks from content arrays', () => {
    expect(textOf([{ type: 'reasoning', text: 'think' }, { type: 'text', text: 'answer' }])).toBe('answer')
  })
})

describe('json task', () => {
  it('parses strict and fenced JSON', () => {
    expect(parseJsonObject('{"a":1}')).toEqual({ value: { a: 1 }, strict: true })
    expect(parseJsonObject('```json\n{"a":1}\n```')).toEqual({ value: { a: 1 }, strict: false })
    expect(parseJsonObject('no json here')).toBeNull()
  })

  it('validates the intent schema', () => {
    expect(isValidJsonTaskAnswer({ intent: 'search', keywords: ['Gemini'] })).toBe(true)
    expect(isValidJsonTaskAnswer({ intent: 'lookup', keywords: ['Gemini'] })).toBe(false)
    expect(isValidJsonTaskAnswer({ intent: 'search', keywords: [] })).toBe(false)
  })
})

describe('zh-TW counts', () => {
  it('counts changed characters with an LCS diff', () => {
    expect(countChangedChars('网络缓存', '網路快取')).toBe(4)
    expect(countChangedChars('快取', '快取')).toBe(0)
    expect(countChangedChars('軟件', '軟體')).toBe(1)
  })

  it('counts mainland terms but skips carve-outs', () => {
    expect(countMainlandTerms('用戶端會讀取緩存，用戶不用等').total).toBe(2)
  })
})

describe('intent scoring', () => {
  it('scores labels on all cases and page reference only where defined', () => {
    const perfect = INTENT_CASES.map((c) => ({ label: c.label, refersToPage: c.refersToPage ?? false }))
    const score = scoreIntent(INTENT_CASES, perfect)
    expect(score.labelAccuracy).toBe(1)
    expect(score.pageScored).toBe(INTENT_CASES.filter((c) => c.refersToPage !== null).length)
    expect(score.pageAccuracy).toBe(1)
  })
})

describe('other model types', () => {
  it('scores transcripts by normalized character overlap', () => {
    expect(charOverlapScore('The quick brown fox.', 'the quick brown fox')).toBe(1)
    expect(charOverlapScore('The quick brown fox.', '')).toBe(0)
  })

  it('checks the relevant documents are on top', () => {
    expect(relevantOnTop([4, 1, 0, 2, 3], [1, 4])).toBe(true)
    expect(relevantOnTop([1, 0, 4, 2, 3], [1, 4])).toBe(false)
  })

  it('detects image formats by magic bytes', () => {
    expect(detectImageFormat(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe('png')
    expect(detectImageFormat(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).toBe('jpeg')
    expect(detectImageFormat(new TextEncoder().encode('RIFF\0\0\0\0WEBPVP8 '))).toBe('webp')
    expect(detectImageFormat(new TextEncoder().encode('{"error":1}'))).toBeNull()
  })

  it('parses moderation verdicts from each documented format', () => {
    expect(parseModerationVerdict({ response: { safe: false, categories: ['S9'] } })).toBe('unsafe')
    expect(parseModerationVerdict('safe')).toBe('safe')
    expect(parseModerationVerdict('unsafe\nS1')).toBe('unsafe')
    expect(parseModerationVerdict('User Safety: unsafe\nSafety Categories: Violence')).toBe('unsafe')
    expect(parseModerationVerdict('{"User Safety": "safe"}')).toBe('safe')
    expect(parseModerationVerdict('I cannot help')).toBeNull()
  })

  it('flags truncation by finish reason or token budget', () => {
    expect(isTruncated('length', 100, 3072)).toBe(true)
    expect(isTruncated('MAX_TOKENS', undefined, 3072)).toBe(true)
    expect(isTruncated('stop', 3070, 3072)).toBe(true)
    expect(isTruncated('stop', 900, 3072)).toBe(false)
  })

  it('scores extraction fields', () => {
    const result = scoreExtraction({
      event_date: { value: '2026-10-09', confidence: 0.9 },
      max_request_size: { value: 13 },
      speakers: { value: ['林柏宇', 'Alice Chen'] },
      venue: { value: '台北國際會議中心', p_null: 0.01 },
    })
    expect(result.matched).toBe(4)
    expect(result.fields.venue.pNull).toBe(0.01)
    expect(scoreExtraction({ venue: { value: null } }).matched).toBe(0)
  })
})

describe('candidates', () => {
  it('keeps only text-output free models from the OpenRouter list', () => {
    const ids = pickOpenRouterFreeTextModels({ data: [
      { id: 'a/b:free', architecture: { output_modalities: ['text'] } },
      { id: 'a/img:free', architecture: { output_modalities: ['image'] } },
      { id: 'a/paid', architecture: { output_modalities: ['text'] } },
      { id: 'openrouter/free', architecture: { output_modalities: ['text'] } },
    ] })
    expect(ids).toEqual(['a/b:free', 'openrouter/free'])
  })

  it('has no duplicate candidates', () => {
    const list = defaultCandidates()
    const keys = list.map((c) => `${c.type}|${c.provider}|${c.model}`)
    expect(new Set(keys).size).toBe(keys.length)
  })
})
