import { describe, expect, it } from 'vitest'
import { applyEdit, mcpToolDefs, scrubEnv, toMcpServerConfig, WORKSPACE_TOOL_DEFS } from './actions-tools'

describe('applyEdit', () => {
  it('replaces a unique occurrence', () => {
    expect(applyEdit('a b c', 'b', 'x')).toEqual({ ok: true, content: 'a x c', replaced: 1 })
  })

  it('refuses an ambiguous edit unless replace_all is set', () => {
    expect(applyEdit('b b', 'b', 'x')).toMatchObject({ ok: false })
    expect(applyEdit('b b', 'b', 'x', true)).toEqual({ ok: true, content: 'x x', replaced: 2 })
  })

  it('reports a missing, empty or no-op old_string', () => {
    expect(applyEdit('abc', 'z', 'x')).toMatchObject({ ok: false })
    expect(applyEdit('abc', '', 'x')).toMatchObject({ ok: false })
    expect(applyEdit('abc', 'a', 'a')).toMatchObject({ ok: false })
  })

  it('treats old_string literally, not as a pattern', () => {
    expect(applyEdit('cost $1.00 (x)', '$1.00 (x)', '$2')).toEqual({ ok: true, content: 'cost $2', replaced: 1 })
  })
})

describe('scrubEnv', () => {
  it('drops provider keys, runner secrets and credential-looking names', () => {
    const env = scrubEnv({
      PATH: '/usr/bin',
      HOME: '/home/runner',
      GEMINI_API_KEY: 'k',
      GROUNDLANE_AUTH_TOKEN: 't',
      ROUTINE_RUNNER_SECRET: 's',
      GITHUB_TOKEN: 'g',
      SOME_VENDOR_API_KEY: 'v',
      CI: 'true',
      UNSET: undefined,
    })
    expect(env).toEqual({ PATH: '/usr/bin', HOME: '/home/runner', CI: 'true' })
  })

  it('drops extra names the caller lists', () => {
    expect(scrubEnv({ A: '1', B: '2' }, ['B'])).toEqual({ A: '1' })
  })
})

describe('tool definitions', () => {
  it('offers the workspace tools including Edit', () => {
    expect(WORKSPACE_TOOL_DEFS.map((d) => d.function.name)).toEqual(['Bash', 'Read', 'Write', 'Edit', 'Glob', 'Grep'])
  })

  it('names MCP tools like the Worker does and keeps credentials out of server config', () => {
    const server = toMcpServerConfig({ id: 's1', name: 'groundlane', type: 'http', url: 'https://example.test/mcp', tools: ['search'], authKey: 'GROUNDLANE_AUTH_TOKEN' })
    expect(server.env).toEqual({ authKey: 'GROUNDLANE_AUTH_TOKEN' })
    const defs = mcpToolDefs(new Map([['mcp__groundlane__search', { server, tool: { name: 'search' } }]]))
    expect(defs).toEqual([
      { type: 'function', function: { name: 'mcp__groundlane__search', description: 'MCP tool from groundlane', parameters: { type: 'object', properties: {} } } },
    ])
  })
})
