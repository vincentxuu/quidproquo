/**
 * 全站 agent runtime 的共用契約：功能端（Ask AI、routine、deep research）只描述
 * 「系統提示、對話、工具、預算」，由設定決定哪個框架跑工具迴圈。
 *
 * 純型別與常數，不 import 任何框架；框架只在各 adapter 內以 dynamic import 載入，
 * 讓 Worker 啟動時不必評估它們。
 */

import type { ModelRouteEntry } from '../model-routes/defaults'
import type { RouteFailoverSkip } from '../model-routes/failover'
import type { ProviderApiKeyLists } from '../retrieval/provider-key-store'

/** 可切換的工具迴圈實作。`native` 是站上原本手寫的迴圈，也是預設值。 */
export const AGENT_FRAMEWORKS = ['native', 'plan-execute', 'ai-sdk', 'cf-agents', 'mastra', 'langchain', 'langgraph'] as const
export type AgentFramework = (typeof AGENT_FRAMEWORKS)[number]
export const DEFAULT_AGENT_FRAMEWORK: AgentFramework = 'native'

export interface AgentAdapterMeta {
  /** 顯示在後台／比較面板的名稱 */
  label: string
  /** 一句話說明這套迴圈的學習重點 */
  summary: string
  /** AI SDK 系走 `AI` binding；LangChain 系走 OpenAI 相容 REST 端點 */
  workersAiAccess: 'binding' | 'rest'
  kind: 'builtin' | 'framework' | 'custom'
}

/**
 * 每個框架的靜態描述表（單一真相）。
 * 新增自建框架時：1) 加到 AGENT_FRAMEWORKS 2) 補這張表 3) 在 index.ts 加 loader。
 */
export const AGENT_ADAPTER_META: Record<AgentFramework, AgentAdapterMeta> = {
  native: {
    label: 'Native Loop',
    summary: '手寫線性 while 迴圈（零框架依賴，預設基準）',
    workersAiAccess: 'rest',
    kind: 'builtin',
  },
  'plan-execute': {
    label: 'Plan & Execute',
    summary: '自建兩階段迴圈：先產出計畫步驟、依序執行工具、最後綜整（零框架依賴）',
    workersAiAccess: 'rest',
    kind: 'custom',
  },
  'ai-sdk': {
    label: 'Vercel AI SDK',
    summary: 'LanguageModel v4 + generateText/stepCountIs 工具迴圈',
    workersAiAccess: 'binding',
    kind: 'framework',
  },
  'cf-agents': {
    label: 'Cloudflare Agents',
    summary: 'Durable Object 內執行，跨 RPC 同步路由狀態',
    workersAiAccess: 'binding',
    kind: 'framework',
  },
  mastra: {
    label: 'Mastra',
    summary: 'TypeScript-first Agent 與型別化工作流',
    workersAiAccess: 'binding',
    kind: 'framework',
  },
  langchain: {
    label: 'LangChain',
    summary: 'BaseChatModel + ToolMessage 傳統迴圈',
    workersAiAccess: 'rest',
    kind: 'framework',
  },
  langgraph: {
    label: 'LangGraph',
    summary: 'StateGraph 節點與條件邊編排',
    workersAiAccess: 'rest',
    kind: 'framework',
  },
}

/** admin_settings 的 key：全站預設框架。 */
export const AGENT_FRAMEWORK_SETTING_KEY = 'agent_framework'

export function isAgentFramework(value: unknown): value is AgentFramework {
  return typeof value === 'string' && (AGENT_FRAMEWORKS as readonly string[]).includes(value)
}

export function parseAgentFramework(value: unknown, fallback: AgentFramework = DEFAULT_AGENT_FRAMEWORK): AgentFramework {
  return isAgentFramework(value) ? value : fallback
}

/** 模型路由：有序清單，第一項是首選，之後是備援（見 src/lib/model-routes）。 */
export interface AgentRuntimeRoute {
  /** 路由名稱，記進 trace，例如 `agent-tools` */
  name: string
  entries: ModelRouteEntry[]
}

/** 實際回答的路由項目 */
export interface AgentRuntimeModelRef {
  provider: string
  model: string
  /** 在路由裡的位置；0 是首選 */
  entryIndex: number
}

/** 一次執行的路由紀錄：誰回答、送了幾個請求、跳過哪些項目與原因 */
export interface AgentRuntimeRouteReport {
  name: string
  answeredBy: AgentRuntimeModelRef | null
  /** 模型呼叫次數（每輪一次） */
  calls: number
  /** 實際送出的請求數（含失敗與換金鑰） */
  attempts: number
  skipped: RouteFailoverSkip[]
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
      /** 這一輪實際回答的路由項目 */
      answeredBy?: AgentRuntimeModelRef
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
  /** 模型路由；每次模型呼叫沿著它備援，一段執行黏在最後回答的項目上 */
  route: AgentRuntimeRoute
  maxOutputTokens: number
  system: string
  messages: AgentRuntimeMessage[]
  tools: AgentRuntimeTool[]
  limits: AgentRuntimeLimits
  /** provider 金鑰（各 secret 的第一把）；沒有金鑰的 provider 會被跳過 */
  apiKeys?: Partial<Record<string, string>>
  /** 每個 secret 的多把金鑰（provider-key-store）；有給才輪換 */
  keyLists?: ProviderApiKeyLists
  /** 單次模型呼叫最多送出幾個請求（含換金鑰），預設 6 */
  maxModelAttempts?: number
  /** 每完成一次模型呼叫或工具呼叫就通知一次 */
  onStep?: (step: AgentRuntimeStep) => void
  /** cf-agents：Durable Object 實例名稱（同一段對話用同一個）。沒給就每次新開。 */
  instanceName?: string
}

export interface RunAgentResult {
  framework: AgentFramework
  /** 最後回答的路由項目；沒有任何模型回答時為 null */
  model: AgentRuntimeModelRef | null
  route: AgentRuntimeRouteReport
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
