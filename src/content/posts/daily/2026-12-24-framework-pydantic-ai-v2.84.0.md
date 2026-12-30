---
title: "框架更新｜Pydantic AI v2.84.0"
date: 2026-12-24
category: daily
type: digest
tags: [ai-agent, framework, daily, pydantic-ai]
lang: zh-TW
description: "Pydantic AI v2.84.0 讓 capability 能依權限層級降權、工具撤回後會被拒絕，同時 Harness 與 Pax 升到 1.0 並移除一批 0.x 相容層"
tldr: "Pydantic AI v2.84.0 的主線是權限與工具可見性：capability 可用 with_authority() 降權，被撤回的工具會記在 ToolAvailabilityDeltaPart 並拒絕呼叫；Harness 與 Pax 同步升 1.0，移除 0.x 棄用別名，Peers API 整個重做，舊程式升級會直接報錯。"
series:
  name: "AI Framework Changelog"
  order: 105
---

> :globe: [English version](/posts/daily/2026-12-24-framework-pydantic-ai-v2.84.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Pydantic AI |
| 版本 | v2.84.0 |
| 前一版 | [v2.83.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0) |
| 發布日 | 2026-12-22 |
| Release Notes | [v2.84.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0) |
| GitHub | [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) |
| Stars | 今日未取得 |

## 這個版本為什麼重要

這版的 release notes 很長，其中大半是隨 repo 發佈的 Pax 應用。對只用函式庫的開發者，要看的是兩件事。第一，權限模型往下延伸：capability 現在可以被「降權」，降權後的內容會被當成資料框起來，而不是當成指令；工具被撤回後，不只是不再提供，連模型硬要呼叫也會被拒絕。第二，Pydantic AI Harness 和 Pax 同步升到 1.0，趁這個機會把 0.x 的棄用別名全部拿掉。沒處理過棄用警告的專案，升級後會直接遇到 `ModuleNotFoundError` 或 `TypeError`，不會再只是警告。

## 重要變更

- **工具撤回會被記錄並拒絕呼叫**：離開 run 的工具會記在 `ToolAvailabilityDeltaPart.tools_removed`，通知每個模型、拒絕對它們的呼叫，capability 卸載後的工具在 compaction 後也維持撤回狀態 → 長 run 中途換工具集時，不會因為壓縮歷史而讓模型「想起」已撤回的工具。
- **Capability 降權**：`with_authority()` 可降低 capability 的工具定義權限，並透過一個 gate tool 提供；儲存下來的 `SystemPromptPart` 在 `sanitize_messages(max_authority=...)` 之上會被降成框起來的資料；`WorkspaceSource.lowered()` 可不經 workspace 重新詢問就降權 → 第三方 capability 與外部內容比較不容易越權影響 agent 的指令層。
- **Compaction 存活規則**：`CompactionSurvival(keep_latest_by=...)` 讓某種 capability part 在任何壓縮後保留最新一筆，`lifetime='run'` 則限定只對記錄它的那次 run 有效 → 狀態類內容不必靠自己重新注入。
- **Peers 重新設計**：改以 `PeerNetwork`、`PeerEndpoint`、`SqlitePeerNetwork` 為核心並支援 durable execution → 多 agent 互相通訊的程式要改寫（見下節）。
- **MCP 與模型支援**：`MCPToolset` 保留工具結果的 `_meta` 與 `annotations.audience`；新增 Claude Opus 5.6、Claude Sonnet 5.6 支援；新增 Fish Audio 的 realtime 與轉錄模型。
- **Harness 與 Pax 1.0**：兩者以固定的 minor 偏移跟 Pydantic AI 同步；Pax 加入 freehand 寫程式能力、`pax sessions --json`、跨 session 搜尋等。

## Breaking Changes

release notes 的 Compatibility Notes 很長，函式庫使用者最可能撞到的是 Harness 1.0 移除的項目：

- 移除所有 `pydantic-ai-harness` 0.x 棄用 shim：`pydantic_ai_harness.experimental.*` 改用畢業後的頂層模組，`filesystem`／`subagents`／`spend` 改為 `file_system`／`sub_agents`／`spend_limits`。舊路徑現在會丟 `ModuleNotFoundError`、`AttributeError` 或 `TypeError`。
- 移除棄用的參數別名：`CodeModeToolset(tool_selector=)` → `tools`；`PromptInjectionDefender(tool_filter=)` 與 `ToolOutputLimits(tool_filter=)` → `tools`；`DaytonaSandbox(auto_stop_interval=N)`（分鐘）→ `idle_timeout=N * 60`（秒）；`ExaAgent(timeout_ms=N)` → `timeout=N / 1000`。
- `DynamicWorkflow.reveal()` 改名 `reveal_permanently()`，沒有別名。
- Peers：`PeerConnection`、`PeerInbox`、`LocalPeerInbox` 移除，改用 `PeerNetwork` 與 `PeerEndpoint`；`Peers(network, handle=)` 改為 `Peers(network, address=...)`。
- 原本「會警告的預設值改變」現在直接生效，原本「承諾之後會報錯」的情況現在真的報錯，例如 guard 函式回傳型別不是 `bool` 或 `GuardrailResult`、`summary_prompt` 無效。
- Pax：移除 Playwright 瀏覽器外掛與 `pydantic-ai-pax[playwright]` extra，`cdp_browser` 改名 `browser`；舊版 Pax（0.78 以前）的 `/update` 會失敗，要重裝。
- 影響範圍：用了 `pydantic-ai-harness` 且沒清掉棄用警告的專案、使用 Peers 的多 agent 程式、使用 Pax 的人。只用核心 `pydantic-ai` 的專案影響較小。

## 遷移指南

### 從 v2.83.0 升級到 v2.84.0

```bash
# Step 1: 先在 v2.83.x 把 HarnessDeprecationWarning 清乾淨
python -W error::DeprecationWarning your_app.py

# Step 2: 升級
pip install --upgrade "pydantic-ai==2.84.0"

# 用到 Harness 的話一起升
pip install --upgrade pydantic-ai-harness
```

```python
# 舊寫法（Harness 0.x 的別名）
CodeModeToolset(tool_selector=my_selector)
DaytonaSandbox(auto_stop_interval=15)  # 分鐘

# 新寫法（Harness 1.0）
CodeModeToolset(tools=my_selector)
DaytonaSandbox(idle_timeout=15 * 60)  # 秒
```

Peers 因為整個重做，沒有一對一替換，要照 release notes 的對照表（`PeerConnection` → `PeerNetwork`、`LocalPeerInbox(path=)` → `SqlitePeerNetwork(path)` 或 `InMemoryPeerNetwork()`）重寫註冊與收發。Pax 使用者若 `/update` 失敗，用 `uv tool install pydantic-ai-pax` 重裝。

## 與其他框架的對比觀察

同樣是 agent 框架，近期的重心從「多做一點」轉到「誰能做什麼」。Pydantic AI 這版把權限層級做進 capability 與訊息歷史，Agno 前幾天的更新則在補決策可追溯。差別在於 Pydantic AI 把信任邊界放在型別與 capability 結構裡，比較像是讓框架替你記住「這段內容的來源有多可信」。

## 今日收穫

之前以為 prompt injection 的防線主要是過濾輸入內容。這版的做法是改在結構上處理：內容有權限層級，降權的東西即使進了上下文，也只會被當成資料框起來，連 compaction 都不能讓被撤回的工具復活。權限屬於 context 的屬性，而不是事後檢查。

## 參考資料

- [Pydantic AI v2.84.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0)
- [Pydantic AI v2.83.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0)
- [pydantic/pydantic-ai GitHub](https://github.com/pydantic/pydantic-ai)
- [pydantic/pydantic-ai releases Atom feed](https://github.com/pydantic/pydantic-ai/releases.atom)
- [框架更新｜Pydantic AI v2.81.0](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0)
- [框架更新｜Agno v3.3.5](/posts/daily/2026-12-20-framework-agno-v3.3.5)
