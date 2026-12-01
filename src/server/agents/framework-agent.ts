import { Agent } from 'agents'
import type { Env } from '../../lib/config/env'
import type { AgentRuntimeLimits, AgentRuntimeMessage, AgentRuntimeStep, AgentRuntimeUsage } from '../../lib/agent-runtime/types'

/**
 * agent runtime 的 `cf-agents` 框架：工具迴圈在 Cloudflare Agents SDK 的 Agent
 * （Durable Object，一段對話一個實例）裡跑，模型用 `createAI` 走 `AI` binding。
 *
 * 工具與步驟通知是呼叫端以 Workers RPC 傳進來的函式 stub：工具本體（含審核、hooks）
 * 留在呼叫端執行，所以各框架的工具行為一致。框架程式碼在方法內才載入。
 */

export interface FrameworkAgentTool {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  run: (args: unknown, callId?: string) => Promise<string>
}

export interface FrameworkAgentRunRequest {
  modelId: string
  maxOutputTokens: number
  system: string
  messages: AgentRuntimeMessage[]
  limits: AgentRuntimeLimits
  tools: FrameworkAgentTool[]
  onStep?: (step: AgentRuntimeStep) => void | Promise<void>
}

export interface FrameworkAgentRunResult {
  text: string
  usage: AgentRuntimeUsage
  turns: number
  forcedFinish: boolean
  /** AI SDK ModelMessage[]（JSON），followUp 時原樣傳回 */
  responseMessages: unknown[]
}

export interface FrameworkAgentFollowUpRequest {
  modelId: string
  maxOutputTokens: number
  stepTimeoutMs: number
  system: string
  messages: AgentRuntimeMessage[]
  responseMessages: unknown[]
  prompt: string
}

export class FrameworkAgent extends Agent<Env> {
  async runToolLoop(request: FrameworkAgentRunRequest): Promise<FrameworkAgentRunResult> {
    const [{ asAiSdkModel, createWorkersAiModel }, { runAiSdkLoop }] = await Promise.all([
      import('../../lib/agent-runtime/adapters/workers-ai'),
      import('../../lib/agent-runtime/adapters/ai-sdk-loop'),
    ])
    const model = asAiSdkModel(await createWorkersAiModel(this.env.AI, request.modelId))
    return runAiSdkLoop(model, request)
  }

  async followUp(request: FrameworkAgentFollowUpRequest): Promise<{ text: string; usage: AgentRuntimeUsage }> {
    const [{ asAiSdkModel, createWorkersAiModel }, { runAiSdkFollowUp }] = await Promise.all([
      import('../../lib/agent-runtime/adapters/workers-ai'),
      import('../../lib/agent-runtime/adapters/ai-sdk-loop'),
    ])
    const model = asAiSdkModel(await createWorkersAiModel(this.env.AI, request.modelId))
    return runAiSdkFollowUp(model, { ...request, responseMessages: request.responseMessages as never })
  }
}
