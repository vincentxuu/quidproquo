---
title: "融資速報｜Tacit Labs Series A $48M：幫 AI agent 出題、評分的生醫「資料實驗室」"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, funding, daily, tacit-labs, agent-evaluation]
lang: zh-TW
description: "專做生命科學 AI 評測與訓練環境的 Tacit Labs 完成 $48M Series A，Sequoia 與 a16z 共同領投，與 OpenAI 合作的 LifeSciBench 是公開的第一份成果"
tldr: "Tacit Labs 完成 $48M Series A，由 Sequoia 與 a16z 共同領投，估值未揭露。它不做模型，而是找科學家為前沿模型設計藥物開發的評測與訓練環境，押的是 agent 要能自主跑藥物研發，先要有可信的長流程考題。"
series:
  name: "AI Agent Funding"
  order: 186
---

> :globe: [English version](/posts/daily/2026-12-12-funding-tacit-labs-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Tacit Labs（美國，舊金山） |
| 輪次 | Series A |
| 金額 | $48M |
| 領投 | Sequoia Capital、Andreessen Horowitz（共同領投） |
| 跟投 | Zetta Venture Partners、Base Case Capital、Otherwise、Entrepreneurs First（皆為既有投資人） |
| 估值 | 未揭露 |
| 累計融資 | 未揭露 |
| 成立年份 | 約 2025（公司說「一年前」成立；11 月 25 日公開亮相） |
| 員工數 | 來源未揭露（公司稱與數百位科學專家合作） |

## 這家公司做什麼

Tacit Labs 是做生命科學 AI 評測與訓練資料的研究實驗室。共同創辦人 Anne Marie Droste 是前生技創辦人，Nicole Fitzgerald 是前 Microsoft 與 MosaicML 研究員。

公司不自己做模型，那是 OpenAI、Anthropic 這類前沿實驗室的工作。Tacit 的做法是找實際從事研究的科學家，把「研究決策是怎麼做出來的」寫成模型可以練習、也可以被考的任務，再搭配歷史上真實藥物開發專案的實驗資料（檢測數據、實驗筆記、研究討論），重建專家的判斷過程。公司說目前和多家領先 AI 實驗室合作。

公開成果是 2026 年 6 月與 OpenAI 共同發表的 LifeSciBench，涵蓋從適應症選擇到上市後監測的藥物開發流程。a16z 的文章寫到，這份基準有 750 個任務來自 173 位科學家，另有 453 位科學家獨立審題。

## 這筆融資的信號

### 對 Agent 生態的意義

這筆錢的用途是擴大科學能力在整個 AI 生態的滲透，而不是做自己的藥物管線。Tacit 的長期目標叫「zero-person biotech」：一個前沿 AI 系統只拿到一個治療目標和一張信用卡，能不能設計、執行並推理出一個可進入人體試驗的分子。Fitzgerald 自己也說，這要很多年才可能。

對 agent 生態來說，值得看的是它的位置：agent 能力的瓶頸被描述成「沒有夠真實、夠長的考題」。公司預期前沿問題會從單一、封閉的流程，轉向長時間、路徑相依的工作；環境之後也會接上實體基礎設施，用新的前瞻實驗驗證 agent 的預測。這和軟體 agent 的長流程評測是同一個方向，只是領域換成生醫。

### 投資人在賭什麼

a16z 的文章把 Tacit 定位成「前沿資料實驗室」：每個前沿實驗室都在爬科學推理這座山，而這些努力都需要在職科學家的判斷，並轉成模型能學的形式。他們的論點是，科學家腦中的判斷無法平行化，模型裡的判斷可以，學會之後 agent 可以成千上萬地同時跑。Sequoia 的 Andrew Reed 將加入董事會。

投資人買的不是產品銷售額，而是「幫前沿實驗室補能力缺口」的客戶關係。這是從公司與投資人公開文章整理的觀察，營收與合約規模都沒有揭露。

### 值得觀察的數字

- 一年內從成立到 $48M Series A，公開亮相後約兩週就宣布，節奏很快。
- LifeSciBench：750 個任務、173 位出題科學家、453 位審題者，是少數看得到出題規模的生醫 agent 基準。
- 估值、營收、客戶數都沒有數字：這輪能不能被驗證，要看之後是否有更多公開的基準與合作成果。

## Watchlist 狀態

Tacit Labs 不在 watchlist 中。它不是 agent 框架或平台公司，比較接近評測與訓練資料供應商，建議先觀察，不急著加入；若之後出現新的公開基準，可考慮放入評測 / 資料類（現有 section 是否適合，需要人決定）。

## 今日收穫

我原本把「讓 agent 自主做科學」想成模型能力問題。這輪融資讓我改看成考題問題：誰能寫出夠長、夠真實、由專家評分的任務，誰就握有訓練與衡量下一代 agent 的入口。

## 參考資料

- [Fortune：Exclusive: Tacit Labs lands $48 million Series A, led by a16z and Sequoia](https://fortune.com/2026/12/10/exclusive-tacit-labs-lands-48-million-series-a-led-by-a16z-and-sequoia/)
- [Tacit Labs 官方公告：Announcing Tacit Labs' Series A](https://tacitlabs.co/blog/announcing-tacit-labs-series-a)
- [Andreessen Horowitz：Investing in Tacit Labs](https://a16z.com/announcement/investing-in-tacit-labs/)
- [Dealroom News：Tacit Labs raises $48M Series A from Sequoia and a16z](https://dealroom.co/news/180780-tacit-labs-raises-48m-series-a-from-sequoia-and-a16z/)
