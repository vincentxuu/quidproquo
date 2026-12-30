import { describe, expect, it } from 'vitest'
import { bindRuntimeTools, TOOL_BUDGET_EXHAUSTED } from './tools'
import { hasToolBudget } from './adapter'
import { parsePlanSteps } from './adapters/plan-execute'
import { AGENT_ADAPTER_META, AGENT_FRAMEWORKS, parseAgentFramework, type AgentRuntimeStep, type AgentRuntimeTool } from './types'

const echo: AgentRuntimeTool = {
  name: 'echo',
  description: 'echo',
  inputSchema: { type: 'object', properties: { text: { type: 'string' } } },
  execute: async (args) => ({ content: String(args.text), meta: { seen: args.text } }),
}
const broken: AgentRuntimeTool = {
  name: 'broken',
  description: 'always fails',
  inputSchema: { type: 'object', properties: {} },
  execute: async () => { throw new Error('boom') },
}

describe('bindRuntimeTools', () => {
  it('returns content to the model and reports meta in the tool step', async () => {
    const steps: AgentRuntimeStep[] = []
    const { tools, count } = bindRuntimeTools([echo], { onStep: (s) => steps.push(s), now: () => 0 })
    expect(await tools[0].run({ text: 'hi' }, 'c1')).toBe('hi')
    expect(count()).toBe(1)
    expect(steps).toEqual([{ type: 'tool', callId: 'c1', name: 'echo', args: { text: 'hi' }, output: 'hi', meta: { seen: 'hi' }, durationMs: 0 }])
  })

  it('turns a thrown tool error into an error payload instead of throwing', async () => {
    const steps: AgentRuntimeStep[] = []
    const { tools } = bindRuntimeTools([broken], { onStep: (s) => steps.push(s) })
    expect(JSON.parse(await tools[0].run({}))).toEqual({ error: 'boom' })
    expect(steps[0]).toMatchObject({ type: 'tool', name: 'broken', error: 'boom', callId: 'call_1' })
  })

  it('refuses calls beyond the budget only when a budget is given', async () => {
    const limited = bindRuntimeTools([echo], { maxToolCalls: 1, onStep: () => {} })
    await limited.tools[0].run({ text: 'a' })
    expect(JSON.parse(await limited.tools[0].run({ text: 'b' }))).toEqual({ error: TOOL_BUDGET_EXHAUSTED })

    const unlimited = bindRuntimeTools([echo], { onStep: () => {} })
    await unlimited.tools[0].run({ text: 'a' })
    expect(await unlimited.tools[0].run({ text: 'b' })).toBe('b')
  })

  it('treats non-object arguments as an empty object', async () => {
    const steps: AgentRuntimeStep[] = []
    const { tools } = bindRuntimeTools([echo], { onStep: (s) => steps.push(s) })
    await tools[0].run('not an object')
    expect(steps[0]).toMatchObject({ args: {} })
  })
})

describe('parseAgentFramework', () => {
  it('accepts every listed framework and falls back to native', () => {
    for (const framework of AGENT_FRAMEWORKS) expect(parseAgentFramework(framework)).toBe(framework)
    expect(parseAgentFramework('crewai')).toBe('native')
    expect(parseAgentFramework(undefined)).toBe('native')
  })

  it('has complete adapter metadata for every registered framework', () => {
    expect(Object.keys(AGENT_ADAPTER_META).sort()).toEqual([...AGENT_FRAMEWORKS].sort())
    for (const framework of AGENT_FRAMEWORKS) {
      const meta = AGENT_ADAPTER_META[framework]
      expect(meta.label.trim().length).toBeGreaterThan(0)
      expect(meta.summary.trim().length).toBeGreaterThan(0)
      expect(['binding', 'rest']).toContain(meta.workersAiAccess)
    }
  })
})

describe('hasToolBudget', () => {
  const limits = { maxSteps: 3, maxToolCalls: 2, deadlineMs: 1_000, stepTimeoutMs: 500 }
  it('reserves the last turn for the final answer', () => {
    expect(hasToolBudget({ turns: 1, toolCalls: 0, elapsedMs: 0 }, limits)).toBe(true)
    expect(hasToolBudget({ turns: 2, toolCalls: 0, elapsedMs: 0 }, limits)).toBe(false)
  })
  it('stops on tool count and deadline', () => {
    expect(hasToolBudget({ turns: 0, toolCalls: 2, elapsedMs: 0 }, limits)).toBe(false)
    expect(hasToolBudget({ turns: 0, toolCalls: 0, elapsedMs: 1_000 }, limits)).toBe(false)
  })
})

describe('parsePlanSteps', () => {
  it('parses fenced JSON object plans and caps length', () => {
    expect(parsePlanSteps('```json\n{"steps":["搜尋文章","讀全文","總結"]}\n```', 2)).toEqual(['搜尋文章', '讀全文'])
  })

  it('falls back to numbered or bulleted lists when output is prose', () => {
    expect(parsePlanSteps('1. 查 RAG 成本\n2. 查快取策略\n- 比較優缺點', 3)).toEqual([
      '查 RAG 成本',
      '查快取策略',
      '比較優缺點',
    ])
  })

  it('returns an empty list for blank input', () => {
    expect(parsePlanSteps('   ', 3)).toEqual([])
  })
})
