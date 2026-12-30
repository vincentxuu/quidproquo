---
title: "Product Builder 面試日練 — 2026-12-17：AI Product Design"
date: 2026-12-17
category: daily
type: digest
tags: [product-builder-interview, daily, ai-product]
lang: zh-TW
description: "AI Product Design 日練：設計診所櫃檯的 AI 回覆草稿功能，重點是依風險決定人要不要介入，以及怎麼避免審核變成橡皮圖章。"
tldr: "AI 產品題要先問哪些輸出有風險，再依風險決定人是全審、例外審還是抽查，並設計讓審核者看得到證據、拒絕和核准一樣容易。成功指標看審核抓到多少錯誤，不是看核准了多少次。"
series:
  name: "Product Builder 面試日練"
  order: 120
---

> :globe: [English version](/posts/daily/2026-12-17-product-builder-interview-daily-en)

## 今日主題

AI 產品設計題問的不是「怎麼接模型」，而是模型一定會錯的時候，產品怎麼讓使用者安全地用。面試官常想看三件事：你怎麼決定人要不要介入、怎麼顯示不確定性、使用者發現錯誤後有沒有路可走。只回答「加一個人工審核」會被追問：審核的人看得到什麼、有沒有時間、有沒有權力拒絕。

## 核心框架速記

### 框架一：人機任務分配（依風險決定誰來看）

Osama Ali 把 human-in-the-loop 拆成五個問題：什麼時候要人介入、誰來審、審的人看到什麼、怎麼核准或退回、怎麼知道監督有沒有用。其中第一題可以用下表回答。

| 模式 | 做法 | 適合 |
|---|---|---|
| 全審（human in the loop） | 每筆輸出都要人核准才生效 | 高風險、量少 |
| 例外審（human on the loop） | AI 先做，人只看被標記的項目 | 中風險、量較大、標記可靠 |
| 抽查 | 事後隨機抽樣檢查 | 低風險、量大，用來量品質 |
| 事後可復原 | AI 先做，使用者可檢視紀錄並撤銷 | 動作可逆 |

提高審核需求的因素：影響金額或健康、不可逆、對外發出、輸入很罕見、信心低、使用者處於敏感情境、法規要求、系統剛上線或剛改版。

### 框架二：校準信任（Trust Calibration）

Google PAIR 的說法是，使用者不該完全信任 AI。目標是「校準過的信任」：AI 很可能對的時候人願意依賴，可能錯的時候人用自己的判斷。Natively 整理的面試版本把信任拆成三項：能力（事情做得成）、可靠度（穩定做到）、善意（使用者相信它站在自己這邊）。信心分數要不要顯示，取決於使用者能不能據此行動；看不懂的數字可以改成「可能是 A、B 或 C」這種替代選項。

## 今日練習題

### 題目

診所櫃檯每天收到數百則病人訊息。設計一個讓 AI 起草回覆的功能。(來源: Natively AI Product Designer 面試題庫中的設計題)

### 拆解思路

1. **釐清問題**：訊息分哪幾類？改約看診這種例行訊息，和「新出現的症狀」這種臨床訊息，風險差很多。誰是最後送出的人？
2. **定義使用者**：櫃檯人員是審核者，病人是間接受影響的人。櫃檯人員沒有臨床訓練，這點會決定哪些訊息不能交給他判斷。
3. **結構化分析**：用風險分層。例行訊息走例外審，臨床訊息完全不產生草稿，只標記並轉給醫護。
4. **設計審核介面**：草稿旁邊並排顯示來源（例如該病人的預約紀錄），核准、編輯、捨棄一樣容易，被拒絕的原因用快速標籤收集。
5. **定義成功與風險**：看草稿原封送出、修改後送出、捨棄的比例，並按訊息類型拆開；風險是量太大造成橡皮圖章，以及信心分數不準卻拿來自動放行。

### 範例回答（面試時可以這樣講）

> **先分類**：我會先問訊息的組成。改約、確認地址這類例行訊息和新症狀、用藥問題的風險完全不同，所以我不打算一套流程處理全部。臨床訊息我不會讓 AI 起草，因為一則語氣很自信的錯誤回覆，是這個產品最糟的失敗。系統只標記它，說明為什麼標記，轉給有資格的人。
>
> **例行訊息的設計**：草稿出現在可直接編輯的欄位，旁邊顯示依據的預約紀錄，讓櫃檯人員一眼比對。核准、編輯、捨棄都是一個動作，不能讓核准一步、拒絕五步。每次捨棄跟著一個快速標籤，像是事實錯誤、語氣不對、缺少脈絡。
>
> **衡量**：我不看核准次數，因為它只代表有人按了按鈕。我看原封送出、修改後送出、捨棄三種比例，按訊息類型拆開，再定期混入已知有錯的測試草稿，看審核者抓不抓得到。如果抓出率低，代表量太大或介面不夠好，我會改成例外審，而不是要求大家更仔細。

### 自我核對清單

| 核對項目 | 有提到？ |
|---------|---------|
| 先依風險把訊息分類，臨床訊息不產生草稿 | |
| 說明審核模式（全審、例外審、抽查）怎麼選 | |
| 審核介面顯示證據，拒絕和核准一樣容易 | |
| 指出橡皮圖章的風險與對策（控量、混入錯誤測試項） | |
| 成功指標看抓出率與修改率，不只看核准數 | |
| 加分項：信心分數要驗證可靠後才能用來路由 | |

## 今日案例

**Microsoft：Guidelines for Human-AI Interaction**

這份指引出自 2019 年 CHI 論文，團隊拿 18 條準則，請 49 位設計實務工作者對 20 個 AI 產品做評估。Microsoft 的 HAX Toolkit 把設計庫按時機分成首次使用、互動中、AI 出錯時、長期使用四類。準則包含說明系統能做什麼、做得多好，支援有效率的啟動、忽略與修正，以及不確定時縮小服務範圍並說明為什麼這樣做。

**面試連結**：遇到「評估或改進某個 AI 功能」的題目，可以拿一個每天用的產品，講出它做到的兩條準則和違反的一條，再說你會怎麼改。這比背誦準則清單更有說服力。

## 延伸閱讀

- [Human-in-the-Loop Design: Approvals and Review Flows That Actually Work](https://os3li.com/blog/human-in-the-loop-design-approvals-review/) — 何時要人介入、審核介面怎麼設計、怎麼防止橡皮圖章
- [AI Product Designer Interview Questions | Natively](https://heynatively.com/interview-questions/ai-product-designer) — 信心顯示、錯誤復原、信任校準的面試題與強答案重點
- [Human-in-the-loop AI needs more than an "Approve" button](https://uxdesign.cc/human-in-the-loop-ai-needs-more-than-an-approve-button-682a1b9e45d3) — 搜尋摘要顯示討論人機互動的設計角色；本次未能讀到全文

## 參考資料

- [Human-in-the-Loop Design: Approvals and Review Flows That Actually Work](https://os3li.com/blog/human-in-the-loop-design-approvals-review/) — 框架一的審核模式、提高審核需求的因素、橡皮圖章對策
- [AI Product Designer Interview Questions | Natively](https://heynatively.com/interview-questions/ai-product-designer) — 框架二、練習題與今日案例（含 Microsoft 指引的數字與準則）
- [Human-in-the-loop AI needs more than an "Approve" button](https://uxdesign.cc/human-in-the-loop-ai-needs-more-than-an-approve-button-682a1b9e45d3) — 延伸閱讀，僅讀到搜尋摘要
