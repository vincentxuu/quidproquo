---
title: "框架更新｜Agno v3.3.0"
date: 2026-12-03
category: daily
type: digest
tags: [ai-agent, framework, daily, agno]
lang: zh-TW
description: "Agno v3.3.0 把 Company Product 全面改名成 Goal，同時拿掉 token scope 隱含涵蓋 Super Agent 等內建元件的授權漏洞，兩者都需要先跑資料庫 migration 才能升級"
tldr: "Agno v3.3.0 兩個 breaking 重點：(1) Company Product 全面改名 Goal，REST 端點與欄位全部換名，舊欄位回 422；(2) Authorization 收緊，type-wide scope 不再隱含涵蓋 Super Agent／Platform Builder／Mini Agent，要明確授權。兩者升級前都要先跑 MigrationManager(db).up()。"
series:
  name: "AI Framework Changelog"
  order: 78
---

> :globe: [English version](/posts/daily/2026-12-03-framework-agno-v3.3.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Agno |
| 版本 | v3.3.0 |
| 前一版 | v3.2.1 |
| 發布日 | 2026-12-02 |
| Release Notes | [v3.3.0](https://github.com/agno-agi/agno/releases/tag/v3.3.0) |
| GitHub | [agno-agi/agno](https://github.com/agno-agi/agno) |
| Stars | 43.4k |

## 這個版本為什麼重要

Agno 的 GitHub 說明這版之後變成「The self-managing agent platform」，這不是行銷詞換個說法——v3.3.0 處理的正是「平台」這個角色帶來的授權問題，不是加新的 agent 能力。之前幾版把 Company、Task、Super Agent 這類企業功能堆上去時，授權模型留了一個隱含假設：一個 type-wide 的 token scope（像 `agents:run`）會自動涵蓋框架內建的高權限元件（Super Agent、Platform Builder、Mini Agent）。這版把這條隱含授權拿掉，改成要明確授予；同時把「Company Product」整個改名成「Goal」，REST 端點、欄位、工具名稱全部跟著換。只寫單一 agent、沒碰 Company／AgentOS 的專案基本不受影響；但凡是把 Agno 當多租戶平台在跑的團隊，升級前都要先跑資料庫 migration，而且「一個 scope 打天下」的舊授權假設會直接失效。

```diagram
title: Agno Authorization：type-wide scope 是否涵蓋內建元件
desc: 帶 agents:run 範圍的呼叫打 Super Agent；v3.2 的 type-wide scope 隱含放行，v3.3 改成需要明確元件授權才放行。
caption: 簡化自 v3.3.0 release notes 的 Authorization 變更；一般使用者自建的 agent／team 不受影響，只影響 Super Agent、Platform Builder、Mini Agent 這些內建元件。
---
<svg viewBox="0 0 640 284">
  <line class="dg-rule" x1="130" y1="72" x2="130" y2="268"/>
  <line class="dg-rule" x1="510" y1="72" x2="510" y2="268"/>

  <path class="dg-line" d="M134 120H506" marker-end="url(#arrow)"/>
  <text class="dg-edge" x="320" y="108" text-anchor="middle" dominant-baseline="central">呼叫 Super Agent（帶 agents:run 範圍）</text>

  <rect class="dg-zone" x="40" y="148" width="486" height="108" rx="6"/>
  <text class="dg-tag" x="48" y="164" dominant-baseline="central">ALT</text>

  <path class="dg-line dg-line--warn dg-line--dashed" d="M510 196H134" marker-end="url(#arrow-warn)"/>
  <text class="dg-edge dg-text--warn" x="320" y="184" text-anchor="middle" dominant-baseline="central">v3.2：範圍隱含涵蓋，放行</text>

  <line class="dg-rule" x1="40" y1="216" x2="526" y2="216"/>

  <path class="dg-line dg-line--accent dg-line--dashed" d="M510 240H134" marker-end="url(#arrow-accent)"/>
  <text class="dg-edge" x="320" y="228" text-anchor="middle" dominant-baseline="central">v3.3：範圍不再涵蓋，回 403</text>

  <rect class="dg-box" x="58" y="24" width="144" height="48" rx="6"/>
  <text class="dg-label" x="130" y="48" text-anchor="middle" dominant-baseline="central">Client</text>
  <rect class="dg-box" x="438" y="24" width="144" height="48" rx="6"/>
  <text class="dg-label" x="510" y="48" text-anchor="middle" dominant-baseline="central">Agno AgentOS</text>
</svg>
```

## 重要變更

- **Authorization 語義收緊**：token scope 現在跟角色庫（role store）同時生效；type-wide scope（`agents:run`、`teams:run`、`teams:*:run`）不再涵蓋 Super Agent、Platform Builder、Mini Agent → 要明確授予這些元件的 scope，或用 `PLATFORM`／`agent_os:admin`，否則呼叫會被擋下來
- **Company Product → Goal 全面改名**：`/company/products` 改成 `/company/goals`，欄位變成 `goal_id`／`objective`，工具、儲存、權限、檔案系統路徑全部用 Goal 的命名 → 舊的 REST 欄位回 422，存量資料要跑 migration
- **Task context 不再自動夾帶所有知識**：Task 的執行者（executor）不再自動收到 Company 的所有 wiki 或 Goal 頁面 → 要明確把所需的頁面、Task、檔案、證據附加給 Task，或寫進 Task brief
- **必要的資料庫 migration**：升級後要先跑 `MigrationManager(db).up()`，否則 Company 相關路由與檔案回 `migration_required_error`；既有的 compaction 記錄也要補 `owner_id` 欄位才能被讀取或寫入

## Breaking Changes

- `/company/products` → `/company/goals`：
  - 影響範圍：所有呼叫 Company Product REST 端點、或用 Product 工具名稱存取資料的程式碼；Python／設定裡的 `Product`、`products=`、`products:*` 別名還能用，但 REST 層已經換名
- Authorization 預設改成 `trust_token_scopes=True`：
  - 影響範圍：只靠單一 `agents:run` 之類 type-wide scope 存取 Super Agent／Platform Builder／Mini Agent 的部署；要補上明確的元件 scope 或 `PLATFORM`／`agent_os:admin`
- Task 不再自動取得全部 Company 知識：
  - 影響範圍：依賴「executor 自動看得到所有 wiki／Goal 頁面」的既有 Task prompt 或流程，沒有明確 attach context 的呼叫會拿到比以前少的資訊
- `DalleTools` 淘汰，改用 `OpenAITools`：
  - 影響範圍：還在呼叫 `dall-e-2`／`dall-e-3`／`gpt-image-1` 的程式碼會被拒絕，DALL·E 專屬的圖片尺寸參數也被移除

## 遷移指南

### 從 v3.2.1 升級到 v3.3.0

```bash
pip install --upgrade agno==3.3.0
```

升級前一定要先跑資料庫 migration，PostgreSQL 是交易式的，SQLite 會重建 Project／Task 表（自訂的 trigger 或 view 可能要重建）：

```python
from agno.db.postgres import PostgresDb  # 依實際使用的 db 後端替換
from agno.migrations import MigrationManager

db = PostgresDb(db_url="postgresql://...")
MigrationManager(db).up()
```

```python
# 舊寫法（v3.2.x）：Company Product REST
# GET  /company/products
# POST /company/products {"name": "...", "description": "..."}

# 新寫法（v3.3.0）：改叫 Goal
# GET  /company/goals
# POST /company/goals {"goal_id": "...", "objective": "..."}
```

```python
# 舊寫法：單一 type-wide scope 就能跑 Super Agent
# Authorization(roles=[Role(name="ops", scopes=["agents:run"])])

# 新寫法：Super Agent 等內建元件要明確授權
from agno.os.auth import Authorization, Role

auth = Authorization(
    roles=[Role(name="ops", scopes=["agents:run", "agent_os:admin"])],
)
```

## 與其他框架的對比觀察

AG2 上個月修的是「宣告不給終端機」但 handler 沒真的檢查的落差——授權邏輯太鬆。Agno 這次處理的方向相反：授權系統原本太寬，一個 type-wide scope 不小心把高權限的內建元件也涵蓋進去。兩者放在一起看，說明多 agent 框架一旦開始帶「平台」功能（Company、Task、Super Agent、終端機或 ACP 存取），授權邊界就不能只是加在外面的一層檢查，而是要跟 Company／Task／內建元件的命名空間一起設計——這正是 LangGraph、Mastra 這類還停留在「單一 agent 執行引擎」定位的框架目前不太需要面對的問題。

## 今日收穫

之前以為 type-wide scope（像 `agents:run`）的風險只在「給太多一般 agent 的權限」。看了這次改動才注意到更隱蔽的一層：框架自己內建的高權限元件（Super Agent、Platform Builder）如果被同一個 scope 隱含涵蓋，開發者在不知情的情況下，其實是把「能跑任何使用者建立的 agent」的 scope，悄悄升級成「能跑平台管理員等級元件」的 scope。把這兩層拆開，代表框架作者意識到「內建特權元件」必須跟一般使用者建立的 agent 分開授權，不能共用同一套 scope 命名空間。

## 參考資料

- [Agno v3.3.0 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.0)
- [agno-agi/agno GitHub](https://github.com/agno-agi/agno)
- [Full Changelog: v3.2.1...v3.3.0](https://github.com/agno-agi/agno/compare/v3.2.1...v3.3.0)
- [框架更新｜Agno v3.2.1（Session Compactions API、Company Files API）](/posts/daily/2026-11-18-framework-agno-v3.2.1)
