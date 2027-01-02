---
title: "AI Agent GitHub Digest — 2027-01-03"
date: 2027-01-03
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, workflow, local-llm]
lang: zh-TW
description: "今天 trending 的三個專案：讓 agent 任務能重試、能續跑的編排引擎 Hatchet，先算你的硬體能跑哪些模型的 llmfit，以及脫離 LiteLLM 的 DSPy"
tldr: "Hatchet 用 Postgres 讓背景任務與 agent 流程可重試、可續跑；llmfit 依你的硬體估算哪些本地模型跑得動；DSPy 已內建 lm15 引擎，不再依賴 LiteLLM。框架 release 在 48 小時窗內無重要更新。"
series:
  name: "AI Agent GitHub Digest"
  order: 141
---

> :globe: [English version](/posts/daily/2027-01-03-ai-agent-github-digest-en)

## 今日亮點

今天的三個專案都在處理「agent 跑起來之後」的事：任務中途掛掉怎麼續、模型該選哪個、框架底層少掛一個依賴。沒有新的 agent 框架，焦點是穩定度與成本。

## Trending Repos

### hatchet-dev/hatchet ★ 9.4k (+403)

[GitHub](https://github.com/hatchet-dev/hatchet)　·　Go　·　MIT

- **是什麼**：背景任務、agent 與長時間工作流程的編排引擎，有 Python、TypeScript、Go、Ruby SDK。
- **為什麼值得看**：agent 跑到一半失敗，常見做法是整段重來。Hatchet 提供重試（可設指數退避）、durable task（能等待事件或睡眠後續跑）、DAG、優先權與公平排程、速率限制，並用 Postgres 同時當任務執行與可觀測性的儲存層，不必另外養佇列系統。頁面標示壓測可達每秒 1 萬個任務。
- **Tech stack**：Go、Postgres、Docker；OpenTelemetry 與 Prometheus 指標
- **上手難度**：中——本機要先裝 Docker 與 Hatchet CLI，再執行 `hatchet server start`；也可用託管的 Hatchet Cloud。

---

### AlexsJones/llmfit ★ 42.8k (+385)

[GitHub](https://github.com/AlexsJones/llmfit)　·　Rust　·　MIT

- **是什麼**：終端機工具，偵測你的 CPU、記憶體、GPU 與 VRAM，列出跑得動的模型與量化版本。
- **為什麼值得看**：選本地模型常是先下載幾十 GB 再發現塞不進去。llmfit 對每個模型依記憶體容量、估算速度、品質與 context 長度評分，速度用記憶體頻寬模型推估，`llmfit info` 可看推估依據。支援 GGUF、AWQ、GPTQ、EXL2 格式，也有 REST API 和 vLLM 叢集規劃。
- **Tech stack**：Rust（有 crates.io 與 Cargo 設定）、另提供 Python 套件、Docker 映像與 Nix flake
- **上手難度**：低——`brew install AlexsJones/llmfit/llmfit` 或 `uv tool install -U llmfit` 即可。

---

### stanfordnlp/dspy ★ 40.4k (+364)

[GitHub](https://github.com/stanfordnlp/dspy)　·　Python　·　MIT

- **是什麼**：用程式碼組合而非手寫 prompt 來「編程」語言模型的框架，內含最佳化 prompt 與權重的演算法。
- **為什麼值得看**：3.5.0（11 月 10 日）把 LM 層換成內建的 lm15 引擎，LiteLLM 與 OpenAI 函式庫變成選用；RLM、Flex、GEPA 不再標為實驗性，ReActV2 取代 ReAct，預設 adapter 改為 XMLAdapter。README 明說不再有 LiteLLM 執行期依賴或後備。3.5.1（12 月 18 日）移除 `orjson` 直接依賴，並把託管的 Deno 最低版本升到 2.9.9 以納入 V8 安全修補。
- **Tech stack**：Python、`pip install dspy`
- **上手難度**：中——入門容易，但要理解其宣告式寫法；從舊版升級要讀 LM 遷移指南。

## Notable Releases

今日無重要框架更新。

（確認過的範圍：LangGraph 最新為 12 月 29 日的 checkpoint-postgres 3.3.1，Claude Code 為 12 月 24 日的 v2.1.358，Agno 為 12 月 31 日的 v3.3.7，Mastra 為 12 月 18 日，DSPy 為 12 月 18 日的 3.5.1，browser-use 為 12 月 8 日的 1.0.12，LlamaIndex 為 11 月 13 日的 v0.14.26，都不在 48 小時窗內。CrewAI、Pydantic AI、smolagents、Haystack、Composio、MCP spec 這次沒有重查，不代表沒有更新。）

## 今日收穫

之前以為「本地模型跑不動」是模型的問題，llmfit 讓我換個角度：多半是沒有先量硬體就下載。Hatchet 也是同一種思路：agent 的可靠度常常不靠更聰明的模型，而是靠任務失敗時能不能續跑。

## 參考資料

- [GitHub Trending（今日）](https://github.com/trending?since=daily)——今日新增星數與總星數
- [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet)——重試、durable task、Postgres、安裝方式
- [AlexsJones/llmfit](https://github.com/AlexsJones/llmfit)——硬體偵測、評分、安裝方式
- [stanfordnlp/dspy](https://github.com/stanfordnlp/dspy)——lm15 引擎、授權與安裝
- [DSPy 3.5.1 release](https://github.com/stanfordnlp/dspy/releases/tag/3.5.1)——orjson、Deno 版本
- [DSPy 3.5.0 release](https://github.com/stanfordnlp/dspy/releases/tag/3.5.0)——LM 層、ReActV2、adapter
- [Agno releases](https://github.com/agno-agi/agno/releases)——v3.3.7
- [Claude Code releases](https://github.com/anthropics/claude-code/releases)——v2.1.358
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)——checkpoint-postgres 3.3.1
