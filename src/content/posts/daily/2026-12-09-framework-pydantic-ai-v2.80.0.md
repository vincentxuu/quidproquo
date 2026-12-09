---
title: "框架更新｜Pydantic AI v2.80.0"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, framework, daily, pydantic-ai]
lang: zh-TW
description: "Pydantic AI v2.80.0 一次修掉四個安全公告，其中一個 high 等級是瀏覽器工具能繞過 egress 政策讀到內網；功能面新增 AdaptiveReasoning、max_tool_concurrency 與 InContextCompaction"
tldr: "Pydantic AI v2.80.0 最該先看的是四個安全公告：瀏覽器工具可繞過 egress 政策連到內網（high）、伺服器端加進工具參數的憑證會被送到前端、以及兩種讓模型供應商用應用程式憑證讀檔的路徑。用到 pydantic-ai-harness 瀏覽器、MCP App 或 UI adapter 的專案應盡快升到 2.80.0 與 harness 0.80.0。"
series:
  name: "AI Framework Changelog"
  order: 82
---

> :globe: [English version](/posts/daily/2026-12-09-framework-pydantic-ai-v2.80.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Pydantic AI |
| 版本 | v2.80.0（另發 v1.107.12 修補 1.x） |
| 前一版 | [v2.79.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.79.0) |
| 發布日 | 2026-12-09（release 標題寫 2026-12-08） |
| Release Notes | [v2.80.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0) |
| GitHub | [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) |
| Stars | 約 21.6k |

## 這個版本為什麼重要

這版的功能清單很長，但對 agent 開發者最要緊的是開頭的 Security 段：四個公告都在講同一件事，agent 替使用者做事時，會不會不小心拿應用程式自己的權限去碰不該碰的東西。瀏覽器開到內網、伺服器端憑證跑到前端、模型供應商用你的金鑰讀別人指定的檔案，都屬於這一類。功能面則繼續往「長時間、多工具」的 agent 補控制鈕：每次請求調整推理強度、限制工具並行數、讓同一個模型自己壓縮歷史。

## 重要變更

### 安全修補

- **[GHSA-7rc6-jpf2-2wcw](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-7rc6-jpf2-2wcw)（CVE-2026-148141，high）**：`PlaywrightBrowser` 或 `CDPBrowser` 開啟的頁面，可透過重新導向、worker 流量、speculation rules 等路徑連到 egress 政策拒絕的 loopback、私有網段與 link-local 位址，多數情況還讀得到回應。影響 `pydantic-ai-harness` 0.24.0–0.79.0 → 讓 agent 開攻擊者能影響的網頁時，內網服務可能被讀到；公告另列出修補沒涵蓋的路徑與網路層緩解方式。
- **[GHSA-h696-j8vf-685g](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-h696-j8vf-685g)（CVE-2026-148142，medium）**：在 `before_tool_execute` 這類 capability hook 或 `WrapperToolset` 裡替 MCP App 工具加進參數的值，會被當成工具輸入送到聊天前端 → 伺服器端加的憑證，會被每個透過 `VercelAIAdapter` 或 `AGUIAdapter` 觸發該工具的使用者看到。影響 2.57.0–2.79.0。
- **[GHSA-985j-fggj-xw7r](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-985j-fggj-xw7r)（medium）**：`CodeMode` 與延遲工具結果可能把工具回傳或外部答案裡的資料還原成檔案，讓下一次模型請求下載內網 URL，或讓模型供應商用應用程式的憑證讀 `s3://` 物件。
- **[GHSA-hhg5-78fg-8wp7](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-hhg5-78fg-8wp7)（CVE-2026-148247，medium）**：客戶端送來、指向模型供應商儲存空間的檔案 URL（例如 Gemini Files API 或 Cloud Storage）能通過 `sanitize_messages` 與 UI adapter，供應商就用應用程式的憑證讀那個檔案。1.x 線同步在 v1.107.12 修補。

### 新功能

- **`AdaptiveReasoning`**：依每次模型請求調整 thinking 強度，回合開始或工具失敗時調高、例行步驟調低 → 不必整個 run 固定一個推理等級，在成本與品質間多一個開關。
- **`Agent(max_tool_concurrency=...)`**：限制同時執行的工具數 → 工具會打外部 API 或吃資源時，不用再自己包 semaphore。
- **`InContextCompaction`（選用）**：讓對話本身的模型從已快取的前綴壓縮歷史；`SummarizingCompaction` 另加摘要 token 預算與 `incremental_instruction` → 長對話壓縮可以利用 prompt cache，不必另外叫一個摘要模型從頭讀。
- **`process_history` capability hook**：`ProcessHistory` 改在這個 hook 上跑 → 自訂歷史處理有正式的掛載點。
- **`ModelFallback(passes=N)`**：fallback 鏈整條跑完還失敗時，帶退避重跑 N 輪。
- **`ToolReturnPart.outcome='skipped'`**：拿到最終結果後被略過的工具呼叫有明確標記，Vercel AI 與 AG-UI adapter 都會帶出去。
- **其他**：`parse_permission_rule` 可解析 Claude Code 風格的權限規則字串；DBOS 的 `ExternalEventWaiter` 讓 `AskUser` 在 workflow 裡持久等待；`gemini-4-live` 支援；隨 repo 發佈的 agent 應用 Pax 加上 `/diffs` 審查畫面與 bubblewrap 沙箱選項。

## Breaking Changes

release notes 的 Compatibility Notes 列出幾處行為或名稱改變，升級前確認：

- `KeenableSearch(num_results=...)` → `KeenableSearch(max_results=...)`
- `PixeltableToolset.similarity_search(idx=...)` → `similarity_search(index_name=...)`
- Pax 的 agent 名稱與 Logfire instrumentation scope 從 `clai2` 改成 `pax`：影響依 scope 名稱過濾 Logfire 資料的查詢與儀表板。
- Temporal 與 DBOS 子 workflow 的用量改算進父 run 的 `RunUsage` 與 `UsageLimits`：影響用子 workflow 跑 sub-agent 的專案，`UsageLimits` 可能比以前早觸發。
- `run_stream()` 遇到延遲工具呼叫時，會先跑延遲工具處理器再結束 run；`FileUrl` 與 `BinaryContent.from_path` 改用固定對照表推斷 media type。
- 對 Mistral 自家 API 不再在工具訊息後送 `'OK'` 分隔，由 `MistralModelProfile.mistral_supports_user_message_after_tool_message` 控制。

## 遷移指南

### 從 v2.79.x 升級到 v2.80.0

```bash
# Step 1: 更新依賴（有用 harness 的話一起升）
pip install --upgrade "pydantic-ai==2.80.0" "pydantic-ai-harness==0.80.0"

# 還在 1.x 線的專案
pip install --upgrade "pydantic-ai==1.107.12"
```

```python
# Step 2: 有用到被改名的參數才需要改
# 舊寫法
search = KeenableSearch(num_results=5)
results = toolset.similarity_search(query, idx="docs")
# 新寫法
search = KeenableSearch(max_results=5)
results = toolset.similarity_search(query, index_name="docs")
```

升級後順手檢查兩件事：capability hook 或 `WrapperToolset` 有沒有把金鑰塞進工具參數（就算已修補，憑證也不該走這條路）；讓瀏覽器工具開外部網頁的部署，照公告建議在網路層再擋一次內網。

## 與其他框架的對比觀察

同一天 Microsoft Agent Framework python-1.27.0 也把「呼叫方注入的 client 歸誰管」、「shell 路徑只接受絕對路徑」這類邊界問題寫成 breaking change。兩個框架近幾版的重心很像：功能已經夠多，現在花力氣處理 agent 拿著應用程式權限時的邊界。差別在 Pydantic AI 這次是被回報後發公告修補，Microsoft 則是主動收緊預設值。

## 今日收穫

之前以為 agent 的憑證外洩，多半是模型被 prompt injection 騙去說出金鑰。這版的 GHSA-h696 是另一種：沒有模型犯錯，只是框架把伺服器端加的工具參數原樣同步到前端，憑證就到了每個使用者的瀏覽器。

## 參考資料

- [Pydantic AI v2.80.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)
- [Pydantic AI v1.107.12 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v1.107.12)
- [pydantic/pydantic-ai GitHub](https://github.com/pydantic/pydantic-ai)
- [GHSA-7rc6-jpf2-2wcw：瀏覽器工具繞過 egress 政策](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-7rc6-jpf2-2wcw)
- [GHSA-h696-j8vf-685g：MCP App 工具參數送到前端](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-h696-j8vf-685g)
- [GHSA-985j-fggj-xw7r：CodeMode 與延遲工具結果還原成檔案](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-985j-fggj-xw7r)
- [GHSA-hhg5-78fg-8wp7：供應商儲存空間的檔案 URL](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-hhg5-78fg-8wp7)
- [Microsoft Agent Framework python-1.27.0 Release Notes](https://github.com/microsoft/agent-framework/releases/tag/python-1.27.0)
- [框架更新｜Pydantic AI v2.77.0](/posts/daily/2026-11-29-framework-pydantic-ai-v2.77.0)
