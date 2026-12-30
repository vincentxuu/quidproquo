---
title: "融資速報｜Goodfire Series C $200M：被 OpenAI 請去當安全稽核員的可解釋性新創"
date: 2026-12-17
category: daily
type: digest
tags: [ai-agent, funding, daily, goodfire, agent-security]
lang: zh-TW
description: "做模型可解釋性研究的 Goodfire 完成 $200M C 輪，NEA 領投，據 Semafor 估值 $21 億；11 月才剛被 OpenAI 選為嵌入式安全稽核方之一"
tldr: "Goodfire 完成 $200M Series C，由 NEA 領投，據報估值 $21 億，比 2 月的 B 輪 $12.5 億高出約七成。它的位置是進到實驗室內部讀模型的內部訊號，OpenAI 11 月已找它做嵌入式評估。"
series:
  name: "AI Agent Funding"
  order: 191
---

> :globe: [English version](/posts/daily/2026-12-17-funding-goodfire-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Goodfire（美國，舊金山） |
| 輪次 | Series C |
| 金額 | $200M |
| 領投 | NEA |
| 跟投 | Zanbato、Battery Ventures、Sound Ventures，以及既有投資人 Lightspeed、Juniper Ventures、Menlo、Salesforce（TechCrunch；各報導的名單略有出入） |
| 估值 | $21 億（Semafor 報導，公司未自行公布；2 月 B 輪為 $12.5 億） |
| 累計融資 | 超過 $400M |
| 成立年份 | 2024（TechCrunch：6 月） |
| 員工數 | 未公布 |

## 這家公司做什麼

Goodfire 是做 AI 可解釋性（interpretability）的公司：研究模型內部怎麼運作，並把結果拿去除錯與設計模型行為。

TechCrunch 的描述是，它「嵌入」前沿實驗室內部，稽核模型的組成與行為，目標是讓模型更貼近對齊。創辦人兼 CEO Eric Ho 的說法是，如果研究順利，可解釋性能讓人讀取模型的內部訊號來監控不想要的行為，在訓練階段從源頭除錯，也能刻意設計符合價值觀的模型。

融資歷程很快：2024 年 8 月種子輪 $7M，2025 年 4 月 A 輪 $50M，2026 年 2 月 B 輪 $150M（B Capital 領投，估值 $12.5 億），這次是 C 輪。

## 這筆融資的信號

### 對 Agent 生態的意義

OpenAI 在 11 月公布嵌入式評估的第一階段，Goodfire 是被選中的外部稽核方之一，同一批還有 Apollo Research、METR 與 Transluce。TechCrunch 指出，OpenAI 與 Anthropic 都把「嵌入式稽核員」列為安全做法的一部分。這代表模型安全正在從實驗室內部流程，變成可以外包的專業服務。

資金用於算力與擴編團隊，另外有超過 $10M 預定用來逆向工程阿里巴巴的開源權重 Qwen 模型（CryptoBriefing）。選開源權重模型的好處是外部研究者也能下載檢視。Unite.ai 還提到，Goodfire 10 月 26 日已先投入 $10M，啟動它稱為「AI 版人類基因組計畫」的專案。

### 投資人在賭什麼

目前公開報導沒有 NEA 合夥人的說法可引用，所以只能從事實推論：投資人看的是「被前沿實驗室採用」這個訊號，而不是營收。Goodfire 自己的說法是，把這個計畫推到最強的模型，可能需要數十億美元的共同成本，需要跨組織合作與更多資金。這輪錢是往那個方向推進的第一步。

### 值得觀察的數字

- 估值 $12.5 億到 $21 億，約 1.7 倍，歷時約十個月。
- 累計超過 $400M，其中 B 輪與 C 輪合計 $350M，都在 2026 年。
- 營收、客戶數沒有公布，所以這輪的價格只能靠「進入 OpenAI 稽核名單」這類質的訊號支撐。

## Watchlist 狀態

Goodfire 尚未在 watchlist 中。建議加入 section B7（Agent 安全 / 治理 / 資安技術），追蹤重點：嵌入式稽核、Qwen 逆向工程專案、與 OpenAI 的評估合作。

## 今日收穫

我之前把「可解釋性」當成純研究題目，很難想到它有獨立的商業模式。這輪顯示它已經長出一個客戶：需要外部人員進場讀模型內部的前沿實驗室。同一週 Irregular 也募到 $200M，兩家做的都是替實驗室做外部評估，只是一個測行為、一個讀內部。

## 參考資料

- [TechCrunch：Goodfire, one of OpenAI's safety auditors, raises $200M at $2.1B valuation](https://techcrunch.com/2026/12/15/goodfire-one-of-openais-safety-auditors-raises-200m-at-2-1b-valuation/)
- [Crypto Briefing：Goodfire raises $200M Series C to build tools for understanding AI models](https://cryptobriefing.com/goodfire-raises-200m-series-c-ai-interpretability/)
- [Unite.AI：Goodfire Raises $200M Series C to Solve AI Interpretability](https://www.unite.ai/goodfire-raises-200m-series-c-to-solve-ai-interpretability/)
- [Goodfire 官方公告：Our Series C](https://www.goodfire.com/blog/our-series-c)
- [OpenAI：Our first phase of embedded assessments](https://openai.com/index/our-first-phase-of-embedded-assessments/)
