---
title: "Product Builder 面試日練 — 2026-12-01：Metrics & Analytics"
date: 2026-12-01
category: daily
type: digest
tags: [product-builder-interview, daily, metrics]
lang: zh-TW
description: "Metrics & Analytics 面試日練：用一份「看起來像贏」的真實新使用者註冊實驗讀數，練習拆出 novelty effect 和 guardrail 門檻，再用 Robinhood 的複合指標方法示範指標互相矛盾時怎麼做決策。"
tldr: "面試官用這類讀數題抓假專家：看到整體顯著的 p 值就喊 ship，還是會先拆開看訊號穩不穩、guardrail 有沒有被打破，再決定延長測試而不是當場武斷下決定。"
series:
  name: "Product Builder 面試日練"
  order: 104
---

> :globe: [English version](/posts/daily/2026-12-01-product-builder-interview-daily-en)

## 今日主題

Metrics 面試題考的不是你背不背得出北極星指標、AARRR 這些名詞，是你拿到一份「看起來顯著」的實驗讀數時，敢不敢先懷疑它。很多候選人看到整體 p 值小於 0.05 就直接喊 ship，卻沒想過要把資料拆開看——拆出時間段、拆出 guardrail，才看得到真正發生什麼事。今天用一份真實的新使用者註冊 A/B 測試讀數，練習怎麼在「團隊想在星期一上線」的壓力下，把一個看起來乾淨的勝利拆出破綻。

## 核心框架速記

### 指標樹：北極星指標底下接得動的輸入指標

北極星指標是「最能代表產品給使用者的價值」那一個數字，但團隊沒辦法直接推動它——它變動慢、受很多因素影響。真正能排進每週路線圖的是底下幾個輸入指標，每個都對應一個團隊能動手的工作。

```diagram
title: 指標樹：北極星指標與輸入指標的父子關係
desc: 北極星指標「每月至少下單一次的顧客數」底下接四個團隊能直接動手的輸入指標——啟用、結帳、回購、搜尋
caption: 簡化自書店案例的指標樹；護欄指標（退貨率、出貨時間、頁面回應時間、客服工單數）另列成表，不畫進樹裡
---
<svg viewBox="0 0 680 200">
  <path class="dg-line" d="M340 84V106"/>
  <path class="dg-line" d="M100 106H580"/>
  <path class="dg-line" d="M100 106V128"/>
  <path class="dg-line" d="M260 106V128"/>
  <path class="dg-line" d="M420 106V128"/>
  <path class="dg-line" d="M580 106V128"/>

  <rect class="dg-box dg-box--accent" x="240" y="20" width="200" height="64" rx="6"/>
  <text class="dg-label" x="340" y="43" text-anchor="middle" dominant-baseline="central">北極星指標</text>
  <text class="dg-sub" x="340" y="64" text-anchor="middle" dominant-baseline="central">每月至少下單一次的顧客數</text>

  <rect class="dg-box" x="28" y="128" width="144" height="56" rx="6"/>
  <text class="dg-label" x="100" y="147" text-anchor="middle" dominant-baseline="central">啟用</text>
  <text class="dg-sub" x="100" y="168" text-anchor="middle" dominant-baseline="central">新客 7 天內下第一單</text>

  <rect class="dg-box" x="188" y="128" width="144" height="56" rx="6"/>
  <text class="dg-label" x="260" y="147" text-anchor="middle" dominant-baseline="central">結帳</text>
  <text class="dg-sub" x="260" y="168" text-anchor="middle" dominant-baseline="central">購物車到下單的比例</text>

  <rect class="dg-box" x="348" y="128" width="144" height="56" rx="6"/>
  <text class="dg-label" x="420" y="147" text-anchor="middle" dominant-baseline="central">回購</text>
  <text class="dg-sub" x="420" y="168" text-anchor="middle" dominant-baseline="central">第一單後 30 天內回購</text>

  <rect class="dg-box" x="508" y="128" width="144" height="56" rx="6"/>
  <text class="dg-label" x="580" y="147" text-anchor="middle" dominant-baseline="central">搜尋</text>
  <text class="dg-sub" x="580" y="168" text-anchor="middle" dominant-baseline="central">搜尋後有進商品頁</text>
</svg>
```

這棵樹之外還要掛護欄指標：退貨率（不能讓結帳變快是靠衝動下單）、出貨時間 p85（快速成交不能拖慢出貨）、商品頁 p95 回應時間、每單客服工單數。護欄不是用來優化的,是「只要變差就算這次實驗不算贏」的紅線——面試時被問「你怎麼知道這個優化沒有偷偷傷到別的地方」,答案就是護欄。

### 讀一份「看起來像贏」的讀數,順序比結論重要

面試常見的陷阱題是給一張 A/B 測試結果表，團隊想馬上上線，考的是你會不會照這個順序拆：

1. **這次決策是什麼、影響範圍多大**——是 ship/kill，還是先回去修?影響的是全站流量還是一個子功能?
2. **資料本身站得住嗎**——分流是否均等（sample ratio mismatch）、是不是跑滿完整週期、有沒有混進促銷或假期這類外部事件
3. **拆開看訊號穩不穩**——把整體數字按時間、按分群拆開，抓 novelty effect（新鮮感帶來的短期提升，用久就消退）
4. **guardrail 有沒有被打破**——即使主指標漲，有沒有設門檻的反指標先亮紅燈
5. **決策不是只有 ship 或 kill**——常常是「延長測試」或「換一般流量重跑」，同時把這次沒寫下來的門檻（最小可偵測效果、跑多久、guardrail 門檻）補齊

## 今日練習題

### 題目

一家帳務軟體公司重新設計了試用註冊頁，想知道週一能不能上線。團隊把兩週的 A/B 測試讀數擺在你面前：

| 指標 | 對照組 | 實驗組 |
|---|---|---|
| 試用開始數（兩週合計） | 2,132 / 52,000（4.10%） | 2,340 / 52,000（4.50%） |
| 第一週 | 1,066 / 26,000（4.10%） | 1,300 / 26,000（5.00%） |
| 第二週 | 1,066 / 26,000（4.10%） | 1,040 / 26,000（4.00%） |
| 每週 email 退訂率 | 0.60% | 0.84% |

團隊說：「整體 p 值大概是 0.0015，顯著,星期一上線。」你怎麼說?

（來源：KORE1《Data Product Manager Interview Questions 2026》整理的真實客戶案例，為保密做了簡化與去識別化處理）

### 拆解思路

1. **先問決策的影響範圍**：上線影響的是所有新訪客的註冊頁，一旦上線很難悄悄收回——這代表決策成本不低，值得多花幾分鐘拆資料，不是看到顯著就簽名。
2. **檢查資料站不站得住**：對照組與實驗組各 52,000，分流均等，沒有 sample ratio mismatch；但要追問這兩週有沒有混進促銷或行銷活動——因為第一週的數字特別突出，這個問題會先把嫌疑引到正確的方向。
3. **把整體拆成每週看**：合計起來實驗組比對照組多 0.4 個百分點，p 值 0.0015，看起來很乾淨。但拆成第一週和第二週——第一週實驗組比對照組多 0.9 個百分點，第二週反而少 0.1 個百分點。整個「勝利」全部發生在第一週，第二週已經打平甚至輸。這是典型的新鮮感效應（novelty effect），如果第一週恰好疊到促銷活動，兩個解釋要同時列出來，不能只選對自己有利的那個。
4. **核對 guardrail**：email 退訂率從 0.60% 漲到 0.84%，相對漲了四成。第一個該問的問題不是「這樣算不算差」，是「上線前有沒有先訂退訂率的門檻」——如果沒有訂，缺一個 guardrail 本身就是這次流程的漏洞，要講出來，不能假裝沒看到這個數字。
5. **給出不是 ship 也不是 kill 的決策**：不建議星期一上線，但也不是直接判定失敗。建議延長測試到第三週，或是把這個版本換到不含促銷的一般流量重跑，同時把這次沒寫下來的東西補上——最小可偵測效果、建議跑多久、退訂率的具體門檻——下次換一個團隊接手這個實驗，不用再從頭吵一遍。

### 範例回答（面試時可以這樣講）

> **先定決策的重量**：這個改動會影響所有新訪客的註冊頁，上線之後要悄悄收回不容易，值得先把資料拆開看，而不是看到 p 值顯著就簽名。兩組各 52,000 人，分流是均等的，排除 sample ratio mismatch 的可能，但我會先問這兩週有沒有混進促銷活動，因為接下來的拆解會印證這個疑慮。
>
> **拆開才看得到真相**：合計起來實驗組多 0.4 個百分點，p 值 0.0015，單看這個數字我也會想簽字。但拆成兩週——整個勝利都發生在第一週（多 0.9 個百分點），第二週已經打平、甚至略輸（少 0.1 個百分點）。這是典型的新鮮感效應疊加促銷週的混淆，整體數字的顯著性其實是被第一週撐起來的,不是兩週都穩定。
>
> **guardrail 跟下一步**：email 退訂率從 0.60% 漲到 0.84%，相對漲了四成，我會先問上線前有沒有訂退訂率的門檻——沒有訂,代表這次流程本身缺了一塊，要在報告裡講清楚,不是假裝沒看到。我不建議星期一上線，但也不會直接判定這個改動失敗：我會建議延長測試到第三週、或換一般流量（不含促銷）重跑，同時把最小可偵測效果、建議跑多久、退訂率門檻這幾件事寫下來，讓下一次不用從頭吵一遍。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 先問這次決策的影響範圍，不是看到 p 值就下結論 | |
| 檢查資料完整性（分流是否均等、是否跑滿完整週期、有沒有混進外部事件） | |
| 把整體數字拆開看時間段，抓出 novelty effect 或混淆 | |
| 核對 guardrail 門檻，講清楚有沒有事先訂門檻 | |
| 給出的是「延長測試」或「換流量重跑」，不是武斷 ship 或 kill | |
| 加分項：把這次缺的設計（MDE、跑多久、guardrail 門檻）寫下來給下一次用 | |

## 今日案例

**Robinhood：指標互相矛盾時，不是挑一個相信，是算一個複合指標**

Robinhood 的數據科學團隊在部落格描述了一個常見困境：一個實驗讓使用動態的互動次數和單篇閱讀時間同時上升，卻讓平均閱讀完成率下降——使用者讀得更多篇、但每篇讀得更淺,兩個指標往相反方向走，沒有一個能單獨代表「這個改動到底好不好」。他們的做法不是挑一個指標當裁判,而是把「使用者真正得到的價值」當成一個觀察不到的潛在變數，用精確度（指標本身的誤差大小）、相關性（跟北極星的歷史相關程度）、影響力（跟北極星的歷史斜率）三個維度，把多個指標的升幅加權合成一個複合指標。在一個模擬案例裡，四個指標中有一個下降（獨立分頁點擊數降 2.1%），其他三個上升，複合指標最後算出 +2.21%——因為總互動次數和總閱讀時長這兩個跟北極星關聯最強的指標，權重壓過了那個單獨下降的指標。

**面試連結**：這個案例是回答「多個指標互相矛盾，你怎麼做決策」這類追問的現成素材——核心論點是不要把「哪個指標最重要」變成每次實驗都要重新吵一次的政治問題，而是先把評估邏輯（精確度、相關性、影響力）訂下來，讓同一套邏輯反覆套用。今天練習題裡「guardrail 有沒有被打破」跟這套邏輯是同一個方向的延伸：遇到訊號衝突,先問有沒有既定的判斷規則，不要臨場各自表態。

## 延伸閱讀

- [Product Metrics: North Star, HEART and AARRR](https://www.mertozen.com/en/blog/product-metrikleri-north-star-heart-aarrr) — 用一個書店案例完整示範怎麼搭指標樹、guardrail，以及 HEART 框架的 Goals-Signals-Metrics 流程
- [Full-Funnel Experimentation: A Practical Framework for 2026](https://www.quicktoimpress.com/blog/full-funnel-experimentation) — 把實驗的 primary/secondary/guardrail 三層指標，拆成可直接照做的六步流程
- [Data Product Manager Interview Questions 2026](https://www.kore1.com/data-product-manager-interview-questions/) — 今日練習題的完整脈絡，還有事件 schema、資料表歸屬等資料類 PM 常考的題型

## 參考資料

- [Data Product Manager Interview Questions 2026](https://www.kore1.com/data-product-manager-interview-questions/) — 對應「今日練習題」試用註冊實驗讀數的完整出處
- [Resolving Mixed Signals in Robinhood Experimentation: Composite Metrics Methodology](https://robinhood.com/us/en/careers/blog/resolving-mixed-signals-in-robinhood-experimentation-composite-metrics-methodology/) — 對應「今日案例」複合指標方法的完整計算過程
- [Product Metrics: North Star, HEART and AARRR](https://www.mertozen.com/en/blog/product-metrikleri-north-star-heart-aarrr) — 對應「核心框架速記」指標樹與護欄指標的書店案例出處
- [Full-Funnel Experimentation: A Practical Framework for 2026](https://www.quicktoimpress.com/blog/full-funnel-experimentation) — 對應「核心框架速記」primary/secondary/guardrail 三層指標的定義
