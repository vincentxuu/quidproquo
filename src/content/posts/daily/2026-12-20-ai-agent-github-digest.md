---
title: "AI Agent GitHub Digest — 2026-12-20"
date: 2026-12-20
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp, local-inference]
lang: zh-TW
description: "今天榜上的專案把 agent 接到三個地方：本機大模型、3D 軟體、可驗證的共享知識，而 Claude Code 讓 MCP server 直接帶技能"
tldr: "antirez 的 ds4 讓 DeepSeek 4 Flash 能在 Mac、DGX Spark 和 Strix Halo 上本機跑；mcp-for-blender 從 2.4.0 起改用 GPL-3.0；knolo-core 把知識打包成可用雜湊釘住的映像檔；Claude Code v2.1.353 宣布 MCP server 提供的技能正式可用。"
series:
  name: "AI Agent GitHub Digest"
  order: 127
---

> :globe: [English version](/posts/daily/2026-12-20-ai-agent-github-digest-en)

## 今日亮點

今天的榜單有一條共同的線：agent 的「手」正在往不同方向延伸。antirez 的 ds4 把大模型拉回自己的機器，mcp-for-blender 讓 LLM 直接操作 3D 軟體，knolo-core 則讓 agent 之間分享知識時能驗證用了哪一份。Claude Code 同步讓 MCP server 可以直接附帶技能，工具和技能開始走同一條發行管道。

## Trending Repos

### antirez/ds4 ★ 24.8k (+75)

[GitHub](https://github.com/antirez/ds4)　·　C　·　授權見 repo 的 LICENSE（保留 GGML 作者版權聲明）

- **是什麼**：專為 DeepSeek 4 Flash／PRO 寫的本機推論引擎，另外也支援 GLM、Qwen 等幾個模型，後端有 Metal、CUDA 和 ROCm。
- **為什麼值得看**：它不是 llama.cpp 的分支，不連結 GGML，但沿用了部分量化格式與核心程式碼並明確致謝。目標機器是 128 GB 的筆電與 256／512 GB 的工作站；記憶體不夠時可以用 SSD 串流，兩台 Mac 之間還能用 RDMA 做 tensor parallelism。作者自己標註目前是 beta 品質，變動很快。
- **Tech stack**：C + Metal／CUDA／ROCm 核心
- **上手難度**：高——要有大記憶體機器和快速 SSD，模型下載與記憶體需求要先讀 docs/MODELS.md

---

### ahujasid/mcp-for-blender ★ 40.1k (+197)

[GitHub](https://github.com/ahujasid/mcp-for-blender)　·　Python　·　GPL-3.0-or-later（2.4.0 起；2.3.4 以前為 MIT）

- **是什麼**：讓任何 MCP 用戶端（Claude Desktop、Cursor 等）透過 Blender 外掛操作 3D 場景的社群專案，與 Blender 基金會無關。
- **為什麼值得看**：套件從 `blender-mcp` 改名為 `mcp-for-blender`，舊設定仍可用；更值得注意的是授權從 MIT 換成 GPL，自家產品要內嵌或散布它之前要重新評估。遙測預設只記匿名使用紀錄，提示詞與場景資料要手動同意才會收集，也可用 `DISABLE_TELEMETRY=true` 全關。
- **Tech stack**：Python MCP server + Blender 外掛，用 uvx 啟動
- **上手難度**：低——官方一行安裝腳本；想先看腳本內容的人可以改走 uv 手動設定

---

### HiveForensics-AI/knolo-core ★ 361 (+12)

[GitHub](https://github.com/HiveForensics-AI/knolo-core)　·　JavaScript　·　授權見 repo 的 LICENSE

- **是什麼**：讓 agent 之間分享知識的框架：把知識打包成可攜的 Knowledge Image，用摘要雜湊釘住，掛在本機，查詢時回傳收據編號與狀態根。
- **為什麼值得看**：星數很少，所以只當作設計範例看。它刻意不呼叫模型、不需要向量資料庫，並在文件裡說明收據只是完整性檢查，不代表內容為真。這個邊界比多數「可驗證」宣傳誠實。
- **Tech stack**：Knowledge Image + 內容定址的 lockfile + 唯讀 stdio MCP server（`@knolo/mcp`）
- **上手難度**：中——要先釘住映像檔並寫設定檔，再用 `claude mcp add` 註冊

---

### openai/plugins ★ 12.2k (+434)

[GitHub](https://github.com/openai/plugins)　·　JavaScript　·　授權見 repo 的 LICENSE

- **是什麼**：OpenAI 整理的 Codex 外掛範例集，每個外掛一個資料夾，必要的是 `.codex-plugin/plugin.json`，可選 skills、MCP 設定、agents、hooks。
- **為什麼值得看**：它示範了「一個外掛 = 技能 + MCP + hooks」的打包形式，內含 Figma、Notion、Expo、Netlify、Remotion 等範例。拿來對照 Claude Code 外掛的結構最有用。
- **Tech stack**：外掛 manifest + skills + `.mcp.json`
- **上手難度**：低——當範例讀就好，安裝要走 Codex 的外掛市集

## Notable Releases

### Claude Code v2.1.353

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.353)

- **重要變更**：MCP server 提供的技能正式可用；`claude -p --output-format json` 多了 `earlier_results`，背景工作觸發下一輪時能拿到先前回合的答案；新增 Opus 4.1 退役警告（Bedrock 於 2027-01-08 退役，Vertex 已在 2026-09-14 退役）。
- **Breaking Changes**：無
- **對你的影響**：如果你寫 MCP server，可以把使用說明做成技能一起發；還在用 Opus 4.1 的人，用 `/model` 換掉。

---

### LangGraph prebuilt 1.2.0（搭配 langgraph 1.3.5）

[Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.5)

- **重要變更**：`ToolNode` 執行工具時，會在 config 裡帶上該次工具呼叫的名稱。
- **Breaking Changes**：release notes 沒有列出
- **對你的影響**：想在 callback 或追蹤裡按工具呼叫分流的人可以升級；其他人不急。

## 今日收穫

之前以為「本機跑大模型」就是裝個 llama.cpp。ds4 讓我看到它正在分岔成針對單一模型家族調過的專用引擎，代價是支援的模型少、變動快。另一個認知差來自 mcp-for-blender：熱門的 MCP 專案也會中途換授權，引用前要看版本號對應的授權，不能只看 README 頂端的標籤。

## 參考資料

- [GitHub Trending 每日存檔（jastfan/github-trending，2026-12-19）](https://github.com/jastfan/github-trending/blob/main/archives/2026-12/2026-12-19.md)
- [GitHub：antirez/ds4（支援硬體、模型與狀態說明）](https://github.com/antirez/ds4)
- [GitHub：ahujasid/mcp-for-blender（安裝、遙測與授權說明）](https://github.com/ahujasid/mcp-for-blender)
- [GitHub：HiveForensics-AI/knolo-core（Knowledge Image 與 MCP 用法）](https://github.com/HiveForensics-AI/knolo-core)
- [GitHub：openai/plugins（Codex 外掛結構）](https://github.com/openai/plugins)
- [GitHub Release：Claude Code v2.1.353](https://github.com/anthropics/claude-code/releases/tag/v2.1.353)
- [GitHub Release：LangGraph 1.3.5 與 prebuilt 1.2.0](https://github.com/langchain-ai/langgraph/releases/tag/1.3.5)
