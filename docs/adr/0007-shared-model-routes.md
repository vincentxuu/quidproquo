# ADR 0007：全站共用模型路由

日期：2026-12-01。狀態：Proposed（待站主確認）；`agent-tools` 路由已實作（2026-12-02，見「實作紀錄」），其餘路由仍待決定。

## 背景

站上呼叫對話模型的地方各自決定模型與備援，同一個站維護多份清單：

- Ask AI（`manual`、langgraph、agent 三個引擎）：`src/lib/retrieval/model.ts` 的 `createResilientModel`。主模型取後台 `rag_default_*`／`rag_stage_overrides`，備援寫死 `DEFAULT_FALLBACK_CHAIN`（OpenRouter → NVIDIA → Runcrate → Z.ai）加 `defaultModelForProvider` 與 Workers AI llama-3.3，沒有 Gemini。
- routine／後台 agent：`src/server/agents/session-do.ts` 的 `AGENT_FALLBACK_ROUTES`，2026-11-30 驗證過免費端點與工具呼叫，與 Ask AI 那份不同。（2026-12-02 已搬到 `src/lib/model-routes/defaults.ts` 的 `agent-tools`。）
- deep research、每日 digest：`src/lib/workers-ai-models.ts` 的 `WORKERS_AI_MODELS` 情境表。
- 對話摘要、`model.invoke` syscall：`src/lib/providers/routing-fallback.ts`（`FallbackPolicy`，有健康度與負載平衡），目前只有這兩處在用。

後果：換掉一個下架或額度用完的模型要改好幾處；驗證過的清單（例如 2026-11-30 的 agent 備援）沒有回到 Ask AI；免費模型清單變動快（OpenRouter 免費／$0 模型 2026-08 有 21 個，2026-12-01 剩 13 個，其中文字模型 11 個），寫死在程式裡容易過期。

## 競品做法（2026-12-01 查官方文件）

- **別名取代模型 ID**：Cloudflare AI Gateway model alias／dynamic route、LiteLLM `model_group_alias`、Portkey 存在後台的 config ID。程式只寫名稱，換模型改後台。
- **兩層備援**：同一模型先換主機（provider routing），整個模型失敗才換下一個模型（OpenRouter `models`、Vercel `providerOptions.gateway.models`、LiteLLM `fallbacks`）。
- **只在可恢復的錯誤換**：Portkey `on_status_codes`、LiteLLM 分開處理 context window 錯誤、Cloudflare 只在第一個輸出前換。
- **冷卻與跳數上限**：LiteLLM 失敗端點冷卻 5 秒、最多跳 5 次。
- **版本與回滾**：Cloudflare dynamic route、Portkey config。
- OpenRouter：`:free` 後面接付費模型會照付費價計費，要保證免費只能全列 `:free`。

## 決定

### 1. 依用途定義具名路由

呼叫端只用路由名稱，不寫模型 ID。初版路由：

| 路由 | 用途 | 需要的能力 |
|---|---|---|
| `chat-writer` | Ask AI Writer、deep research 報告 | 繁中生成品質、低延遲 |
| `chat-light` | Planner、Critic、Research 的查詢改寫、對話摘要 | 短輸出、低延遲 |
| `agent-tools` | routine／後台 agent、Ask AI agent 引擎 | 工具呼叫 |
| `digest` | 每日 digest 生成 | 長輸出、批次 |

embedding、rerank、TTS、ASR、圖像不納入：它們換模型會改變資料格式（例如向量維度），沿用各自設定。

### 2. 路由內容

每條路由是有序清單，每一項是 `{ provider, model, options? }`。`options` 放該模型必要的呼叫參數（例如 Gemini 的思考程度、NVIDIA 的 `enable_thinking: false`）。路由另標 `requires`（例如 `tools`），解析時濾掉不符合的項目。

### 3. 存放與覆寫

- 預設值放程式（單一檔案，例如 `src/lib/model-routes/defaults.ts`），由現有 `AGENT_FALLBACK_ROUTES`、`defaultModelForProvider`、`WORKERS_AI_MODELS.chat` 合併而來。
- 後台覆寫存 `admin_settings` 一筆 JSON（key `model_routes`），只需列要改的路由；不改 D1 schema。
- 回滾：寫入前把舊值存到 `model_routes:previous`，後台提供「還原上一版」。不做完整版本歷史。
- 既有 `rag_default_*`、`rag_stage_overrides`、`rag_fallback_*` 改為讀取 `model_routes` 的相容層，遷移完成後移除。

### 4. 備援規則（全站一致）

- 只在 402、429、5xx、逾時時換下一項；400、401、403 直接回報錯誤。
- 沒有金鑰的 provider 跳過。
- 免費額度是帳號層級的 provider（Workers AI、Runcrate）收到 402／429 後，本次請求內同一家其他模型也跳過。
- 每次請求最多試 `maxHops`（預設 5）項。
- 已經開始輸出（串流）後不換模型。
- 每次實際回答的 `{route, provider, model, hop}` 記進 trace，沿用 `model_usage`。

### 5. 實作沿用 `src/lib/providers/routing-fallback.ts`

擴充既有 `FallbackPolicy`（加上路由名稱與 `options`），不新寫第三套備援。`createResilientModel` 與 `invokeModelWithTools` 改為由路由解析出清單後交給它。

## 遷移步驟

1. 新增路由定義與解析函式，預設值與現況等價（行為不變），加單元測試。
2. Ask AI 改用 `chat-writer`／`chat-light`；`rag_stage_overrides` 改走相容層。
3. agent 改用 `agent-tools`，移除 `AGENT_FALLBACK_ROUTES`。**已完成（2026-12-02）**，含 Ask AI agent 引擎與 agent runtime 六個框架。
4. deep research、digest、對話摘要、`model.invoke` 改用路由。
5. 後台模型設定頁加「路由」區塊（列表、排序、還原上一版）。屬 UI 變更，依 ADR 0005 走 PR。
6. 移除舊設定 key 與 `defaultModelForProvider`。

每一步單獨可上線、可回退。

## 待站主決定

1. 路由初版是否就是上表四條，或要再細分（例如 Planner 與 Critic 分開）。
2. 後台編輯頁要不要做（步驟 5），或先只用 SQL／JSON 改。
3. 是否改用 Cloudflare AI Gateway 的 model alias／dynamic route 代替自建：版本、回滾、限流、預算上限現成，但金鑰要搬到 Gateway（BYOK）、只收 OpenAI chat 格式、綁定 Cloudflare。本 ADR 預設自建。

## 不做的事

- 同一家 provider 多把免費帳號金鑰輪流使用：多半違反供應商條款（2026-11-30 session 已說明）。
- 依內容自動選模型（Auto Router 類）：流量小，沒有觀察到需要。

## 實作紀錄：`agent-tools`（2026-12-02）

先做遷移步驟 3（只有 `agent-tools`），步驟 1 的其他路由、相容層與後台覆寫（`model_routes`）還沒做。

- **路由定義**：`src/lib/model-routes/defaults.ts`。`agent-tools` 就是原本的 `AGENT_FALLBACK_ROUTES`，順序與註解照搬。`withPrimaryEntry` 把呼叫端指定的模型排第一、去掉重複項。
- **備援規則**：`src/lib/model-routes/failover.ts` 的 `callWithRouteFailover`，routine agent（`session-do.ts`）與 agent runtime 共用。語意沿用 routine agent 原本的 `ModelFailover`，與本文 §4 有三處不同：
  - 黏著：一段執行共用一個位置，回答過的項目之後都從它開始，失敗才往後換、不回頭。中途換回前面的 provider 會把別家的工具呼叫送給它（Gemini 拒收沒有簽章的工具呼叫）。
  - 401 歸為金鑰錯誤：先換同家下一把金鑰，再換下一項，不直接報錯。400、403 等請求錯誤在起始項目直接丟出，在備援項目上跳過，與 routine agent 原本相同。
  - 同家多把金鑰照 provider-key-store 的清單輪換，這是 routine agent 原本的行為，與「不做的事」第一條不同，本次沿用、未改變。
- **沒有金鑰的項目直接跳過**，不算一次嘗試。AI SDK 系框架的 Workers AI 用 `AI` binding；LangChain 系框架需要 `CLOUDFLARE_API_TOKEN` 與 `CLOUDFLARE_ACCOUNT_ID`。
- **上限與逾時**：agent runtime 每次模型呼叫最多送 6 個請求（含換金鑰）。單一請求逾時用該功能的 `stepTimeoutMs`，逾時算 provider 錯誤、換下一項。routine agent 不設上限，維持原狀。
- **已開始輸出就不換**：AI SDK 的串流請求讀到第一個內容 part 之前出錯才換；之後的錯誤照原樣交給框架。
- **紀錄**：每輪模型呼叫記下實際回答的 `{provider, model, entryIndex}`（Ask AI 寫進 `model_usage`，`entryIndex > 0` 記為 fallback）。整段執行的請求數、跳過的項目與原因寫進 agent 引擎的 trace。
- **各框架在哪一層換模型**：備援放在模型層，框架只看到一個模型，自己的工具迴圈不用改。
  - native、langchain、langgraph 用 `src/lib/agent-runtime/langchain-route-model.ts` 的 `RouteChatModel`（LangChain `BaseChatModel`）。不用 LangChain 的 `withFallbacks`：它每次呼叫都從第一個模型重來，沒有黏著，也不會換金鑰。
  - ai-sdk、mastra、cf-agents 用 `src/lib/agent-runtime/adapters/ai-sdk-route-model.ts`（AI SDK LanguageModel spec v4）。OpenAI 相容 provider 走 `@ai-sdk/openai-compatible`，Gemini 走 `@ai-sdk/google`，Workers AI 走 `createAI`。原本這三個框架遇到非 Workers AI 路由就改用 Llama 4 Scout，這個替代已移除。
  - cf-agents 的模型在 Durable Object 裡建：路由、金鑰與目前位置放在 RPC 請求裡傳過去，只留在記憶體、不寫進 DO storage。DO 回傳它那一段的紀錄與位置，再併回呼叫端。
- **Ask AI agent 引擎**改用 `agent-tools`。後台設了 `rag_stage_overrides.agent` 時，該模型排第一，其後接路由。
- **沒有照 §5 擴充 `routing-fallback.ts`**：`FallbackPolicy` 以 provider id 為單位、依健康度挑選、每次呼叫獨立，沒有模型層級的黏著與金鑰輪換。改成兩邊共用 routine agent 那套規則。§5 是否改寫，留待做其他路由時一併決定。
- **未處理**：`retrieval/model.ts` 的 `attachFallbackChain` 把 `retryIf` 傳給 LangChain 的 `withRetry`，但 LangChain 不認這個參數，結果每種錯誤都重試。新路徑不經過它，本次沒有改。
