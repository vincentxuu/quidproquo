---
title: "AI Agent GitHub Digest — 2026-12-29"
date: 2026-12-29
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, security, reverse-engineering]
lang: zh-TW
description: "今天的 trending 有三個 repo 把整套流程包成 agent skill，另一個把紅隊攻擊鏈搬進 Docker 沙箱；Pydantic AI 2.85.0 則補了 sub-agent 與 MCP skills 的細節"
tldr: "Agent Sprite Forge 用 agent skill 讓 Claude Code、Codex 與 Grok 分工做 2D 遊戲美術；reverse-api-engineer 把網站流量轉成 API client；Horizon 是可自訂評分規則的 AI 新聞雷達；Decepticon 是 Docker 內的紅隊 agent。Pydantic AI 2.85.0 為當日 minor release。"
series:
  name: "AI Agent GitHub Digest"
  order: 136
---

> :globe: [English version](/posts/daily/2026-12-29-ai-agent-github-digest-en)

## 今日亮點

今天 trending 上的專案很少是「又一個 agent 框架」，多半是把一整段工作流程包成 skill 或 CLI，交給你已經在用的 coding agent 去跑。Agent Sprite Forge 讓幾個 agent 分工畫遊戲美術，reverse-api-engineer 讓 agent 從網頁流量寫出 API client。另一個值得注意的訊號是 Decepticon：紅隊 agent 直接把整套工具鏈放進 Docker 沙箱。

## Trending Repos

### 0x0funky/agent-sprite-forge ★ 10.5k (+1,490)

[GitHub](https://github.com/0x0funky/agent-sprite-forge)　·　Python　·　MIT

- **是什麼**：一組 agent skill，把一句需求變成 2D 遊戲美術：角色、動作、地圖，最新版甚至能做出瀏覽器裡可玩的小遊戲。
- **為什麼值得看**：它直接面對「Claude Code 會指揮但不會畫圖」這件事。README 說 Claude Code 不能自己出圖，要搭配 Codex 或 Grok；Codex、Grok、Antigravity 則各自單獨就能完成。作者另外給了同一個踢擊動作在不同組合下的耗時（例如只用 Codex 約 13 分鐘、三者合作約 65 分鐘），並註明每組只跑過一次，不是排名。README 也提醒：手和臉要自己檢查，可玩頁面只在一台 Windows 電腦的 Chrome 與 Edge 試過。
- **Tech stack**：Python（numpy、Pillow、scipy），以 Claude Code plugin 或 skill 形式安裝，出圖靠已登入的 Codex、Grok 或 Antigravity CLI
- **上手難度**：中——不需要 API key，但要先登入至少一種能畫圖的 CLI；生成內容的授權要看各模型供應商的條款。

---

### kalil0321/reverse-api-engineer ★ 14.6k (+845)

[GitHub](https://github.com/kalil0321/reverse-api-engineer)　·　Python　·　MIT

- **是什麼**：簡稱 rae。你說想從哪個沒有 API 的網站拿什麼資料，它讀頁面背後的請求，產生用你指定語言寫的 client，並驗證能不能跑。
- **為什麼值得看**：多數網頁自動化是讓 agent 一直點畫面，這個是反過來，從流量找到實際的請求再生成程式。它在本機執行，搭配 Claude Code、Codex、Cursor、OpenCode 等。README 說預設會對模型隱藏已辨識出的憑證，也有 `purge` 指令清掉存下來的錄製與對話。這類工具要不要用，得先看目標網站的服務條款，專案本身不替你判斷。
- **Tech stack**：Python、`uv`；agent 模式透過外部 MCP server（chrome-devtools-mcp 等）抓流量，Playwright 是選配
- **上手難度**：低——`uv tool install reverse-api-engineer` 後直接執行；是否合用取決於網站有沒有反爬機制。

---

### Thysrael/Horizon ★ 22.4k (+1,851)

[GitHub](https://github.com/Thysrael/Horizon)　·　Python　·　MIT

- **是什麼**：個人 AI 新聞雷達，從 RSS、Hacker News、Reddit、GitHub 等來源收集內容，評分、去重後產生中英雙語簡報。
- **為什麼值得看**：重點是「Processing Profiles」：每種內容（科技新聞、工程部落格、財經、科學）有自己的 0 到 10 評分標準與輸出格式，只要改 Markdown 就能自訂，不用動 Python。v2.1.0 新增 Bluesky、GitHub Trending 與企業微信推送。它的簡報可以發到 GitHub Pages、Email、微信或 webhook。
- **Tech stack**：Python 3.11.5+、`uv`、trafilatura 擷取全文；Docker 可選，也提供給 Claude Code、Codex 等使用的 skill
- **上手難度**：中——`uv run horizon-wizard` 能引導產生設定，但要自備 LLM 金鑰；X 來源需要 Apify 或 Playwright。

---

### BitterSecurity/Decepticon ★ 27.6k (+1,547)

[GitHub](https://github.com/BitterSecurity/Decepticon)　·　Python　·　Apache-2.0

- **是什麼**：開源的自主紅隊 agent，附終端機 CLI，指令都在 Kali Linux 沙箱裡執行。
- **為什麼值得看**：它把管理平面（LiteLLM、PostgreSQL、LangGraph）與攻擊用的沙箱網路分開，BloodHound、Sliver C2 等專用工具只在需要時才啟動。支援 Anthropic、OpenAI、Gemini、DeepSeek、Ollama 等模型。README 的 roadmap 寫明目前能安裝的仍是 Python CLI 加 Docker Compose，Rust 版與桌面版都還沒釋出。README 明確要求只能用在取得書面授權的系統；這是攻擊性工具，請把它當作防守方理解對手能力的材料，而不是直接上線測試的工具。
- **Tech stack**：Deep Agents、LangGraph、Docker Compose、Kali 沙箱、Playwright
- **上手難度**：高——需要 Docker Compose v2、模型金鑰，更重要的是合法的測試範圍與授權。

## Notable Releases

### Pydantic AI v2.85.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0)

- **重要變更**：新增 `RunContext.run_error`，讓 `on_deactivate` 知道這次 run 怎麼結束；`MCP(include_skills=True)` 可把 MCP server 提供的 skills 當成延遲載入的能力；新增 `LogfireHistorySource`，讓 `ConversationSearch` 能搜尋 agent 過去在 Logfire 的 traces。
- **Breaking Changes**：我讀到的 release notes 沒有標示 breaking change。其中一條提醒：`for_run` 讀取或修改 `CapabilityState` 現在會警告，下一個主版本會變成錯誤。
- **對你的影響**：如果你的 capability 在 `for_run` 裡動了 `CapabilityState`，現在就要改，不然下個主版本會壞。

## 今日收穫

之前以為「agent 能做什麼」主要看模型和框架，今天的 trending 讓我改看分工：Agent Sprite Forge 明講哪個 agent 負責指揮、哪個負責畫，Decepticon 把管理與執行拆成兩個網路。價值越來越多出在誰做哪一段、邊界怎麼畫，而不是單一 agent 有多強。

## 參考資料

- [GitHub Trending（今日）](https://github.com/trending?since=daily)——今日新增星數
- [0x0funky/agent-sprite-forge README](https://github.com/0x0funky/agent-sprite-forge)——支援的 AI、耗時比較、授權與限制
- [kalil0321/reverse-api-engineer README](https://github.com/kalil0321/reverse-api-engineer)——安裝方式、憑證處理與 purge
- [Thysrael/Horizon README](https://github.com/Thysrael/Horizon)——profiles、來源與 v2.1.0 更新
- [BitterSecurity/Decepticon README](https://github.com/BitterSecurity/Decepticon)——沙箱架構、roadmap、授權與使用聲明
- [Pydantic AI v2.85.0 release](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0)——本次更新內容
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)——1.3.6 發布日期（12 月 22 日，48 小時外）
