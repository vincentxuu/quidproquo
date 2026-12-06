/**
 * Gemini function declarations accept only an OpenAPI subset of JSON Schema and reject the
 * whole request (400) on any other keyword, e.g. `const` from an MCP server's zod schema.
 * This rewrites a tool's parameter schema into that subset, keeping its meaning where the
 * subset can express it.
 */

type JsonSchema = Record<string, unknown>

const SUPPORTED_KEYS = new Set([
  'type', 'format', 'title', 'description', 'nullable', 'enum',
  'maxItems', 'minItems', 'properties', 'required', 'minProperties', 'maxProperties',
  'minLength', 'maxLength', 'pattern', 'anyOf', 'propertyOrdering', 'default', 'items',
  'minimum', 'maximum',
])

function isObject(value: unknown): value is JsonSchema {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isNullSchema(value: unknown): boolean {
  return isObject(value) && value.type === 'null'
}

export function toGeminiSchema(schema: unknown): JsonSchema {
  if (!isObject(schema)) return {}
  const input: JsonSchema = { ...schema }

  // Keywords with an equivalent in the subset.
  if ('const' in input && !('enum' in input)) input.enum = [input.const]
  if (Array.isArray(input.oneOf) && !Array.isArray(input.anyOf)) input.anyOf = input.oneOf
  if (Array.isArray(input.allOf) && input.allOf.length === 1 && isObject(input.allOf[0])) {
    Object.assign(input, { ...input.allOf[0], ...input })
  }

  const out: JsonSchema = {}
  for (const [key, value] of Object.entries(input)) {
    if (!SUPPORTED_KEYS.has(key)) continue
    out[key] = value
  }

  if (Array.isArray(out.type)) {
    const types = out.type.filter((t) => t !== 'null')
    if (types.length < out.type.length) out.nullable = true
    if (types.length === 1) out.type = types[0]
    else delete out.type
  }

  // Gemini enums are string-only.
  if (Array.isArray(out.enum)) {
    if (out.enum.every((v) => typeof v === 'string')) {
      out.type ??= 'string'
    } else {
      delete out.enum
    }
  }

  if (isObject(out.properties)) {
    const properties: JsonSchema = {}
    for (const [name, child] of Object.entries(out.properties)) properties[name] = toGeminiSchema(child)
    out.properties = properties
    if (Array.isArray(out.required)) {
      out.required = out.required.filter((name) => typeof name === 'string' && name in properties)
    }
  } else {
    delete out.required
  }

  if ('items' in out) out.items = toGeminiSchema(out.items)

  if (Array.isArray(out.anyOf)) {
    if (out.anyOf.some(isNullSchema)) out.nullable = true
    const variants = out.anyOf.filter((v) => !isNullSchema(v)).map(toGeminiSchema)
    if (variants.length === 1 && !out.type) {
      delete out.anyOf
      Object.assign(out, { ...variants[0], ...out })
    } else if (variants.length > 0) {
      out.anyOf = variants
    } else {
      delete out.anyOf
    }
  }

  return out
}

interface FunctionToolDef {
  type: 'function'
  function: { name: string; description: string; parameters: Record<string, unknown> }
}

export function toGeminiToolDefs<T extends FunctionToolDef>(defs: T[]): T[] {
  return defs.map((def) => ({
    ...def,
    function: { ...def.function, parameters: toGeminiSchema(def.function.parameters) },
  }))
}
