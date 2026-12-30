# 自建 Agent Framework Adapter 指南

`src/lib/agent-runtime/` 是刻意設計的**多框架學習與自建實驗場**：所有框架共用同一條 `model-routes` 備援、同一組 `tools` 預算包裝、同一份 `onStep` 追蹤事件，以及同一套 `eval` / `POST /api/chat` 測試入口。

## 3 步驟新增你的自建框架

### 1. 建立 adapter 檔案

新增 `src/lib/agent-runtime/adapters/my-loop.ts`，實作 `AgentAdapter` 介面（見 `../adapter.ts`）：

```ts
import type { AgentAdapter, AdapterResult } from '../adapter'
import { hasToolBudget, ZERO_USAGE } from '../adapter'
import { WRAP_UP_INSTRUCTION } from '../types'

export const runMyLoopAgent: AgentAdapter = async ({ input, route, tools, emit }): Promise<AdapterResult> => {
  const startedAt = Date.now()
  let turns = 0
  let forcedFinish = false
  const usage = { ...ZERO_USAGE }

  // 1. 需要模型時透過 route 呼叫（自動沿 model-routes 備援＋金鑰輪換）
  // 2. 每完成一輪模型呼叫，用 emit({ type: 'model', ... }) 回報步驟
  // 3. 用 hasToolBudget({ turns, toolCalls, elapsedMs }, input.limits) 判斷是否繼續
  // 4. 預算用完時附上 WRAP_UP_INSTRUCTION 要求收尾，並設 forcedFinish = true
  // 5. 回傳 followUp(prompt) 讓上層可在同一段歷史追問（例如修正引用）
  void route
  void tools
  void emit
  void hasToolBudget
  void WRAP_UP_INSTRUCTION

  return {
    text: '',
    usage,
    turns: Math.max(turns, 1),
    forcedFinish,
    followUp: async () => ({ text: '', usage: { ...ZERO_USAGE } }),
  }
}
```

### 2. 在 `types.ts` 註冊中繼資料

在 `src/lib/agent-runtime/types.ts`：
1. 把名稱加進 `AGENT_FRAMEWORKS`（例如 `'my-loop'`）。
2. 在 `AGENT_ADAPTER_META` 補上一筆（`label`、`summary`、`workersAiAccess`、`kind: 'custom'`）。

### 3. 在 `index.ts` 註冊動態載入器

在 `src/lib/agent-runtime/index.ts` 的 `AGENT_ADAPTER_LOADERS` 補上：

```ts
'my-loop': async () => (await import('./adapters/my-loop')).runMyLoopAgent,
```

> TypeScript 使用 `Record<AgentFramework, ...>`，漏填任何一處都會在 `pnpm verify`（`astro check`）編譯失敗。

## 如何公平測試你的自建框架？

1. 以管理員身分開啟 **`/admin/settings/site/agent-lab`**（或直接呼叫 `POST /api/chat`）。
2. 帶入單次覆寫參數（不會改動全域 D1 設定，也不影響訪客）：
   ```json
   {
     "message": "幫我整理 RAG 評估框架怎麼選",
     "pipelineEngine": "agent",
     "agentFramework": "my-loop",
     "provider": "gemini",
     "model": "gemini-3.8-flash",
     "disableFallback": true
   }
   ```
3. 檢查 SSE `done` 事件回傳的 `run_meta`（`framework`、`model`、`isFallback`、`turns`、`toolCalls`、`forcedFinish`），確認是目標模型回答且未偷換備援。
