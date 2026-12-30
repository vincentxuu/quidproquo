---
title: "AI Agent GitHub Digest — 2026-12-02"
date: 2026-12-02
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, llm-training, ci-cd-agent, claude-code]
lang: zh-TW
description: "從零訓模型的教材、守 app 上架關卡的技能、修 CI 的 agent 同時登上今天的 GitHub 熱門，Claude Code 也在同一天把外掛生態的掛點開得更大"
tldr: "MiniMind 讓你花 3 塊錢、兩小時從零訓出 64M 模型；app-store-compliance 把上架駁回規則做成 Claude Code skill；OpenSRE 進化成能接 Datadog、Grafana、Slack 的 CI 修復 agent；Claude Code v2.1.333 大幅擴充 mod/plugin API，並讓 /code-review 支援專案自訂的 REVIEW.md。"
series:
  name: "AI Agent GitHub Digest"
  order: 109
---

> :globe: [English version](/posts/daily/2026-12-02-ai-agent-github-digest-en)

## 今日亮點

今天的熱門專案剛好攤開 agent 應用裡落差很大的三個場景——MiniMind 教你從零訓一個模型、看懂裡面到底在算什麼；app-store-compliance 把「上架會被拒」的規則做成 agent 能查的 skill；OpenSRE 則讓 agent 直接下場修壞掉的 CI。同一天，Claude Code 的新版也在幫這些場景的外掛補更多掛點。

## Trending Repos

### minimind ★ 74,211

[GitHub](https://github.com/jingyaogong/minimind)　·　Python　·　Apache-2.0

- **是什麼**：一套從零訓練 64M 參數語言模型的完整教學專案，號稱「3 塊錢、2 小時」在單張 RTX 3090 上跑完一個 epoch 的 SFT，涵蓋 pretrain、SFT、LoRA、RLHF（DPO）、RLAIF（PPO／GRPO／CISPO）、MoE、tool use、agentic RL 全流程。
- **為什麼值得看**：市面上多數「訓練 LLM」教學只是教你 import 一個訓練框架；MiniMind 把每一階段的核心演算法都用 PyTorch 原生實作攤開來，不包高層抽象，等於把「大模型全生命週期」壓縮成一個普通 GPU 兩小時就能跑完的教材，對想搞懂 RLHF、agentic RL 實際怎麼寫而不是只會呼叫 API 的人很直接。
- **Tech Stack**：PyTorch 原生實作 + MoE／LoRA／DPO／PPO／GRPO 全系列演算法 + Hugging Face 模型集合
- **上手難度**：中——需要一張夠力的 GPU（官方用 RTX 3090），流程文件齊全但要花時間跑完整個 pipeline

---

### app-store-compliance ★ 10,118

[GitHub](https://github.com/mjmirza/app-store-compliance)　·　Shell　·　OpenRoots ORA 2.3

- **是什麼**：給 iOS／Android app 上架前用的開源 playbook，收錄 128 個 App Store／Google Play 駁回模式與對應修法，另外整理了 117 條法規生效日期（EU AI Act、DSA、COPPA、各地年齡分級法），並包成一個 Claude Code skill。
- **為什麼值得看**：多數「上架檢查清單」是給人讀的文件，這個把規則轉成 coding agent 寫 code 時能主動對照的 skill——改完隱私權限或資料蒐集邏輯，可以直接查「這個改動會不會撞到第幾條駁回原因」，不用等上架被打回才知道；法規生效日的追蹤清單這塊通常也沒人維護。
- **Tech Stack**：Shell 腳本做 pre-submission 掃描 + Markdown 規則庫 + Claude Code skill 定義
- **上手難度**：低——clone 下來可直接讀網站版規則，裝 skill 只要把對應資料夾放進 agent 的 skills 目錄

---

### opensre ★ 17,255

[GitHub](https://github.com/Tracer-Cloud/opensre)　·　Python　·　Apache-2.0

- **是什麼**：開源 CLI agent，讀 CI 失敗的 log、追出根因，直接推一個修法讓你 review，可以接 Datadog、Grafana、GitLab CI、Slack 告警，自架且自帶模型。
- **為什麼值得看**：「CI 紅了」到「為什麼紅、怎麼修」中間那段通常要人工翻 log，OpenSRE 把這段接成自動化鏈路，但刻意做成「提修法讓你 review」而不是「自動 commit」，在 agent 自主修動 CI 相關設定這件事上留了人工關卡。從三個月前首次登上本系列的「評分 RCA 題庫框架」，到現在長出 Datadog／Grafana／GitLab CI／Slack 整合，方向明顯更落地。
- **Tech Stack**：CLI agent + 自帶模型（self-hosted） + Datadog／Grafana／GitLab CI／Slack 整合
- **上手難度**：中——目前是 public alpha，要接自己的觀測／告警平台才有感

## Notable Releases

### Claude Code v2.1.333

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.333)

- **重要變更**：`/code-review` 現在支援讀 repo 根目錄的 `REVIEW.md` 跟隨專案自訂審查規則；workflow 執行中可以單獨停掉其中一個 agent，其他繼續跑；新增一整組 mod（plugin）API——`claude_code.plugin_event` 把外掛事件送進 OpenTelemetry、`/plugin` 加了 Built-in 分頁列出內建外掛與組織鎖定狀態、state 可標記 `lasts: "transcript"` 讓它跨 resume／fork／rewind／compaction 存活。
- **Breaking Changes**：無——這批主要是新增 API 與功能，官方 changelog 沒列破壞性變更。
- **對你的影響**：如果你在寫 Claude Code 的 mod／plugin，這版開了不少新掛點（`session.end` 多了 `unload` 原因、`$.ui.render` 讓 mod 畫可被其他 mod 包裝的元件）；一般使用者比較有感的是 `/code-review` 能吃專案自己的 `REVIEW.md`，審查規則不用再塞進 prompt。

## 今日收穫

之前以為「教人從零訓模型」和「幫 agent 補個垂直技能」是兩種完全不相關的專案——一個偏教育，一個偏工具。但把 MiniMind、app-store-compliance、OpenSRE 擺在一起看，會發現它們其實是同一條軸線上的不同站：先搞懂模型怎麼被訓出來，再用 skill 把某個領域的規則餵給 agent，最後讓 agent 真的接上你的 CI 自己動手修。知識、規則、動作三層，缺哪一層都撐不起「讓 agent 真的幫上忙」這句話。

## 參考資料

- [MiniMind — GitHub](https://github.com/jingyaogong/minimind)
- [app-store-compliance — GitHub](https://github.com/mjmirza/app-store-compliance)
- [OpenSRE — GitHub](https://github.com/Tracer-Cloud/opensre)
- [Claude Code v2.1.333 Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.333)
