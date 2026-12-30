---
title: "Product Builder 面試日練 — 2026-12-19：Technical PM"
date: 2026-12-19
category: daily
type: digest
tags: [product-builder-interview, daily, technical-pm]
lang: zh-TW
description: "Technical PM 日練：被問「舊 API 要下架」時，先看日誌再談時程，並練習把「資料偶爾過期可以嗎」當成產品問題回答。"
tldr: "Technical PM 面試要把介面與遷移當成產品決策：下架舊 API 前先用日誌找出誰還在用，新舊版並行並公告時程；被問資料偶爾過期可不可以，先問哪些情境會傷到使用者。"
series:
  name: "Product Builder 面試日練"
  order: 122
---

> :globe: [English version](/posts/daily/2026-12-19-product-builder-interview-daily-en)

## 今日主題

Technical PM 的產品常常離程式碼很近：對外的 API、內部的平台、支付或資料管線。Natively 整理的說法是，介面、可靠度和遷移都是產品決策，你要以同儕身分和工程師一起做，而不是丟需求過去。今天練兩種最常見的題型：下架舊介面，以及一致性取捨。

## 核心框架速記

### 框架一：介面遷移四步

| 步驟 | 做什麼 | 面試時怎麼說 |
|---|---|---|
| 1. 看日誌 | 誰還在呼叫、流量集中在誰 | 「先拉九十天日誌，不憑感覺排時程」 |
| 2. 並行 | 新版與舊版同時存在 | 「v2 和 v1 並行，不強迫一天切換」 |
| 3. 公告 | 時程寫進 changelog 與回應標頭，主要使用者直接聯絡 | 「流量大的帳號一對一處理」 |
| 4. 收尾 | 對剩下的帳號確認是否真的不再需要 | 「關掉前逐一確認」 |

### 框架二：一致性是產品問題

問「資料偶爾過期可以嗎」，不要直接談資料庫。先問過期會傷到誰：帳戶餘額或庫存會出事，搜尋索引晚幾分鐘多半沒人察覺。能指出「哪裡不能錯、哪裡可以慢」，就是把技術取捨翻成使用者語言。

## 今日練習題

### 題目

「工程團隊想在一個月內關掉舊的報表 API，因為它回傳沒有分頁的大量資料，造成多數逾時。你怎麼處理？」

（來源：自擬題，情境改寫自 Natively 的 Technical PM 題庫）

### 拆解思路

1. **釐清**：舊 API 現在有哪些人用、各自流量多少，工程師要的是「一個月」還是「不再逾時」。
2. **定義使用者**：外部開發者與內部團隊要分開看。
3. **提出方案**：發布有分頁的新版與舊版並行，訂出明確時程。
4. **取捨**：一個月太趕，但舊版不能無限期留著。先限制舊版的資料量，也是一種折衷。
5. **定義成功**：舊版流量下降比例、逾時次數、遷移前後的客訴。

### 範例回答（面試時可以這樣講）

> **我先看日誌，再談時程**。我會拉最近九十天的呼叫紀錄，看有多少帳號還在用，流量是不是集中在少數幾個。這決定一個月夠不夠。
>
> **接著並行，不一刀切**。我會發布有分頁的 v2，讓 v1 繼續跑，把半年的時程寫進 changelog 和回應標頭，並直接聯絡流量最大的那幾個帳號，附上遷移指南和範例程式。
>
> **最後收尾要確認**。關掉之前，我會逐一和剩下的帳號確認他們真的不再需要，並用 v1 流量下降比例和逾時次數判斷成功。

### 自我核對清單

| 核對項目 | 有提到？ |
|---------|---------|
| 先看日誌，找出誰還在用 | |
| 新舊版並行，不一刀切 | |
| 公告時程並直接聯絡大戶 | |
| 區分外部開發者與內部團隊 | |
| 成功指標：流量下降、逾時次數 | |
| 加分項：關掉前逐一確認 | |

## 今日案例

**Datadog PM 面試：為什麼做成 API，而不是 MCP server**

PracHub 整理的 2026 年面試回報中，Datadog 的最終輪有一關專測工程協作。有候選人被問到，為什麼把某個能力做成 API，而不是 MCP server。指南的建議是：挑兩三個自己做過的專案，說明考慮過哪些選項、為什麼選這個、代價是什麼（開發時間、延遲、維護、誰能使用），以及現在會改什麼。

**面試連結**：任何技術決策都可能被追問「為什麼不用另一種」。事先為自己的專案寫好「選項、代價、現在會怎麼改」三行。

## 延伸閱讀

- [Technical Product Manager Interview Questions (Natively)](https://heynatively.com/interview-questions/technical-product-manager) — 介面、遷移、取捨與工程協作題庫
- [Datadog Product Manager Interview Guide (PracHub)](https://prachub.com/interview-guide/datadog-product-manager-interview-guide) — 四輪最終面試與 PM 系統設計結構

## 參考資料

- [Technical Product Manager Interview Questions (Natively)](https://heynatively.com/interview-questions/technical-product-manager) — 框架一、框架二與練習題情境
- [Datadog Product Manager Interview Guide (PracHub)](https://prachub.com/interview-guide/datadog-product-manager-interview-guide) — 今日案例
- [System Design for Product Managers (System Design Handbook)](https://www.systemdesignhandbook.com/blog/system-design-for-product-managers/) — 先釐清問題再談取捨的答題結構
