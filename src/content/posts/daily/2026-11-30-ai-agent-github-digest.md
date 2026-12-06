---
title: "AI Agent GitHub Digest — 2026-11-30"
date: 2026-11-30
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp-server, agent-security, sandbox]
lang: zh-TW
description: "AG2 1.4.0 把 OpenAI 預設切到 Responses API 並補兩個資安洞，agent 工具鏈同時開始把「收尾」做成預設功能——從 microVM 桌面沙盒到幫資安發現寫可執行的 exploit test"
tldr: "AG2 1.4.0 把 OpenAIConfig 預設改用 Responses API、同時修補兩個資安問題；agent-desktop-fleet 用 microVM 批量生出電腦操控沙盒，cybedefend 則要求每個資安發現都寫成可執行的 exploit test 才算數。"
series:
  name: "AI Agent GitHub Digest"
  order: 107
---

> :globe: [English version](/posts/daily/2026-11-30-ai-agent-github-digest-en)

## 今日亮點

框架這邊的主線是「收斂到正式介面」——AG2 1.4.0 把 `OpenAIConfig` 預設切到 OpenAI 的 Responses API,順手堵了兩個資安問題;repo 那邊則是 agent 工具鏈開始把「收尾」和「自證」做成預設功能,不再只是交出一個看起來能跑的結果：agent-desktop-fleet 用 microVM 批量生出電腦操控沙盒,100x-engineer-skill 幫 coding agent 做形式驗證,cybedefend 要求每個資安發現都先寫成可執行的 exploit test 才算數。

## Trending Repos

### CodeGeek04/agent-desktop-fleet ★203（11/27 上線）

[GitHub](https://github.com/CodeGeek04/agent-desktop-fleet)　·　Go　·　Apache-2.0

- **是什麼**：命令列工具 `adf`,一次生出多個輕量、互相隔離的 Linux 桌面（Xvfb + openbox + Firefox）,讓任何支援 MCP 的 agent 透過 MCP tools 操控滑鼠鍵盤、截圖,另外有一個能即時看到所有桌面畫面的 console。
- **為什麼值得看**：多數電腦操控 agent 的示範只開一個桌面;這個專案把重點放在「量」——每個桌面是同一個 microVM 模板的複本,開機約一秒且共用模板記憶體直到真正被改動,等於可以同時開幾十個桌面讓多個 agent 平行作業。它刻意只做基礎設施（桌面生命週期、操控工具、console）,agent 本身要自己接上。
- **Tech Stack**：Go CLI + smolvm microVM + MCP tools。
- **上手難度**：中——支援 Apple Silicon Mac 與 Linux（需 KVM）,裝好後跑 `adf doctor` 確認硬體虛擬化支援即可開始。

---

### DeadInternetStudios/100x-engineer-skill ★2,223（11/23 上線）

[GitHub](https://github.com/DeadInternetStudios/100x-engineer-skill)　·　JavaScript　·　MIT

- **是什麼**：給 Claude Code、Cursor、Codex、Pi 用的開源 skill,把一個任務拆成小區塊,要求每個區塊先寫下「狀態／轉換／前置條件／後置條件／不變量／活性」六個問題的答案,再用這些答案建一個小模型逐一檢查每個可能狀態是否都成立,不成立就印出最短的重現步驟。
- **為什麼值得看**：多數「讓 agent 自己說做完了」的做法是跑幾個手寫測試或讓第二個模型看一眼;這個專案把形式驗證整個流程變成預設動作而不是選用功能。作者公開的數據是 30 天內用掉 136B tokens、出了超過 1,000 個 PR,rollback 率低於 2%——是少見把形式方法包裝成 agent 日常工作流的案例。
- **Tech Stack**：Node.js ≥22 的 skill 執行環境,動態產生小型狀態模型做窮舉檢查,相容 Claude Code／Cursor／Codex／Pi 的 skill 機制。
- **上手難度**：中——裝完跑 `/100x-setup`,但要先搞懂「六個問題」怎麼填才會讓驗證真的有效,不是裝了就自動變嚴謹。

---

### CybeDefend/cybedefend ★165（11/23 上線）

[GitHub](https://github.com/CybeDefend/cybedefend)　·　TypeScript　·　AGPL-3.0

- **是什麼**：在 coding agent 裡打一個指令 `/cybedefend`,先跑開源掃描器加上自家 AI 掃描器找資安漏洞,再讓 agent 對照你的程式碼逐一判斷,最後回答「SHIP」或「NOT YET」並列出要修的項目。
- **為什麼值得看**：多數 AI 資安掃描工具只給一份「可能有洞」的清單;這個專案多一步——AI 掃描器會把每個發現寫成你專案測試框架裡的一個可執行 exploit test,讓「有沒有漏洞」變成一個事實（測試過不過）而不是模型的猜測。背後還有可自架的 dashboard、政策引擎和 MCP server 可以串進既有流程。
- **Tech Stack**：TypeScript + 既有開源掃描器 pipeline + 自家 AI 掃描器 + MCP server,整套可自架（self-hosted）。
- **上手難度**：中——純指令層的 `/cybedefend` 體驗取決於你的 coding agent 是否支援外部指令掛載,要用 dashboard 和政策引擎則得自架整套 AppSec platform。

---

### meka-im/google-trends-for-agent ★57（11/25 上線）

[GitHub](https://github.com/meka-im/google-trends-for-agent)　·　TypeScript　·　MIT

- **是什麼**：給 AI agent 用的開源 Google 搜尋趨勢工具,CLI 叫 `gtfa`,也提供本機 MCP server `gtfa-mcp`,用 59 個 Google Ads 校正基準反推出每日搜尋量數字,不是 Google Trends 網頁版那種 0–100 的相對指數。
- **為什麼值得看**：`pytrends` 這類現有工具多半是爬網頁版、拿到的是「相對熱度」而非真實搜尋量;這個專案換一種做法,用已知廣告基準校正出接近絕對值的每日搜尋量,對需要拿數字做決策（而非只看趨勢方向）的 agent 比較有用,也支援接 Apify 的雲端 egress 繞開地區限制。
- **Tech Stack**：TypeScript + Node.js ≥20,透過 Apify Actor 做可選的雲端出口（residential proxy）。
- **上手難度**：低——`npm install -g` 裝完就有 CLI 和 MCP server 兩種介面,走本機 egress 不需要任何 API key。

## Notable Releases

### AG2 1.4.0

[Release Notes](https://github.com/ag2ai/ag2/releases/tag/v1.4.0)

- **重要變更**：`OpenAIConfig` 預設改用 OpenAI 的 Responses API（原本的 Chat Completions 要手動換成 `OpenAICompletionsConfig`）,新預設還會打開 `store=True` 回應儲存;Anthropic 整合要求 `anthropic>=2,<3` 並拿掉 `temperature`／`top_p`／`top_k` 參數;Gemini 整合要求 `google-genai>=3.2` 並預設改走 `v1` Developer API;原本的任務委派 API `Agent(assembly=...)`、`Agent(knowledge=...)`、`Agent(tasks=...)` 全面換成 assembler middleware、`KnowledgePlugin` 和 `Agent.as_tool()` 的寫法。
- **Breaking Changes**：有,而且數量不少——上面列的每一項都是 breaking change,官方額外附了一份 1.4 migration guide 給前後對照範例。
- **對你的影響**：還在用 `OpenAIConfig`、`Agent(assembly=...)` 或 Anthropic／Gemini 舊版 SDK 的人升級前要先讀 migration guide,否則呼叫會直接失敗;這版同時修了 ACP 終端機權限（之前宣稱關閉卻沒真的擋遠端 agent 的終端請求）和 Windows 路徑檢查裡的 NUL 字元注入兩個資安問題,就算不急著換 API 也建議升級拿修補。

## 今日收穫

之前以為「資安掃描 agent」最大的進步空間是找到更多漏洞;看完 cybedefend 才發現真正的分界線在「怎麼證明找到的是真漏洞」——把每個發現寫成可執行的 exploit test,等於把一道判斷題換成是非題。這跟 100x-engineer-skill 用形式驗證取代「跑幾個測試就算過」,其實是同一種「不相信 agent 自己說完成了」的設計哲學,只是一個用在資安、一個用在功能正確性。

## 參考資料

- [CodeGeek04/agent-desktop-fleet](https://github.com/CodeGeek04/agent-desktop-fleet)
- [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill)
- [CybeDefend/cybedefend](https://github.com/CybeDefend/cybedefend)
- [meka-im/google-trends-for-agent](https://github.com/meka-im/google-trends-for-agent)
- [AG2 1.4.0 Release Notes](https://github.com/ag2ai/ag2/releases/tag/v1.4.0)
