---
title: "AI Agent GitHub Digest — 2026-12-15"
date: 2026-12-15
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, local-inference]
lang: zh-TW
description: "今天的榜單分成三條線：讓 agent 畫圖解釋架構的 skill、讓大模型塞進一般電腦的推理引擎、把 agent 接進聊天軟體的平台，框架端 Agno v3.3.4 讓 MCP 工具能暫停等人點連結"
tldr: "Archify 把 agent 的架構說明變成可互動的 HTML 圖，Magnitude 把模型分散到 GPU、RAM 與 SSD 讓一般電腦跑大模型，LangBot 把 agent 接進 Slack、LINE、飛書等聊天軟體。框架端 Agno v3.3.4 讓 MCP 工具要求開連結時，agent 的執行會暫停等人確認。"
series:
  name: "AI Agent GitHub Digest"
  order: 122
---

> :globe: [English version](/posts/daily/2026-12-15-ai-agent-github-digest-en)

## 今日亮點

這幾天榜上的主題是「管得住」，今天往兩個方向延伸：一邊是讓人看得懂 agent 在做什麼（Archify 的圖解），一邊是讓大模型真的跑在自己手上的機器（Magnitude）。聊天軟體整合平台 LangBot 則提醒我們，agent 的入口不一定是 IDE。

## Trending Repos

### tt-a1i/archify ★ 110,133（本週 +5,253）

[GitHub](https://github.com/tt-a1i/archify)　·　JavaScript　·　Apache-2.0

- **是什麼**：一個 agent skill，把想法、計畫或程式碼庫轉成可互動的 HTML 圖，內建 10 種圖型，另有一頁式說明、架構診斷與 PR 導覽。
- **為什麼值得看**：讓 agent 解釋架構時，預設輸出常是 Mermaid 或一大段文字。Archify 讓 agent 產出結構化 JSON，再由本機腳本渲染成單檔 HTML。第三方週報實測在範例專案上約 0.8 秒產出 920KB 的 HTML。限制也要知道：圖的品質取決於 agent 寫出的 JSON，複雜系統的關係仍需要人檢查。
- **Tech stack**：Agent Skills、Node.js 渲染腳本；支援 Claude Code、Codex、Cursor、OpenCode、GitHub Copilot
- **上手難度**：低——裝進現有 agent 後，先拿一個既有模組試畫。

---

### magnitudedev/magnitude ★ 19,442（本週 +8,800）

[GitHub](https://github.com/magnitudedev/magnitude)　·　Rust　·　Apache-2.0

- **是什麼**：開源推理引擎，把模型分層放在 GPU VRAM、系統 RAM 與 NVMe SSD，讓記憶體不夠的一般電腦也能跑大型開源模型。
- **為什麼值得看**：它針對現在常見的稀疏 MoE 模型：每個 token 只啟用約 5% 的 expert，所以引擎預測接下來要用哪些 expert，先從 SSD 預取到 RAM 再到 VRAM。支援 Apple Silicon、NVIDIA、AMD、Intel，甚至純 CPU，下載模型前會先分析你的機器並推薦合適的模型。速度要看 SSD，README 沒有給單一數字，實際表現要自己測。
- **Tech stack**：Rust；桌面 app、無頭 CLI 與 Docker 三種安裝方式
- **上手難度**：中——桌面版一鍵安裝，伺服器用 `curl` 腳本裝 CLI；README 提醒桌面版 0.3.21 與 0.3.22 無法 app 內更新，需重新下載安裝檔。

---

### langbot-app/LangBot ★ 24,706（本週 +4,981）

[GitHub](https://github.com/langbot-app/LangBot)　·　Python　·　Apache-2.0

- **是什麼**：把 agent 接進聊天軟體的平台，支援 Slack、Discord、Telegram、LINE、飛書、釘釘、企業微信等，並可串接多家模型與 Dify、n8n、Langflow 等工作流工具。
- **為什麼值得看**：多數 agent 專案預設使用者坐在終端機前，LangBot 反過來讓 agent 住在團隊已經在用的聊天群組，用在社群問答、內部文件搜尋或客服。對台灣團隊來說，LINE 與 Slack 都在支援清單內。
- **Tech stack**：Python、Docker Compose、外掛系統；也提供 macOS／Windows 桌面版（beta）與雲端版
- **上手難度**：中——Docker Compose 一行啟動，但要 24 小時上線得自己部署到伺服器，桌面版只在電腦開著時運作。

## Notable Releases

### Agno v3.3.4

[Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.4)

- **重要變更**：`MCPTools(pause_on_elicitation=True)` 讓 agent 的執行在 MCP 工具要求使用者開連結（例如登入或付款頁）時暫停，用 `confirm()` 或 `reject()` 回覆；Company Findings 讓 routine 與 agent 能在 Goal 上回報發現；Slack bot 可直接回覆原生圖表與表格。
- **Breaking Changes**：release notes 沒有列出。Slack 的 generated views 預設開啟，不想要要設 `Slack(..., generated_views=False)`。
- **對你的影響**：用 Agno 接 Slack 的人升級後 bot 回覆的樣子會變，先決定要不要關掉；有用 MCP 工具的人可以評估開啟暫停功能，把需要人點連結的步驟擋在人工確認之後。

---

Pydantic AI v2.81.0 與 CrewAI 1.15.52 先前已收錄，今天沒有其他在 48 小時內發布的主要版本。

## 今日收穫

之前以為 agent 工具競爭的是「誰能自己做更多」，今天三個 repo 加一個 release 的共同點卻是把人放回流程：圖解讓人看懂 agent 的產出，Agno 讓需要人點連結的步驟先暫停。能力不再是瓶頸，讓人跟得上才是。

## 參考資料

- [GitHub Trending（今日榜單）](https://github.com/trending?since=daily)
- [GitHub：tt-a1i/archify（功能、授權）](https://github.com/tt-a1i/archify)
- [GitHub：magnitudedev/magnitude（分層載入 expert 的方式、硬體需求）](https://github.com/magnitudedev/magnitude)
- [GitHub：langbot-app/LangBot（支援平台與快速開始）](https://github.com/langbot-app/LangBot)
- [HIMIAO GitHub Weekly Vol.10（本週星數與實測紀錄）](https://himiao.ai/en/news/2026-12-14-github-weekly-10)
- [GitHub Release：Agno v3.3.4](https://github.com/agno-agi/agno/releases/tag/v3.3.4)
