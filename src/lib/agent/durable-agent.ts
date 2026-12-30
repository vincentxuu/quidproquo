/**
 * Agentic loop — pure function, no DO/Workflow coupling.
 * Shape copied from pi-mono packages/agent/src/agent-loop.ts#runLoop:
 *   outer loop = steering, inner loop = tool_calls until stopReason != tool_use
 * Each turn persists to D1 agent_messages/agent_events for resume.
 *
 * Phase 2: events use spec §3.3 typed SessionEvent; each event written to D1
 * with auto-incrementing event_id; KV bumped for SSE watch long-poll.
 */

import type { SessionEvent } from './events'
import { appendSessionEvent } from './session-log'
import type { RunnerHandle } from './runner/types'
import type { SessionMode, ToolPermissionPolicy } from './mode'
import { shouldRequestApproval, decisionReason } from './mode'
import { buildToolControlRequest, buildControlRequestEvent } from './control-protocol'
import { waitForApproval } from './approval-queue'
import { isPlanModeExitRequest } from './plan-mode'
import { limitToolResult } from './tool-result-limit'

export type LoopMessage = {
  role: 'user' | 'assistant' | 'tool_result'
  content: string
  toolCallId?: string
  toolName?: string
  toolCalls?: Array<{ id: string; name: string; input: unknown }>
  /** Provider fields that must be sent back unchanged on the next turn (e.g. Gemini thought signatures). */
  providerMetadata?: Record<string, unknown>
}

export type LoopState = {
  messages: LoopMessage[]
  turnCount: number
  pendingApprovals: Map<string, unknown>
  /** 輪數用完時模型還在呼叫工具：工作沒做完，不能記成完成 */
  hitMaxTurns?: boolean
}

// 與 session-do.ts 的 SANDBOX_TOOL_DEFS 對齊：只執行有提供給模型的工具，模型自己編出的名字走 syscall 回報未知工具
const SANDBOX_TOOLS = new Set(['Bash', 'Read', 'Write', 'Glob', 'Grep'])

export type HookDecision = 'allow' | 'deny'

export interface ToolHookResult {
  decision: HookDecision
  reason?: string
  additionalContext?: string
}

export type ToolHook = (
  event: 'pre_tool_use' | 'post_tool_use',
  toolName: string,
  input: unknown,
  output?: unknown,
) => Promise<ToolHookResult>

export type LoopDeps = {
  sessionId: string
  modelInvoke: (messages: LoopMessage[]) => Promise<{
    content: string
    toolCalls?: Array<{ id: string; name: string; input: unknown }>
    stopReason: string
    providerMetadata?: Record<string, unknown>
    answeredBy?: string
    responseModel?: string
    usage?: { inputTokens: number; outputTokens: number; cacheReadTokens?: number; costUsd?: number }
  }>
  /** Called when the model answers without a tool call; a returned text is sent as the next user message and the loop goes on. */
  onStop?: (reply: { content: string; stopReason: string }) => Promise<string | undefined>
  syscall: (name: string, input: unknown) => Promise<unknown>
  persistMessage: (msg: LoopMessage) => Promise<void>
  persistEvent: (type: string, payload: unknown) => Promise<void>
  broadcast?: (event: unknown) => void
  shouldBlockForApproval?: (toolName: string, input: unknown) => boolean

  db?: D1Database
  kv?: KVNamespace
  runner?: RunnerHandle
  emitSessionEvent?: (event: SessionEvent) => Promise<void>

  mode?: SessionMode
  toolPolicies?: Map<string, ToolPermissionPolicy>
  persistApproval?: (req: {
    approvalId: string
    subtype: string
    displayName: string
    inputJson: string
    riskScore: number
  }) => Promise<void>
  transitionSession?: (status: string) => Promise<void>
  hooks?: ToolHook[]
}

// 一支 daily-digest 要讀 skill、抓多個來源、寫中英兩篇、跑檢查再 commit，30 輪連讀完規則都不夠。
const MAX_TURNS = 150
/** Cut-off replies in a row before the run gives up. */
const MAX_TRUNCATED_REPLIES = 3

async function writeEventToD1(
  deps: LoopDeps,
  event: SessionEvent,
): Promise<void> {
  // Executors without D1 (the GitHub Actions runner) forward events through emitSessionEvent.
  if (!deps.db) {
    await deps.emitSessionEvent?.(event)
    return
  }
  await appendSessionEvent(deps.db, deps.sessionId, event, deps.kv)
}

async function evaluateHooks(
  hooks: ToolHook[] | undefined,
  event: 'pre_tool_use' | 'post_tool_use',
  toolName: string,
  input: unknown,
  output?: unknown,
): Promise<ToolHookResult> {
  if (!hooks?.length) return { decision: 'allow' }
  for (const hook of hooks) {
    try {
      const result = await hook(event, toolName, input, output)
      if (result.decision === 'deny') return result
    } catch {
      return { decision: 'deny', reason: 'hook threw an exception (fail-closed)' }
    }
  }
  return { decision: 'allow' }
}

async function executeTool(
  deps: LoopDeps,
  toolName: string,
  input: unknown,
): Promise<unknown> {
  if (deps.runner && SANDBOX_TOOLS.has(toolName)) {
    const inp = input as Record<string, unknown>
    switch (toolName) {
      case 'Bash':
        // The model sends a shell command line; run it through bash so arguments,
        // pipes and redirects work. An argv array is executed as given.
        return deps.runner.exec(
          Array.isArray(inp.command) ? inp.command.map(String) : ['bash', '-c', String(inp.command ?? '')],
        )
      case 'Read':
        return deps.runner.readFile(String(inp.file_path ?? inp.path ?? ''))
      case 'Write':
        await deps.runner.writeFile(
          String(inp.file_path ?? inp.path ?? ''),
          String(inp.content ?? ''),
        )
        return { ok: true }
      case 'Glob':
        return deps.runner.glob(String(inp.pattern ?? '*'))
      case 'Grep':
        return deps.runner.grep(
          String(inp.pattern ?? ''),
          Array.isArray(inp.paths) ? inp.paths.map(String) : [String(inp.path ?? '.')],
        )
      default:
        return deps.syscall(toolName, input)
    }
  }
  return deps.syscall(toolName, input)
}

async function dispatchTool(
  deps: LoopDeps,
  toolName: string,
  input: unknown,
): Promise<unknown> {
  const preResult = await evaluateHooks(deps.hooks, 'pre_tool_use', toolName, input)
  if (preResult.decision === 'deny') {
    throw new Error(`Tool ${toolName} denied by hook: ${preResult.reason ?? 'no reason'}`)
  }

  const output = await executeTool(deps, toolName, input)

  const postResult = await evaluateHooks(deps.hooks, 'post_tool_use', toolName, input, output)
  if (postResult.decision === 'deny') {
    deps.broadcast?.({
      type: 'system/status',
      state: 'working',
      message: `post_tool_use hook denied ${toolName}: ${postResult.reason ?? ''}`,
    })
  }

  return output
}

export async function runLoop(
  initialMessages: LoopMessage[],
  deps: LoopDeps,
  onTurn?: (state: LoopState) => void,
): Promise<LoopState> {
  const state: LoopState = {
    messages: [...initialMessages],
    turnCount: 0,
    pendingApprovals: new Map(),
  }

  let truncatedReplies = 0
  while (state.turnCount < MAX_TURNS) {
    state.turnCount++
    const res = await deps.modelInvoke(state.messages)

    const assistantMsg: LoopMessage = {
      role: 'assistant',
      content: res.content,
      ...(res.toolCalls?.length ? { toolCalls: res.toolCalls } : {}),
      ...(res.providerMetadata ? { providerMetadata: res.providerMetadata } : {}),
    }
    state.messages.push(assistantMsg)
    await deps.persistMessage(assistantMsg)

    const assistantEvent: SessionEvent = {
      type: 'assistant',
      content: res.content,
      stopReason: res.stopReason,
      toolCalls: res.toolCalls?.map((tc) => ({ id: tc.id, name: tc.name, input: tc.input })),
      ...(res.answeredBy ? { model: res.answeredBy } : {}),
      ...(res.responseModel ? { responseModel: res.responseModel } : {}),
      ...(res.usage ? { usage: res.usage } : {}),
    }
    await writeEventToD1(deps, assistantEvent)
    deps.broadcast?.({ type: 'assistant', content: res.content, turn: state.turnCount })

    truncatedReplies = res.stopReason === 'length' ? truncatedReplies + 1 : 0
    if (truncatedReplies >= MAX_TRUNCATED_REPLIES) {
      throw new Error(`the reply was cut off at the output limit ${truncatedReplies} times in a row`)
    }
    if (res.stopReason === 'length' && res.toolCalls?.length) {
      // Arguments may be incomplete and later calls may be missing, so none of them run (same as pi's agent loop).
      for (const tc of res.toolCalls) {
        const error = `Tool ${tc.name} was not run: the reply hit the output token limit, so its arguments may be cut off and other calls may be missing. Send the call again; write a long file in several parts.`
        const toolMsg: LoopMessage = { role: 'tool_result', content: `Error: ${error}`, toolCallId: tc.id, toolName: tc.name }
        state.messages.push(toolMsg)
        await deps.persistMessage(toolMsg)
        await writeEventToD1(deps, { type: 'tool_use', toolCallId: tc.id, toolName: tc.name, input: tc.input, error, durationMs: 0 })
      }
      continue
    }

    if (!res.toolCalls || res.toolCalls.length === 0 || res.stopReason !== 'tool_use') {
      const followUp = await deps.onStop?.({ content: res.content, stopReason: res.stopReason })
      if (!followUp) break
      const userMsg: LoopMessage = { role: 'user', content: followUp }
      state.messages.push(userMsg)
      await deps.persistMessage(userMsg)
      await writeEventToD1(deps, { type: 'user', content: followUp })
      continue
    }

    for (const tc of res.toolCalls) {
      const mode = deps.mode ?? 'auto'
      const needsApproval = shouldRequestApproval(mode, tc.name, tc.input, deps.toolPolicies)
        || deps.shouldBlockForApproval?.(tc.name, tc.input)

      if (isPlanModeExitRequest(tc.name) && mode === 'plan') {
        const planContent = typeof tc.input === 'object' && tc.input !== null
          ? (tc.input as Record<string, unknown>).plan as string ?? JSON.stringify(tc.input)
          : String(tc.input)
        const req = buildToolControlRequest('ExitPlanMode', { plan: planContent }, 'Plan complete — review and approve')
        req.subtype = 'exit_plan_mode'
        const controlEvent = buildControlRequestEvent(req)
        await writeEventToD1(deps, controlEvent)
        if (deps.persistApproval) {
          await deps.persistApproval({ approvalId: req.requestId, subtype: 'exit_plan_mode', displayName: 'Exit Plan Mode', inputJson: JSON.stringify({ plan: planContent }), riskScore: 0 })
        }
        if (deps.transitionSession) await deps.transitionSession('paused')
        try {
          await waitForApproval(req.requestId)
          const toolMsg: LoopMessage = { role: 'tool_result', content: 'Plan approved — proceeding.', toolCallId: tc.id, toolName: tc.name }
          state.messages.push(toolMsg)
          await deps.persistMessage(toolMsg)
          if (deps.transitionSession) await deps.transitionSession('running')
        } catch {
          const toolMsg: LoopMessage = { role: 'tool_result', content: 'Plan rejected — staying in plan mode.', toolCallId: tc.id, toolName: tc.name }
          state.messages.push(toolMsg)
          await deps.persistMessage(toolMsg)
          if (deps.transitionSession) await deps.transitionSession('running')
        }
        continue
      }

      if (needsApproval) {
        const reason = decisionReason(mode, tc.name, tc.input)
        const req = buildToolControlRequest(tc.name, tc.input, reason)
        state.pendingApprovals.set(req.requestId, { toolName: tc.name, input: tc.input })

        const controlEvent = buildControlRequestEvent(req)
        await writeEventToD1(deps, controlEvent)
        deps.broadcast?.({ type: 'control_request', requestId: req.requestId, toolName: tc.name, input: tc.input })

        if (deps.persistApproval) {
          await deps.persistApproval({ approvalId: req.requestId, subtype: 'can_use_tool', displayName: tc.name, inputJson: JSON.stringify(tc.input), riskScore: req.riskScore })
        }
        if (deps.transitionSession) await deps.transitionSession('paused')

        try {
          await waitForApproval(req.requestId)
          state.pendingApprovals.delete(req.requestId)
          if (deps.transitionSession) await deps.transitionSession('running')
        } catch {
          state.pendingApprovals.delete(req.requestId)
          if (deps.transitionSession) await deps.transitionSession('running')
          const toolMsg: LoopMessage = {
            role: 'tool_result',
            content: `Tool ${tc.name} was denied by human reviewer.`,
            toolCallId: tc.id,
            toolName: tc.name,
          }
          state.messages.push(toolMsg)
          await deps.persistMessage(toolMsg)
          continue
        }
      }

      const toolUseStart = Date.now()
      try {
        const result = await dispatchTool(deps, tc.name, tc.input)
        const durationMs = Date.now() - toolUseStart
        const toolMsg: LoopMessage = {
          role: 'tool_result',
          content: limitToolResult(typeof result === 'string' ? result : (JSON.stringify(result) ?? ''), tc.name),
          toolCallId: tc.id,
          toolName: tc.name,
        }
        state.messages.push(toolMsg)
        await deps.persistMessage(toolMsg)

        const toolUseEvent: SessionEvent = {
          type: 'tool_use',
          toolCallId: tc.id,
          toolName: tc.name,
          input: tc.input,
          result,
          durationMs,
        }
        await writeEventToD1(deps, toolUseEvent)
        deps.broadcast?.({ type: 'tool_result', toolName: tc.name, turn: state.turnCount })
      } catch (e) {
        const err = e instanceof Error ? e.message : String(e)
        const durationMs = Date.now() - toolUseStart
        const toolMsg: LoopMessage = {
          role: 'tool_result',
          content: limitToolResult(`Error: ${err}`, tc.name),
          toolCallId: tc.id,
          toolName: tc.name,
        }
        state.messages.push(toolMsg)
        await deps.persistMessage(toolMsg)

        const toolErrorEvent: SessionEvent = {
          type: 'tool_use',
          toolCallId: tc.id,
          toolName: tc.name,
          input: tc.input,
          error: err,
          durationMs,
        }
        await writeEventToD1(deps, toolErrorEvent)
      }
    }

    onTurn?.(state)
  }

  if (state.turnCount >= MAX_TURNS) {
    state.hitMaxTurns = true
    const resultEvent: SessionEvent = {
      type: 'result',
      content: `Max turns reached (${state.turnCount})`,
      totalTokens: 0,
      totalCostUsd: 0,
    }
    await writeEventToD1(deps, resultEvent)
  }

  return state
}
