---
title: "框架更新｜Pydantic AI v2.77.0"
date: 2026-11-29
category: daily
type: digest
tags: [ai-agent, framework, daily, pydantic-ai]
lang: zh-TW
description: "Pydantic AI v2.77.0 讓 compaction 從隱藏在 capability 內部的黑箱，變成可以主動觸發並觀察的機制，同時補上 ConversationStore 的資料庫後端與 sub-agent 載入權限的安全邊界"
tldr: "Pydantic AI v2.77.0 把 compaction 從被動等待變成可以主動觸發的機制：新增 compact_history 這個 hook、request_compaction 方法，以及一對開始結束事件。同時幫 ConversationStore 補上 SQLite、Postgres、MongoDB 後端，並收緊磁碟上 sub-agent 定義檔的載入權限，低於 operator 授權的目錄不再自動讀入。"
series:
  name: "AI Framework Changelog"
  order: 76
---

> :globe: [English version](/posts/daily/2026-11-29-framework-pydantic-ai-v2.77.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Pydantic AI |
| 版本 | v2.77.0 |
| 前一版 | [v2.76.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.76.0) |
| 發布日 | 2026-11-27 |
| Release Notes | [v2.77.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.77.0) |
| GitHub | [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) |
| Stars | 21.4k |

## 這個版本為什麼重要

上一版（2.76.0）改了 `result.conversation` 在歷史裁減 capability 底下的行為，但裁減本身什麼時候發生、發生了什麼事，應用層完全看不到——`SummarizingCompaction` 之類的 capability 自己決定要不要摘要、摘要多少，開發者只能被動接受結果。這版把這塊打開：新增 `compact_history()` capability hook 和 `RunContext.request_compaction()`，讓你可以在程式碼裡主動要求「現在壓縮一次」，不必等 capability 自己覺得歷史太長；配套的 `CompactionStartEvent`／`CompactionEndEvent` 讓 streaming 事件流裡看得到壓縮發生的時間點，方便做 UI 提示或記錄。同一版也在補強基礎設施的耐用度：`ConversationStore` 多了 SQLite、Postgres、MongoDB 三種後端（原本偏 in-memory／自己接），`FallbackCompaction` 鏈現在會自動從 `UnexpectedModelBehavior` 復原，不會讓一次摘要失敗拖垮整個 run。另外 `SubAgents` 收緊了磁碟上 sub-agent 定義檔的載入權限——低於 `operator` 授權的目錄不會再被當成指令讀進來，這對「讀別人 repo 當 sub-agent」的用法是一個安全邊界的修正。

```diagram
title: Pydantic AI v2.77.0：compaction 從被動變成可主動觸發
desc: 以前只能等 capability 自己決定何時壓縮歷史；compact_history 這個 hook 讓應用層主動觸發並收到事件。
caption: 簡化示意，只畫受影響的壓縮觸發路徑；沒有呼叫 request_compaction 也沒有 compact_history hook 的 run 行為不變。
---
<svg viewBox="0 0 680 370">
  <path class="dg-line" d="M160 106V146" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M160 202V242" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M520 106V130" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M520 186V210" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M520 266V290" marker-end="url(#arrow)"/>

  <text class="dg-sub" x="160" y="24" text-anchor="middle" dominant-baseline="central">之前</text>
  <rect class="dg-box dg-box--ghost" x="20" y="50" width="280" height="56" rx="6"/>
  <text class="dg-label" x="160" y="78" text-anchor="middle" dominant-baseline="central">歷史持續累積</text>

  <rect class="dg-box dg-box--ghost" x="20" y="146" width="280" height="56" rx="6"/>
  <text class="dg-label" x="160" y="166" text-anchor="middle" dominant-baseline="central">capability 自己決定</text>
  <text class="dg-sub" x="160" y="186" text-anchor="middle" dominant-baseline="central">開發者看不到時機與結果</text>

  <rect class="dg-box dg-box--ghost" x="20" y="242" width="280" height="56" rx="6"/>
  <text class="dg-label" x="160" y="262" text-anchor="middle" dominant-baseline="central">壓縮完成或失敗</text>
  <text class="dg-sub" x="160" y="282" text-anchor="middle" dominant-baseline="central">應用層只能事後間接發現</text>

  <text class="dg-sub" x="520" y="24" text-anchor="middle" dominant-baseline="central">2.77.0 之後</text>
  <rect class="dg-box" x="380" y="50" width="280" height="56" rx="6"/>
  <text class="dg-label" x="520" y="70" text-anchor="middle" dominant-baseline="central">歷史持續累積</text>
  <text class="dg-sub" x="520" y="90" text-anchor="middle" dominant-baseline="central">或程式碼主動判斷該壓縮了</text>

  <rect class="dg-box" x="380" y="130" width="280" height="56" rx="6"/>
  <text class="dg-label" x="520" y="150" text-anchor="middle" dominant-baseline="central">呼叫 request_compaction()</text>
  <text class="dg-sub" x="520" y="170" text-anchor="middle" dominant-baseline="central">或觸發 compact_history hook</text>

  <rect class="dg-box" x="380" y="210" width="280" height="56" rx="6"/>
  <text class="dg-label" x="520" y="230" text-anchor="middle" dominant-baseline="central">執行壓縮</text>
  <text class="dg-sub" x="520" y="250" text-anchor="middle" dominant-baseline="central">CompactionStartEvent，失敗自動復原</text>

  <rect class="dg-box" x="380" y="290" width="280" height="56" rx="6"/>
  <text class="dg-label" x="520" y="310" text-anchor="middle" dominant-baseline="central">應用層收到結果</text>
  <text class="dg-sub" x="520" y="330" text-anchor="middle" dominant-baseline="central">CompactionEndEvent，可更新 UI</text>
</svg>
```

## 重要變更

- **`compact_history()` hook + `request_compaction()`**：capability 可以實作 `compact_history()` 這個 hook，`RunContext` 新增 `request_compaction()` 讓程式碼主動要求壓縮歷史 → 不用等內建 capability 自己判斷「歷史夠長了」，可以在你知道的時間點（例如工具呼叫完、進入新階段）主動觸發
- **`CompactionStartEvent`／`CompactionEndEvent`**：只有呼叫 `request_compaction()` 或存在 `compact_history` hook 時才會發出，現有 run 的 stream 不受影響 → 可以在 UI 上顯示「正在整理歷史」之類的狀態，或單純記錄壓縮發生的時間點
- **`ConversationStore` 三種新後端**：SQLite、Postgres、MongoDB → 原本偏 in-memory 或自己接外部儲存，現在框架原生支援可以直接落地到資料庫的對話儲存
- **`SubAgents` 收緊磁碟定義檔載入權限**：低於 `operator` 授權的目錄（例如 `authority='none'` 的整個 workspace）裡的 sub-agent 定義檔不再被載入，改成跳過並警告；`working_directory=` 委派的 workspace 權限降到父層給那個目錄的最低授權 → 避免「讀到別人 repo 裡的檔案」被當成可信的 sub-agent 指令執行
- **`FallbackCompaction` 自動復原**：預設的 `FallbackCompaction` 鏈現在會從 `UnexpectedModelBehavior` 自動復原，不會讓自動壓縮失敗直接把整個 run 中斷 → 多一層耐用度，壓縮失敗不等於任務失敗
- **`thinking_summary`**：Anthropic／Bedrock 上的 Claude 模型現在可以回傳「可讀的」摘要後 thinking，而不是空的 thinking block（透過 `anthropic_thinking_display`／`bedrock_thinking_display` 設定 `thinking.display: 'summarized'`）→ 想看模型推理過程但不想要原始 raw thinking 的場景多一個選項，但可能增加第一個 token 出現前的延遲

## Breaking Changes

本版本沒有獨立的「Breaking Changes」區段，但列在「:warning: Compatibility Notes」的幾項會直接改變既有程式碼的行為：

- Pax 的 session store 改名：`SqliteConversationStore`／`ConversationConflict`（在 `pydantic_ai_harness.step_persistence.conversations`）改名為 `SqliteSessionStore`／`SessionConflict`
  - 影響範圍：舊名稱還能 import，但會跳 `HarnessDeprecationWarning`；把警告轉成錯誤的設定會直接炸掉
- `Skills(...)` 預設行為改變：缺失或不可讀的 skill library／skill 現在預設是跳過並警告，不再直接讓整個 run 失敗
  - 影響範圍：想保留舊的「缺失目錄就失敗」行為，要明確傳 `missing_directories='error'`；`SkipReason` 多了一個值，對它做 exhaustive match 的程式碼會停止通過型別檢查
- `SubAgents` 不再載入低於 `operator` 授權目錄裡的 sub-agent 定義檔
  - 影響範圍：依賴「整個 workspace 的檔案都會被當成 sub-agent 定義讀入」的用法，現在這些檔案會被跳過並警告；需要保留讀取的目錄要加進 `path_authority`
- 承接 2.76.0 的提醒：有歷史裁減 capability 時，`result.conversation` 每輪都重新摘要整段歷史，不再只帶「上一次的摘要」往下跑

## 遷移指南

### 從 2.76.x 升級到 2.77.0

```bash
pip install --upgrade pydantic-ai==2.77.0
```

```python
# 舊寫法：從 pydantic_ai_harness.step_persistence.conversations import 舊名稱
from pydantic_ai_harness.step_persistence.conversations import (
    SqliteConversationStore,
    ConversationConflict,
)

# 新寫法：改用新名稱（舊名稱仍可用，但會跳 HarnessDeprecationWarning）
from pydantic_ai_harness.step_persistence.conversations import (
    SqliteSessionStore,
    SessionConflict,
)
```

```python
# 舊寫法：預期缺失的 skill 目錄會讓 Skills(...) 直接失敗
skills = Skills(libraries=[missing_library_path])  # 2.76.x 及之前：raise

# 新寫法：預設改成跳過並警告；要保留舊行為要明確指定
skills = Skills(libraries=[missing_library_path])  # 2.77.0：跳過並警告
skills = Skills(libraries=[missing_library_path], missing_directories="error")  # 保留舊行為
```

```python
# 新能力：主動觸發一次歷史壓縮，不等 capability 自己判斷
async def my_tool(ctx: RunContext[...]) -> str:
    await ctx.request_compaction()
    return "已標記壓縮請求"
```

其餘像 `ConversationStore` 新後端、`thinking_summary`、`FallbackCompaction` 自動復原都是加法，不主動使用不影響既有程式碼。

## 與其他框架的對比觀察

把 compaction 變成可以掛 hook、發事件的一等機制，目前還是 Pydantic AI 一家在做；LangGraph 的記憶／checkpoint 更新偏向「存取層」本身的功能疊加，CrewAI 這幾週的版本也還停留在個別 tool 的修 bug 和小功能上。Pydantic AI 最近兩版（2.76.0 的 realtime 工具熱更新、這版的 compaction hook）呈現一個一致的方向：把以前「連線建立時就定死」或「capability 自己決定、使用者看不到」的行為，逐一拆成可以在執行期主動介入、觀察的介面。

## 今日收穫

之前以為 compaction 是 capability 自己的事——用哪個 capability 就接受它的壓縮時機和方式，開發者只能被動收下結果。看到 `request_compaction()` 和一對開始／結束事件才意識到：壓縮時機其實也是一種可以由應用層決定的「執行期狀態」，而不是框架內部的隱藏實作細節。這跟昨天看到的 `UpdateTools` 其實是同一個思路的延伸——把本來綁在生命週期（連線、capability）上的行為，拆成獨立可控的介面。

## 參考資料

- [Pydantic AI v2.77.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.77.0)
- [Full Changelog: v2.76.0...v2.77.0](https://github.com/pydantic/pydantic-ai/compare/v2.76.0...v2.77.0)
- [pydantic/pydantic-ai GitHub](https://github.com/pydantic/pydantic-ai)
- [PR #11454：compact_history() hook 與 request_compaction()](https://github.com/pydantic/pydantic-ai/pull/11454)
- [PR #10473：ConversationStore 新增 SQLite／Postgres／MongoDB 後端，Pax session store 改名](https://github.com/pydantic/pydantic-ai/pull/10473)
- [PR #11839：SubAgents 收緊磁碟定義檔載入權限](https://github.com/pydantic/pydantic-ai/pull/11839)
- [PR #12655：FallbackCompaction 自動從 UnexpectedModelBehavior 復原](https://github.com/pydantic/pydantic-ai/pull/12655)
- [PR #11084：thinking_summary（Anthropic／Bedrock 可讀摘要後 thinking）](https://github.com/pydantic/pydantic-ai/pull/11084)
- [PR #10524：Skills 預設跳過缺失／不可讀的 skill library](https://github.com/pydantic/pydantic-ai/pull/10524)
- [Pydantic AI v2.76.0 更新（上一版：Realtime session 中途換工具）](/posts/daily/2026-11-28-framework-pydantic-ai-v2.76.0)
