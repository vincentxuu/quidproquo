---
title: "AI Agent GitHub Digest — 2026-12-22"
date: 2026-12-22
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-identity, coding-agent]
lang: zh-TW
description: "今天榜上有同時管多個 coding agent 的 Orca、替 agent 發獨立金鑰的 AI-IAM，以及 Anthropic 放出的研究預覽語言 Rattle"
tldr: "Orca 把多個 coding agent 當成一隊 bot 來管，v1.4.317 可直接在卡片上回答 bot；AI-IAM 為 agent 與 MCP 閘道做單一受眾的授權；Anthropic 的 Rattle 是研究預覽，標明不維護、未經資安稽核。今天沒有 48 小時內的重要框架 release。"
series:
  name: "AI Agent GitHub Digest"
  order: 129
---

> :globe: [English version](/posts/daily/2026-12-22-ai-agent-github-digest-en)

## 今日亮點

今天的主線是「管 agent 的那一層」：Orca 管一隊 coding agent 的工作流，AI-IAM 管 agent 拿什麼權限，語音螢幕 agent 的仿作則一口氣冒出一整批。另外 Anthropic 放出的 Rattle 不是 agent 工具，而是一個押注「LLM 寫大部分程式碼」的驗證語言。

## Trending Repos

### stablyai/orca ★ 201.7k

[GitHub](https://github.com/stablyai/orca)　·　TypeScript　·　MIT

- **是什麼**：一個讓你用自己的訂閱（Claude Code、Codex 等）同時跑多個 bot 的 agent IDE，有桌面、手機與遠端 runtime。
- **為什麼值得看**：重點不是再做一個 coding agent，而是管理多個 agent 的「需要你」時刻。12 月 21 日的 v1.4.317 讓你在 Items 面板的卡片上直接回答 bot，並在 Checks 分頁加入 Bitbucket、Azure DevOps、Gitea 的 PR。星數是 GitHub 搜尋 API 在今天讀到的數字，我沒有查它的成長曲線。
- **Tech stack**：TypeScript（其餘我沒有逐項確認）
- **上手難度**：低——官網提供下載，沿用你已有的訂閱即可

---

### huizhi-ai/AI-IAM ★ 918

[GitHub](https://github.com/huizhi-ai/AI-IAM)　·　Java　·　MIT

- **是什麼**：為 AI agent 設計的 OAuth 2.0（authorization code + PKCE）授權中心，支援多租戶隔離。
- **為什麼值得看**：README 的核心主張是受眾隔離：給人類登入用的 token（`aud=portal`）會被 AI 與 MCP 閘道拒收，要先經 token exchange 換成範圍受限的 token。agent 是一等公民，有 `maxScopes` 上限；機器金鑰是單一受眾的 `sk_live_` 金鑰，雜湊後儲存。內建的 MCP 閘道會依範圍過濾 `tools/list` 並稽核工具呼叫。以上都是 README 的說法，我沒有實際部署驗證。
- **Tech stack**：Java + APISIX forward-auth + MCP gateway
- **上手難度**：高——要部署認證中心並接上閘道，專案建立不到一週，成熟度未知

---

### walidboulanouar/freefall ★ 38.2k

[GitHub](https://github.com/walidboulanouar/freefall)　·　Python　·　MIT

- **是什麼**：macOS 上的語音加螢幕 agent，你說一句，它找到畫面上的位置並操作。
- **為什麼值得看**：它自稱是「OpenAI Skydive」的開源替代，我沒有另外查證 Skydive 本身。這個定位已經引來一批仿作：同一週內出現的 divemakeup（Go）、localdive、open-skydive 等 repo，描述都用同樣的說法。對讀者的意義是：語音操作電腦這類體驗，開源社群在幾天內就能複製出骨架，差異會落在安全預設（例如 divemakeup 自稱預設唯讀）和模型選擇。
- **Tech stack**：Python；README 說可搭配任意模型
- **上手難度**：中——macOS 14 以上為主，Windows 與 Linux 仍是 preview；需要螢幕錄製與麥克風權限

---

### anthropics/rattle ★ 28.9k

[GitHub](https://github.com/anthropics/rattle)　·　Rust　·　Apache-2.0

- **是什麼**：一個類 Rust、帶依賴型別的語言，目標是從原始碼一路驗證到 x86 執行檔的位元組。
- **為什麼值得看**：README 的動機是「當 LLM 寫大部分程式碼時，形式驗證是關鍵技術」，並希望更聰明的模型協助把證明機械化。函式用 `requires` / `ensures` 寫合約，編譯器把合約轉成證明義務。但要看清楚定位：README 開頭就寫「研究預覽、不維護、不接受貢獻」，且「未經資安稽核，不該用來部署或驗證不受信任的程式碼」。
- **Tech stack**：Rust 編譯器 + AnTT（證明助手）+ x86 的 Lean／AnTT 形式模型
- **上手難度**：高——這是研究專案，適合讀設計，不適合放進產線

## Notable Releases

今日無重要框架更新。我查了 LangGraph、Mastra、Claude Code、CrewAI、browser-use 的 release feed，最近一筆都在 48 小時以前（LangGraph 1.3.5 與 Claude Code v2.1.353 已在前兩天的日報寫過）。

## 今日收穫

之前以為 agent 生態的熱點都在「讓 agent 更能做事」，今天的榜單顯示重心在往外一層移：誰管一隊 agent、agent 該拿多大權限、產出的程式碼怎麼證明正確。Orca、AI-IAM、Rattle 解的都是 agent 能力之外的問題。

## 參考資料

- [GitHub：stablyai/orca（README 與定位）](https://github.com/stablyai/orca)
- [GitHub Release：Orca v1.4.317](https://github.com/stablyai/orca/releases)
- [GitHub：huizhi-ai/AI-IAM（受眾隔離、token exchange、MCP 閘道）](https://github.com/huizhi-ai/AI-IAM)
- [GitHub：walidboulanouar/freefall（語音螢幕 agent）](https://github.com/walidboulanouar/freefall)
- [GitHub：anthropics/rattle（研究預覽與威脅模型）](https://github.com/anthropics/rattle)
- [GitHub Release feed：LangGraph](https://github.com/langchain-ai/langgraph/releases)
- [GitHub Release feed：Claude Code](https://github.com/anthropics/claude-code/releases)
- [GitHub Trending（2026-12-21 擷取）](https://github.com/trending?since=daily)
