---
title: "AI Agent GitHub Digest — 2026-12-14"
date: 2026-12-14
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, security]
lang: zh-TW
description: "今天榜上的專案都在替 agent 補「管得住」的能力：自動滲透測試、先查硬體再選模型、會自己長 skill 的常駐 agent，以及讓 agent 少寫程式的 skill"
tldr: "今天 GitHub Trending 的 agent 專案偏向「管得住」：Shannon 讀原始碼後實際發動攻擊來證明漏洞，llmfit 先偵測你的硬體再推薦跑得動的模型，Hermes Agent 把使用經驗存成 skill，ponytail 用一道檢查階梯要 agent 少寫程式。框架端 Pydantic AI v2.81.0 把 google-genai 3 納入支援。"
series:
  name: "AI Agent GitHub Digest"
  order: 121
---

> :globe: [English version](/posts/daily/2026-12-14-ai-agent-github-digest-en)

## 今日亮點

今天榜上的專案沒有一個在比誰的 agent 更聰明，而是在回答「怎麼讓 agent 的產出可驗證、可控制」。Shannon 用真的攻擊來證明漏洞存在，llmfit 在下載前先算模型跑不跑得動，ponytail 則是從源頭要 agent 少寫程式。

## Trending Repos

### KeygraphHQ/shannon ★ 53,272

[GitHub](https://github.com/KeygraphHQ/shannon)　·　TypeScript　·　AGPL-3.0

- **是什麼**：針對 web 應用與 API 的 AI 滲透測試工具：先讀原始碼找出可能的攻擊路徑，再對執行中的目標發動實際攻擊，只回報能重現的漏洞。
- **為什麼值得看**：多數 AI 資安掃描只給「可能有問題」的清單，Shannon 要求用實際利用來證明，誤報比較少。輸出支援 SARIF，可直接上傳到 GitHub code scanning，也有現成的 GitHub Actions 範例。限制要先知道：它會對目標發動真實攻擊，只能對有授權的 staging 或開發環境使用；Action 版要求私有 repo，且 AGPL-3.0 對商用整合有影響。
- **Tech stack**：TypeScript、Docker Compose、各家模型 API（也可接 Ollama、vLLM 等本機模型，但 README 提醒弱模型會讓結果變差）
- **上手難度**：中——需要 Docker 與一個跑得起來的測試環境，模型費用另計。

---

### AlexsJones/llmfit ★ 40,101

[GitHub](https://github.com/AlexsJones/llmfit)　·　Rust　·　MIT

- **是什麼**：偵測你的 CPU、記憶體、GPU 與 VRAM，從模型目錄中挑出這台機器跑得動的模型。
- **為什麼值得看**：自己跑模型最常見的浪費是下載了才發現放不下。它依參數量、context 長度與量化格式（GGUF、AWQ、GPTQ、EXL2）估算記憶體與速度，並在 `llmfit info` 顯示估算用的假設，方便你自己驗證。另有 REST API，可接進部署流程。
- **Tech stack**：Rust、終端機 TUI 與 web dashboard、REST API
- **上手難度**：低——單一指令即可看到結果；估算值仍是推估，實際速度要自己跑過才準。

---

### NousResearch/hermes-agent ★ 271,534

[GitHub](https://github.com/NousResearch/hermes-agent)　·　Python　·　授權標示為 NOASSERTION，使用前請讀 LICENSE

- **是什麼**：Nous Research 的常駐型 agent，可從 Telegram、Discord、Slack 等管道對話，跑在便宜的 VPS 上也行。
- **為什麼值得看**：它把「學習迴圈」做成內建功能：複雜任務後自動建立 skill、使用中改進 skill、用 FTS5 搜尋過往對話。skill 格式相容 agentskills.io 開放標準，也提供從 OpenClaw 搬移設定的指令。換模型只要 `hermes model`，不用改程式。
- **Tech stack**：Python、FTS5 全文搜尋、Honcho 使用者建模、內建 cron 排程
- **上手難度**：低到中——一行安裝腳本即可開聊；常駐加多管道代表權限面比較大，先決定它能碰哪些東西。

---

### DietrichGebert/ponytail ★ 211,655

[GitHub](https://github.com/DietrichGebert/ponytail)　·　JavaScript　·　MIT

- **是什麼**：一組讓 coding agent 「像最懶的資深工程師」的 skill，動手寫程式前先跑一道檢查階梯：這需要存在嗎、程式庫裡有沒有、標準函式庫能不能做、能不能一行解決，都沒有才寫最小可行的版本。
- **為什麼值得看**：多數 agent 工具在教 agent 做更多，這個反過來教它少做。它強調「懶在解法、不懶在閱讀」，先讀懂相關程式碼再選階梯；信任邊界驗證、資料遺失處理、安全與無障礙不在可省略之列。還附 `/ponytail-audit`（整個 repo 檢查）與 `/ponytail-debt`（把延後處理的捷徑列成清單）。README 列出支援 Claude Code、Codex、OpenCode 等約 20 種 agent。
- **Tech stack**：Agent Skills、各 agent 的 plugin／hook 配接
- **上手難度**：低——裝進現有 agent 即可；效果數字出自作者自己的 benchmark，建議在自己的專案先試再信。

## Notable Releases

### Pydantic AI v2.81.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0)

- **重要變更**：支援 google-genai 3，並解除 `google` extra 的 `<3` 版本上限；DBOS 的 `StepConfig` 新增 `should_retry`、`preemptible`、`timeout_seconds`；在 Anthropic 的 deferred capability 執行中放置佔位用 deferred tool，載入工具時可保留 prompt cache。
- **Breaking Changes**：release notes 的「Compatibility Notes」列出行為變更，包括對 `supports_tools` 關閉的模型使用 function tool 現在會丟出 `ModelFeatureUnsupportedError`。
- **對你的影響**：用 google 模型的人升級前先確認 google-genai 版本；若有把 function tool 掛在不支援工具的模型上，升級後會直接報錯，先檢查 model profile。

LangGraph 1.3.3 與 CrewAI 1.15.52 昨天已收錄，今天沒有新的主要版本。

## 今日收穫

之前以為 agent 工具的熱度來自「能做更多事」，今天榜上反而是約束類工具最紅：要求實際攻擊來證明漏洞、先算硬體再選模型、規定先想清楚再寫程式。當 agent 的能力夠用之後，缺的是讓人敢放手的檢查點。

## 參考資料

- [GitHub Trending（今日榜單）](https://github.com/trending?since=daily)
- [GitHub：KeygraphHQ/shannon（驗證方式、GitHub Actions、授權）](https://github.com/KeygraphHQ/shannon)
- [GitHub：AlexsJones/llmfit（硬體偵測與模型估算）](https://github.com/AlexsJones/llmfit)
- [GitHub：NousResearch/hermes-agent（學習迴圈與多管道 gateway）](https://github.com/NousResearch/hermes-agent)
- [GitHub：DietrichGebert/ponytail（檢查階梯與指令）](https://github.com/DietrichGebert/ponytail)
- [GitHub Release：Pydantic AI v2.81.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0)
