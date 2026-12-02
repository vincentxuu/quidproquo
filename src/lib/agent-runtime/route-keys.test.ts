import { describe, expect, it } from 'vitest'
import { routeKeysFor, type RouteKeyContext } from './route-keys'

// Fake key values only.
const base: RouteKeyContext = { apiKeys: {}, workersAi: 'binding', hasWorkersAiBinding: true }

describe('routeKeysFor', () => {
  it('rotates through the saved key list when there is one', () => {
    const ctx = { ...base, keyLists: { GOOGLE_API_KEY: ['g1', 'g2'], NVIDIA_API_KEY: ['n1'] } }
    expect(routeKeysFor({ provider: 'gemini', model: 'x' }, ctx)).toEqual(['g1', 'g2'])
    expect(routeKeysFor({ provider: 'nvidia', model: 'x' }, ctx)).toEqual(['n1'])
  })

  it('falls back to the single key in apiKeys', () => {
    expect(routeKeysFor({ provider: 'openrouter', model: 'x' }, { ...base, apiKeys: { OPENROUTER_API_KEY: 'o1' } })).toEqual(['o1'])
    expect(routeKeysFor({ provider: 'gemini', model: 'x' }, { ...base, apiKeys: { gemini: 'g1' } })).toEqual(['g1'])
  })

  it('skips providers without a key', () => {
    expect(routeKeysFor({ provider: 'zai', model: 'x' }, base)).toBeNull()
    expect(routeKeysFor({ provider: 'runcrate', model: 'x' }, { ...base, keyLists: {} })).toBeNull()
  })

  it('uses the AI binding for Workers AI on the AI SDK frameworks', () => {
    expect(routeKeysFor({ provider: 'cloudflare', model: '@cf/x' }, base)).toEqual([])
    expect(routeKeysFor({ provider: 'cloudflare', model: '@cf/x' }, { ...base, hasWorkersAiBinding: false })).toBeNull()
  })

  it('needs the REST token and account id for Workers AI on the LangChain frameworks', () => {
    const rest: RouteKeyContext = { ...base, workersAi: 'rest' }
    expect(routeKeysFor({ provider: 'cloudflare', model: '@cf/x' }, rest)).toBeNull()
    expect(routeKeysFor({ provider: 'cloudflare', model: '@cf/x' }, { ...rest, apiKeys: { CLOUDFLARE_API_TOKEN: 't', CLOUDFLARE_ACCOUNT_ID: 'a' } })).toEqual([])
  })
})
