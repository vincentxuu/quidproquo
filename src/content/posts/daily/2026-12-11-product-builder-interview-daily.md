---
title: "Product Builder 面試日練 — 2026-12-11：Growth & Experimentation"
date: 2026-12-11
category: daily
type: digest
tags: [product-builder-interview, daily, growth]
lang: zh-TW
description: "Growth & Experimentation 日練：實驗輸了先找證據、不要編解釋；贏了要用 blackout 驗證，年底還要檢查勝利有沒有真的加總。案例是 Flo 的 onboarding 測試輸兩次後贏 23%。"
tldr: "面試官問你 A/B 測試輸了怎麼辦，別急著說再跑一次；先拆人群找證據，再改版重測，贏了還要用移除測試驗證，並在年底檢查各次勝利有沒有真的讓業務成長。"
series:
  name: "Product Builder 面試日練"
  order: 114
---

> :globe: [English version](/posts/daily/2026-12-11-product-builder-interview-daily-en)

## 今日主題

前兩次的週五練的是 growth loop 與病毒係數 k，今天換成面試官更愛追問的另一半：實驗做出來的結果，你敢不敢信。Growth PM 的工作不是多跑實驗，而是不被自己的實驗騙。面試常見的問法有三種：測試輸了怎麼辦、贏了能不能直接上、報表上的成長圖可不可以當成功證據。答得好的人不談工具，談的是如何把「我覺得」換成「我看到」。

## 核心框架速記

### 框架一：證據迭代，不是解釋迭代

測試輸了，團隊最容易做的事是編一個合理的解釋（設計不好、文案太長），然後再跑一輪。Flo 的 Mike Charniatsou 的說法是：解釋通常告訴你你想它是什麼，證據才告訴你該往哪裡看；解釋有無限多個，追著跑只會陷入一圈圈重測。規則很簡單：有新證據才改版重測，只有新解釋不准重跑。

| 步驟 | 做什麼 | 面試時怎麼說 |
|---|---|---|
| 1. 先確認測試有效 | 樣本比例、埋點、新奇效應 | 「我先排除測試本身的問題」 |
| 2. 拆人群找證據 | 看是誰被卡住、在哪一步掉 | 「我會按分群看漏斗，不看平均」 |
| 3. 用證據改版 | 針對被卡住的那群改 | 「這版是證據推出來的，不是猜的」 |
| 4. 贏了做 blackout | 把新東西拿掉再測一次 | 「拿掉會輸，才證明那個增幅是真的」 |

### 框架二：先分清相關與因果，再訂指標

GrowthBook 舉過一個例子：用過範例專案的團隊，付費機率是別人的兩倍，看起來該把範例塞給每個新帳號。但可能是本來就有明確專案的人，既願意試範例、也願意付費。要分辨，就要隨機指派，不能只看圖。指標也要定義在客戶重視的結果上（例如收到第一筆真的預約），不是動作本身（建立了幾個服務），不然你測的是自己塞進去的預設值。三個要點：

- 分母包含所有被指派的人，包含直接關掉引導的人。
- 同時指派實驗組與對照組，不要用「上個月 vs 這個月」，否則新的合作管道進來，成長圖會把功勞算給產品。
- 先寫下防線指標，例如退款、客訴，避免贏了單一步驟、輸了整個生命週期。

```diagram
title: 輸掉的測試：從編解釋到找證據
desc: 兩次測試各輸約 10%，團隊先靠解釋重跑；拆人群後發現約 75% 的人拿不到結果，改版後贏 23%，再用 blackout 驗證。
caption: 簡化示意；數字來自 Flo 的 Mike Charniatsou 在 Sub Club podcast 的自述。
step: 加入分辨更年期階段的步驟，測試輸約 10%
step: 憑設計猜測再跑一次，結果相同
step: 拆人群，發現約 75% 的人沒被分到任何階段
step: 與醫療團隊重寫問題、無法分類者直接進下一段，贏 23%
step: blackout 移除新步驟，測試輸，驗證增幅為真
---
<svg viewBox="0 0 440 150">
  <path class="dg-line" d="M88 56H112" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M200 56H224" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M312 56H336" marker-end="url(#arrow)" data-step="5"/>

  <g data-step="1 2">
    <rect class="dg-box" x="8" y="28" width="80" height="56" rx="6"/>
    <text class="dg-label" x="48" y="47" text-anchor="middle" dominant-baseline="central">測試輸</text>
    <text class="dg-sub" x="48" y="67" text-anchor="middle" dominant-baseline="central">輸兩次</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="112" y="28" width="88" height="56" rx="6"/>
    <text class="dg-label" x="156" y="47" text-anchor="middle" dominant-baseline="central">拆人群</text>
    <text class="dg-sub" x="156" y="67" text-anchor="middle" dominant-baseline="central">75% 沒分到</text>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--accent" x="224" y="28" width="88" height="56" rx="6"/>
    <text class="dg-label" x="268" y="47" text-anchor="middle" dominant-baseline="central">證據改版</text>
    <text class="dg-sub" x="268" y="67" text-anchor="middle" dominant-baseline="central">贏 23%</text>
  </g>

  <g data-step="5">
    <rect class="dg-box" x="336" y="28" width="92" height="56" rx="6"/>
    <text class="dg-label" x="382" y="47" text-anchor="middle" dominant-baseline="central">blackout</text>
    <text class="dg-sub" x="382" y="67" text-anchor="middle" dominant-baseline="central">移除後輸</text>
  </g>
</svg>
```

## 今日練習題

### 題目

「你的團隊為註冊流程加了一個個人化問題，A/B 測試結果轉換率掉了 10%。同事說可能是設計不好，建議改版再跑一次。你怎麼處理？如果改版後贏了，你敢直接全量上線嗎？」

（來源：改寫自 Sub Club podcast 與 OctoHires 整理的 A/B 面試情境；自擬題目，案例細節見下方）

### 拆解思路

1. **先排除測試本身的問題**：樣本比例是否正常、埋點有沒有漏、是不是新奇效應，這些都沒問題才談產品。
2. **找證據，不是找解釋**：按分群、按步驟拆漏斗，看是誰在哪一步卡住，而不是接受「設計不好」這種說法。
3. **只在有新證據時重測**：改版必須針對看到的問題，例如「大多數人答不出這題」，不是憑感覺換版型。
4. **贏了先別全量**：做 blackout（移除新元素再測）確認增幅，同時看防線指標與後段指標，例如試用啟動、退款。
5. **年底回頭核對**：把一整年各個實驗的宣稱增幅加起來，跟實際業務成長比，差距就是沒有真正兌現的勝利比例。

### 範例回答（面試時可以這樣講）

> **我不會先改版，我先看證據**。測試掉 10%，第一件事是確認測試有效：樣本比例、埋點、有沒有新奇效應。然後拆人群，看卡在哪一步。同事說的「設計不好」是解釋，解釋有無限多個，我不想用它決定重跑。如果拆開後發現大多數人根本答不出這題，那才是證據，我會跟領域專家重寫問題，並讓答不出來的人直接進下一段，不要擋住他們。
>
> **贏了我也不會直接上**。這種增幅大到像是太好的消息，我會做 blackout 測試：把新步驟拿掉再測一次，如果拿掉真的輸，就能確定增幅是這個改動帶來的。同時看防線指標，轉換率贏了，不代表試用啟動、留存、退款也一起好。
>
> **最後，我會在年底做一次檢查**：把一年內各個實驗宣稱的增幅加起來，跟業務實際成長比，如果差很多，代表有些勝利不是真的。這會倒逼團隊在每次實驗前就寫好決策標準，而不是事後找理由。

### 自我核對清單

| 核對項目 | 有提到？ |
|---------|---------|
| 先排除測試本身的問題（樣本比例、埋點） | |
| 拆人群找證據，不是接受解釋 | |
| 只在有新證據時改版重測 | |
| 贏了做 blackout 或同等的驗證 | |
| 看防線與後段指標，不只看單一步驟轉換 | |
| 加分項：年底核對勝利是否加總為真 | |

## 今日案例

**Flo：測試輸兩次、第三版贏 23%，第四版拿掉來驗證**

Flo 是女性健康 app。網頁 onboarding 團隊在更年期流程加了一個步驟，判斷使用者處於哪個階段，假設很合理，但第一次測試轉換率掉了將近 10%。團隊以為是設計問題，再跑一次，結果相同。拆開人群後才發現，問題寫得讓人答不出來，約 75% 的使用者沒被分到任何階段，而這些人是點了「告訴你你的階段」的廣告進來的，卻只看到一個「抱歉，我們無法判斷」的畫面。第三版與醫療團隊重寫問題，並讓仍無法分類的人直接進下一段，贏了 23%。團隊覺得太好、不敢信，第四版 blackout 把新區塊整個拿掉，測試輸了，證實增幅為真。Mike 的結論是：所有靠解釋改的版本都輸，靠證據改的那一版贏。

**面試連結**：回答「測試輸了怎麼辦」「怎麼確認勝利是真的」時，可以引用這個順序：先拆人群找證據，再用證據改版，最後用 blackout 驗證，並且說明你同時在看防線與後段指標。

## 延伸閱讀

- [Why experimentation matters in product-led growth](https://www.growthbook.io/insights/why-experimentation-matters-product-led-growth) — 相關不等於因果、acquisition mix 污染前後比較、指標定義的實例
- [A/B Testing Interview Questions and Answers (2026)](https://octohires.com/blog/a-b-testing-interview-questions) — 十個核心題與 peeking、網路效應、長期效果等進階情境的答法

## 參考資料

- [Flo gets 40% of its subscriptions more than six months after install](https://www.revenuecat.com/blog/growth/mike-charniatsou-flo-sub-club-podcast-2026) — Flo 輸兩次後贏 23% 的案例、blackout 測試、年底核對勝利是否加總
- [What 80M users taught Flo about A/B testing](https://subclub.com/episode/what-80m-users-taught-flo-about-ab-testing-mike-charniatsou) — 案例來源的 podcast 頁面與重點摘要
- [Why experimentation matters in product-led growth](https://www.growthbook.io/insights/why-experimentation-matters-product-led-growth) — 框架二：相關與因果、同時指派、指標定義與分母
- [A/B Testing Interview Questions and Answers (2026)](https://octohires.com/blog/a-b-testing-interview-questions) — 練習題情境與 guardrail、peeking 等答題要點
