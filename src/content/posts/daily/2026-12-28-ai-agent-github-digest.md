---
title: "AI Agent GitHub Digest — 2026-12-28"
date: 2026-12-28
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, document-parsing, mobile-agent, agent-skills]
lang: zh-TW
description: "今天三個 repo 都在替 agent 補「感官」：讀社群平台、讀複雜文件、操作真實手機，而且都用 agent skill 或 CLI 的形式交付"
tldr: "Agent-Reach 用一個 CLI 讓 agent 讀 Bilibili、GitHub、YouTube 等平台；MinerU 4.x 把 PDF 與 Office 文件轉成 LLM 可用的 Markdown/JSON；Lusor 讓 agent 操作真實 iPhone 與 Android。三者都提供 agent skill 或 CLI 入口。"
series:
  name: "AI Agent GitHub Digest"
  order: 135
---

> :globe: [English version](/posts/daily/2026-12-28-ai-agent-github-digest-en)

## 今日亮點

今天上榜的三個 repo 都在替 agent 補感官：Agent-Reach 讓它讀各大平台的內容，MinerU 讓它讀得懂複雜文件，Lusor 讓它碰得到真實手機。三者的交付形式也很像，都是 CLI 加 agent skill，而不是要你寫整合程式。

## Trending Repos

### Panniantong/Agent-Reach ★ 126.4k (+1,925)

[GitHub](https://github.com/Panniantong/Agent-Reach)　·　Python　·　MIT

- **是什麼**：一個 CLI，讓 AI agent 能讀取並搜尋 Bilibili、V2EX、GitHub、YouTube 等平台，另有小紅書、LinkedIn、Reddit 等選用平台。
- **為什麼值得看**：它不是又一個 MCP server，而是把「怎麼抓各平台」包成本機指令，由 Claude Code、Codex、Cursor 等 agent 直接呼叫。README 說明它是唯讀，登入狀態只存在本機。要注意兩件事：Twitter、Facebook、Instagram 在 README 標為實驗性；PyPI 上同名的套件與它無關，官方要求從 GitHub release 安裝。另有付費的雲端版（遠端 MCP）。
- **Tech stack**：Python 3.10+、`uv`，底層借用 yt-dlp、Jina Reader、Exa 等
- **上手難度**：低——把安裝文件連結丟給 agent 就能裝；YouTube 語音轉文字與小宇宙逐字稿需要 Groq 或 OpenAI key。

---

### opendatalab/MinerU ★ 87k (+962)

[GitHub](https://github.com/opendatalab/MinerU)　·　Python　·　MinerU Open Source License（以 Apache 2.0 為基礎，另有附加條件）

- **是什麼**：把 PDF、圖片與 Office 檔轉成 Markdown 或結構化 JSON 的文件解析器，README 明確以 agent 工作流為目標。
- **為什麼值得看**：4.x 分成 flash、basic、standard、advanced 四個解析層級，可以按速度與精度取捨，基本套件用 ONNX Runtime 與 llama.cpp 在 CPU 上就能跑。它也提供 agent skill 與 `mineru parse`、`mineru read`、`mineru search` 指令，並能附上頁面或區塊位置作為引用。README 宣稱 standard 層級在 OmniDocBench 1.6 得 95.71 分，這是維護者自己的數字，我沒有獨立驗證。授權不是純 Apache 2.0，商用前要讀 LICENSE.md 的附加條件。
- **Tech stack**：ONNX Runtime、llama.cpp、PaddleOCR、pypdfium2；高吞吐 NVIDIA 部署可用 vLLM
- **上手難度**：低——`uv pip install -U "mineru>=4.0,<5"` 後用 `mineru-kit parse` 即可；模型首次使用才下載。

---

### lusor-ai/lusor ★ 1.6k (+238)

[GitHub](https://github.com/lusor-ai/lusor)　·　TypeScript / Python / Rust　·　MIT（Android 引擎與 app 為 AGPL-3.0-only，iOS WDA 為 BSD-3-Clause）

- **是什麼**：讓 agent 操作真實 iPhone 與 Android app 的工具組，包含 CLI、TypeScript 與 Python SDK。
- **為什麼值得看**：多數 computer-use 專案停在桌面與瀏覽器，這個把對象換成手機。本機模式不需要帳號，自備模型金鑰與手機即可，Android 走 adb，iPhone 需要 Mac 與 Xcode。雲端手機、託管 API 與 MCP server 不在這個 repo，需要付費帳號。README 提到的 AndroidWorld 116/116 是正式版本的成績，開源 CLI 與本機 runner 尚未跑過這個基準。
- **Tech stack**：Node 22.19+ 或 Bun、adb、WebDriverAgent；agent runtime 建立在 Pi coding agent 上，預設模型是 DeepSeek，也支援 Anthropic 模型
- **上手難度**：中——Android 用 `npx lusor-ai devices` 就能開始，iPhone 要先配好 Xcode 與 WebDriverAgent。

## Notable Releases

今日無重要框架更新。我讀了 LangGraph（1.3.6，12 月 22 日，patch）、Claude Code（v2.1.358，12 月 24 日）與 Mastra（`@mastra/core` 1.91.0，12 月 18 日）的 release 頁面，都在 48 小時外。其他 watchlist 框架這次沒有逐一檢查：`gh api` 因 session 的 repo 範圍限制回 403，改用網頁讀取，只涵蓋這三個。

## 今日收穫

之前以為 agent 能力的擴充主要靠 MCP server，今天三個專案的入口都是 CLI 加 agent skill。對 agent 來說，「一行指令」似乎比「一個協定」更容易被採用，MCP 反而退到雲端託管版才出現。

## 參考資料

- [Panniantong/Agent-Reach README](https://github.com/Panniantong/Agent-Reach)——支援平台、安裝方式與雲端版說明
- [opendatalab/MinerU README](https://github.com/opendatalab/MinerU)——解析層級、安裝與授權
- [lusor-ai/lusor README](https://github.com/lusor-ai/lusor)——本機與雲端的差異、授權與 SDK
- [GitHub Trending（今日）](https://github.com/trending?since=daily)——星數與今日新增星數
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)——1.3.6 發布日期
- [Claude Code releases](https://github.com/anthropics/claude-code/releases)——v2.1.358 發布日期
- [Mastra releases](https://github.com/mastra-ai/mastra/releases)——`@mastra/core` 1.91.0 發布日期
