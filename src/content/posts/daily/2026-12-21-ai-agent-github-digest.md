---
title: "AI Agent GitHub Digest — 2026-12-21"
date: 2026-12-21
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, protocol, coding-agent]
lang: zh-TW
description: "今天榜上有凍結 1.0 規格的 AG-UI、用 Rust 重寫的 coding agent harness，以及改授權為 AGPL 的 OpenHack"
tldr: "AG-UI 發布 1.0 並凍結規格，SDK 改由 JSON Schema 產生；jcode 是 Rust 寫的 coding agent harness，能改自己的原始碼；OpenHack 從 MIT 改成 AGPL-3.0；Pydantic AI v2.83.0 把更多護欄與權限決策寫進追蹤。"
series:
  name: "AI Agent GitHub Digest"
  order: 128
---

> :globe: [English version](/posts/daily/2026-12-21-ai-agent-github-digest-en)

## 今日亮點

今天的榜單偏向「基礎設施成熟」：AG-UI 把規格凍結成 1.0，coding agent harness 開始用 Rust 重寫，Pydantic AI 則把護欄與權限的每個決定都變成可追蹤的 span。另一個提醒是授權：OpenHack 中途從 MIT 改成 AGPL-3.0，這是繼昨天 mcp-for-blender 之後又一個例子。

## Trending Repos

### ag-ui-protocol/ag-ui ★ 23.2k

[GitHub](https://github.com/ag-ui-protocol/ag-ui)　·　TypeScript　·　MIT

- **是什麼**：讓後端 agent 和前端應用溝通的事件協定，README 說已經進入 1.0。
- **為什麼值得看**：1.0 規格凍結並附 JSON Schema，TypeScript、Python、.NET 的 SDK 由它產生；README 稱 0.x 與 1.0 雙向相容。它也講清楚定位：A2UI、MCP Apps 描述「要顯示什麼介面」，AG-UI 是搬運這些內容的執行期協定。採用名單（Google、Microsoft、Amazon、Oracle）是 README 自己的說法，我沒有另外查證。
- **Tech stack**：事件協定 + JSON Schema + 多語言 SDK
- **上手難度**：中——要在 agent 後端和前端兩邊都接上協定，官方有 Dojo 示範站可先看

---

### 1jehuang/jcode ★ 23.0k

[GitHub](https://github.com/1jehuang/jcode)　·　Rust　·　MIT

- **是什麼**：用 Rust 寫的 coding agent harness，主打多個 agent 同時開發的情境。
- **為什麼值得看**：它有「self-dev」模式：agent 修改自己的原始碼、建置、測試，再重載執行檔並繼續手上的 session。這和靠外掛擴充的做法不同，代價是你得信任它改自己。安裝是 `curl | bash`，裝之前建議先讀腳本。
- **Tech stack**：Rust 單一執行檔，另有影片輸入等功能
- **上手難度**：低——一行安裝；進階的 self-dev 與多 session 要花時間摸

---

### Leonxlnx/cinetic ★ 6.5k (+1,368)

[GitHub](https://github.com/Leonxlnx/cinetic)　·　TypeScript　·　MIT

- **是什麼**：一套給 coding agent 用的技能（`cinetic-studio`），讓它用程式碼做出動態影片與產品發表短片，預設 1920×1080、60 fps。
- **為什麼值得看**：重點不在影片本身，而是把「導演的決定」寫成參考文件交給 agent：先排練計時腳本、字體與動態的量測基線、八種合成效果。這是技能包拿來承載一個創作流程的好範例。
- **Tech stack**：技能包 + 程式碼動畫，由 coding agent 驅動
- **上手難度**：中——要有支援技能的 agent，音效素材各有自己的授權要查

---

### openhackai/OpenHack ★ 2.7k (+512)

[GitHub](https://github.com/openhackai/OpenHack)　·　TypeScript　·　AGPL-3.0-only

- **是什麼**：開源的滲透測試 agent 工具，每次測試記錄是誰授權的，目標或範圍改變時儀表板會要你再確認。
- **為什麼值得看**：引擎與 agent 沙箱跑在 Docker 容器裡，並有出口代理。授權方面，v2.0.0 以前是 MIT，之後改為 AGPL-3.0-only，要在公司內部服務化前得先看清楚。只能測試你被授權的系統。
- **Tech stack**：Docker 容器 + 瀏覽器沙箱 + 出口代理，模型可接 OpenAI、Morph 或相容端點
- **上手難度**：中——要先有執行中的 Docker 和模型金鑰

## Notable Releases

### Pydantic AI v2.83.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0)

- **重要變更**：護欄（Guardrails）span 改走共用的遙測工具並標出做決定的那一個護欄；`DetectLoops`、`ToolBudgets`、`PromptInjectionDefender` 等的決定，以及 `Permissions`、`PlanMode` 的決定都寫進追蹤；新增 `Workspace.read_file` 可把檔案取成 `BinaryContent`。
- **Breaking Changes**：我看的前段 release notes 沒有列出
- **對你的影響**：有接 OpenTelemetry 或 Logfire 的人，升級後追蹤裡會多出護欄與權限的決策 span，記得看一下儲存量與儀表板。

## 今日收穫

之前以為協定的成熟看的是採用數字，AG-UI 讓我意識到「凍結規格 + 由 schema 產生 SDK」才是更硬的訊號，因為它讓不同語言的實作有共同的準繩。另一個提醒是，agent 的「護欄」光有規則不夠，Pydantic AI 把每次決定都寫進追蹤，才有辦法事後問「是哪一條擋的」。

## 參考資料

- [GitHub Trending（2026-12-20/21 擷取）](https://github.com/trending?since=daily)
- [GitHub：ag-ui-protocol/ag-ui（1.0 規格與整合說明）](https://github.com/ag-ui-protocol/ag-ui)
- [GitHub：1jehuang/jcode（安裝與 self-dev 說明）](https://github.com/1jehuang/jcode)
- [GitHub：Leonxlnx/cinetic（cinetic-studio 技能與授權）](https://github.com/Leonxlnx/cinetic)
- [GitHub：openhackai/OpenHack（安裝、授權範圍與 AGPL 說明）](https://github.com/openhackai/OpenHack)
- [GitHub Release：Pydantic AI v2.83.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0)
