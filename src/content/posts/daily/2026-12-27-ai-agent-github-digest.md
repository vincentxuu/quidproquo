---
title: "AI Agent GitHub Digest — 2026-12-27"
date: 2026-12-27
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, observability, code-review, generative-ui]
lang: zh-TW
description: "今天的趨勢是「不要只靠 prompt」：agent 評估平台把 trace、評估、模擬串成迴圈，阿里的 code review 工具用確定性流程框住 LLM，生成式 UI 改用串流語言取代 JSON"
tldr: "Future AGI 把 trace、評估、模擬與 gateway 做成可自架的 agent 改善迴圈；阿里的 Open Code Review 用確定性流程負責選檔與定位，LLM 只做判斷；OpenUI 用串流語言產生 UI，官方稱比 JSON 省最多 67% token。過去 48 小時 watchlist 框架沒有新的重要 release。"
series:
  name: "AI Agent GitHub Digest"
  order: 134
---

> :globe: [English version](/posts/daily/2026-12-27-ai-agent-github-digest-en)

## 今日亮點

今天上榜的三個 repo 有個共通點：都不相信「把事情全丟給模型」。Future AGI 用 trace 和評估把 agent 的失敗變成可量測的資料，Open Code Review 把「不能出錯的步驟」從 prompt 搬回一般程式，OpenUI 則讓模型輸出一種專為串流設計的語言，而不是一大包 JSON。

## Trending Repos

### future-agi/future-agi ★ 6.4k (+698)

[GitHub](https://github.com/future-agi/future-agi)　·　Python　·　Apache-2.0

- **是什麼**：開源、可自架的 agent 評估與改善平台，把 tracing、評估、模擬、資料集、gateway 與 guardrails 放在同一個專案。
- **為什麼值得看**：它的主張是把這些步驟接成迴圈：先 trace 每次執行，評估對錯，再用模擬的使用者重現失敗、找出修正並在上線前驗證，最後由 gateway 與 guardrails 保護線上流量，新的執行又回到 trace。README 也說明評估與模擬共用同一批 trace 與資料集，可以先只用一部分。注意它同時有雲端版，README 的第一個行動呼籲是雲端註冊，自架要拉約 800 MB 映像，首次資料庫 migration 通常要 10–15 分鐘。
- **Tech stack**：OpenTelemetry 為基礎的 instrumentation SDK（Python、TypeScript、Java、Go、C#）+ Docker Compose 自架
- **上手難度**：中——雲端版註冊就能用；自架需要 Docker Compose v2.24 以上、2 vCPU 與 4 GB 記憶體。

---

### alibaba/open-code-review ★ 61.8k (+437)

[GitHub](https://github.com/alibaba/open-code-review)　·　Go　·　Apache-2.0

- **是什麼**：AI code review 的命令列工具，讀 Git diff，讓一個有工具可用的 agent 逐檔審查，產出精確到行的 review 意見。
- **為什麼值得看**：README 點出用通用 agent 加 skill 做 review 的三個毛病：大改動時只看一部分檔案、意見指到錯的行、品質隨 prompt 小改動而浮動。它的解法是「確定性流程 + agent」：選檔、把相關檔案打包成各自獨立 context 的子 agent、依檔案特性匹配規則、意見定位與反思模組都由一般程式負責，agent 只做動態判斷與取用 context。這是專案自述的設計，沒有看到獨立驗證；專案以 AACR-Bench 評測，並用 Claude Sonnet 5.5 當評審模型。它也能以 skill 形式裝進 Claude Code、Codex、Cursor 等工具。
- **Tech stack**：Go CLI（npm 套件 `@alibaba-group/open-code-review`）+ Git 2.41 以上 + 可設定的 LLM 端點
- **上手難度**：低——`npm install -g` 後用 `ocr config provider` 設定模型，再跑 `ocr review`。要用自己的訂閱登入需改走 delegation mode，因為原生模式不使用 Claude Code 的訂閱登入。

---

### thesysdev/openui ★ 26.6k (+910)

[GitHub](https://github.com/thesysdev/openui)　·　TypeScript　·　MIT

- **是什麼**：生成式 UI 框架，核心是 OpenUI Lang，一種讓模型邊串流邊產生 UI 的精簡語言。
- **為什麼值得看**：做法是先定義允許模型使用的元件庫，由元件庫產生 system prompt，模型輸出 OpenUI Lang 串流，前端邊收邊渲染。這等於用元件白名單約束模型能畫什麼。官方稱它比 JSON 省最多 67% token（廠商自述數字）。除了 React、Vue、Svelte、Angular、SwiftUI 與 Jetpack Compose，也能把同樣的輸出變成 Slack、Teams、Discord、Telegram、WhatsApp 的互動訊息。
- **Tech stack**：TypeScript monorepo，核心 `@openuidev/lang-core` 與各框架 runtime；另有 LangChain／LangGraph 整合
- **上手難度**：低——`npx @openuidev/cli@latest create --name genui-chat-app` 會建出可跑的範例；要接自己的元件庫則是中等。

## Notable Releases

今日無重要框架更新。

過去 48 小時內，watchlist 的 13 個框架沒有新的 release；最近的是 Claude Code v2.1.358（12 月 24 日）與 smolagents v1.26.2（12 月 24 日，昨天已收錄）。

## 今日收穫

之前以為 agent 的可靠性主要靠更好的模型和更好的 prompt，今天三個專案都反過來：評估平台把失敗變成資料，code review 把關鍵步驟交還給一般程式，生成式 UI 則用元件白名單限制輸出。可靠性看起來越來越像是「在模型外面加約束」的工程問題。

## 參考資料

- [future-agi/future-agi README](https://github.com/future-agi/future-agi)——agent 評估與改善平台的功能與自架說明
- [alibaba/open-code-review README](https://github.com/alibaba/open-code-review)——確定性流程加 agent 的 code review 設計與用法
- [thesysdev/openui README](https://github.com/thesysdev/openui)——OpenUI Lang、套件與快速上手
- [GitHub Trending（今日）](https://github.com/trending?since=daily)——星數與今日新增星數
- [Claude Code v2.1.358 release](https://github.com/anthropics/claude-code/releases/tag/v2.1.358)——48 小時時間窗外的最近 release
- [smolagents v1.26.2 release](https://github.com/huggingface/smolagents/releases/tag/v1.26.2)——48 小時時間窗外的最近 release
