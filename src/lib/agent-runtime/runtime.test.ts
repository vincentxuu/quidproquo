import { describe, expect, it } from 'vitest'
import { bindRuntimeTools, TOOL_BUDGET_EXHAUSTED } from './tools'
import { resolveEffectiveModel, WORKERS_AI_SUBSTITUTE_MODEL } from './models'
import { hasToolBudget } from './adapter'
import { AGENT_FRAMEWORKS, parseAgentFramework, type AgentRuntimeStep, type AgentRuntimeTool } from './types'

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

describe('resolveEffectiveModel', () => {
  const scout = { provider: 'cloudflare', model: '@cf/meta/llama-4-scout-17b-16e-instruct', maxOutputTokens: 100 }
  const openrouter = { provider: 'openrouter', model: 'x/y', maxOutputTokens: 100 }

  it('keeps any route for the LangChain-based frameworks', () => {
    for (const framework of ['native', 'langchain', 'langgraph'] as const) {
      expect(resolveEffectiveModel(framework, openrouter)).toEqual({ provider: 'openrouter', model: 'x/y' })
    }
  })

  it('keeps Workers AI routes and substitutes others for the createAI frameworks', () => {
    for (const framework of ['ai-sdk', 'cf-agents', 'mastra'] as const) {
      expect(resolveEffectiveModel(framework, scout)).toEqual({ provider: 'cloudflare', model: scout.model })
      const substituted = resolveEffectiveModel(framework, openrouter)
      expect(substituted).toMatchObject({ provider: 'cloudflare', model: WORKERS_AI_SUBSTITUTE_MODEL, substitutedFrom: { provider: 'openrouter', model: 'x/y' } })
    }
  })
})

describe('parseAgentFramework', () => {
  it('accepts every listed framework and falls back to native', () => {
    for (const framework of AGENT_FRAMEWORKS) expect(parseAgentFramework(framework)).toBe(framework)
    expect(parseAgentFramework('crewai')).toBe('native')
    expect(parseAgentFramework(undefined)).toBe('native')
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
