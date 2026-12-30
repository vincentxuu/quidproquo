---
title: "Product Builder 面試日練 — 2026-11-30：Product Sense"
date: 2026-11-30
category: daily
type: digest
tags: [product-builder-interview, daily, product-sense]
lang: zh-TW
description: "Product Sense 面試日練：用 Figma 真實面試題「企業客戶 vs 個人設計師的功能需求怎麼排優先序」練分群與取捨，並點出把 CIRCLES 說出口反而是扣分訊號，再用 Canva 的分群四維度案例把「先分群再想方案」具體化。"
tldr: "Product Sense 面試最常見的扣分不是框架用錯，是把 CIRCLES 唸出來當台詞——面試官聽過幾百次，真正在看的是你敢不敢先挑一個具體分群、講出他們的未滿足需求、再明確說「不選另一個方向是因為什麼」；框架是你腦中的檢查表，不是要說出口的腳本。"
series:
  name: "Product Builder 面試日練"
  order: 103
---

> :globe: [English version](/posts/daily/2026-11-30-product-builder-interview-daily-en)

## 今日主題

Product Sense 題考的從來不是你記不記得框架，是你敢不敢在模糊的題目裡先做出一個具體的選擇——挑哪群使用者、信哪個痛點、賭哪個方案。很多人把 CIRCLES 七個字母當成要在面試官面前朗讀的台詞，結果每一步都講得很完整,卻沒有一句話是「有風險的判斷」。今天用 Figma 真實面試題練「企業客戶 vs 個人設計師」的取捨,順便拆一下「說出框架名稱」這個動作本身,為什麼反而會讓面試官覺得你在背稿。

## 核心框架速記

### CIRCLES：拿來想,不要拿來說

CIRCLES（Comprehend、Identify customer、Report needs、Cut through prioritization、List solutions、Evaluate tradeoffs、Summarize）是 Lewis Lin 在《Decode and Conquer》提出的七步骨架,至今仍是 Google、Meta 系公司 Product Design 題的預設結構。但 2026 年面試圈開始出現一個清楚的反向訊號：candidate 一開口說「我會用 CIRCLES 框架」,開始逐字逐句走完七步,卻從頭到尾沒有說出一句「我賭這個、不賭那個」——面試官聽過幾百次一樣的唸法,聽到開頭就知道接下來十五分鐘不會有真正的判斷。

真正有鑑別度的版本,是把 CIRCLES 當成腦內檢查表、不說出口,直接用判斷帶著走：

| 動作 | 空洞版（唸框架） | 判斷版（不提框架名字） |
|------|----------------|----------------------|
| 定義使用者 | 「目標客群大概是 25-45 歲雙薪家庭」 | 「我會鎖定一個每週採買 2-3 次、通常臨時決定晚餐吃什麼的人」 |
| 講需求 | 「使用者想要更方便、更省錢」 | 「他們的痛點不是慢,是週中常態性地發現缺某個常備品,每次都要從頭想一次要買什麼」 |
| 列方案 | 「列出 5 個功能選項,各有優缺點」 | 「我會淘汰『餐點規劃』這個方向——它是更大的工程,解決的是另一個、更可選的需求」 |

判斷版贏在一句話：**「我故意不做 X,因為⋯⋯」**。這句話比整套 CIRCLES 唸完更能證明你有資格排路線圖。

### 挑分群要留一句「為什麼不選別的」

挑分群的動作本身就是面試官拿到的第一個判斷訊號，不要等面試官餵答案。先在十秒內列出 2-3 個可能的分群，挑一個「痛點講得出一句話、夠具體」的，然後**明講為什麼不選其他幾個**——這一句比整段分群描述更重要，因為它證明你真的做了取捨，不是把所有選項都留著當保險。

## 今日練習題

### 題目

「Figma 要怎麼在企業客戶（enterprise clients）跟個人設計師（individual designers）的功能需求之間排優先序？」

（來源：knok.work《figma Product Manager Interview: Questions & Prep》整理的真實面試題庫，列在「Prioritization and strategy」分類下，2026 年版本）

### 拆解思路

1. **釐清問題**：先問「這題背後的商業背景是什麼——Figma 現在是要加速企業營收,還是擔心過度往企業傾斜會丟掉靠口碑擴散的個人使用者?」兩個背景會導向完全不同的答案,因為 Figma 的成長史正是「先靠個人設計師口碑擴散,企業客戶後來才進來」。
2. **定義使用者,不要停在兩個籠統標籤**：「企業客戶」裡再切一刀——鎖定「50 人以上設計團隊裡,負責維護設計系統與元件庫的人」；「個人設計師」裡鎖定「接案為主、單打獨鬥、用免費或個人方案的自由設計師」。這兩群人的未滿足需求完全不同,籠統講「企業 vs 個人」會讓面試官聽不出你有沒有真的想過。
3. **用需求語言,不要先列功能**：企業那群人的未滿足需求是「元件改版時,沒有辦法知道哪些團隊、哪些檔案還在用舊版,只能靠口頭通知,版本混亂會拖慢整個設計系統的維運」；個人設計師那群人的未滿足需求是「免費方案的檔案數與版本歷史限制,逼他們要手動備份或自己管理檔案,拖慢單人工作流程」。
4. **生成方向,然後明講淘汰哪個、為什麼**：我會想到三個方向——(a) 元件庫使用追蹤與批次遷移工具（服務企業那群人）；(b) 放寬個人方案的檔案與版本限制（服務個人設計師那群人）；(c) 全面重新設計權限系統（兩邊都碰,但工程量最大）。我會先淘汰 (c)，因為它範圍最大、驗證最慢，在還沒確認哪邊需求更急之前投入全面重做的風險太高。在 (a) 跟 (b) 之間,我會先做 (a)：Figma 的成長動能一直靠個人設計師的口碑帶進企業採購,如果現在就緊縮個人方案去討好企業客戶,等於砍掉未來企業客戶的來源管道；而企業那群人的版本混亂問題,又是會直接影響他們是否續約、擴大採購的痛點，優先度更急。
5. **定義成功指標與護欄**：主指標是企業團隊的續約與座位數擴張率；護欄指標是個人免費方案的新增使用者數與啟用率,確認沒有因為資源往企業端傾斜而讓口碑擴散的來源乾掉。

```diagram
title: 三個候選方向的淘汰與排序邏輯
desc: 三個候選方向先淘汰範圍最大、驗證最慢的全面重做權限系統，再依急迫度決定先做企業端的追蹤工具還是個人方案放寬
caption: 示意本題「拆解思路」第 4 步的判斷順序，實際排序仍要看當下的商業背景與資料驗證
---
<svg viewBox="0 0 640 480">
  <path class="dg-line" d="M280 22V28" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M280 80V128" marker-end="url(#arrow)"/>
  <path class="dg-line dg-line--warn" d="M390 176H428" marker-end="url(#arrow-warn)"/>
  <path class="dg-line" d="M280 220V272" marker-end="url(#arrow)"/>
  <path class="dg-line dg-line--accent" d="M390 320H428" marker-end="url(#arrow-accent)"/>
  <path class="dg-line" d="M280 364V404" marker-end="url(#arrow)"/>

  <circle class="dg-dot" cx="280" cy="16" r="6"/>

  <g>
    <rect class="dg-box" x="184" y="32" width="192" height="48" rx="6"/>
    <text class="dg-label" x="280" y="56" text-anchor="middle" dominant-baseline="central">三個方向待選</text>
  </g>

  <g>
    <path class="dg-box" d="M280 132L390 176L280 220L170 176Z"/>
    <text class="dg-label" x="280" y="176" text-anchor="middle" dominant-baseline="central">範圍最大、驗證慢？</text>
  </g>

  <g>
    <rect class="dg-box dg-box--warn" x="432" y="152" width="176" height="48" rx="6"/>
    <text class="dg-label" x="520" y="168" text-anchor="middle" dominant-baseline="central">淘汰 (c)</text>
    <text class="dg-sub" x="520" y="188" text-anchor="middle" dominant-baseline="central">全面重做，先不做</text>
  </g>

  <g>
    <path class="dg-box" d="M280 276L390 320L280 364L170 320Z"/>
    <text class="dg-label" x="280" y="320" text-anchor="middle" dominant-baseline="central">哪邊更急迫？</text>
  </g>

  <g>
    <rect class="dg-box dg-box--accent" x="432" y="296" width="176" height="48" rx="6"/>
    <text class="dg-label" x="520" y="312" text-anchor="middle" dominant-baseline="central">優先做 (a)</text>
    <text class="dg-sub" x="520" y="332" text-anchor="middle" dominant-baseline="central">元件庫追蹤工具</text>
  </g>

  <g>
    <rect class="dg-box" x="184" y="408" width="192" height="56" rx="6"/>
    <text class="dg-label" x="280" y="428" text-anchor="middle" dominant-baseline="central">(b) 列第二輪</text>
    <text class="dg-sub" x="280" y="448" text-anchor="middle" dominant-baseline="central">放寬個人方案限制</text>
  </g>

  <text class="dg-edge" x="411" y="164" text-anchor="middle" dominant-baseline="central">是</text>
  <text class="dg-edge" x="290" y="248" text-anchor="start" dominant-baseline="central">否</text>
  <text class="dg-edge" x="408" y="308" text-anchor="middle" dominant-baseline="central">企業</text>
  <text class="dg-edge" x="290" y="386" text-anchor="start" dominant-baseline="central">個人</text>
</svg>
```

### 範例回答（面試時可以這樣講）

> **先定背景再定人**：這題我會先確認背景是「加速企業營收」還是「避免稀釋靠口碑擴散的個人使用者基礎」，因為 Figma 的成長史很清楚是先有個人設計師的口碑擴散，企業客戶才跟著進來——這個背景會決定我接下來怎麼排序。我會鎖定兩個具體群體：50 人以上設計團隊裡負責維護設計系統的人，跟接案為主、單打獨鬥用個人方案的自由設計師。
>
> **講需求,不是講功能**：團隊那群人的痛點是元件改版時完全不知道哪些檔案還在用舊版，只能靠口頭通知，這會拖慢整個設計系統的維運效率；個人設計師的痛點是免費方案的檔案與版本限制，逼他們自己手動管理備份，拖慢單人工作流程。這兩個需求不是同一個問題的兩個面，是完全不同的兩群人。
>
> **方案跟我故意不選的**：我會淘汰「全面重做權限系統」這個方向——範圍最大、驗證最慢，在確認哪邊更急之前先投入全面重做風險太高。在「元件庫使用追蹤工具」跟「放寬個人方案限制」之間，我會先做前者：如果現在緊縮個人方案去討好企業客戶，等於砍掉企業客戶未來的來源管道，而企業那群人的版本混亂問題又直接影響續約與擴大採購，優先度更急。主指標盯企業團隊的續約與座位擴張率，護欄盯個人免費方案的新增與啟用率，確認口碑擴散的來源沒有乾掉。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 分群切出具體行為差異，不是籠統的「企業 vs 個人」 | |
| 用需求語言講痛點，不是直接跳到功能清單 | |
| 明講淘汰哪個方向、為什麼（不是把所有選項都留著） | |
| 取捨連回 Figma 的成長邏輯或商業背景 | |
| 主指標 + 護欄指標都有定義 | |
| 加分項：沒有把框架名字說出口，但結構依然完整 | |

## 今日案例

**Canva：用四個維度切分群，而不是一個人口統計標籤**

一位 PM 教練在輔導一名轉職候選人時，出了一道練習題：「怎麼改善 Canva 的啟用率（activation rate）？」候選人一開始表現不錯——她問清楚是哪個地區、是新使用者還是舊使用者，也把啟用定義成「做出第一張海報」，還設了基準值（假設現有 50% 的註冊使用者會啟用）。但接下來她直接跳到方案：加獎勵機制、解鎖進度、推播提醒。問題是，她從頭到尾只點名了一個分群（「想幫 Instagram 做一張簡單海報的設計師」），卻沒有真正切開使用者，也沒有講清楚獎勵機制解決的是哪一個具體痛點。教練給的修正框架是：先用幾個維度把使用者真正切開，再挑一群深入，例如「使用動機」（個人使用 / 小型企業 / 公司內部工作）、「設計能力」（完全沒設計過 / 專業設計師）、「裝置」（手機 / 電腦）、「獨立作業或團隊協作」。一個用手機、毫無設計經驗的小型企業主，跟一個用電腦的專業設計師，兩者在前五分鐘會卡住的地方完全不一樣，需要的解法自然不同。

**面試連結**：這個案例是回答「你怎麼知道分群切對了」這類追問的現成素材——核心論點是：分群不是講出一個人口統計標籤就算數，是要列出會造成行為差異的具體維度（動機、能力、裝置、協作方式），挑一個維度組合深入，再往下走到痛點與方案。今天 Figma 那題裡「50 人以上團隊的設計系統維護者」跟「接案為主的個人設計師」，用的正是同一套邏輯——維度是團隊規模與使用情境,不是籠統的「企業/個人」標籤。

## 延伸閱讀

- [Cracking the Product Sense Interview Without Sounding Like a Framework Robot](https://pmsynapse.in/blog/product-sense-interview-framework) — 完整對照「唸框架」跟「判斷版」兩種回答的逐句範例，今天核心框架速記的主要依據
- [figma Product Manager Interview: Questions & Prep (2026)](https://knok.work/blog/figma-product-manager-interview.html) — 今日練習題的完整題庫脈絡，含 Figma PM 面試的其他常見題型與 STAR 範例
- [She was getting Interviews. She wasn't getting offers. Five minutes call showed me why.](https://sreeragpanat.substack.com/p/she-was-getting-interviews-she-wasnt) — 今日案例的完整原文，含候選人回答的逐步拆解

## 參考資料

- [Cracking the Product Sense Interview Without Sounding Like a Framework Robot](https://pmsynapse.in/blog/product-sense-interview-framework) — 對應「核心框架速記」CIRCLES 唸出口反而扣分的論點
- [figma Product Manager Interview: Questions & Prep (2026)](https://knok.work/blog/figma-product-manager-interview.html) — 對應「今日練習題」Figma 企業 vs 個人設計師題目出處
- [She was getting Interviews. She wasn't getting offers. Five minutes call showed me why.](https://sreeragpanat.substack.com/p/she-was-getting-interviews-she-wasnt) — 對應「今日案例」Canva 四維度分群的完整脈絡
