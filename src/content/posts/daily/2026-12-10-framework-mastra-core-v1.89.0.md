---
title: "框架更新｜Mastra @mastra/core v1.89.0"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, framework, daily, mastra]
lang: zh-TW
description: "Mastra @mastra/core v1.89.0 修掉多伺服器 evented run 中途換模型的 bug：run 開始時解析的值會被 pin 住，切換模型從下一趟 run 才生效；另新增 Gateway 額度感知 API、分頁式 build logs 與可組態的工具核准卡，並有六項 breaking changes"
tldr: "Mastra @mastra/core v1.89.0 的主軸是「一趟 run 的執行條件不能中途改變」：模型路由與 thinking 等級在 run 開始時 pin 住，多伺服器接手後續步驟或 resume 時讀回同一組值。另有 Gateway 額度感知（fetchCredits）、Factory boards 改以 phase 定義行為、build logs 分頁 API；breaking changes 六項，影響面集中在 Factory 與 playground UI。"
series:
  name: "AI Framework Changelog"
  order: 85
---

> :globe: [English version](/posts/daily/2026-12-10-framework-mastra-core-v1.89.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Mastra（`@mastra/core`） |
| 版本 | @mastra/core@1.89.0 |
| 前一版 | [@mastra/core@1.88.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.88.0) |
| 發布日 | 2026-12-10 |
| Release Notes | [Release December 9, 2026](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.89.0) |
| GitHub | [mastra-ai/mastra](https://github.com/mastra-ai/mastra) |
| Stars | 30.1k |

## 這個版本為什麼重要

這版修的是一個多伺服器部署才會爆的 bug：evented engine 上一趟 run 由 Server A 起跑、解析好模型後，如果使用者在 run 進行中切換模型的 session 設定，後續步驟若由 Server B 接手（或在 tool approval 後 resume），會改用新選的模型——同一趟對話前半用一個模型、後半用另一個。1.89.0 的做法是 run-level pinning：run 準備階段解析出的值（`controller.runPins`）會被記住，後續步驟與 resume 都讀回同一組；模型切換從下一趟 run 才生效，`session.model.switch()` 本身行為不變。

同一版另一條主線是「把隱含行為顯性化」：Factory boards 不再從 phase key 推測角色與流程，行為完全由 phase 定義（kind／context／tools／outcomes／next phases）決定；review 的結束不靠工具自己判斷，而是走宣告的 outcome（`factory_report_outcome`）。加上 Gateway 額度感知 API（`MastraGateway.fetchCredits()`）、build logs 分頁與工具核准卡 UI，1.89.0 是少數同時動執行一致性、開發者體驗與商業化介面的一版。

```diagram
title: Run-level pinning：一趟 run 的模型在啟動時就定死
desc: Run 在 Server A 啟動時解析並 pin 住模型與路由；中途切換 session 模型只影響下一趟；Server B 接手後續步驟或 resume 時讀回 pin
caption: 依 release notes 的 runPins 與 model switch 說明整理；pin 的值必須是 JSON-serializable。
---
<svg viewBox="0 0 640 220">
  <path class="dg-line" d="M200 110H232" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M420 110H452" marker-end="url(#arrow)"/>

  <rect class="dg-box dg-box--accent" x="20" y="70" width="180" height="80" rx="6"/>
  <text class="dg-label" x="110" y="98" text-anchor="middle" dominant-baseline="central">Run 啟動（Server A）</text>
  <text class="dg-sub" x="110" y="120" text-anchor="middle" dominant-baseline="central">解析並 pin 模型與路由</text>

  <rect class="dg-box" x="240" y="70" width="180" height="80" rx="6"/>
  <text class="dg-label" x="330" y="98" text-anchor="middle" dominant-baseline="central">中途切換模型</text>
  <text class="dg-sub" x="330" y="120" text-anchor="middle" dominant-baseline="central">下一趟 run 才生效</text>

  <rect class="dg-box" x="460" y="70" width="180" height="80" rx="6"/>
  <text class="dg-label" x="550" y="98" text-anchor="middle" dominant-baseline="central">後續步驟（Server B）</text>
  <text class="dg-sub" x="550" y="120" text-anchor="middle" dominant-baseline="central">讀回 pin</text>

  <text class="dg-small" x="320" y="188" text-anchor="middle" dominant-baseline="central">controller.runPins（值須為 JSON-serializable）</text>
</svg>
```

## 重要變更

- **Run-level pinning（執行一致性）**：run 準備時解析的值存進 `controller.runPins`，多伺服器 evented／durable 執行在後續步驟、session 切換或 resume／approval 邊界後讀回同一組值，模型路由與 thinking 等級不會中途改變；`session.modelId` 在整趟 run 和每台伺服器上都是啟動時選的那支 → 多副本部署的 evented agent 不再出現「同一趟對話換模型」
- **Mastra Gateway 額度感知**：新增 `MastraGateway.fetchCredits()`，回傳 `{ outOfCredits, remainingUsd, byok, topUpUrl }`（金鑰無法查核時 `topUpUrl` 為 undefined），client/server 兩側都有；Playground UI 附 `GatewayCreditsProvider`／`Notice` 等共用元件 → 應用可以在 run 失敗前先警告使用者並深連結到加值頁，代管模型的帳單焦慮有 API 可查
- **Factory boards 改為 phase 驅動 + outcome-based review**：boards 不再推測 roles/flows，行為完全由 phase 定義決定（kind／context／tools／outcomes／next phases），自訂 board 不必對齊內建 Work phase key；review 走向宣告的 outcome（`factory_report_outcome`）並新增 self-review exit tool → board 行為可攜帶、可稽核
- **Environment build logs 分頁與即時追蹤**：build status 讀取支援 `logsOffset` 分頁（像 E2B 的 `getBuildStatus`），不帶參數時只讀狀態與錯誤，polling 成本降低；失敗時可回報 `failedStep`；Playground UI 新增 `EnvironmentBuildLog/History` → 沙箱建置失敗時不用整份 log 重拉
- **工具核准卡 UI**：Playground 的 `AgentChatFeatures` 新增 `toolApproval` 設定與 `ToolApprovalCard` 元件，host 可自訂核准卡的標籤與「永遠允許」選項，取代 inline 的核准／拒絕 → 有審批流程的聊天產品對核准介面有完整的控制權
- **Channel 回覆的 final 旗標**：`reply_in_thread` 新增選用的 `final` 參數，模型在該則訊息標記後 run 結束、不再被呼叫；沒有 `final` 的回覆只是進度說明 → 修掉 Slack 等 channel run 結束後重複貼三次問候語的舊 bug

## Breaking Changes

- `@mastra/client-js` 的 `factory.boardCatalog()` 不再附加 `flow` 物件，`BoardFlow` 型別移除 → 改讀 `board.phases`；影響所有呼叫 boardCatalog 取 flow 的 client
- `@mastra/factory` 的 `sourceClosed` board 選項移除，宣告此選項的 board 載入時會失敗 → 改用 intake routes 取代
- `@mastra/factory` 已退役的 review 工具移除（`factory_record_review_verdict`、`factory_review_source`）→ review 必須改走 phase outcomes／`factory_report_outcome`
- `@mastra/evals`：`MastraEvalsReporter` 改從 `@mastra/evals/vitest/reporter` 匯入（修 Vitest 3／CJS 相容）
- `@mastra/playground-ui`：`SessionHost.slots.gatewayCreditsAction` 移除 → 改用 `GatewayCreditsProvider` + `AddGatewayCreditsAction`
- `@mastra/platform`：`PlatformBrowser` 不支援 `AgentBrowser` 新的 `args` 選項（傳入會型別錯誤）

## 遷移指南

### 從 1.88.0 升級到 1.89.0

```bash
# Step 1: 更新依賴（Mastra 是 monorepo，多個套件同版號一起升）
pnpm up @mastra/core@^1.89.0 @mastra/client-js@^1.65.0

# Step 2: 若有呼叫 factory.boardCatalog()，改讀 board.phases，不再期待 flow
# 舊寫法
const { flow } = await client.factory.boardCatalog();
# 新寫法
const catalog = await client.factory.boardCatalog(); // 直接用 catalog[i].phases

# Step 3: @mastra/factory 有宣告 sourceClosed 的 board，改用 intake routes
# Step 4: playground-ui 若有使用 slots.gatewayCreditsAction，改掛 GatewayCreditsProvider
```

一般業務 agent（沒有用 Factory boards、沒有自訂 playground slots）可以直接升級，主要收益是多伺服器下的一致性與額度查詢。

## 與其他框架的對比觀察

「一趟 run 條件中途不變」這個不變量，近年各框架都在補：LangGraph 靠 thread state 與 checkpoint 保證、CrewAI 靠 task context 傳遞。Mastra 這次的做法不同——把 host 在 run 準備階段解析的值顯式 pin 成一組可攜帶的狀態，連 fallback route 這種 host 自訂值也涵蓋。對多副本部署的團隊，這是把「sticky session」假設拿掉後該有的補償。

## 今日收穫

我以前以為多伺服器 agent 的一致性問題主要是訊息順序或狀態同步，這版提醒的是更隱蔽的一層：連「用哪個模型」這種解析結果，都可能在某個 server 邊界上悄悄改變，而且不會有任何錯誤訊號。把 run 的解析結果 pin 成顯式狀態，是狀態機設計的基本功，只是 agent 框架很少把它當一等公民對待。

## 參考資料

- [GitHub Release：Mastra December 9, 2026（@mastra/core@1.89.0，含六項 breaking changes）](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.89.0)
- [Mastra：@mastra/core 1.89.0 CHANGELOG（fetchCredits 與 runPins 說明）](https://github.com/mastra-ai/mastra/blob/@mastra/core@1.89.0/packages/core/CHANGELOG.md)
- [Mastra：@mastra/client-js 1.65.0 CHANGELOG（boardCatalog breaking change）](https://github.com/mastra-ai/mastra/blob/@mastra/client-js@1.65.0/client-sdks/client-js/CHANGELOG.md)
