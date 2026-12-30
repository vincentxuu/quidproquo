---
title: "Product Builder 面試日練 — 2026-12-08：Metrics & Analytics"
date: 2026-12-08
category: daily
type: digest
tags: [product-builder-interview, daily, metrics]
lang: zh-TW
description: "Metrics 日練：用「結帳轉換率突然掉了」練習先確認指標可不可信、再拆使用者組成、最後才談產品原因；案例是 Bing 一個被擱置半年的廣告標題實驗，讓營收增加 12%。"
tldr: "指標掉了不要先猜產品出問題：先對齊定義與計算方式，確認數字可信，再拆組成變化，最後才找行為原因；每個提議都要說出「看到什麼結果會推翻它」。"
series:
  name: "Product Builder 面試日練"
  order: 111
---

> :globe: [English version](/posts/daily/2026-12-08-product-builder-interview-daily-en)

## 今日主題

Metrics 題最常見的兩種問法：「某個指標掉了，你怎麼查？」和「這個實驗結果怎麼讀？」。面試官想看的不是你背了多少指標名稱，而是你會不會在下結論之前，先確認數字本身可不可信，再決定下一步查什麼。今天練前者，順帶複習實驗該先決定哪些事。

## 核心框架速記

### 指標異常的四步調查

| 步驟 | 要問的事 | 例子 |
|------|---------|------|
| 1. 對齊定義 | 分子、分母、比較區間各是什麼？ | 分母是人、工作階段，還是結帳次數？成功是授權還是入帳？ |
| 2. 確認數字可信 | 量測有沒有掉資料或重複？ | 用另一個來源（如訂單資料庫）按唯一 ID 對帳 |
| 3. 拆組成 | 是哪群人的比例變了，還是每群的表現都變了？ | 平台、新舊使用者、流量來源 |
| 4. 找行為原因 | 真正的使用者行為有沒有變？ | 只有前三步都排除，才進到產品改版或付款流程問題 |

### 實驗前要先決定的事

一個主要指標、2–4 個護欄指標、最小可偵測效果（MDE）、樣本數。這些要在上線前定好，不是看到結果再挑。結果混合時，回到事前定好的主要指標與護欄做決定。

## 今日練習題

### 題目

「昨天結帳轉換率掉了，你會怎麼做？」

（來源：自擬，題型參考 PracHub 的 metric-drop 練習文章；文中數字皆為練習用假設）

### 拆解思路

1. **釐清問題**：問分子分母的定義、掉了多少、跟哪段時間比。要分清絕對與相對變化：52% 掉到 40.8%，是掉 11.2 個百分點，約相對下降 21.5%。
2. **檢查量測**：用另一個來源對帳。假設儀表板用前端確認事件，而訂單系統有獨立的入帳紀錄，就按唯一結帳 ID 比對，並去除重複事件。
3. **拆組成**：用平台、流量來源、新舊使用者切分。每個平台的轉換率沒變、只是低轉換族群占比變高，整體也會下降。
4. **提出下一步並說明分支**：每個要求資料的提問都講出結果如何改變行動，例如「如果對帳後兩邊一致，我才會去查真實流失」。
5. **定義行動**：決定是修量測、調整報表口徑，還是回頭看產品流程；不要在證據不足時就建議回滾。

### 範例回答（面試時可以這樣講）

> **先對齊定義**：我想先確認「結帳轉換率」的分母是結帳次數還是人數，成功是以訂單入帳為準還是前端事件。我也會把比較區間換成兩段等長、已經結算完的日子，避免把週間效應或延遲入帳當成下降。
>
> **先驗證數字**：我會請資料團隊按唯一結帳 ID，比對前端完成事件和訂單系統的入帳紀錄。如果入帳數量比事件多，代表一部分下降是量測掉資料，不是客戶沒下單；如果兩邊一致，才表示是真的少了訂單。
>
> **再拆組成與下一步**：接著按平台和流量來源切。如果每個平台的轉換率都沒變，只是行動裝置占比變高，那整體下降是組成變化，我會再查是不是新的廣告帶來了流量。如果某個平台內部轉換率真的掉了，我才進到那個平台的版本與付款流程。在這之前我不會建議回滾。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 對齊分子、分母、比較區間 | |
| 區分絕對與相對變化 | |
| 先驗證量測，再談產品原因 | |
| 用平台、來源等維度拆組成 | |
| 每個提問都說出結果如何改變下一步 | |
| 加分項：說明何時不該只看整體數字 | |

## 今日案例

**Bing：一個被擱置半年的廣告標題改動，實驗後營收增加 12%**

2012 年，一位 Microsoft 員工提議修改 Bing 顯示廣告標題的方式。這個改動只要工程師幾天的時間，但在數百個點子裡被判定為低優先，擱置了六個月以上。後來有工程師因為成本低而發起 A/B 實驗，幾小時內營收異常偏高，觸發了「好得不像真的」警報。分析後確認營收增加 12%，以美國一年計算超過一億美元，而且沒有損害關鍵的使用者體驗指標。（Kohavi 與 Thomke，HBR）

**面試連結**：這個案例可以回答「你怎麼排優先順序」或「為什麼要做實驗」。重點有兩個：直覺會誤判價值，所以低成本的點子應該先測；而「好得不像真的」的結果，第一步是查量測有沒有出錯，這正是今天調查框架的第二步。

## 延伸閱讀

- [Root Cause Analysis Interview Questions for Product Managers: Diagnose a Metric Drop](https://prachub.com/resources/root-cause-analysis-interview-questions-for-product-managers-diagnose-a-metric-drop) — 結帳轉換率下降的完整練習，含對帳與平台組成的分解
- [A/B Testing for Product Managers: Sample Size, Power & AI](https://www.technomanagers.com/p/ab-testing-for-product-managers) — 假設寫法、主要指標與護欄、樣本數與何時不該做 A/B 測試
- [The Surprising Power of Online Experiments](https://hbr.org/2017/09/the-surprising-power-of-online-experiments) — Kohavi 與 Thomke 談線上實驗，Bing 案例的原文

## 參考資料

- [Root Cause Analysis Interview Questions for Product Managers: Diagnose a Metric Drop](https://prachub.com/resources/root-cause-analysis-interview-questions-for-product-managers-diagnose-a-metric-drop) — 四步調查、絕對與相對變化、對帳與組成變化的說法
- [A/B Testing for Product Managers: Sample Size, Power & AI](https://www.technomanagers.com/p/ab-testing-for-product-managers) — 實驗前要先決定的事（主要指標、護欄、MDE、樣本數）
- [The Surprising Power of Online Experiments](https://hbr.org/2017/09/the-surprising-power-of-online-experiments) — 今日案例的事實來源：Bing 廣告標題實驗與 12% 營收增幅
