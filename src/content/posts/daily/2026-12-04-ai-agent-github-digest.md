---
title: "AI Agent GitHub Digest — 2026-12-04"
date: 2026-12-04
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, mcp-server, mastra, pydantic-ai]
lang: zh-TW
description: "Agent Skills 生態系持續擴張：BugHunter 把紅隊知識包成技能單日漲 1,418 星,CLI-Anything 讓 agent 直接操作 Blender 和 LibreOffice；框架側 Mastra 和 pydantic-ai 同一天都在補跨程序持久狀態的缺口"
tldr: "Claude-BugHunter 把 681 篇 HackerOne 報告包成 85 個紅隊技能,單日漲 1,418 星全站第一;CLI-Anything 讓 agent 直接呼叫 Blender、LibreOffice 等軟體原生功能;OpenSRE 是第一個拿到近 1.8 萬星的 CI/CD 偵探型 agent;Mastra 1.87.0 補齊跨程序 agent 訊號與多租戶排程,pydantic-ai v2.78.0 新增 DeepSeek 和 Cloudflare Workers AI 支援,兩者都有破壞性變更。"
series:
  name: "AI Agent GitHub Digest"
  order: 111
---

> :globe: [English version](/posts/daily/2026-12-04-ai-agent-github-digest-en)

## 今日亮點

今天 trending 榜前段幾乎被 Agent Skills 生態系佔滿——BugHunter 把紅隊知識包成技能、CLI-Anything 幫大型軟體生出技能化 CLI、last30days-skill 把社群聲量研究包成技能、stitch-skills 把設計工具拆成 16 個技能，SKILL.md 看起來正從「單一流程方法論」變成「打包任何軟體能力給 agent」的通用介面；DevOps 這條線也出現第一個拿到大量星星的 CI/CD 偵探 agent（OpenSRE）。框架側，Mastra 和 pydantic-ai 同一天都在補「跨程序／跨執行環境」的持久狀態缺口。

## Trending Repos

### elementalsouls/Claude-BugHunter ★ 34,224 (+1,418)

[GitHub](https://github.com/elementalsouls/Claude-BugHunter)　·　Python　·　MIT + CC BY 4.0

- **是什麼**：Claude Code 的紅隊／抓賞金技能包，用 681 篇公開 HackerOne 報告整理出 85 個技能和 16 個斜線指令，依漏洞類型自動載入，不用手動呼叫。
- **為什麼值得看**：多數抓賞金的 AI 輔助還停在「餵它一段通用 prompt」，這個包把方法論拆成偵察、排序、狩獵、驗證、回報的六階段流程，內建 Burp Suite 和 HackerOne 的 MCP 整合，連「只打授權目標、不做 C2／後滲透」都寫進 SECURITY.md 當設計邊界；今天單日漲了 1,418 星，是今天漲最快的 repo。
- **Tech Stack**：SKILL.md（Markdown）+ Python `cbh` CLI + Burp MCP／HackerOne MCP + ProjectDiscovery 工具鏈
- **上手難度**：低——`/plugin install` 一行裝好，但要讀過整套六階段流程才知道怎麼跟它配合

---

### HKUDS/CLI-Anything ★ 70,418 (+588)

[GitHub](https://github.com/HKUDS/CLI-Anything)　·　Python　·　Apache-2.0

- **是什麼**：幫 Blender、LibreOffice、GIMP、Audacity 這類大型桌面軟體自動生成給 agent 用的 CLI 和 SKILL.md，讓 agent 直接呼叫軟體原生能力，不用螢幕截圖點擊，也不用自己刻一套閹割版 API。
- **為什麼值得看**：現有的 agent 操控軟體方案不外乎脆弱的 UI 自動化，或功能閹割的簡化 API；這個專案走第三條路——七階段生成流程分析原始碼、設計指令群組、產出 Click CLI，再包成可發佈到 CLI-Hub 的套件，README 甚至秀出 agent 用它產出 CAD 模型和渲染場景的 demo。
- **Tech Stack**：Python + Click + 各軟體原生 API（Blender `bpy`、LibreOffice headless、sox）+ Node.js（部分 harness）
- **上手難度**：中——裝起來是 `pip install`，但每套軟體的 harness 都要先摸過它的指令群組設計

---

### mvanhorn/last30days-skill ★ 80,122 (+687)

[GitHub](https://github.com/mvanhorn/last30days-skill)　·　Python　·　MIT

- **是什麼**：一個 agent 技能，輸入主題後跨 Reddit、X、YouTube、TikTok、Polymarket 等十幾個平台平行搜尋，依互動量（讚數、觀看數、下注金額）排序，整理成一篇附來源的摘要。
- **為什麼值得看**：搜尋引擎的結果多半被編輯內容主宰，這個技能直接比對「大家在討論什麼」而不是「媒體寫了什麼」；Reddit、Hacker News、Polymarket、GitHub 這幾個來源不用任何 API key 就能跑，其他來源靠使用者自己的 key 解鎖，裝法涵蓋 Claude Code plugin、`npx skills`、Claude Desktop MCP 等五、六種介面。
- **Tech Stack**：Python 3.12+ + yt-dlp + Node.js（內嵌的 X client）+ 可選 SQLite 持久化
- **上手難度**：低——零設定就能跑 Reddit／HN／Polymarket／GitHub 來源，其他平台要自己準備 key

---

### Tracer-Cloud/opensre ★ 17,953 (+366)

[GitHub](https://github.com/Tracer-Cloud/opensre)　·　Python　·　Apache-2.0

- **是什麼**：CI/CD 壞了會自動調查原因的開源 agent——蒐集失敗的檢查、log、最近的 commit 和部署記錄，用工具呼叫迴圈驗證假說，分清楚是 CI 本身的問題還是程式碼的問題，最後直接推一個修復 commit 到 PR 或給出下一步建議。
- **為什麼值得看**：多數團隊面對 CI 紅燈的做法是重跑一次就算了，flaky test 越積越多，`main` 越來越常是紅的；OpenSRE 把這段「人工偵探」流程自動化，還串了 60 多種工具（Grafana、Datadog、PagerDuty、K8s...），調查結果能直接發到 Slack 或 PagerDuty。目前還在 public alpha，API 可能會變。
- **Tech Stack**：Python + 工具呼叫迴圈（LLM 可換 Ollama 或其他供應商）+ 60+ 整合（可觀測性、雲端平台、事件管理）
- **上手難度**：中——互動式 shell 開箱即用，但要接好自己的 CI／觀測性工具才發揮得到全部功能

---

### google-labs-code/stitch-skills ★ 16,054 (+493)

[GitHub](https://github.com/google-labs-code/stitch-skills)　·　TypeScript　·　Apache-2.0

- **是什麼**：Google Labs 做的 Agent Skills 套件，讓 coding agent 透過 Stitch 的 MCP server 操作設計稿——生成畫面、從程式碼反推設計系統、把設計轉成 React／React Native／shadcn 程式碼。
- **為什麼值得看**：16 個技能拆成設計、產出程式碼、輔助工具三個套件，彼此有依賴關係，是目前看到規模最大、分工最細的單一工具技能包之一；雖然不是 Google 官方背書產品，但掛在 google-labs-code 底下、文件附完整 SECURITY.md 和貢獻指南，看起來有長期維護的打算。
- **Tech Stack**：SKILL.md（遵循 Agent Skills 開放標準）+ Stitch MCP server + 多種 coding agent 外掛格式（Claude Code／Codex／Cursor／Copilot／OpenCode）
- **上手難度**：低——`npx skills` 或 `npx plugins` 裝，但要先申請 Stitch API key 才能接上 MCP server

## Notable Releases

### Mastra @mastra/core 1.87.0

[Release Notes](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.87.0)

- **重要變更**：多租戶排程（排程 tick 可從外部驅動，儲存依 tenant 分流）；跨程序 agent signal，讓 evented agent 在步驟跑在別的程序時也能收到訊號；knowledge batching 讓 PostgreSQL 20 頁匯入從近 950 條 SQL 降到 60 條以下；新增 `TimeSignalProvider` 把當前時間與時區注入 agent context。
- **Breaking Changes**：`Agent.cancelQueuedMessages()` 改回傳 Promise，呼叫端要補 `await`；`@mastra/connect` 的 `ConnectEvent.integrationId` 改名成 `provider`，相關型別跟著重新命名，未知事件類型預設被濾掉；`createSkill()` 對 `references`／`scripts`／`assets` 路徑做嚴格驗證，不安全或重疊路徑直接丟錯；`@mastra/playground-ui` 的 `TracesExplorer.Panel` 現在要求帶 `spans` prop。
- **對你的影響**：升級後先搜一遍 `cancelQueuedMessages()` 呼叫點補 `await`，有用 `@mastra/connect` 的要把 `integrationId` 都改成 `provider`，自己刻的 skill 若用到不常見的路徑命名也可能被新的嚴格驗證擋下來。

---

### pydantic-ai v2.78.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0)

- **重要變更**：新增 `DeepSeekResponsesModel`／`DeepSeekChatModel`；Cloudflare Workers AI 支援，以及 Bedrock 上的 Amazon Ergo 1.0；新的 `HatchetDurability` 持久執行後端；串流與可觀測性補了 `ModelResponseRejectedEvent`、`request_timestamp`／`duration`，`Permissions` 決策也寫進 span attribute。
- **Breaking Changes**：`WrapUpAtLimits` 現在在 `cost_limit` 和 `timeout` 前「收尾」而不是直接 raise（`LimitName` 多兩個值，exhaustive match 要補上）；`CurrentTime` 改名成 `AnnounceCurrentTime`（舊名仍可用但有 deprecation 警告）；輸出工具的 part 多了 `tool_kind='output'`，會影響 equality 比對和 snapshot 測試；新的 `ModelFeatureUnsupportedError` 讓原本 `except UserError` 接不住 fallback 群組的錯誤。
- **對你的影響**：如果你對 `LimitName` 做過 exhaustive match、依賴 snapshot 測試輸出 part 結構，或用 `except UserError` 接 fallback 錯誤，升級後都要檢查一下；用 `CurrentTime` 的話趁現在換成新名字，deprecation 期過了會直接壞。

## 今日收穫

之前以為 Agent Skills 只是「把一套 prompt 流程包裝起來方便重複用」，今天看到 stitch-skills 把一個設計工具拆成 16 個互相依賴的技能、CLI-Anything 直接把 Blender、LibreOffice 這類專業軟體整套包成技能讓 agent 操作，才意識到 SKILL.md 正在往「把任何軟體能力打包成 agent 可讀的介面」這個方向長，不只是流程方法論的載體。

## 參考資料

- [Claude-BugHunter — GitHub](https://github.com/elementalsouls/Claude-BugHunter)
- [CLI-Anything — GitHub](https://github.com/HKUDS/CLI-Anything)
- [last30days-skill — GitHub](https://github.com/mvanhorn/last30days-skill)
- [OpenSRE — GitHub](https://github.com/Tracer-Cloud/opensre)
- [stitch-skills — GitHub](https://github.com/google-labs-code/stitch-skills)
- [Mastra @mastra/core 1.87.0 Release Notes](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.87.0)
- [pydantic-ai v2.78.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0)
- [GitHub Trending（2026-12-04 daily）](https://github.com/trending?since=daily)
