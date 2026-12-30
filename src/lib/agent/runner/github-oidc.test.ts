import { beforeAll, describe, expect, it, vi } from 'vitest'
import { runnerAudience, verifyRunnerOidcToken } from './github-oidc'

const now = 1_800_000_000_000
const claims = {
  iss: 'https://token.actions.githubusercontent.com',
  aud: runnerAudience('sess_1'),
  repository: 'vincentxuu/quidproquo',
  ref: 'refs/heads/main',
  event_name: 'workflow_dispatch',
  workflow_ref: 'vincentxuu/quidproquo/.github/workflows/routine-run.yml@refs/heads/main',
  nbf: now / 1000 - 10,
  exp: now / 1000 + 300,
}
let keys: CryptoKeyPair
let jwks: () => Promise<Array<JsonWebKey & { kid?: string }>>

const b64 = (data: string | ArrayBuffer) => Buffer.from(data as string).toString('base64url')

async function sign(payload: Record<string, unknown>, header: Record<string, unknown> = { alg: 'RS256', kid: 'k1' }) {
  const input = `${b64(JSON.stringify(header))}.${b64(JSON.stringify(payload))}`
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', keys.privateKey, new TextEncoder().encode(input))
  return `${input}.${b64(sig)}`
}

beforeAll(async () => {
  const params = { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }
  keys = (await crypto.subtle.generateKey(params, true, ['sign', 'verify'])) as CryptoKeyPair
  const jwk = (await crypto.subtle.exportKey('jwk', keys.publicKey)) as JsonWebKey
  jwks = async () => [{ ...jwk, kid: 'k1' }]
})

describe('verifyRunnerOidcToken', () => {
  it('accepts a token for this workflow, branch and session', async () => {
    expect(await verifyRunnerOidcToken(await sign(claims), 'sess_1', now, jwks)).toEqual({ ok: true })
  })

  it.each([
    ['aud', runnerAudience('sess_2')],
    ['repository', 'someone/fork'],
    ['ref', 'refs/heads/agent/sess_1'],
    ['event_name', 'pull_request'],
    ['workflow_ref', 'vincentxuu/quidproquo/.github/workflows/preview.yml@refs/heads/main'],
    ['iss', 'https://example.test'],
  ])('rejects a wrong %s without fetching keys', async (name, value) => {
    const fetchKeys = vi.fn(jwks)
    expect(await verifyRunnerOidcToken(await sign({ ...claims, [name]: value }), 'sess_1', now, fetchKeys)).toEqual({ ok: false, reason: `claim_${name}` })
    expect(fetchKeys).not.toHaveBeenCalled()
  })

  it('rejects expired, tampered, unsigned and unknown-key tokens', async () => {
    const token = await sign(claims)
    expect(await verifyRunnerOidcToken(token, 'sess_1', now + 600_000, jwks)).toEqual({ ok: false, reason: 'expired' })
    const [h, , sig] = token.split('.')
    expect(await verifyRunnerOidcToken(`${h}.${b64(JSON.stringify({ ...claims, exp: claims.exp + 9999 }))}.${sig}`, 'sess_1', now, jwks)).toEqual({ ok: false, reason: 'bad_signature' })
    expect(await verifyRunnerOidcToken(await sign(claims, { alg: 'none', kid: 'k1' }), 'sess_1', now, jwks)).toEqual({ ok: false, reason: 'unsupported_algorithm' })
    expect(await verifyRunnerOidcToken(await sign(claims, { alg: 'RS256', kid: 'k2' }), 'sess_1', now, jwks)).toEqual({ ok: false, reason: 'unknown_key' })
    expect(await verifyRunnerOidcToken('abc', 'sess_1', now, jwks)).toEqual({ ok: false, reason: 'malformed' })
  })
})
