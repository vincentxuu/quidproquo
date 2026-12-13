---
title: "Product Builder 面試日練 — 2026-12-14：Product Sense"
date: 2026-12-14
category: daily
type: digest
tags: [product-builder-interview, daily, product-sense]
lang: zh-TW
description: "Product Sense 日練：「幫 Google 做一個旅遊產品」這種開放題，先用澄清問題縮小範圍、只挑一群使用者，再選一個痛點；案例是 Google Trips 2016 上線、2019 收掉的教訓。"
tldr: "遇到「幫某公司做一個產品」的開放題，先問新產品還是延伸、公司的目標是什麼，再只挑一群使用者和一個痛點；若公司曾做過類似產品又失敗，要先說明你的版本為什麼不會走同一條路。"
series:
  name: "Product Builder 面試日練"
  order: 117
---

> :globe: [English version](/posts/daily/2026-12-14-product-builder-interview-daily-en)

## 今日主題

Product Sense 考的是你面對一個模糊的產品問題，能不能有順序地想：先搞清楚目標，再選使用者，再選問題，最後才談解法。面試官最常看到的失敗，是題目一出來就開始列功能。今天練一道很典型的開放題：「幫 Google 做一個旅遊產品」。題目沒給使用者、沒給問題，也沒給限制，所以你的第一件事是把範圍縮小。

## 核心框架速記

### 框架一：CIRCLES

| 字母 | 步驟 | 在面試裡做什麼 |
|---|---|---|
| C | Comprehend the situation | 澄清產品、目標、限制，先不談解法 |
| I | Identify the customer | 列出幾群使用者，只選一群並說理由 |
| R | Report customer needs | 走一遍這群人的流程，找出痛點 |
| C | Cut through prioritization | 從痛點裡選一個，說明為什麼贏過其他的 |
| L | List solutions | 提出三四個解法，從小修正到大膽的賭注 |
| E | Evaluate trade-offs | 只深談最看好的三個，不要每個都講 |
| S | Summarize recommendation | 回到產品目標收尾 |

### 框架二：兩種開頭的差別

| 開頭 | 範例 | 問題在哪 |
|---|---|---|
| 直接給功能 | 「我會加推薦和折扣來提高互動」 | 還沒選使用者、問題或目標，就先講功能 |
| 先定範圍 | 「我假設目標是首購使用者的回購，先看他們的體驗在哪裡斷掉」 | 假設和範圍都擺在桌上，後面有證據可以追 |

另外一個提醒：CIRCLES 是順序，不是台詞。依題目調整，不要逐字背誦。像 OpenAI 這類題目甚至沒有現成的產品和使用者，Nancy Chu 的建議是先退一步，想新能力會怎麼改變人們的生活，再回到使用者。

## 今日練習題

### 題目

「幫 Google 做一個旅遊產品。」追問：Google 以前做過旅遊 app，你的產品為什麼不會走同樣的路？

（來源：CrackPMInterview 整理的近期 Google PM 面試題）

### 拆解思路

1. **釐清問題**：問「是全新產品，還是延伸 Search、Maps、Flights 這些現有入口」，以及「Google 的目標是互動、營收，還是防守」。再問地區與平台、休閒或商務、有沒有限制（例如是否直接賣訂位、反壟斷審查）。
2. **定義使用者**：旅遊太大，先挑一群，例如「和朋友一起規劃休閒旅行的人」，並說明為什麼是他們。
3. **結構化分析**：盤點 Google 已經有什麼。依該文章的分析，Google 擅長探索和比較，弱在多人共同規劃和旅途中的協助。
4. **提出方案**：給三個由小到大的解法，只深談一個，並說明你放棄什麼。
5. **定義成功**：選一個會因為目標達成才動的主指標，再配兩三個護欄指標（例如退款、使用者回報的規劃時間）。

### 範例回答（面試時可以這樣講）

> **先縮小範圍**。我先確認兩件事：這是新產品還是延伸現有的 Search 和 Maps？Google 這次最在意的是長期使用，還是營收？假設你說新產品、看重長期價值，我會先挑休閒旅行，因為商務旅行的買家是公司，不是旅客，這塊不是 Google 的強項。
>
> **只挑一群人，只挑一個痛點**。我選「和朋友一起規劃的旅行者」。Google 在探索和比較很強，但一群人要決定去哪、住哪、行程怎麼排，常常散在聊天群組、試算表和連結裡，這是現有產品沒有接住的地方。我會選「多人一起決定」這個痛點，因為每趟旅行都會遇到，而且一個人發起就會把其他人帶進來。
>
> **解法和取捨**。我會提三個：在 Maps 的收藏清單裡加共同編輯、在分享的行程中加投票、做一個獨立的群組規劃 app。我最看好第一個，因為它借用現有使用者，不需要另外拉人下載。你一定會問我為什麼不會像 Google Trips 一樣被收掉，所以我會先說明：我的版本放在 Maps 裡，不是一個要自己養使用者的獨立 app。主指標我看「完成共同規劃的行程數」，護欄看編輯衝突和分享後的退出率。

### 自我核對清單

| 核對項目 | 有提到？ |
|---------|---------|
| 先問目標與範圍，沒有一開始就講功能 | |
| 只選一群使用者，並說明理由 | |
| 從使用者流程找到痛點，不是憑空列清單 | |
| 提出多個解法並說出放棄了什麼 | |
| 回答了「公司以前做過類似產品」的追問 | |
| 加分項：提到公司現有資產與外部限制（例如法規） | |

## 今日案例

**Google Trips：專用旅遊 app 為什麼被併回 Search 和 Maps**

Google Trips 在 2016 年上線，會從 Gmail 抓取航班和飯店確認信，整理成行程，然後在 2019 年關閉，功能併入 Search 和 Maps（CrackPMInterview 整理）。對面試的人來說，這個案例重點不在細節，而在一個事實：公司曾經做過、而且收掉了類似產品，面試官就可能拿這件事追問。

**面試連結**：遇到「幫某公司做某個產品」的題目，先查這家公司以前有沒有做過類似的，並準備一句話回答「為什麼這次不一樣」。答案可以是放進既有產品而不是另開 app、鎖定不同的使用者，或是補上先前沒做到的環節。

## 延伸閱讀

- [Product Sense Interview Questions: The 5 Types and How to Answer Each](https://aakashg.com/product-sense-interview-questions) — 五種題型與七步驟回答結構
- [How to Approach OpenAI Product Sense Interview Questions](https://www.nancychu.co/post/openai-product-sense-interview-question) — 題目極度模糊、沒有現成使用者時，怎麼先退一步思考
- [Product Manager Case Study Framework: 7 Steps, 1 Example](https://soreno.ai/articles/product-manager-case-study-framework) — 從目標到主指標加護欄指標的完整順序

## 參考資料

- [Build a Travel Product for Google: A Complete Product Design Walkthrough](https://crackpminterview.com/p/product-design-questions-build-travel-product-for-google) — 練習題、澄清問題、Google 在旅遊的強弱，以及案例中 Google Trips 的時間線
- [Product Sense Interview Questions: The 5 Types and How to Answer Each](https://aakashg.com/product-sense-interview-questions) — 框架一 CIRCLES 的七個步驟
- [How to Approach OpenAI Product Sense Interview Questions](https://www.nancychu.co/post/openai-product-sense-interview-question) — 框架提醒中「先退一步想新能力」的說法
- [Product Manager Case Study Framework: 7 Steps, 1 Example](https://soreno.ai/articles/product-manager-case-study-framework) — 主指標加護欄指標的建議
- [PM Interview Prep Guide: Questions & Examples](https://pmmockr.com/pm-interview-preparation-guide) — 框架二的兩種開頭對照
