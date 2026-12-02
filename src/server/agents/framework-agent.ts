import { Agent } from 'agents'
import type { Env } from '../../lib/config/env'
import type {
  AgentRuntimeLimits,
  AgentRuntimeMessage,
  AgentRuntimeRoute,
  AgentRuntimeRouteReport,
  AgentRuntimeStep,
  AgentRuntimeUsage,
} from '../../lib/agent-runtime/types'
import type { RouteFailoverState } from '../../lib/model-routes/failover'
import type { ProviderApiKeyLists } from '../../lib/retrieval/provider-key-store'

/**
 * agent runtime 的 `cf-agents` 框架：工具迴圈在 Cloudflare Agents SDK 的 Agent
 * （Durable Object，一段對話一個實例）裡跑，模型是 AI SDK 路由模型（與 ai-sdk 框架相同）。
 *
 * 工具與步驟通知是呼叫端以 Workers RPC 傳進來的函式 stub：工具本體（含審核、hooks）
 * 留在呼叫端執行，所以各框架的工具行為一致。框架程式碼在方法內才載入。
 *
 * 路由、金鑰與備援位置每次隨請求傳進來，只用在這次呼叫的記憶體裡，不寫進 DO storage／state。
 */

export interface FrameworkAgentTool {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  run: (args: unknown, callId?: string) => Promise<string>
}

interface FrameworkAgentRouteRequest {
  route: AgentRuntimeRoute
  /** 從呼叫端目前的備援位置接續 */
  state: RouteFailoverState
  apiKeys: Partial<Record<string, string>>
  keyLists?: ProviderApiKeyLists
  maxModelAttempts?: number
}

interface FrameworkAgentRouteResult {
  routeReport: AgentRuntimeRouteReport
  routeState: RouteFailoverState
}

export interface FrameworkAgentRunRequest extends FrameworkAgentRouteRequest {
  maxOutputTokens: number
  system: string
  messages: AgentRuntimeMessage[]
  limits: AgentRuntimeLimits
  tools: FrameworkAgentTool[]
  onStep?: (step: AgentRuntimeStep) => void | Promise<void>
}

export interface FrameworkAgentRunResult extends FrameworkAgentRouteResult {
  text: string
  usage: AgentRuntimeUsage
  turns: number
  forcedFinish: boolean
  /** AI SDK ModelMessage[]（JSON），followUp 時原樣傳回 */
  responseMessages: unknown[]
}

export interface FrameworkAgentFollowUpRequest extends FrameworkAgentRouteRequest {
  maxOutputTokens: number
  stepTimeoutMs: number
  system: string
  messages: AgentRuntimeMessage[]
  responseMessages: unknown[]
  prompt: string
}

export interface FrameworkAgentFollowUpResult extends FrameworkAgentRouteResult {
  text: string
  usage: AgentRuntimeUsage
}

export class FrameworkAgent extends Agent<Env> {
  private async routeModel(request: FrameworkAgentRouteRequest, stepTimeoutMs: number) {
    const [{ AgentRouteController, DEFAULT_MAX_MODEL_ATTEMPTS }, { createRouteKeysFor }, { createAiSdkRouteModel }] = await Promise.all([
      import('../../lib/agent-runtime/route'),
      import('../../lib/agent-runtime/route-keys'),
      import('../../lib/agent-runtime/adapters/ai-sdk-route-model'),
    ])
    const controller = new AgentRouteController({
      name: request.route.name,
      entries: request.route.entries,
      state: request.state,
      keysFor: createRouteKeysFor({
        apiKeys: request.apiKeys,
        keyLists: request.keyLists,
        workersAi: 'binding',
        hasWorkersAiBinding: Boolean(this.env.AI),
      }),
      attemptTimeoutMs: stepTimeoutMs,
      maxAttempts: request.maxModelAttempts ?? DEFAULT_MAX_MODEL_ATTEMPTS,
    })
    return { controller, model: createAiSdkRouteModel(controller, { binding: this.env.AI }) }
  }

  async runToolLoop(request: FrameworkAgentRunRequest): Promise<FrameworkAgentRunResult> {
    const { runAiSdkLoop } = await import('../../lib/agent-runtime/adapters/ai-sdk-loop')
    const { controller, model } = await this.routeModel(request, request.limits.stepTimeoutMs)
    const onStep = request.onStep
    const loop = await runAiSdkLoop(model, {
      system: request.system,
      messages: request.messages,
      tools: request.tools,
      limits: request.limits,
      maxOutputTokens: request.maxOutputTokens,
      // 呼叫端看不到 DO 裡的控制器，模型步驟在這裡標上回答的項目
      onStep: onStep
        ? (step) => {
            const current = controller.current()
            return onStep(step.type === 'model' && current ? { ...step, answeredBy: current } : step)
          }
        : undefined,
    })
    return { ...loop, routeReport: controller.report(), routeState: { ...controller.state } }
  }

  async followUp(request: FrameworkAgentFollowUpRequest): Promise<FrameworkAgentFollowUpResult> {
    const { runAiSdkFollowUp } = await import('../../lib/agent-runtime/adapters/ai-sdk-loop')
    const { controller, model } = await this.routeModel(request, request.stepTimeoutMs)
    const out = await runAiSdkFollowUp(model, {
      system: request.system,
      messages: request.messages,
      responseMessages: request.responseMessages as never,
      prompt: request.prompt,
      maxOutputTokens: request.maxOutputTokens,
      stepTimeoutMs: request.stepTimeoutMs,
    })
    return { ...out, routeReport: controller.report(), routeState: { ...controller.state } }
  }
}
