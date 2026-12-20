/**
 * Verifies the GitHub Actions ID token a routine runner presents (ADR 0009, broker mode). GitHub
 * signs it, so the repository needs no shared secret. The audience carries the session id, which
 * ties the token to one run without storing the workflow run id.
 */
import { ROUTINE_RUNNER_REF, ROUTINE_RUNNER_REPO, ROUTINE_RUNNER_WORKFLOW } from './actions-protocol'

const ISSUER = 'https://token.actions.githubusercontent.com'
const JWKS_URL = `${ISSUER}/.well-known/jwks`
const CLOCK_SKEW_SECONDS = 30

type Jwk = JsonWebKey & { kid?: string }
export type FetchJwks = () => Promise<Jwk[]>
export type OidcCheck = { ok: true } | { ok: false; reason: string }

export function runnerAudience(sessionId: string): string {
  return `quidproquo-routine-runner/${sessionId}`
}

const fetchGitHubJwks: FetchJwks = async () => {
  const res = await fetch(JWKS_URL, { headers: { 'User-Agent': 'quidproquo-routine-runner' } })
  if (!res.ok) throw new Error(`GitHub JWKS HTTP ${res.status}`)
  return ((await res.json()) as { keys?: Jwk[] }).keys ?? []
}

function decodeBase64Url(value: string): Uint8Array<ArrayBuffer> {
  const binary = atob(value.replace(/-/g, '+').replace(/_/g, '/'))
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

function decodeJson(part: string): Record<string, unknown> {
  return JSON.parse(new TextDecoder().decode(decodeBase64Url(part))) as Record<string, unknown>
}

/** Accepts only a token issued to routine-run.yml on this repository's main branch, for this session. */
export async function verifyRunnerOidcToken(
  jwt: string,
  sessionId: string,
  now: number,
  fetchJwks: FetchJwks = fetchGitHubJwks,
): Promise<OidcCheck> {
  const parts = jwt.split('.')
  if (parts.length !== 3) return { ok: false, reason: 'malformed' }
  let header: Record<string, unknown>
  let claims: Record<string, unknown>
  let signature: Uint8Array<ArrayBuffer>
  try {
    header = decodeJson(parts[0])
    claims = decodeJson(parts[1])
    signature = decodeBase64Url(parts[2])
  } catch {
    return { ok: false, reason: 'malformed' }
  }
  if (header.alg !== 'RS256' || typeof header.kid !== 'string') return { ok: false, reason: 'unsupported_algorithm' }

  // Claims are cheap to check, so a foreign token never triggers a key fetch.
  const seconds = now / 1000
  const expected: Record<string, string> = {
    iss: ISSUER,
    aud: runnerAudience(sessionId),
    repository: ROUTINE_RUNNER_REPO,
    ref: `refs/heads/${ROUTINE_RUNNER_REF}`,
    event_name: 'workflow_dispatch',
    workflow_ref: `${ROUTINE_RUNNER_REPO}/.github/workflows/${ROUTINE_RUNNER_WORKFLOW}@refs/heads/${ROUTINE_RUNNER_REF}`,
  }
  for (const [name, value] of Object.entries(expected)) {
    if (claims[name] !== value) return { ok: false, reason: `claim_${name}` }
  }
  if (typeof claims.exp !== 'number' || claims.exp + CLOCK_SKEW_SECONDS < seconds) return { ok: false, reason: 'expired' }
  if (typeof claims.nbf === 'number' && claims.nbf - CLOCK_SKEW_SECONDS > seconds) return { ok: false, reason: 'not_yet_valid' }

  const jwk = (await fetchJwks()).find((k) => k.kid === header.kid && k.kty === 'RSA')
  if (!jwk) return { ok: false, reason: 'unknown_key' }
  const key = await crypto.subtle.importKey(
    'jwk',
    { kty: 'RSA', n: jwk.n, e: jwk.e, alg: 'RS256', ext: true },
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify'],
  )
  const valid = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, signature, new TextEncoder().encode(`${parts[0]}.${parts[1]}`))
  return valid ? { ok: true } : { ok: false, reason: 'bad_signature' }
}
