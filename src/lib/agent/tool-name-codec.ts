/**
 * Tool names on the wire. OpenAI-compatible APIs (NVIDIA, OpenRouter, Workers AI) and
 * Anthropic accept only `^[a-zA-Z0-9_-]{1,64}$`; Gemini also allows dots and colons but
 * requires a letter or underscore first. Syscall names such as `search.external` break the
 * former, so every provider gets names that satisfy both, and a model's tool call is mapped
 * back to the original name before dispatch.
 *
 * Names that already qualify are sent unchanged. The mapping is built from the tool set of
 * one request, so it is one-to-one within that set.
 */

const WIRE_NAME = /^[a-zA-Z_][a-zA-Z0-9_-]{0,63}$/
const MAX_LENGTH = 64

export function isWireToolName(name: string): boolean {
  return WIRE_NAME.test(name)
}

/** Deterministic readable form: `.` becomes `__`, any other disallowed character `_`. */
export function sanitizeToolName(name: string): string {
  let out = name.replace(/\./g, '__').replace(/[^a-zA-Z0-9_-]/g, '_')
  if (!/^[a-zA-Z_]/.test(out)) out = `_${out}`
  return out
}

/** FNV-1a 32-bit, hex: a short stable suffix that separates names sanitizing to the same form. */
function shortHash(text: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}

export interface ToolNameCodec {
  /** Original name → wire name. Names outside the set get the sanitized form (history only). */
  encode(name: string): string
  /** Wire name → original name. Unknown names pass through so dispatch reports them. */
  decode(name: string): string
}

export function createToolNameCodec(names: Iterable<string>): ToolNameCodec {
  const unique = [...new Set(names)]
  const toWire = new Map<string, string>()
  const fromWire = new Map<string, string>()

  // Valid names keep their spelling, so they are claimed before any rewritten name.
  for (const name of unique) {
    if (!isWireToolName(name)) continue
    toWire.set(name, name)
    fromWire.set(name, name)
  }

  for (const name of unique) {
    if (toWire.has(name)) continue
    let wire = sanitizeToolName(name)
    if (wire.length > MAX_LENGTH || fromWire.has(wire)) {
      const stem = wire.slice(0, MAX_LENGTH - 9)
      wire = `${stem}_${shortHash(name)}`
      for (let n = 2; fromWire.has(wire); n++) {
        const suffix = `_${shortHash(name)}${n}`
        wire = `${stem.slice(0, MAX_LENGTH - suffix.length)}${suffix}`
      }
    }
    toWire.set(name, wire)
    fromWire.set(wire, name)
  }

  return {
    encode: (name) => toWire.get(name) ?? (isWireToolName(name) ? name : sanitizeToolName(name).slice(0, MAX_LENGTH)),
    decode: (name) => fromWire.get(name) ?? name,
  }
}
