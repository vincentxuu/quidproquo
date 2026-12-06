---
title: "融資速報｜Hiverge Series A $40M，用 AI research agent 做演算法發現"
date: 2026-12-05
category: daily
type: digest
tags: [ai-agent, funding, daily, hiverge, ai-research-agent]
lang: zh-TW
description: "前 Google DeepMind 研究員創立的 Hiverge 完成 $40M Series A，用 AI research agent 自動生成與測試演算法，NVIDIA 已用它改良 cuOpt，Airbus 用於衛星任務規劃。"
tldr: "Hiverge 完成 $40M A 輪，由 Plural 領投、NVIDIA 跟投，靠一群 AI research agent 幫企業找出針對自己資料量身打造的演算法。這輪錢證明「AI 做基礎研究」正式走到能被 NVIDIA 下游採用並投資的階段。"
series:
  name: "AI Agent Funding"
  order: 171
---

> :globe: [English version](/posts/daily/2026-12-05-funding-hiverge-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Hiverge（英國，劍橋） |
| 輪次 | Series A |
| 金額 | $40M |
| 領投 | Plural |
| 跟投 | NVIDIA, Ahren Innovation Capital, Alpha Intelligence Capital, Flying Fish Ventures, 10x Founders, 1st Kind, Vela Partners |
| 估值 | 未揭露 |
| 累計融資 | $45M（$5M 種子輪 + $40M A 輪） |
| 成立年份 | 2025（2025 年 9 月以 $5M 種子輪浮出 stealth） |
| 員工數 | 未揭露，資金將用於擴編英國與海外研究、基礎設施與商業團隊 |

## 這家公司做什麼

Hiverge 是做「用 AI agent 自動發現與改良演算法」的公司——由前 Google DeepMind 研究員 Alhussein Fawzi（CEO）與 Bernardino Romera-Paredes（CTO）共同創立，兩人是 DeepMind 知名研究專案 AlphaTensor 與 FunSearch 的主要作者，第三位共同創辦人 Hamza Fawzi 是劍橋大學應用數學教授。

核心產品 Hive 協調一群 AI research agent，針對企業自己的資料、限制條件與評估指標，提出、測試、演化出比通用演算法更適合的解法——邏輯延續自 AlphaTensor、FunSearch 這類論文：用 AI 系統搜尋比人類手寫更好的數學／計算方法。

目前公開的兩個合作案例都來自基礎設施層：NVIDIA 工程團隊用 Hiverge 改良開源最佳化軟體 cuOpt（BMW、Kawasaki 用它做車隊路由與工廠排程），Airbus Defence and Space 用 Hiverge 改善地球觀測衛星的拍攝任務規劃，減少耗油的機動動作。

## 這筆融資的信號

### 對 Agent 生態的意義

這代表「AI agent 用於科學與工程研究」這個子領域，正式從實驗室論文demo（AlphaTensor、FunSearch）走到有 NVIDIA 這種基礎設施巨頭直接採用並投資的階段。NVIDIA 的身分不只是跟投的投資人，同時也是現有客戶——這種「先用過產品才投錯不了」的順序，在 AI 基礎研究類別的早期輪次裡相對少見。

### 投資人在賭什麼

Plural 是歐洲的早期 deep-tech 基金，押注的邏輯是「每家企業都在跑從未被真正最佳化過的通用演算法」，Hiverge 的差異化不是做更大的模型，而是做「只對這間公司的資料和限制條件有效」的演算法——這跟 Plural 過去偏好投資基礎設施層、而非應用層新創的策略一致。NVIDIA 的跟投更像策略布局：把 Hiverge 當成 cuOpt 之外的「演算法供應鏈」，而不是單純財務投資。

### 值得觀察的數字

- 種子輪僅 $5M（2025 年 9 月），14 個月內就拿到 $40M Series A，成長速度快，但公開揭露的商業案例目前只有 NVIDIA cuOpt 與 Airbus 衛星任務兩個
- 未揭露估值、未揭露客戶數與營收，是本文三則融資裡資訊揭露最少的一筆——這輪更像是「技術證明驅動」而非「營收驅動」的早期投資
- 相比 Cognition（$78B 估值對 $1.4B run-rate）與 Aikido（$4B 估值對近 $100M ARR）動輒揭露具體估值和營收倍數，Hiverge 完全沒有對外揭露任何財務指標，值得觀察下一輪是否能拿出真正的客戶營收數字

## Watchlist 狀態

Hiverge 不在 watchlist 中。目前 watchlist 的 Agent 框架/編排、Agent 平台等 section 收錄的都是處理「任務執行」的 agent（寫 code、客服、瀏覽器操作），沒有專門收錄「AI 用於科學／演算法研究」這個子領域的位置。建議先觀察 Hiverge 下一輪是否有具體客戶營收數字，再決定要新增哪個 section 收錄它。

## 今日收穫

Hiverge 的故事說明 AI agent 的戰場不只在「幫你寫 code」或「幫你跑客服」這些應用層——它也可以往下紮根到「幫你的基礎設施找到更好的數學解」。這種題材的護城河比應用層 agent 更底層也更難複製，因為差異化的來源是創辦人自己發表過的研究方法（AlphaTensor、FunSearch），不是誰家的模型更大。

## 參考資料

- [Hiverge raises $40 million to transform the algorithms the world runs on](https://hiverge.ai/blog/hiverge-raises-40-million-to-transform-the-algorithms-the-world-runs-on)
- [Hiverge raises $40M from Plural and NVIDIA to help businesses discover better algorithms with AI agents](https://techfundingnews.com/hiverge-raises-40m-from-plural-and-nvidia-to-help-businesses-discover-better-algorithms-with-ai-agents)
- [Hiverge raises $40m for automated algorithm discovery, NVIDIA participates](https://www.cambridgeindependent.co.uk/business/hiverge-raises-40m-for-automated-algorithm-discovery-nvidi-9493972)
