---
title: "Product Builder 面試日練 — 2026-12-12：Technical PM"
date: 2026-12-12
category: daily
type: digest
tags: [product-builder-interview, daily, technical-pm]
lang: zh-TW
description: "Technical PM 日練：網路逾時、客戶重打 API，會不會重複扣款？用「操作是否安全重試」的判斷框架，拆解一道付款 API 的面試題，案例看 Stripe 的 idempotency key 怎麼設計。"
tldr: "面試官問付款 API 被重試會不會重複扣款，先分清哪些操作天生可重試、哪些要靠 idempotency key，再說明 key 的保存期限、參數比對與併發處理，並用重複扣款率與重試成功率衡量。"
series:
  name: "Product Builder 面試日練"
  order: 115
---

> :globe: [English version](/posts/daily/2026-12-12-product-builder-interview-daily-en)

## 今日主題

Technical PM 面試不會要你寫程式，但常會問「客戶網路斷了又重打一次，會發生什麼事」。這類題目看的是你有沒有把失敗當成常態來設計產品：重試一定會發生，問題是重試之後，結果是同一件事做一次，還是做兩次。今天練的就是這個判斷，以及怎麼把它講成 PM 能負責的決策，而不是丟給工程師處理。

## 核心框架速記

### 框架一：操作能不能安全重試

先把 API 動作分成兩類，再決定要不要加保護：

| 類型 | 例子 | 重試後果 | 做法 |
|---|---|---|---|
| 天生可重試 | GET 讀取、PUT 寫入絕對狀態、DELETE | 結果一樣 | 不用額外機制 |
| 有副作用、不可重試 | POST 建立訂單、扣款、寄通知 | 可能做兩次 | 要求客戶帶 idempotency key |

面試時一句話可以這樣講：「我會先問這個動作重打一次會不會多一筆，會的話就一定要有 idempotency key。」

### 框架二：idempotency key 的四個設計決定

1. **誰產生 key**：由客戶端產生，例如隨機 UUID，伺服器用它辨認「這是同一次請求的重試」。
2. **key 保存多久**：太短，客戶晚點重試就重複執行；太長，儲存成本上升。
3. **參數不同怎麼辦**：同一個 key 但請求內容不同，要明確報錯，避免客戶誤用。
4. **併發怎麼處理**：兩個相同請求同時到達，要先原子地佔住 key 再執行，不能「先查有沒有、再做事、最後存 key」，中間的空隙會讓兩次都通過。

## 今日練習題

### 題目

「你是一個付款 API 的 PM。客戶回報，行動網路不穩時，他們的結帳流程偶爾會對同一個訂單重複扣款。你會怎麼處理？」

（來源：自擬題，根據常見的技術 PM 面試情境，如 Mettlespark 與 PracHub 整理的 API 設計與重試題型）

### 拆解思路

1. **釐清問題**：重複扣款是客戶端重試造成，還是我們伺服器自己重送？發生在哪個端點？比例多高？
2. **定義使用者**：受影響的是誰（最終消費者被多扣、商家要處理退款與客訴），哪一方的損失最大。
3. **結構化分析**：用框架一判斷，扣款是有副作用的 POST，需要 idempotency key；再用框架二決定四個設計細節。
4. **提出方案**：先讓扣款端點要求或強烈建議帶 key，文件寫清楚怎麼產生；舊客戶不強制，避免破壞相容性，但在新版 SDK 預設自動帶。
5. **定義成功**：重複扣款率、重試後成功率、帶 key 請求的比例，並設防線指標，例如 API 延遲與誤判為重複的次數。

### 範例回答（面試時可以這樣講）

> **我先確認問題在哪裡**。重複扣款通常是網路逾時後客戶端重打，伺服器不知道這是同一次請求。所以我會先看這些案例是不是都發生在逾時之後，並確認是哪個端點，比例是多少。
>
> **接著我判斷這是不是該用 idempotency key 的情境**。扣款是有副作用的 POST，重打會多一筆，所以需要。我會要求客戶端為每次扣款帶一個唯一 key，伺服器第一次執行時存下結果，之後同一個 key 的重試直接回傳原結果，不再扣款。另外要和工程師對齊三件事：key 保存多久（Stripe 是至少 24 小時）、同一個 key 但參數不同時要報錯、兩個相同請求同時到達時要先原子地佔住 key。
>
> **最後講推出方式與指標**。舊客戶不強制，避免一次破壞整合；新版 SDK 預設自動帶 key，文件放在顯眼處。我看三個數字：重複扣款率要降到接近零，重試後成功率要升，帶 key 的請求比例要持續成長。同時盯延遲和誤擋率，確認沒有為了安全犧牲正常請求。

### 自我核對清單

| 核對項目 | 有提到？ |
|---------|---------|
| 先釐清重複是客戶端重試還是伺服器重送 | |
| 分清哪些操作天生可重試、哪些要 key | |
| key 的保存期限、參數比對、併發處理 | |
| 舊客戶的相容性與推出方式 | |
| 成功指標與防線指標 | |
| 加分項：說明為什麼不能「先查再做再存」 | |

## 今日案例

**Stripe：用 idempotency key 讓付款可以安全重試**

Stripe 的 API 文件說明，建立或更新物件時可以帶 `Idempotency-Key`，連線出錯時就能安全重打，不會建立第二個物件或重複更新。key 由客戶端產生，Stripe 建議用 V4 UUID，長度上限 255 字元，也提醒不要拿 email 這類敏感資料當 key。API v1 會保存第一次請求的狀態碼與回應內容，同一個 key 的重試直接回傳，連 500 錯誤也一樣；key 至少 24 小時後才會被清除。系統還會比對重試的參數，和原請求不同就報錯，避免誤用。所有 POST 都能帶 key，GET 與 DELETE 因為本來就是冪等的，帶了也沒效果。

**面試連結**：回答任何「重試會發生什麼」的題目，都可以借用這組設計：key 由客戶端產生、結果被保存、參數要比對、有保存期限。

## 延伸閱讀

- [API Design for System Design Interviews: REST vs GraphQL vs gRPC, Pagination, Idempotency and Versioning](https://layoffready.in/system-design/api-design.html) — 含 idempotency key 的原子佔位寫法，以及 5 分鐘面試清單
- [Technical Product Manager interview questions in 2026, and what employers test](https://mettlespark.com/interviews/technical-product-manager) — 技術 PM 常見題型與出題意圖

## 參考資料

- [Idempotent requests - Stripe API Reference](https://docs.stripe.com/api/idempotent_requests) — 今日案例：key 的產生、保存期限、參數比對與適用的 HTTP 方法
- [API Design for System Design Interviews](https://layoffready.in/system-design/api-design.html) — 框架二：併發時先原子佔住 key 再執行的說明
- [Technical Product Manager interview questions in 2026](https://mettlespark.com/interviews/technical-product-manager) — 練習題的出題情境與面試官意圖
