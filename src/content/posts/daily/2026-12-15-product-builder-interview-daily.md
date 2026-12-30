---
title: "Product Builder 面試日練 — 2026-12-15：Metrics & Analytics"
date: 2026-12-15
category: daily
type: digest
tags: [product-builder-interview, daily, metrics]
lang: zh-TW
description: "Metrics 日練：曝光和點擊都漲、訂單卻跌的搜尋改版題，先排除資料問題、再拆漏斗、最後設計實驗；案例是 DoorDash 面試回報中的商家自動備餐情境。"
tldr: "指標題的順序是先確認資料沒壞，再拆漏斗找出斷點，最後才談原因和實驗。上線後漏斗上游漲、下游跌時，用主指標加護欄指標回答要不要回滾，並事先講明實驗樣本數和停止條件。"
series:
  name: "Product Builder 面試日練"
  order: 118
---

> :globe: [English version](/posts/daily/2026-12-15-product-builder-interview-daily-en)

## 今日主題

Metrics 題考的不是你背了多少指標，而是看到一組互相矛盾的數字時，能不能有順序地判斷。常見的版本有兩種：一個指標突然掉了，你怎麼找原因；或是一項改版上線了，數字有漲有跌，你要不要回滾。面試官在看你會不會先懷疑資料、會不會把問題拆到漏斗的某一步，以及講到實驗時有沒有把樣本數和停止條件先定好。

## 核心框架速記

### 框架一：指標下滑的五步順序

這個順序是 VirtualInterview 整理的答題框架，不是業界標準，但每一步都對應一種常見的失誤。開口前先把順序講出來，面試官才跟得上，也能在中途幫你修正方向。

| 步驟 | 做什麼 | 避免什麼失誤 |
|---|---|---|
| 1. 釐清 | 這個指標怎麼定義？定義有沒有改過？拿哪一週比哪一週？12% 是不是本來就在正常波動範圍？ | 對一個其實沒掉的數字找原因 |
| 2. 檢查資料 | 這週有沒有改過埋點、資料管線有沒有延遲？ | 把紀錄壞掉當成使用者行為改變 |
| 3. 內部或外部 | 內部：改版、改價、頁面壞掉、行銷活動結束。外部：假日、競品上線、作業系統更新 | 只看自己的產品，漏掉外部因素 |
| 4. 切分 | 平台、國家、新舊使用者、流量來源，以及漏斗卡在哪一步 | 停在總數，沒有定位 |
| 5. 假設與決定 | 說出最可能的原因、一個能驗證它的檢查，以及今天要做什麼 | 列二十種可能卻不下判斷 |

### 框架二：實驗要先設計，再看結果

| 項目 | 要先定好什麼 |
|---|---|
| 假設 | 能被你選的指標證偽 |
| 主指標與護欄指標 | 一個主指標，加上會被誤傷的指標（例如載入時間、錯誤率、退款） |
| 隨機單位 | 通常是使用者，不是頁面瀏覽 |
| 樣本數與期間 | 上線前先算好，期間湊到整週，讓平日和週末都有 |
| 停止條件 | 跑到預定樣本數；除非護欄指標明顯惡化 |

樣本數有一個好記的粗估：每組 n 約等於 16σ²／δ²，δ 是你想偵測的最小差異，σ² 是變異數（轉換率 p 的 σ² 是 p(1−p)）。基準轉換率 10%、想偵測 0.5 個百分點的差異，每組約需 57,600 人（出自 Evan Miller 的公式，由 VirtualInterview 引用）。另一個要記的數字是「偷看」：反覆檢查、一達顯著就停，可以把名目 5% 的偽陽性率推到 26.1%。

## 今日練習題

### 題目

你是搜尋團隊的產品資料科學家。新的排序演算法已經對 100% 使用者上線，上線後：搜尋曝光 +12%、商家頁點擊 +15%、訂單 -3%、營收 -2%、顧客滿意度 -4%。

面試官追問：你會提出哪些假設？還要什麼資料？要回滾還是繼續觀察？怎麼設計實驗驗證你最看好的假設？要盯哪些護欄指標？

（來源：PracHub 上轉載的 DoorDash 資料科學家面試回報，原始來源為 Interview Query，回報時間 2026 年 7 月）

### 拆解思路

1. **釐清與查資料**：先問改版是什麼時候上線的、是不是同時有別的變更；確認訂單和滿意度的埋點沒有一起改過。
2. **拆漏斗**：曝光 → 點擊 → 下單，上游漲、下游跌，代表斷點在點擊之後。看點擊進去的商家頁，轉換率是不是掉了。
3. **提假設**：排序把更多「好點但不適合下單」的結果放前面（相關性變差）、新排序偏向特定商家或類別、頁面載入或可用商家變少。每個假設配一個能檢驗它的切分。
4. **決定與實驗**：全量上線已經沒有對照組，所以先用上線前後和分群比較；要驗證就把一部分流量切回舊排序，當作保留組。
5. **護欄**：訂單、營收、滿意度、客服聯繫率；並說明什麼條件下你會直接回滾。

### 範例回答（面試時可以這樣講）

> **先確認這不是資料問題**。我先問改版什麼時候上線、同一週有沒有別的變更，再確認訂單和滿意度的埋點沒改過。曝光和點擊漲、訂單跌，這個組合很不尋常，在解釋之前我會先懷疑數字。
>
> **再把問題定位到漏斗的一步**。曝光漲 12%、點擊漲 15%，所以人是進來了，問題在點擊之後：商家頁到下單的轉換率下降。我會依平台、新舊使用者、類別切開，看是整體掉，還是集中在某一群。我最看好的假設是新排序拉高了點擊，卻沒有拉高相關性，使用者點進去發現不合適就離開，這也符合滿意度下降 4%。
>
> **決定與實驗**。訂單、營收、滿意度三個核心指標同時往下，我傾向先把受影響最大的流量切回舊排序。然後把流量切成新舊兩組，主指標看每次搜尋的下單數，護欄看營收、滿意度和客服聯繫。樣本數和期間我會先算好、湊整週，除非護欄明顯惡化，不然不提前停，避免偷看造成偽陽性。

### 自我核對清單

| 核對項目 | 有提到？ |
|---------|---------|
| 先確認資料沒壞、有沒有同時的其他變更 | |
| 把問題定位到漏斗的哪一步，而不是停在總數 | |
| 提出不只一個假設，且每個都有檢驗方式 | |
| 對「回滾或觀察」給出明確判斷和理由 | |
| 實驗有主指標、護欄指標、樣本數與停止條件 | |
| 加分項：點出全量上線後沒有對照組，要自己建立保留組 | |

## 今日案例

**DoorDash 面試情境：商家備餐自動化，顧客更滿意，小商家卻掉流量**

同一份 DoorDash 資料科學家面試回報裡還有第三題：產品團隊讓餐點在商家接單後自動開始備餐，不再需要商家手動按「開始備餐」。上線後平均送達時間少 2 分鐘、顧客滿意度 +5%，但商家客訴大量增加，小商家回報曝光減少 40%、營收下降。這是面試題裡的假設情境，不是 DoorDash 公開的產品決策。

**面試連結**：這種題目考的是兩邊指標相反時怎麼取捨。可以先說出兩邊各自的主指標與護欄，再查客訴是不是由這項功能造成（例如比較有無啟用的商家），最後在「全部回滾、部分回滾、保留」三個選項中選一個，並說明怎麼向主管講：先給結論，再給數字，最後說清楚你還不知道什麼。

## 延伸閱讀

- [Data Science Case Study Interview: Two Worked Cases](https://virtualinterview.ai/articles/data-science-case-study-interview) — 指標下滑和 A/B 測試兩個完整示範，附樣本數與偷看問題
- [Quantitative Product Management: Using Statistics to Drive Decisions & Interview Answers](https://product-managers.blog/quant-pm) — 一般 PM 面試怎麼談統計，不需要寫程式
- [DoorDash Data Scientist interview with four SQL problems and a case](https://prachub.com/interview-experiences/doordash-data-scientist-interview-with-four-sql-problems-and-a-case-4871) — 今天練習題的原始面試回報，還有另外兩題

## 參考資料

- [DoorDash Data Scientist interview with four SQL problems and a case](https://prachub.com/interview-experiences/doordash-data-scientist-interview-with-four-sql-problems-and-a-case-4871) — 練習題與案例的三個情境，回報時間 2026 年 7 月，來源為 Interview Query
- [Data Science Case Study Interview: Two Worked Cases](https://virtualinterview.ai/articles/data-science-case-study-interview) — 框架一的五步順序、框架二的設計項目、樣本數公式與偷看的 26.1%
- [Quantitative Product Management: Using Statistics to Drive Decisions & Interview Answers](https://product-managers.blog/quant-pm) — 延伸閱讀中對 PM 面試統計要求的說明
- [ByteDance Data PM Interview Questions 2026: Complete Guide](https://product-managers.blog/bytedance-data-pm-interview-questions-2026) — 資料題要先釐清商業目標，再談假設、指標與驗證計畫
