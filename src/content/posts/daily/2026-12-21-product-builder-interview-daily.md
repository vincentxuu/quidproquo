---
title: "Product Builder 面試日練 — 2026-12-21：Product Sense"
date: 2026-12-21
category: daily
type: digest
tags: [product-builder-interview, daily, product-sense]
lang: zh-TW
description: "Product Sense 日練：「幫通勤族設計一個產品」用「目標、使用者、問題、方案、衡量」五步回答，重點是敢把三個痛點砍成一個；案例是 Instagram 從 Burbn 只留下一件事。"
tldr: "Product Sense 題在考你能不能把模糊題目收斂成「這群人、這個痛點、這個可驗證的指標」；選一個使用者、砍掉其他問題、說出你放棄了什麼，比想出最炫的點子更重要。"
series:
  name: "Product Builder 面試日練"
  order: 124
---

> :globe: [English version](/posts/daily/2026-12-21-product-builder-interview-daily-en)

## 今日主題

Product Sense 題（「設計一個給 X 的產品」「怎麼改善 Y」）看起來像創意測驗，其實是在看判斷力：選哪群人、解哪個問題、放棄什麼。面試官整場都在問自己一件事：我敢不敢讓這個人在我的團隊做產品決策。最常見的失分是還沒選使用者就開始講功能，前兩分鐘就報出四個點子。

## 核心框架速記

**五步口說版**（多篇 2026 年面試指南都收斂到類似順序，邊做邊說出口）：

| 步驟 | 要做的事 | 一句話示範 |
|---|---|---|
| 1 目標 | 問清楚目標，問完就承諾一個假設 | 「我假設目標是週活躍天數，不是營收，可以嗎？」 |
| 2 使用者 | 依行為分群，選一群並說理由 | 「先看第一週的新使用者，因為流失多半發生在這裡」 |
| 3 問題 | 列 2–3 個痛點，只留一個 | 「頻率高、痛感強、現有替代方案差的那個」 |
| 4 方案 | 3 個做法要真的不同，推薦一個 | 「輕、中、重三種，我先做輕的，原因是…」 |
| 5 衡量 | 一個主指標加一個護欄指標 | 「主指標看完成率，護欄看客服來電不能上升」 |

**CIRCLES** 可以當檢查表：它的 Identify 和 Report 逼你先講使用者，Cut through prioritization 逼你做取捨，Summarize 逼你以建議收尾，而不是丟一份選單給面試官。框架是鷹架，不是稿子，背稿子的人一被打斷就垮。

## 今日練習題

### 題目

「你是公車通勤族 App 的 PM，請設計一個產品，幫助每天搭公車上下班的人。」(來源: 自擬，依 2026 年常見的 Product Sense 題型改寫)

### 拆解思路

1. **釐清問題**：問目標（留存、成長還是營收）、市場（哪個城市）、時間範圍；對方說「由你決定」就停止追問，說出假設往下走。
2. **定義使用者**：依行為而不是人口特徵分群，例如固定班次通勤、轉乘多次、偶爾搭乘、行動不便。選一群，把理由綁回目標。
3. **結構化分析**：走過這群人的一天，列出痛點（不知道車何時到、擔心趕不上轉乘、尖峰客滿），依頻率、痛感、現有替代方案排序，只留一個。
4. **提出方案**：給三個機制不同的方案，比較價值與成本，推薦一個，並說為什麼另外兩個先不做。
5. **定義成功**：一個主指標、一個護欄指標，再說你最擔心的風險。

### 範例回答（面試時可以這樣講）

> **先對目標。** 我先確認一件事：這個 App 現在最想要的是每週使用天數，還是新使用者？如果沒有偏好，我假設是「固定通勤者的每週使用天數」，這樣我們談的是留存。
>
> **再選人和問題。** 通勤族裡我選「每天需要轉乘一次的人」，因為他們一天有四次決策點，一次沒接上就整趟延誤，痛感比單程直達的人高很多。他們現在的做法是同時開兩個 App 加上看站牌，最痛的是「我這班到站時，下一段的車還趕得上嗎」。
>
> **方案與取捨。** 輕的是轉乘提醒推播；中的是依即時到站預測重新算轉乘；重的是改成跨路線的整趟旅程規劃。我先做輕的，因為它一週內就能驗證「使用者想要被提醒」這個假設，後兩個等看到提醒真的改變行為再投資。代價是我暫時不處理尖峰客滿，這群人也會因此覺得我們沒解決全部問題。
>
> **衡量。** 主指標是轉乘成功率，也就是收到提醒的人準時接上下一班的比例；護欄是推播關閉率，超過某個水位代表我們在打擾而不是幫忙。

### 自我核對清單

| 核對項目 | 有提到？ |
|---------|---------|
| 先問目標，並承諾一個假設 | |
| 依行為分群，只選一群且理由綁回目標 | |
| 痛點排序後只留一個，明講砍掉哪些 | |
| 三個方案機制不同，並說明為什麼先做其中一個 | |
| 主指標加護欄指標 | |
| 加分：說出一個你會推翻自己建議的證據 | |

## 今日案例

**Instagram：從 Burbn 的一堆功能只留下一件事**

Instagram 的前身 Burbn 是類似 Foursquare 的打卡 App，創辦人 Kevin Systrom 說它「令人困惑、沒有差異、又慢」，少數人用得很兇，其他人一進來就走。團隊問自己：如果只能留一個核心功能，會是什麼？他們發現大家最常做的是分享照片，於是砍掉與照片無關的功能，把重心放在手機照片太醜、濾鏡太貴太笨重這類問題上（打卡仍保留，但退成附屬功能）。Systrom 的原話是：定義產品的不是你做什麼，而是你不做什麼。

**面試連結**：被問「你怎麼從一堆想法裡選」時，這個案例示範了兩件事：用實際行為（使用者真的在做什麼）而不是設計預期來找問題，以及把「砍掉的功能清單」當作決策的一部分講出來。

## 延伸閱讀

- [Product Sense: The PRODUCT Framework for PMs](https://arshadali.dev/product-management/2026/11/25/product-sense-product-framework) — 用「從一個被丟掉的牛奶紙盒開始」示範先問「上一次發生是什麼情況」，再決定要不要做。
- [The CIRCLES Method for PM Interviews: Is It Still Useful in 2026?](https://pminterviewai.com/blog/circles-method-pm-interview) — 把 CIRCLES 放進一場完整的模擬面試，標出哪裡有用、哪裡不夠。
- [Product Sense Interview: The 2026 Guide](https://pminterviewai.com/product-sense-interview) — 說明這一輪實際在檢查的四件事：使用者判斷、問題選擇、方案收斂、衡量與取捨。

## 參考資料

- [Distilled From Burbn, Instagram Makes Quick Beautiful Photos Social (TechCrunch, 2010)](https://techcrunch.com/2010/09/20/instagram) — 案例：Burbn 到 Instagram 的轉向，「專注把一件事做好」。
- [Kevin Systrom on Instagram's meteoric rise (The Next Web, 2011)](https://thenextweb.com/news/kevin-systrom-on-instagrams-meteoric-rise-and-when-is-it-coming-to-android-interview) — 案例：Burbn 的問題、只留一個核心功能、「不做什麼定義產品」。
- [Product Sense: The PRODUCT Framework for PMs](https://arshadali.dev/product-management/2026/11/25/product-sense-product-framework) — 核心框架：問題與解法分離、證據與假設。
- [Product Sense Interview: The 2026 Guide](https://pminterviewai.com/product-sense-interview) — 面試官評分的四件事。
- [Product manager interview questions (2026)](https://interviewcopilot.io/blog/product-manager-interview-questions) — 五步口說版：目標、使用者、問題、方案、衡量。
