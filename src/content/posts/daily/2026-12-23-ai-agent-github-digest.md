---
title: "AI Agent GitHub Digest — 2026-12-23"
date: 2026-12-23
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, computer-use, coding-agent, agent-security]
lang: zh-TW
description: "今天榜上是 NVIDIA 的 computer-use 研究工具 NOCA、AI 資安掃描器 OpenHack，以及多 agent 並行的 Rust 編碼 harness jcode；Claude Code 也跟著 Opus 5.6 與 Sonnet 5.6 更新"
tldr: "NVIDIA 開源 NOCA，把 computer-use agent 放進沙箱裡跑並留下可檢查的紀錄；OpenHack 用 AI 掃原始碼與滲透測試，一天漲約 1,088 顆星，但授權已改為 AGPL；Claude Code v2.1.354 加入 Opus 5.6 與 Sonnet 5.6，並改了多項預設模型行為。"
series:
  name: "AI Agent GitHub Digest"
  order: 130
---

> :globe: [English version](/posts/daily/2026-12-23-ai-agent-github-digest-en)

## 今日亮點

今天的主線是「把 agent 關進可檢查的環境」：NOCA 讓 computer-use agent 在隔離機器上跑並留下紀錄，OpenHack 讓 AI 去挖漏洞，jcode 則讓多個編碼 agent 在同一個 repo 裡互相通知。另一邊，Claude Code 隨 Opus 5.6 與 Sonnet 5.6 上線，改了不少預設值。

## Trending Repos

### NVIDIA/NOCA

[GitHub](https://github.com/NVIDIA/NOCA)　·　Python（agent 部分）　·　Apache-2.0

- **是什麼**：NVIDIA 的開源 computer-use agent 與 CLI，在隔離的目標機器上操作桌面、瀏覽器與終端機。
- **為什麼值得看**：README 把它定位成研究「安全的 computer use」的工具，不是成品。agent 跑在 NVIDIA OpenShell 沙箱裡，目標機器與沙箱分開，並可檢視工具核准、錄下的動作與結果。README 列出的成績（用 Claude Opus 5.5）：OSWorld 1.0 完全成功 88.1%（含部分給分 90.8%）、WebArena-Verified 76.4%。同一份表裡 OSWorld 2.1 完全成功只有 44.4%，差距值得留意。這些都是 README 自己的數字，我沒有重跑。
- **Tech stack**：Python agent、NVIDIA OpenShell 沙箱
- **上手難度**：中——要準備目標機器（VM）與沙箱，官方有 quickstart

---

### openhackai/OpenHack ★ 4,779 (+1,088)

[GitHub](https://github.com/openhackai/OpenHack)　·　TypeScript　·　AGPL-3.0-only

- **是什麼**：本機執行的 AI 資安掃描器，能審原始碼，也能對你有授權的執行中網站做滲透測試。
- **為什麼值得看**：它的做法是讓候選漏洞被另一個流程挑戰、再判斷證據；滲透測試則由另一個 agent 重現並寫出 PoC。README 也講得很清楚：原始碼掃描的結果是「AI 審查」，不是已證實的執行期漏洞，且需要把原始碼片段送到你選的 AI 供應商。授權也要注意：目前版本是 AGPL-3.0-only，v2.0.0 以前的 MIT 版本維持原條款，公司內部導入前要先讀授權。
- **Tech stack**：TypeScript；Docker 沙箱做滲透測試；可接 API key，或 Codex／Claude Code 訂閱
- **上手難度**：低——`curl` 安裝腳本，無需帳號（README 說的）

---

### 1jehuang/jcode

[GitHub](https://github.com/1jehuang/jcode)　·　Rust　·　授權我沒有查到

- **是什麼**：用 Rust 寫的編碼 agent harness，主打多個 agent 共用一個背景程序並行工作。
- **為什麼值得看**：「Swarm」功能是重點：同一個 repo 裡的多個 agent 由 server 統一管理，agent A 改了 agent B 讀過的檔案時，server 會通知 B，B 可以選擇檢查 diff。agent 也能自己生出子 agent，主 agent 變成協調者。另有「self-dev」模式，讓它修改並重載自己的程式碼。支援 Claude OAuth 與 OpenAI Codex OAuth 等多家供應商。我沒有實測，效能宣稱只是 README 的說法。
- **Tech stack**：Rust
- **上手難度**：低——macOS／Linux 一行安裝腳本

## Notable Releases

### Claude Code v2.1.354

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)

- **重要變更**：加入 Claude Opus 5.6（`claude-opus-5-6`）與 Sonnet 5.6（`claude-sonnet-5-6`），皆為 1M context，release notes 標示價格分別是 $4/$20 與 $2/$10 每百萬 token；新增 `sandbox.filesystem.ask`，讓沙箱指令碰到未允許路徑時先問你；新增把本機檔案送給 connector、以及儲存 connector 提供檔案的功能（Team／Enterprise 要由 owner 開啟）。
- **Breaking Changes**：沒有標示 breaking，但預設行為變動多：舊的 Opus 5.5／Sonnet 5.5 選擇會移到 5.6、effort 在 5.6 上重設為 medium、預設 Opus 需要資料保留（除非組織已確認零資料保留）；Enterprise 預設關閉 5.6，需 admin 開啟。
- **對你的影響**：如果你在 Bedrock、Vertex 或 Foundry 上跑，先確認 5.6 有配額，沒有的話請求會失敗或卡住，要用 `ANTHROPIC_DEFAULT_OPUS_MODEL`、`ANTHROPIC_DEFAULT_SONNET_MODEL` 固定模型；想留在 5.5 可用 `/model claude-opus-5-5`。

---

其他框架（LangGraph 1.3.5、Mastra、CrewAI 1.15.54、Pydantic AI v2.83.0）的最近一筆 release 都在 48 小時以前，今天不列。

## 今日收穫

之前以為 computer-use agent 的競爭點是誰的分數高，NOCA 的 README 同時放出 88.1% 與 44.4% 兩個數字，提醒我同一個 agent 在不同版本的 benchmark 上差很多；真正的賣點反而是沙箱與可稽核的紀錄。

## 參考資料

- [GitHub：NVIDIA/NOCA（README、benchmark 與授權）](https://github.com/NVIDIA/NOCA)
- [GitHub：openhackai/OpenHack（掃描流程、資料處理與授權）](https://github.com/openhackai/OpenHack)
- [GitHub：1jehuang/jcode（Swarm 與供應商）](https://github.com/1jehuang/jcode)
- [GitHub Release：Claude Code v2.1.354](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)
- [GitHub Release feed：LangGraph](https://github.com/langchain-ai/langgraph/releases)
- [GitHub Release feed：CrewAI](https://github.com/crewAIInc/crewAI/releases)
- [GitHub Release feed：Pydantic AI](https://github.com/pydantic/pydantic-ai/releases)
- [GitHub Trending（2026-12-22 擷取）](https://github.com/trending?since=daily)
