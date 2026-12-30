---
title: "AI Agent GitHub Digest — 2026-12-03"
date: 2026-12-03
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, mcp-server, agno, crewai]
lang: zh-TW
description: "霸榜一年多的 superpowers 單日又漲近 1,600 星,diagram-design 和 autoclip 則把『讓 agent 產出的東西更像人做的』往前推一步;框架側,agno v3.3 換掉整套授權模型,crewAI 讓工具呼叫結果能跨對話輪次記住"
tldr: "obra/superpowers（331,264★,今日 +1,593）持續領漲;cathrynlavery/diagram-design 給 coding agent 用的畫圖規範今天多了 157 星;zhouxiaoka/autoclip v1.6 的 AI Style Cloner 能把爆款短片的風格萃取成可重複套用的範本;agno v3.3.0 把 Company Product 改名成 Goal、整套授權模型砍掉重練,是破壞性更新；crewAI 1.15.48 讓工具呼叫結果能跨對話輪次保留。"
series:
  name: "AI Agent GitHub Digest"
  order: 110
---

> :globe: [English version](/posts/daily/2026-12-03-ai-agent-github-digest-en)

## 今日亮點

今天 trending 榜前段被兩種性質不同的更新占住——霸榜一年多的 superpowers 單日又漲了近 1,600 星,證明「讓 agent 照一套方法論做事」這件事熱度還沒退;diagram-design 和 autoclip 的更新方向則都是「把 agent 產出的東西做得更像人手工做的」。框架側,agno v3.3 把內部的授權模型整個換掉,crewAI 則讓工具呼叫結果可以跨對話輪次記住——這兩件事和消費端工具在補的,其實是同一個缺口。

## Trending Repos

### obra/superpowers ★ 331,264 (+1,593)

[GitHub](https://github.com/obra/superpowers)　·　Shell　·　MIT

- **是什麼**：給 Claude Code、Cursor、Codex 等十幾種 coding agent 用的「agentic skills 框架」,把一套軟體開發方法論（先問需求、寫計畫、TDD、code review、收尾）包成會自動觸發的 skill,裝上去 agent 就照這套流程做事,不用每次在 prompt 裡重複交代。
- **為什麼值得看**：多數「agent 開發方法論」還停在部落格文章或單篇 skill,Superpowers 把整條流程——brainstorming → 開 git worktree → 拆成任務 → subagent 分工執行 → TDD → code review → 收尾——串成會互相觸發的 skill 鏈,去年十月上線至今仍是 GitHub 當日漲幅第一,最近還多了一個「診斷 Superpowers 哪裡出錯」的 meta skill,讀 session transcript 回報哪個 skill 誤觸發或該觸發卻沒觸發。
- **Tech Stack**：Shell 腳本 + 十幾種 coding agent 各自的外掛介面（Claude Code plugin、Antigravity、Cursor、Codex、Gemini CLI 等）
- **上手難度**：低——`/plugin install superpowers@claude-plugins-official` 一行裝好,但要讀完整套 skill 的運作邏輯才用得順

---

### cathrynlavery/diagram-design ★ 77,745 (+157)

[GitHub](https://github.com/cathrynlavery/diagram-design)　·　HTML　·　MIT

- **是什麼**：給 Claude Code、Codex、Cursor 等 coding agent 用的畫圖規範,定義 54 種圖表類型,輸出純 HTML + 內嵌 SVG,刻意不套 Mermaid 的預設樣式。
- **為什麼值得看**：「agent 畫的圖很醜、都長一個樣」是常見抱怨,這個專案從版面設計角度解決——不加陰影、不用 Mermaid,54 種圖型涵蓋架構圖、時間軸、比較矩陣等,讓 agent 產出的圖表看起來像人設計過。寫這篇文章時,我們自己也在用同類型的 diagram skill 替文章配圖,算是同一個問題的兩種解法。
- **Tech Stack**：HTML + 內嵌 SVG,給 coding agent 讀的規範文件（非執行期程式庫）
- **上手難度**：低——放進 agent 的 skill 目錄就能用,不需額外依賴

---

### firecrawl/firecrawl ★ 215,174 (+232)

[GitHub](https://github.com/firecrawl/firecrawl)　·　TypeScript　·　AGPL-3.0

- **是什麼**：把網頁搜尋、頁面抓取、550+ 個結構化資料來源（Alexandria）包成單一 API 給 agent 用的「知識基礎設施」,可以自架（Firecrawl Local）、接雲端,或純粹當 MCP server 給任何 agent runtime 呼叫。
- **為什麼值得看**：今天的漲幅比十天前的 910/日慢了不少,但這支兩年多的老 repo 還是穩定在成長。巧的是,寫這篇文章查證框架 release 時,我們一開始就是透過它的 Alexandria GitHub provider 一次拿到十幾個框架的最新版本,直到當日額度用完才切換到備援搜尋工具——也算當天就撞上了「知識基礎設施也有自己的用量上限」這件事。
- **Tech Stack**：TypeScript 服務 + MCP server 介面 + 多語言 SDK（Python/Node/Go/Rust）
- **上手難度**：低——`firecrawl-local` 一個指令起本機服務,雲端版拿 API key 直接呼叫

---

### zhouxiaoka/autoclip ★ 20,874 (+771)

[GitHub](https://github.com/zhouxiaoka/autoclip)　·　本機桌面應用　·　MIT

- **是什麼**：開源版 OpusClip——丟一個連結、影片檔或直播重播,本機自動找精華片段、加字幕封面,輸出適配抖音/小紅書/TikTok/Reels/YouTube Shorts 的短影片,內建 MCP server 讓 agent 也能呼叫。
- **為什麼值得看**：v1.6 新增的「AI Style Cloner」把玩法往前推了一步——丟一支爆款短片進去,它會把排版、配色、動態效果萃取成可重複套用的範本包,套在自己的素材上,等於把「複製爆款風格」這個原本要人工拆解的動作也自動化了。
- **Tech Stack**：FastAPI + React + Tauri 桌面框架 + FFmpeg/yt-dlp + Whisper/FunASR 語音辨識,內建 MCP server
- **上手難度**：中——桌面版下載即用,但要接自己的 LLM/ASR 供應商或跑本機 Ollama/Whisper 才算用全

## Notable Releases

### Agno v3.3.0

[Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.0)

- **重要變更**：新增一整套使用者角色/權限系統（Role、scope bundles、Authorization）；Super Agent 可以在背景啟動並長時間執行任務、暫停/取消排程；coding agent 可以不綁定特定 repo 就啟動,依工作內容現場 clone 需要的程式庫。
- **Breaking Changes**：把「Company Product」整個改名成「Goal」,REST 欄位、工具名稱、檔案路徑全部跟著換,舊的角色範圍（如 `agents:run`）不再自動涵蓋 Super Agent / Platform Builder,要額外授權;升級前必須跑資料庫 migration,否則 Company 相關路由會回 `migration_required_error`。
- **對你的影響**：若你在用 agno 的 Company 或多 agent 協作功能,升級前務必先讀遷移指南、跑 `MigrationManager(db).up()`,權限設定也要重新檢查有沒有踩到新的 scope 邊界。

---

### crewAI 1.15.48

[Release Notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.48)

- **重要變更**：工具呼叫與結果現在能跨對話輪次保留;新增「先暫停等人核准、再執行列表中的工具」機制;`load_skill` 可以讀取 skill 自己附的參考檔案。
- **Breaking Changes**：無——官方 changelog 沒列破壞性變更,但順手修了一個依賴套件（semver）的已知漏洞。
- **對你的影響**：如果你的 crewAI agent 需要在多輪對話間記住工具呼叫結果,或想在跑敏感工具前插入人工核准關卡,這版可以直接用,不需要自己接 state。

## 今日收穫

原本以為「agent 框架的更新」和「消費端工具的更新」是兩條不相干的線,但今天擺在一起看才發現它們在補同一個缺口——crewAI 讓工具呼叫結果跨輪次記住、agno 幫 Super Agent 補長時間背景任務的能力,autoclip 的 Style Cloner 則是把「記住一種風格、重複套用」這件事做到消費端;連 firecrawl 這種基礎設施,也在今天被我們自己撞到用量上限。「agent 該記住多少、該查得到多少」看起來是今天所有層級都在解的同一個問題。

## 參考資料

- [superpowers — GitHub](https://github.com/obra/superpowers)
- [diagram-design — GitHub](https://github.com/cathrynlavery/diagram-design)
- [Firecrawl — GitHub](https://github.com/firecrawl/firecrawl)
- [AutoClip — GitHub](https://github.com/zhouxiaoka/autoclip)
- [Agno v3.3.0 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.0)
- [crewAI 1.15.48 Release Notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.48)
