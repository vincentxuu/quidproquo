---
title: "AI Agent GitHub Digest — 2027-01-02"
date: 2027-01-02
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, voice-agent, mcp]
lang: zh-TW
description: "今天 trending 的三個專案，分別替 agent 的 skill 做品質檢查、把語音 agent 搬回本機、讓 agent 透過 MCP 操作 SSH 主機；Agno 3.3.7 讓知識庫可以直接從網站建立"
tldr: "NVIDIA SkillEvaluator 用 500 多條靜態規則加上「有無 skill 的差異」實測來檢查 agent skill；Hugging Face speech-to-speech 能在本機跑完整語音 agent；Motty 把 SSH 客戶端做成可被 agent 透過 MCP 操作的桌面 app；Agno 3.3.7 新增網站 ingest。"
series:
  name: "AI Agent GitHub Digest"
  order: 140
---

> :globe: [English version](/posts/daily/2027-01-02-ai-agent-github-digest-en)

## 今日亮點

今天 trending 的專案沒有一個在做新的 agent 框架，而是在補 agent 周邊：skill 怎麼檢查、語音怎麼在本機跑、遠端主機怎麼安全地開給 agent。Agent 的能力已經夠用，卡住的是這些週邊。

## Trending Repos

### NVIDIA/SkillEvaluator ★ 5.7k (+153)

[GitHub](https://github.com/NVIDIA/SkillEvaluator)　·　Python　·　Apache-2.0

- **是什麼**：評估 agent skill 和 plugin 的多層框架，檢查對象是符合 Agent Skills 規格的資料夾。
- **為什麼值得看**：它把評估分成三層：第一層 500 多條靜態規則（品質、PII、授權、安全、相依套件）；第二層找 skill 之間語意重複；第三層讓 agent 有 skill 和沒有 skill 各跑一次，量出 skill 到底有沒有幫上忙。另有 `harness-check`，不用金鑰就能檢查 Claude Code、Codex 等 agent 會不會真的載入這個 skill（例如描述長度、掃描路徑）。README 標示為實驗性、社群支援。
- **Tech stack**：Python 3.12–3.14、uv、Docker 沙箱、Harbor、Gitleaks / Bandit 等掃描器
- **上手難度**：低到中——`pip install skillevaluator` 後跑 `skillevaluator quality-check ./my-skill` 不需要金鑰；第三層要模型存取和沙箱，會產生費用。

---

### huggingface/speech-to-speech ★ 14.6k (+225)

[GitHub](https://github.com/huggingface/speech-to-speech)　·　Python　·　Apache-2.0

- **是什麼**：用開源模型組出低延遲語音 agent 的管線，可以整個跑在自己的電腦上。
- **為什麼值得看**：預設管線是 Silero VAD、Parakeet TDT、Qwen3.5-4B 和 Qwen3-TTS，每一段都能換。伺服器講 OpenAI Realtime 協定，所以原本接 Realtime API 的應用，把位址指到本機就能試。支援插話、回音消除和工具呼叫，模型快取好之後可以離線跑。README 說它是數千台 Reachy Mini 機器人的對話後端。
- **Tech stack**：Python 3.11–3.14；Apple Silicon 走 MLX（約 16 GB 統一記憶體），NVIDIA 走 Transformers（約 24 GB VRAM）
- **上手難度**：中——`pip install speech-to-speech` 後執行 `speech-to-speech local`，但第一次要下載模型，沒有合適 GPU 只能用 CPU，README 說會很慢。

---

### t8y2/motty ★ 6.8k (+160)

[GitHub](https://github.com/t8y2/motty)　·　Go　·　Apache-2.0

- **是什麼**：原生桌面的 SSH / SFTP / 連接埠轉發 / VNC / RDP 客戶端，內建 AI 助理和 MCP 伺服器。
- **為什麼值得看**：把遠端主機開給 agent 是高風險操作，它的預設偏保守：MCP 伺服器預設關閉、只綁 loopback、要 bearer token，並分成觀察、詢問和完整權限三種層級；`motty mcp-serve` 走 stdio，只能用在你明確開放給 agent 的主機上。工具包含列出主機與 session、開終端機、管理轉發，以及背景工作（啟動、依偏移量讀輸出、停止）。
- **Tech stack**：Go、Viva UI 框架（Metal / Direct3D / Vulkan 繪製，無 Electron）
- **上手難度**：低——macOS 可 `brew install --cask motty`，也有 Windows、Linux 安裝檔和 Docker 網頁版；從原始碼建置要 Go 1.26 以上。

## Notable Releases

### Agno v3.3.7

[Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.7)

- **重要變更**：`knowledge.ingest(url=...)` 可從公開網站建立知識庫（透過 `llms.txt`、sitemap 和導覽找頁面，每頁可單獨更新）；非同步工具可用 `report_tool_progress` 回報進度，事件會串流出來；`FallbackConfig(sticky=True)` 讓後續執行留在已接手的備援模型上。
- **Breaking Changes**：頁面未列出。`Knowledge(db=...)` 成為建議寫法，舊的 `contents_db`、`content_db` 仍可用，但兩者衝突時會丟 `ValueError`。
- **對你的影響**：有用 Agno 的知識庫就可以升級試網站 ingest；同時設定新舊兩種參數的程式要先改成只留 `db`。

（確認過的範圍：Claude Code 最新為 12 月 24 日的 v2.1.358，CrewAI 為 12 月 27 日的 1.15.56，Pydantic AI 為 12 月 28 日的 v2.85.0，LangGraph 為 12 月 29 日的 checkpoint-postgres 3.3.1，都不在 48 小時窗內。其餘框架因搜尋工具額度與金鑰失效沒有查到，不代表沒有更新。）

## 今日收穫

之前以為 skill 寫好、放進資料夾就算完成，SkillEvaluator 的第三層提醒我：skill 有沒有用要量「有它和沒有它」的差距，否則只是多一份沒人驗證的文件。同樣的想法也出現在 Motty：能力要開放給 agent，先決定邊界。

## 參考資料

- [GitHub Trending（今日）](https://github.com/trending?since=daily)——今日新增星數與總星數
- [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator)——三層評估、harness-check、授權與安裝
- [huggingface/speech-to-speech](https://github.com/huggingface/speech-to-speech)——預設管線、Realtime 協定、硬體需求
- [t8y2/motty](https://github.com/t8y2/motty)——MCP 伺服器權限層級與安裝方式
- [Agno v3.3.7 release](https://github.com/agno-agi/agno/releases/tag/v3.3.7)——網站 ingest、工具進度、sticky fallback
- [Claude Code releases](https://github.com/anthropics/claude-code/releases)——v2.1.358
- [CrewAI releases](https://github.com/crewAIInc/crewAI/releases)——1.15.56
- [Pydantic AI releases](https://github.com/pydantic/pydantic-ai/releases)——v2.85.0
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)——checkpoint-postgres 3.3.1
