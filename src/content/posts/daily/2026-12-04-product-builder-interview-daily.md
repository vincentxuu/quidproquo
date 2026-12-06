---
title: "Product Builder 面試日練 — 2026-12-04：Growth & Experimentation"
date: 2026-12-04
category: daily
type: digest
tags: [product-builder-interview, daily, growth]
lang: zh-TW
description: "轉換率掉了 15%，面試官要看的不是你會不會查數字，是你會不會先確認定義和 instrumentation 再動手；再用 Spotify Wrapped 說清楚為什麼「迴圈」比「漏斗」更能解釋成長。"
tldr: "面試官問轉換率下滑怎麼診斷時，先確認指標定義和 logging 有沒有壞，再按管道／cohort 拆解找出是不是全面下滑，別急著提修復方案。"
series:
  name: "Product Builder 面試日練"
  order: 107
---

> :globe: [English version](/posts/daily/2026-12-04-product-builder-interview-daily-en)

## 今日主題

Growth PM 面試最常見的題型不是「設計一個成長功能」，是「某個指標掉了，你怎麼查」——因為能不能守住一條轉換率的下滑，比能不能想出一個新點子更能看出一個人是不是真的懂數字背後發生了什麼事。這類題考的其實是診斷順序：你是先懷疑定義壞了，還是先懷疑使用者變了。今天用 AARRR 漏斗和 Growth Loop 兩個框架，練習把「指標掉了」拆成可以排查的步驟。

## 核心框架速記

### AARRR 海盜指標 vs. Growth Loop

AARRR（Acquisition、Activation、Retention、Referral、Revenue）把成長看成一條單向漏斗：使用者從左邊進來，一路往右掉。這個框架好用在「指標健檢」——每一階段對應一組可以單獨拆開看的數字。

| 階段 | 回答的問題 | 常用指標 |
|---|---|---|
| Acquisition | 對的人有沒有進來 | CAC、sign-up conversion、來自推薦或迴圈的使用者比例 |
| Activation | 新使用者有沒有碰到第一次價值 | activation rate、time to value、第七天回訪率 |
| Retention | 使用者留下來了嗎 | cohort retention、churn、淨收入留存率 |
| Referral | 使用者有沒有帶來新使用者 | referral rate、viral coefficient |
| Revenue | 成長有沒有養得起自己 | 付費轉換率、ARPU、LTV、CAC 回收週期 |

但 Growth Loop 換了一個角度：不是「使用者流過一條管道」，是「一個使用者的行為本身產生下一個使用者」，形成自我增強的迴圈（例如：使用者分享內容 → 朋友看到並加入 → 新使用者也開始分享）。Lovable 的 Growth 負責人 Elena Verna 在 ProductCon 上的說法很直接：「成長最快的公司都有一個共同點，就是它們都是靠 growth loop 在長，不是靠漏斗。」漏斗適合拿來做健檢、找掉點；迴圈才能解釋「為什麼這家公司的成長是自己滾起來的」。面試時被問「設計一個成長機制」,先想清楚答案是漏斗優化（修某一段轉換率）還是迴圈設計（讓使用者的行為本身帶來下一個使用者），這兩種答案的評分標準不一樣。

## 今日練習題

### 題目

「Trial-to-paid 轉換率上個月掉了 15%，你會怎麼診斷？」

（來源：Growth Product Manager 面試題彙整，Product School，2026）

### 拆解思路

1. **釐清問題**：先確認「trial-to-paid」的計算口徑——是以註冊日期為分母還是以試用到期日期為分母，分母換算方式本身就可能造成假性下滑。同時問清楚下滑是哪一天開始的，是逐漸惡化還是斷崖式。
2. **定義資料來源是否可信**：在懷疑使用者行為之前，先排除 instrumentation 問題——有沒有人最近動過追蹤事件、換過分析工具版本、或是某個 SDK 更新後漏報了關鍵事件。這一步跳過去直接找「使用者端」原因,是最常見的失分點。
3. **結構化分析**：按平台（iOS／Android／Web）、取得管道（付費廣告／自然流量／推薦）、cohort（新舊使用者）切開看，確認是全面下滑還是某個切片特別嚴重;同時比對近期是否有上線新實驗、調整過 pricing、或競品剛好在同一週促銷。
4. **提出方案**：根據根因決定修復路徑——如果是 bug（例如某個版本的試用倒數計時沒顯示），先修復再觀察；如果是定價或競爭造成的真實下滑，設計一個 A/B 測試驗證修正方案，不要直接全量上線。
5. **定義成功**：設定一個 guardrail metric，確保修復動作不是只讓這一個數字回升,卻犧牲了別的地方（例如用折扣硬拉轉換率,卻拉低了 LTV）；觀察至少一個完整週期,避免 novelty effect 誤導判斷。

### 範例回答（面試時可以這樣講）

> **先確認問題是真的,不是量錨跑掉**：我會先去看轉換率的計算口徑有沒有變——分母是用註冊人數還是試用到期人數,最近有沒有人動過追蹤事件或換過分析工具版本。這一步常被跳過,但如果數字本身就是壞的,後面花再多力氣找「使用者端」的原因都是白費。
>
> **確認資料沒問題之後,才開始拆解**。我會按平台、取得管道、新舊使用者 cohort 切開看——如果只有某個平台或某個管道特別掉，那通常是產品端的技術問題（像是某個版本的試用倒數計時元件沒顯示,使用者根本不知道試用快到期）；如果是全面性的下滑，我會回頭看同一週有沒有調整過定價、上線過什麼實驗，或競品剛好在打促銷。
>
> **修復方案要先驗證,不要直接全量**。假設查出來是某個版本的倒數計時 bug，我會先修復，然後用 A/B 測試在一部分流量上驗證轉換率真的回升，同時盯著 LTV 和付費使用者的留存——因為轉換率數字好看，不代表沒有用折扣或話術硬拉進來,之後很快流失的使用者。只有在修復後的轉換率回到基準線,而且留存沒有跟著掉，才算真正解決問題。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 第一步先確認指標定義和 instrumentation，不是直接假設使用者變了 | |
| 有按平台／管道／cohort 拆解找出問題範圍 | |
| 排查近期的實驗、定價、競爭動作等外部變因 | |
| 修復方案先用 A/B 測試驗證，不是直接全量上線 | |
| 用 guardrail metric（例如 LTV、留存）防止修復動作犧牲別的指標 | |
| 加分項：點出漏斗健檢和迴圈設計是兩種不同的成長問題，用對框架再回答 | |

## 今日案例

**Spotify Wrapped：個人化、習慣迴圈和分享三件事疊在一起才算成長機制**

Spotify 的成長設計把三個動作疊在一起：個人化推薦讓新聽眾快速找到喜歡的內容；「New Music Friday」這種每週固定節奏把使用者養成習慣；年度的 Wrapped 活動再把整年的收聽紀錄轉成一張可以分享出去的成果單。Spotify 公布 2025 年的 Wrapped 在大約 24 小時內吸引兩億名使用者參與，比前一年成長 19%，並帶來約五億次分享。這三個動作單獨看都只是功能，疊在一起才是一個會自己滾動的 growth loop——分享出去的 Wrapped 本身就是給朋友看到、吸引他們也打開 App 的入口。

```diagram
title: Spotify Wrapped 成長迴圈
desc: 使用者持續收聽累積進使用者基數，從中生成的 Wrapped 成果單分享後吸引新使用者加入，迴圈每轉一圈使用者基數就變大。
caption: 簡化示意：實際還包含個人化推薦與每週固定節奏（New Music Friday）等環節。
step: 使用者持續收聽，個人化推薦養成習慣
step: 收聽與互動行為寫入使用者基數
step: 從累積的使用者基數生成 Wrapped 個人化成果單
step: 使用者把成果單分享到社群
step: 朋友看到分享、下載加入，回到頂端繼續收聽
---
<svg viewBox="0 0 440 392">
  <path class="dg-line" d="M280 56.3A152 152 0 0 1 368.8 165.1" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M369.4 224A152 152 0 0 1 282.7 334.4" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M160 335.7A152 152 0 0 1 71.2 226.9" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M70.6 168A152 152 0 0 1 157.3 57.6" marker-end="url(#arrow)" data-step="5"/>
  <path class="dg-line dg-line--dashed" d="M312 196H276" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--dashed" d="M220 224V316" marker-end="url(#arrow)" data-step="3"/>

  <g data-step="1 5">
    <rect class="dg-box" x="160" y="16" width="120" height="56" rx="6"/>
    <text class="dg-label" x="220" y="35" text-anchor="middle" dominant-baseline="central">使用者</text>
    <text class="dg-sub" x="220" y="55" text-anchor="middle" dominant-baseline="central">持續收聽</text>
  </g>

  <g data-step="2">
    <rect class="dg-box" x="312" y="168" width="120" height="56" rx="6"/>
    <text class="dg-label" x="372" y="187" text-anchor="middle" dominant-baseline="central">收聽資料</text>
    <text class="dg-sub" x="372" y="207" text-anchor="middle" dominant-baseline="central">寫入基數</text>
  </g>

  <g data-step="3">
    <rect class="dg-box dg-box--accent" x="160" y="320" width="120" height="56" rx="6"/>
    <text class="dg-label" x="220" y="339" text-anchor="middle" dominant-baseline="central">Wrapped</text>
    <text class="dg-sub" x="220" y="359" text-anchor="middle" dominant-baseline="central">個人化成果單</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="8" y="168" width="120" height="56" rx="6"/>
    <text class="dg-label" x="68" y="187" text-anchor="middle" dominant-baseline="central">分享裂變</text>
    <text class="dg-sub" x="68" y="207" text-anchor="middle" dominant-baseline="central">朋友下載加入</text>
  </g>

  <rect class="dg-box dg-box--store" x="168" y="168" width="104" height="56" rx="6"/>
  <text class="dg-label" x="220" y="187" text-anchor="middle" dominant-baseline="central">使用者基數</text>
  <text class="dg-sub" x="220" y="207" text-anchor="middle" dominant-baseline="central">每圈都變大</text>

  <text class="dg-edge" x="292" y="182" text-anchor="middle" dominant-baseline="central" data-step="2">寫入</text>
  <text class="dg-edge" x="230" y="270" text-anchor="start" dominant-baseline="central" data-step="3">生成</text>
</svg>
```

**面試連結**：回答「設計一個病毒式分享機制，但不能傷害核心體驗」這類題目時，Spotify Wrapped 是很好的素材——它示範了分享機制不是硬加一個「邀請朋友」按鈕,而是把使用者原本就在產生的個人化資料（收聽紀錄）包裝成使用者自己想主動分享的內容，分享本身對分享者也有價值，不是只對平台有價值。

## 延伸閱讀

- [What Is a Growth Product Manager? Skills, Pay & AI Shifts](https://productschool.com/blog/career-development/growth-product-managers) — AARRR 框架、growth loop、Spotify Wrapped 案例與完整 Growth PM 面試題庫的原始出處
- [Retention Is All You Need](https://a16z.com/ai-retention-benchmarks/) — a16z 提出的 AI 產品留存重新計算基準，解釋為什麼 AI 產品的早期留存曲線容易誤導判斷
- [Growth Loops：成長迴圈入門指南](https://productschool.com/blog/product-strategy/growth-loops) — 從漏斗思維轉向迴圈思維的完整說明與案例拆解

## 參考資料

- [What Is a Growth Product Manager? Skills, Pay & AI Shifts](https://productschool.com/blog/career-development/growth-product-managers) — AARRR 表格、growth loop 定義、Spotify Wrapped 數據、Growth PM 面試題庫的完整出處
- [Growth Loops：成長迴圈入門指南](https://productschool.com/blog/product-strategy/growth-loops) — 核心框架速記對照段落
