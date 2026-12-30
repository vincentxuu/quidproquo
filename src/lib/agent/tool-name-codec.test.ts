import { describe, expect, it } from 'vitest'
import { createToolNameCodec, isWireToolName } from './tool-name-codec'

const SYSCALLS = ['search.external', 'read.url', 'skill.read', 'skill.read_file', 'action.slack.send-message']

describe('createToolNameCodec', () => {
  it('sends valid names unchanged', () => {
    const codec = createToolNameCodec(['Bash', 'mcp__groundlane__web_fetch', 'get_post_detail'])
    expect(codec.encode('Bash')).toBe('Bash')
    expect(codec.encode('mcp__groundlane__web_fetch')).toBe('mcp__groundlane__web_fetch')
  })

  it('rewrites dotted syscall names into the OpenAI-compatible charset and back', () => {
    const codec = createToolNameCodec(SYSCALLS)
    expect(codec.encode('search.external')).toBe('search__external')
    for (const name of SYSCALLS) {
      const wire = codec.encode(name)
      expect(isWireToolName(wire)).toBe(true)
      expect(wire).toMatch(/^[a-zA-Z0-9_-]{1,64}$/)
      expect(codec.decode(wire)).toBe(name)
    }
  })

  it('keeps names one-to-one when a rewritten name meets an existing one', () => {
    const names = ['search.external', 'search__external', 'search:external']
    const codec = createToolNameCodec(names)
    const wires = names.map(codec.encode)
    expect(new Set(wires).size).toBe(names.length)
    expect(codec.encode('search__external')).toBe('search__external')
    for (const name of names) expect(codec.decode(codec.encode(name))).toBe(name)
  })

  it('shortens names over 64 characters without collisions', () => {
    const long = `server.${'x'.repeat(80)}`
    const names = [`${long}.a`, `${long}.b`]
    const codec = createToolNameCodec(names)
    const wires = names.map(codec.encode)
    expect(wires.every((w) => w.length <= 64 && isWireToolName(w))).toBe(true)
    expect(new Set(wires).size).toBe(2)
    for (const name of names) expect(codec.decode(codec.encode(name))).toBe(name)
  })

  it('gives names a leading letter or underscore, as Gemini requires', () => {
    const codec = createToolNameCodec(['1password.read'])
    expect(codec.encode('1password.read')).toMatch(/^[a-zA-Z_]/)
    expect(codec.decode(codec.encode('1password.read'))).toBe('1password.read')
  })

  it('passes unknown names through decode so dispatch can report them', () => {
    const codec = createToolNameCodec(SYSCALLS)
    expect(codec.decode('made_up_tool')).toBe('made_up_tool')
  })

  it('sanitizes names outside the set for history, without registering them', () => {
    const codec = createToolNameCodec(['Bash'])
    expect(codec.encode('old.tool')).toBe('old__tool')
    expect(codec.decode('old__tool')).toBe('old__tool')
  })
})
