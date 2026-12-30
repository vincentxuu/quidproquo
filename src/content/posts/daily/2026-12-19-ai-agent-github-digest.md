---
title: "AI Agent GitHub Digest — 2026-12-19"
date: 2026-12-19
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, local-first]
lang: zh-TW
description: "今天榜上的專案都在解同一件事：怎麼把現有 agent 的能力包成可安裝的技能，或把資料留在自己機器上"
tldr: "Cinetic v3 是給 coding agent 用的動態設計技能，Claude Code 與 Codex 都有外掛；Google 的 gemini-skills 把 Gemini API 的最新用法做成技能包；anarlog 是不派機器人進會議、資料存本機 SQLite 的開源會議筆記。框架 release 今天沒有值得升級的大版本。"
series:
  name: "AI Agent GitHub Digest"
  order: 126
---

> :globe: [English version](/posts/daily/2026-12-19-ai-agent-github-digest-en)

## 今日亮點

昨天是技能包與影片剪輯，今天的榜單延續同一條線：技能不再只是幾份提示詞，而是附帶範例、工具和安裝指令的成品。另一邊，anarlog 走相反的方向，把 AI 筆記的資料留在本機，只在你選擇時才連雲端。

## Trending Repos

### Leonxlnx/cinetic ★ 3.7k

[GitHub](https://github.com/Leonxlnx/cinetic)　·　TypeScript　·　MIT

- **是什麼**：給 coding agent 用的動態設計技能。你給 agent 一份簡報，它協助寫腳本、做動畫、配音樂、檢查輸出，最後交出影片，以及能改動它的程式碼。
- **為什麼值得看**：它同時提供獨立技能（`npx skills add`）、Codex 外掛與 Claude Code 外掛，三種擇一安裝。範例也不只是成品：README 示範把 Jump 範例裡的 `ink = "Cobalt"` 改成 `"Coral"`，渲染單格確認配色，成品是可以直接改的程式碼。榜單顯示今天新增約 768 顆星。
- **Tech stack**：Remotion 工具組、Python 3.10 以上與 FFmpeg（本機渲染工具）
- **上手難度**：中——要裝 FFmpeg 與幾個 Python 影像套件，想換成自己的渲染器需讀 references。

---

### google-gemini/gemini-skills ★ 6.5k

[GitHub](https://github.com/google-gemini/gemini-skills)　·　Python　·　Apache-2.0

- **是什麼**：Google 官方維護的一組技能，內容是 Gemini API、SDK 與模型互動的最新用法。
- **為什麼值得看**：它直接回應「模型不知道自己」的問題：模型訓練完就固定了，新 SDK 與最佳實務它不會知道，所以把這些寫成技能餵給 agent。官方說明加上這組技能後，生成符合最佳實務的 API 程式碼的正確率在 Gemini 3 Flash 上達 87%、Gemini 3.1 Pro 上達 96%（這是官方自家評估，尚無獨立驗證）。技能涵蓋 API 開發、CLI、嵌入與 RAG、Live API 等。
- **Tech stack**：遵循 agentskills.io 的技能格式，內容涵蓋 Python 與 TypeScript SDK
- **上手難度**：低——技能是文字與範例，放進 agent 的技能目錄即可；但內容綁 Gemini 的模型與 API。

---

### fastrepl/anarlog ★ 10.4k

[GitHub](https://github.com/fastrepl/anarlog)　·　Rust　·　MIT

- **是什麼**：開源、local-first 的 AI 會議筆記，定位是 Granola 的開源替代品。
- **為什麼值得看**：不派機器人進通話，直接擷取裝置音訊，參與者名單裡看不到它；筆記與逐字稿存在本機 SQLite，可隨時匯出 Markdown。Apple Silicon 上可即時於本機轉錄，也可接 Ollama 或 LM Studio 讓摘要與聊天都在本機跑。但要留意：託管 AI、加密同步與分享屬於 Pro 功能，已登入的聊天若用網路搜尋，搜尋字串會送到它的託管服務，所以「完全離線」要自己設定。
- **Tech stack**：Rust（GPUI）、本機 SQLite、Whisper 等內建轉錄模型
- **上手難度**：低——macOS 15 以上 `brew install --cask anarlog`；Windows 與 Linux 目前是 beta。

## Notable Releases

今日無重要框架更新。LangGraph 1.3.5 與 langgraph-prebuilt 1.2.0 在 12 月 18 日發佈，但 1.3.5 的說明只有版本號更新，prebuilt 1.2.0 的新功能是讓 `ToolNode` 在執行工具時的設定中帶入該次工具呼叫的名稱；Claude Code v2.1.352 昨天已收錄。

## 今日收穫

之前以為「技能」只是給單一 agent 的提示詞包，今天 Cinetic 與 gemini-skills 讓我看到它在變成有版本、有範例、可跨 agent 安裝的發行單位。另一個認知差來自 anarlog：「本機優先」並不等於「完全不連網」，哪些功能會把資料送出去，要讀 README 的分界說明，而不是看口號。

## 參考資料

- [GitHub Trending（今日榜單）](https://github.com/trending?since=daily)
- [GitHub：Leonxlnx/cinetic（安裝方式、外掛與範例）](https://github.com/Leonxlnx/cinetic)
- [GitHub：google-gemini/gemini-skills（技能清單與官方評估數字）](https://github.com/google-gemini/gemini-skills)
- [GitHub：fastrepl/anarlog（本機儲存、轉錄與雲端功能界線）](https://github.com/fastrepl/anarlog)
- [GitHub Release：LangGraph 1.3.5](https://github.com/langchain-ai/langgraph/releases/tag/1.3.5)
- [GitHub Release：Claude Code v2.1.352](https://github.com/anthropics/claude-code/releases/tag/v2.1.352)
