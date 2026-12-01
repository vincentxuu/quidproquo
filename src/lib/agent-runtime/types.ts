/**
 * 全站 agent runtime 的共用契約：功能端（Ask AI、routine、deep research）只描述
 * 「系統提示、對話、工具、預算」，由設定決定哪個框架跑工具迴圈。
 *
 * 純型別與常數，不 import 任何框架；框架只在各 adapter 內以 dynamic import 載入，
 * 讓 Worker 啟動時不必評估它們。
 */

/** 可切換的工具迴圈實作。`native` 是站上原本手寫的迴圈，也是預設值。 */
export const AGENT_FRAMEWORKS = ['native', 'ai-sdk', 'cf-agents', 'mastra', 'langchain', 'langgraph'] as const
export type AgentFramework = (typeof AGENT_FRAMEWORKS)[number]
export const DEFAULT_AGENT_FRAMEWORK: AgentFramework = 'native'

/** admin_settings 的 key：全站預設框架。 */
export const AGENT_FRAMEWORK_SETTING_KEY = 'agent_framework'

export function isAgentFramework(value: unknown): value is AgentFramework {
  return typeof value === 'string' && (AGENT_FRAMEWORKS as readonly string[]).includes(value)
}

export function parseAgentFramework(value: unknown, fallback: AgentFramework = DEFAULT_AGENT_FRAMEWORK): AgentFramework {
  return isAgentFramework(value) ? value : fallback
}

/** 呼叫端要的模型（通常來自既有路由設定），adapter 依框架能力決定實際用哪個。 */
export interface AgentRuntimeModel {
  provider: string
  model: string
  maxOutputTokens: number
}

/** 實際跑的模型；`substitutedFrom` 有值代表框架不支援原路由而改用了替代模型。 */
export interface AgentRuntimeEffectiveModel {
  provider: string
  model: string
  substitutedFrom?: { provider: string; model: string; reason: string }
}

export interface AgentToolOutput {
  /** 回給模型的內容 */
  content: string
  /** 只給呼叫端（UI、trace、事件紀錄），不回給模型 */
  meta?: Record<string, unknown>
}

/**
 * 框架中立的工具定義。審核（approval）與 hooks 寫在 execute 裡，
 * 所以每個框架看到的工具行為一致；框架只負責決定何時呼叫。
 */
export interface AgentRuntimeTool {
  name: string
  description: string
  /** JSON Schema（type: object） */
  inputSchema: { type: 'object'; properties: Record<string, unknown>; required?: string[] }
  execute: (args: Record<string, unknown>, ctx: { callId: string }) => Promise<string | AgentToolOutput>
}

export interface AgentRuntimeMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface AgentRuntimeLimits {
  /** 模型輪數上限（含收尾那一輪） */
  maxSteps: number
  /** 工具呼叫總數上限 */
  maxToolCalls: number
  /** 整個迴圈的時間預算（ms），超過就強制收尾 */
  deadlineMs: number
  /** 單次模型呼叫逾時（ms） */
  stepTimeoutMs: number
}

export interface AgentRuntimeToolCall {
  id: string
  name: string
  args: Record<string, unknown>
}

export interface AgentRuntimeUsage {
  input: number
  output: number
}

export type AgentRuntimeStep =
  | {
      type: 'model'
      turn: number
      text: string
      toolCalls: AgentRuntimeToolCall[]
      usage: AgentRuntimeUsage
      durationMs: number
      /** 這一輪沒有工具呼叫（框架判定為收尾） */
      final: boolean
      reasoning?: string
    }
  | {
      type: 'tool'
      callId: string
      name: string
      args: Record<string, unknown>
      output?: string
      error?: string
      meta?: Record<string, unknown>
      durationMs: number
    }

export interface RunAgentInput {
  framework: AgentFramework
  model: AgentRuntimeModel
  system: string
  messages: AgentRuntimeMessage[]
  tools: AgentRuntimeTool[]
  limits: AgentRuntimeLimits
  /** 後台存的 provider 金鑰（native 用；其他框架目前只走 Workers AI binding） */
  apiKeys?: Partial<Record<string, string>>
  /** 每完成一次模型呼叫或工具呼叫就通知一次 */
  onStep?: (step: AgentRuntimeStep) => void
  /** cf-agents：Durable Object 實例名稱（同一段對話用同一個）。沒給就每次新開。 */
  instanceName?: string
}

export interface RunAgentResult {
  framework: AgentFramework
  model: AgentRuntimeEffectiveModel
  text: string
  steps: AgentRuntimeStep[]
  usage: AgentRuntimeUsage
  turns: number
  toolCallCount: number
  /** 因步數／工具數／時間到而被強制收尾 */
  forcedFinish: boolean
  /** 在同一段工具歷史後面追問一次（不給工具），例如要求修正引用 */
  followUp: (prompt: string) => Promise<{ text: string; usage: AgentRuntimeUsage }>
}

/** 預算用完時附給模型的收尾指示，各框架共用同一句。 */
export const WRAP_UP_INSTRUCTION =
  'Tool budget is exhausted. Do not call any more tools. Write the final answer now using only the evidence you have already gathered; if it is insufficient, say so plainly.'
