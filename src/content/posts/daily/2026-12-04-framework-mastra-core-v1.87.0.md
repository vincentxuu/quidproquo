---
title: "框架更新｜Mastra @mastra/core v1.87.0"
date: 2026-12-04
category: daily
type: digest
tags: [ai-agent, framework, daily, mastra]
lang: zh-TW
description: "Mastra @mastra/core v1.87.0 補上多租戶排程、把 Knowledge importer 寫入從每頁一次 SQL 改成批次處理，一次 20 頁 flush 從近千條 SQL 降到 60 條以下"
tldr: "Mastra @mastra/core v1.87.0 三個重點：(1) Tenant-aware Schedules 讓排程可以從 process 外部驅動 tick、依租戶切分儲存；(2) Knowledge 的 importer 寫入改成批次 API，PostgreSQL 上 20 頁的 flush 從約 950 條 SQL 降到 60 條以下；(3) evented agent 的訊號改存進 Memory store，另一個 process 的 run 也能收到。四項 breaking change 影響範圍都偏窄（promise 回傳、欄位改名、playground UI props）。"
series:
  name: "AI Framework Changelog"
  order: 79
---

> :globe: [English version](/posts/daily/2026-12-04-framework-mastra-core-v1.87.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Mastra（`@mastra/core`） |
| 版本 | @mastra/core@1.87.0 |
| 前一版 | [@mastra/core@1.86.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.86.0) |
| 發布日 | 2026-12-03 |
| Release Notes | [Release December 2, 2026](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.87.0) |
| GitHub | [mastra-ai/mastra](https://github.com/mastra-ai/mastra) |
| Stars | 30.0k |

## 這個版本為什麼重要

這版把 Mastra 從「單一租戶跑得順」往「多租戶跑得動」補了兩塊基礎設施。排程原本假設一個 process 自己驅動 tick、自己讀寫自己的儲存；1.87.0 讓 tick 可以從外部觸發（`runScheduleTick`），儲存操作也能用 `SchedulesStorage.forTenant(tenantId)` 限定在一個租戶範圍內（Postgres、LibSQL、記憶體三種 store 都支援）。這不是加功能，是把「排程」從單人跑的假設，改成可以放進多租戶 host 裡的元件。另一塊是效能：Knowledge importer 原本寫入一批頁面要逐頁打 SQL，1.87.0 讓 adapter 選擇性實作批次 API（`getPageChains`、`getPagesByPaths`、`applyPageWrites`、`importers.writeNodes`），PostgreSQL 上 20 頁的 flush 從大約 950 條 SQL 降到 60 條以下，資料結果不變。這種量級的落差說明舊的實作不是慢在演算法，是慢在「每頁一條 SQL」這個介面設計本身；批次 API 把介面換掉，效能跟著換一個量級。第三塊是可靠性：evented agent 的訊號（steer／interrupt 之類）如果在別的 process 執行的那一步送出，以前根本傳不到；1.87.0 把這些訊號存進 Memory store（Postgres、LibSQL、記憶體），只要 process 共用同一份儲存，訊號就能等到該 run 的下一次 model 呼叫時被接走。三塊合起來看：這版補的都是「單機跑得好」之後才會冒出來的多 process／多租戶問題，不是新的 agent 能力。

```diagram
title: Mastra v1.87.0：Knowledge importer flush 的 SQL 量級變化
desc: 同樣是 20 頁的 importer flush，逐頁讀寫改成批次 API 之後，PostgreSQL 上的 SQL 陳述式數量從約 950 條降到 60 條以下。
caption: 數字取自 release notes 說明的 PostgreSQL 20 頁 flush 案例；實際量級依頁面間連結數量與儲存後端而異。
---
<svg viewBox="0 0 640 280">
  <text class="dg-sub" x="320" y="24" text-anchor="middle" dominant-baseline="central">PostgreSQL，20 頁 flush 的 SQL 陳述式數</text>
  <line class="dg-rule" x1="40" y1="240" x2="600" y2="240"/>

  <rect class="dg-box" x="80" y="80" width="180" height="160" rx="4"/>
  <text class="dg-big" x="170" y="60" text-anchor="middle" dominant-baseline="central">~950 條</text>
  <text class="dg-sub" x="170" y="262" text-anchor="middle" dominant-baseline="central">1.86.0 之前：逐頁打 SQL</text>

  <rect class="dg-box dg-box--accent" x="380" y="224" width="180" height="16" rx="4"/>
  <text class="dg-big dg-text--accent" x="470" y="204" text-anchor="middle" dominant-baseline="central">&lt;60 條</text>
  <text class="dg-sub" x="470" y="262" text-anchor="middle" dominant-baseline="central">1.87.0：批次讀／鎖／存</text>
</svg>
```

## 重要變更

- **Tenant-aware Schedules + 外部 tick runner**：`runScheduleTick` 可以從 process 外部驅動排程的 tick，`SchedulesStorage.forTenant(tenantId)` 把儲存操作限定在單一租戶範圍（Postgres、LibSQL、記憶體皆支援）→ 一個資料庫服務多個租戶的 host，排程不用各租戶各開一個 process
- **Knowledge 批次讀寫 + importer 批次化（效能大幅提升）**：Knowledge adapter 可選擇性實作 `getPageChains`、`getPagesByPaths`、`applyPageWrites`、`importers.writeNodes` 等批次 API，讓 importer flush 改成批次讀取／鎖定／儲存 → PostgreSQL 上 20 頁的 flush 從約 950 條 SQL 降到 60 條以下，結果與逐筆寫入完全一致
- **跨 process 的 evented agent 訊號**：待處理與排隊中的訊號（steer／interrupt）改存進 Memory store（Postgres、LibSQL、記憶體），用保留的佇列 thread ID 標記 → 某一步在別的 process 執行時，訊號不會憑空消失，等到該 run 下一次 model 呼叫就會被接走
- **Channels「reply mode」工具化 + thread 連結**：channel adapter 新增 `replyMode: 'tool'`（透過 `reply_in_thread` 工具回覆，可搭配串流與提醒）與 `threadLink`（把 Web UI 連結附在第一則回覆但不存進記憶），再加 `createChannelAttachFileTool()` 把 sandbox 檔案上傳進聊天串 → Slack 風格的 agent 不用每個 channel 各刻一套回覆與附件邏輯
- **TimeSignalProvider：context 裡有現在時間，不用額外呼叫工具**：`TimeSignalProvider` 每一步自動把 `<current-time>` 時間戳注入 context（不靠計時器或 idle wake），也能透過訊息的 `attributes.timeZone` 反映每個使用者自己的時區 → agent 要知道「現在幾點」不用特地掛一個時間工具

## Breaking Changes

有，四項，影響範圍都偏窄：

- `Agent.cancelQueuedMessages()` 從同步呼叫改成回傳 Promise
  - 影響範圍：呼叫端沒有 `await` 這個方法的程式碼
- `@mastra/connect`：`ConnectEvent.integrationId` 改名為 `provider`（相關型別跟著改名）；`ConnectEvents` 預設捨棄未驗證事件，除非設定 `includeUnverified`；typed provider 預設只放行 `events` 清單內列出的事件型別
  - 影響範圍：直接讀 `integrationId` 欄位，或依賴未驗證事件／未列出事件型別會通過的 `@mastra/connect` 整合
- `createSkill()` 對 `references`／`scripts`／`assets` 的 key 改成嚴格驗證，不合法或不安全的路徑、重疊的資料夾 key 會直接丟錯
  - 影響範圍：用了不合法路徑或重疊 key 定義 skill 的程式碼（執行時才會發現，而不是靜默忽略）
- `@mastra/playground-ui` 的 `TracesExplorer.Panel` 現在要求必填的 `spans` prop
  - 影響範圍：直接客製過 playground trace 面板、沒有傳 `TracesExplorer.Spans` 或自訂 view 的專案

## 遷移指南

### 從 1.86.x 升級到 1.87.0

```bash
npm install @mastra/core@1.87.0
```

```ts
// 舊寫法：cancelQueuedMessages 當同步呼叫用
agent.cancelQueuedMessages();

// 新寫法：要 await
await agent.cancelQueuedMessages();
```

```ts
// 舊寫法：@mastra/connect 讀 integrationId
if (event.integrationId === 'slack') { /* ... */ }

// 新寫法：欄位改名為 provider
if (event.provider === 'slack') { /* ... */ }
```

```tsx
// 舊寫法：TracesExplorer.Panel 不帶 spans
<TracesExplorer.Panel trace={trace} />

// 新寫法：明確提供標準的 span 視圖，或自己的 view
<TracesExplorer.Panel trace={trace} spans={<TracesExplorer.Spans />} />
```

Tenant-aware Schedules、Knowledge 批次 API、Channels reply mode、TimeSignalProvider 都是加法，不主動使用不影響既有程式碼；只有呼叫 `cancelQueuedMessages()` 沒加 `await`、讀 `@mastra/connect` 事件欄位、自訂過 `createSkill()` 路徑、或客製過 playground trace 面板的專案需要跟著改。

## 與其他框架的對比觀察

同一週，[Agno v3.3.0](/posts/daily/2026-12-03-framework-agno-v3.3.0) 把 Company Product 改名成 Goal、收緊 type-wide scope 對內建元件的隱含授權，Mastra 這版用 `forTenant(tenantId)` 把排程切成租戶範圍——兩家不約而同在往「一套部署服務多個租戶／多個客戶」的方向補基礎設施，只是切入點不同：Agno 補的是授權邊界，Mastra 補的是儲存與排程的租戶隔離。另外 Mastra 這版把崩潰／跨 process 的可靠性從 agent 對話擴展到訊號傳遞，延續了上個月（1.86.0）把 durable 執行套到資料集實驗的同一條線——「狀態要能在跨 process、跨租戶之間存活」正在變成多個框架同時在補的共同課題。

## 今日收穫

之前以為 Knowledge importer 這類批次寫入的效能問題,是資料庫或 ORM 層該解決的事，跟框架設計關係不大。看到「20 頁 flush 從 950 條 SQL 降到 60 條以下」才意識到：差距不是來自某個慢查詢，而是介面本身假設「一頁一次 SQL 呼叫」——介面設計錨定了效能上限，不管底層資料庫調得多好，呼叫次數本身就是瓶頸。把批次 API 做成 adapter 可選擇性實作的介面，而不是整個重寫儲存層，才是這次量級跳升的真正原因。

## 參考資料

- [Mastra @mastra/core@1.87.0 Release Notes](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.87.0)
- [mastra-ai/mastra GitHub](https://github.com/mastra-ai/mastra)
- [@mastra/core CHANGELOG.md](https://github.com/mastra-ai/mastra/blob/@mastra/core@1.87.0/packages/core/CHANGELOG.md)
- [PR #31911：Tenant-aware Schedules（LibSQL／Postgres tenant views）](https://github.com/mastra-ai/mastra/pull/31911)
- [PR #31852：Knowledge 批次讀寫 + importer 批次化](https://github.com/mastra-ai/mastra/pull/31852)
- [PR #31481：跨 process 的 evented agent 訊號持久化](https://github.com/mastra-ai/mastra/pull/31481)
- [PR #31573：Channels reply mode + thread link](https://github.com/mastra-ai/mastra/pull/31573)
- [PR #31302：TimeSignalProvider](https://github.com/mastra-ai/mastra/pull/31302)
- [PR #31915：TracesExplorer.Panel 的 spans prop breaking change](https://github.com/mastra-ai/mastra/pull/31915)
- [框架更新｜Agno v3.3.0（同週發布，同樣補多租戶基礎設施）](/posts/daily/2026-12-03-framework-agno-v3.3.0)
- [框架更新｜Mastra @mastra/core v1.86.0](/posts/daily/2026-11-26-framework-mastra-core-v1.86.0)
