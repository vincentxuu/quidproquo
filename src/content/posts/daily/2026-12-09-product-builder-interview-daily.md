---
title: "Product Builder 面試日練 — 2026-12-09：Strategy & Execution"
date: 2026-12-09
category: daily
type: digest
tags: [product-builder-interview, daily, strategy]
lang: zh-TW
description: "Execution 日練：上線要靠的依賴團隊落後三週、還沒正式說，練習先找源頭確認、把壞消息變成幾個選項、用 DACI 講清楚誰拍板；案例是 Apple 延後個人化 Siri。"
tldr: "依賴團隊延期時，面試官要聽的不是你多會催進度，而是你能先找源頭確認，把壞消息整理成縮範圍、改日期、加資源三個選項，並說清楚由誰拍板、誰會失望、什麼訊號會讓你改變決定。"
series:
  name: "Product Builder 面試日練"
  order: 112
---

> :globe: [English version](/posts/daily/2026-12-09-product-builder-interview-daily-en)

## 今日主題

前幾週的 Strategy 日練幾乎都在談護城河與市場定位，今天換到 Execution 那一半：計畫已經定了，事情卻出了狀況。「你依賴的團隊延期了，怎麼辦？」是執行輪最常見的題型之一，第三方題庫整理的 Microsoft、Google PM 面試題裡都有它的行為題版本。面試官要看的是你在壞消息面前能不能冷靜、把選項攤開、做出決定並讓對的人知道，而不是你多會催進度。

## 核心框架速記

**框架一：執行題的五個動作**（整理自 Builders Camp 的執行題指南）

| 動作 | 要講的一兩句話 |
|---|---|
| 1. 重述限制 | 什麼是固定的、什麼可以動：日期、人力、範圍、品質門檻。題目沒講就問一句「這個日期綁著外部承諾嗎？」 |
| 2. 說出判斷依據 | 挑一個依據並說為什麼適合：延遲成本（每晚一天損失多少）、價值對工作量、可逆性（不能撤回的先保護） |
| 3. 做出決定 | 選一個，具體到團隊明天就能開工 |
| 4. 說誰會失望、怎麼告知 | 被犧牲的選項是誰的、什麼時候用什麼方式通知 |
| 5. 說什麼訊號會讓你改變決定 | 一個看得到的數字或事件，以及你哪天去看 |

指南作者特別提醒：多數候選人做得到 1 到 3，真正拉開差距的是 4 和 5，因為那代表你在決定之後還會繼續管這件事。

**框架二：DACI，講清楚誰拍板**（Atlassian Team Playbook）

| 角色 | 是誰 | 在延期題裡通常是 |
|---|---|---|
| Driver | 收集資訊、整理選項、在約定日期前促成決定的人 | 你（PM） |
| Approver | 唯一一個做最後決定的人 | 產品負責人或上線的事業主管 |
| Contributors | 有專業意見、能提建議，但沒有投票權 | 依賴團隊主管、工程、行銷 |
| Informed | 決定後要通知的人 | 客服、業務、對外溝通 |

Atlassian 的原文強調 Approver 只能有一個人。延期題裡最常見的錯誤，就是 PM 自己默默改了日期，或把問題丟給一群人開會，最後沒有人真的拍板。

## 今日練習題

### 題目

「你負責的模型上線，要等基礎設施團隊把一個新的推論叢集建好。他們已經落後三週，但還沒有正式說出來。你會怎麼做？」追問（自擬）：行銷已經對外公布了上線日期，這會改變你的做法嗎？

(來源：productinterview.tools 的 AI TPM 執行輪代表題，網站註明示範對話為撰寫的範例，不是真實面試逐字稿；追問為自擬)

### 拆解思路

1. **釐清問題**：先問「三週是誰估的、可信度多高」「這個日期有沒有綁外部承諾」「核心體驗最少需要多少容量」。題目刻意寫「還沒正式說」，就是在看你會不會先私下找源頭，而不是直接越級。
2. **定義受影響的人**：分成三群——等功能的使用者、對外承諾的行銷或業務、被你依賴的團隊本身。每一群在意的東西不同，選項的取捨也不同。
3. **結構化分析**：照框架一，先用「延遲成本」和「可逆性」當判斷依據，把選項排出來：用現有容量小規模上線、改日期、加資源幫依賴團隊追進度。
4. **提出方案**：選一個，說清楚誰會失望。需要升級時，帶著依賴團隊一起去找 Approver，不要繞過他們。
5. **定義成功**：不是「如期上線」，而是「上線範圍內的核心指標達標」，加上「依賴團隊的新估時有沒有再滑」這個領先訊號。

```diagram
title: 依賴延期時，先判斷能不能縮範圍
desc: 收到延期消息後先向源頭確認；能縮範圍又保住核心體驗就如期上線，不行再看日期是否綁外部承諾，有就帶選項升級，沒有就直接改日期。
caption: 簡化示意，依 productinterview.tools 與 Builders Camp 的答題結構整理；加資源追進度的選項寫在正文，圖中省略。
step: 收到延期消息，先向依賴團隊確認原因與新估時
step: 縮小範圍還保得住核心體驗，就縮範圍如期上線
step: 保不住，再看日期是否綁著外部承諾，有就帶著選項找 Approver 拍板
step: 沒有外部承諾，就改日期並更新計畫與風險清單
---
<svg viewBox="0 0 448 464">
  <path class="dg-line" d="M120 34V56" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M120 108V140" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--accent" d="M216 188H268" marker-end="url(#arrow-accent)" data-step="2"/>
  <path class="dg-line" d="M120 232V264" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M216 312H344Q352 312 352 320V344" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M120 356V388" marker-end="url(#arrow)" data-step="4"/>

  <circle class="dg-dot" cx="120" cy="28" r="6" data-step="1"/>

  <g data-step="1">
    <rect class="dg-box" x="52" y="60" width="136" height="48" rx="6"/>
    <text class="dg-label" x="120" y="84" text-anchor="middle" dominant-baseline="central">向源頭確認</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M120 144L216 188L120 232L24 188Z"/>
    <text class="dg-label" x="120" y="178" text-anchor="middle" dominant-baseline="central">能縮範圍？</text>
    <text class="dg-sub" x="120" y="200" text-anchor="middle" dominant-baseline="central">核心體驗仍在</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--accent" x="272" y="164" width="160" height="48" rx="6"/>
    <text class="dg-label" x="352" y="188" text-anchor="middle" dominant-baseline="central">縮範圍如期上線</text>
  </g>

  <g data-step="3">
    <path class="dg-box" d="M120 268L216 312L120 356L24 312Z"/>
    <text class="dg-label" x="120" y="302" text-anchor="middle" dominant-baseline="central">綁外部承諾？</text>
    <text class="dg-sub" x="120" y="324" text-anchor="middle" dominant-baseline="central">發表會・合約</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="272" y="348" width="160" height="56" rx="6"/>
    <text class="dg-label" x="352" y="366" text-anchor="middle" dominant-baseline="central">帶選項升級</text>
    <text class="dg-sub" x="352" y="388" text-anchor="middle" dominant-baseline="central">Approver 拍板</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="40" y="392" width="160" height="56" rx="6"/>
    <text class="dg-label" x="120" y="410" text-anchor="middle" dominant-baseline="central">改日期</text>
    <text class="dg-sub" x="120" y="432" text-anchor="middle" dominant-baseline="central">更新計畫與風險</text>
  </g>

  <text class="dg-edge" x="242" y="176" text-anchor="middle" dominant-baseline="central" data-step="2">是</text>
  <text class="dg-edge" x="130" y="248" text-anchor="start" dominant-baseline="central" data-step="3">否</text>
  <text class="dg-edge" x="276" y="300" text-anchor="middle" dominant-baseline="central" data-step="3">是</text>
  <text class="dg-edge" x="130" y="372" text-anchor="start" dominant-baseline="central" data-step="4">否</text>
</svg>
```

### 範例回答（面試時可以這樣講）

> **先確認，不先升級**：我第一步會私下找基礎設施團隊的主管，問三件事：真正卡在哪、新的估時多少、有沒有我們幫得上的地方。假設答案是硬體晚到、部分有瑕疵，估計還要三到四週。這時我還不會往上報，因為我手上只有問題，還沒有選項。
>
> **把壞消息變成選項**：我會用延遲成本當判斷依據，攤出三個選項。一，用現有容量先開給一小群使用者，核心推論體驗保住，但規模受限；二，整體延後四週；三，從別的專案借人幫忙驗收硬體，但會拖到另一條產品線。如果行銷已經公布日期，第一個選項的價值就大幅上升，因為對外說話的代價很難收回。
>
> **說清楚誰拍板、誰會失望、什麼會讓我改主意**：我會跟基礎設施主管一起帶著這三個選項找產品負責人，由他拍板，我推薦第一個。會失望的是原本預期全面開放的業務團隊，我會在決定當天親自跟他們對齊新的開放節奏。我會每週看兩個訊號：叢集的新估時有沒有再滑，以及小規模上線的延遲與錯誤率是否在門檻內。任何一個超標，就改走延後方案。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 先找源頭確認原因與新估時，沒有直接越級或指責 | |
| 說出判斷依據（延遲成本、可逆性），不是憑感覺選 | |
| 至少攤出三個選項，各自講出代價 | |
| 講清楚誰是 Approver、你推薦哪一個 | |
| 點名誰會失望、何時怎麼告知 | |
| 加分項：說出會讓你改變決定的訊號，以及你怎麼維護和依賴團隊的關係 | |

## 今日案例

**Apple：延後個人化 Siri 是對的執行判斷，代價來自先賣出去的承諾**

Apple 在 2024 年 6 月的 WWDC 展示了能理解個人情境、可以跨 App 操作的 Siri，並在 iPhone 16 的電視廣告裡用 Bella Ramsey 示範這個功能。2025 年 3 月 7 日，Apple 發言人對 John Gruber 表示：「交付這些功能的時間會比我們想的更久，預計在接下來一年內推出。」幾天內 Apple 就把那支廣告設為私人，隨後遭到不實廣告的集體訴訟。2026 年 5 月，Apple 同意以 2.5 億美元和解，但否認所有指控；個人化 Siri 最後在 WWDC 2026 發表，隨 9 月的 iOS 27 推出。

**面試連結**：這個案例適合回答「延期時怎麼對外溝通」或「什麼時候該延後而不是硬上」。延後本身並沒有錯，Gruber 當時就肯定 Apple 主動把期望調準。問題出在功能還沒準備好，行銷就已經對外宣傳。用 DACI 的語言講，原本只該被通知的對外宣傳，提前把一個還沒確認的日期變成了承諾（這是本文的解讀，Apple 沒有這樣說明內部流程）。追問「行銷已經公布日期」時，可以拿這個例子說明為什麼外部承諾會讓延遲成本暴增。

## 延伸閱讀

- [How to answer product manager execution interview questions](https://builderscamp.com/guides/interview/product-manager-execution-interview-questions) — 執行題五個動作與三種判斷依據的完整版本，附 QA 找到三個必修 bug 的範例解答
- [A Team You Depend On Is Slipping. What Do You Do?](https://www.productinterview.tools/questions/ai-programme-management/dependency-slipping/) — 今天練習題的原題，含示範對話與評分方式
- [Handle a Dependency Team Slipping a Date That Blocks Your Launch](https://codemia.io/practice/handle-a-dependency-team-slipping-a-date-that-blocks-your-launch) — Microsoft PM 行為題版本，列出面試官預期聽到的五個重點與常見追問

## 參考資料

- [How to answer product manager execution interview questions — Builders Camp](https://builderscamp.com/guides/interview/product-manager-execution-interview-questions) — 對應「框架一：執行題的五個動作」
- [DACI: A Decision-Making Framework — Atlassian Team Playbook](https://www.atlassian.com/team-playbook/plays/daci) — 對應「框架二：DACI」的角色定義
- [A Team You Depend On Is Slipping. What Do You Do? — productinterview.tools](https://www.productinterview.tools/questions/ai-programme-management/dependency-slipping/) — 對應「今日練習題」題目與拆解思路
- [Handle a Dependency Team Slipping a Date That Blocks Your Launch — Codemia](https://codemia.io/practice/handle-a-dependency-team-slipping-a-date-that-blocks-your-launch) — 對應「今日主題」提到的 Microsoft 行為題版本
- [Getting a Launch Back on Track When a Partner Team You Depend On Falls Behind — PracHub](https://prachub.com/interview-questions/getting-a-launch-back-on-track-when-a-partner-team-you-depend-on-falls-behind) — 對應「今日主題」提到的 Google 行為題版本
- [Apple Is Delaying the 'More Personalized Siri' Apple Intelligence Features — Daring Fireball](https://daringfireball.net/2025/03/apple_is_delaying_the_more_personalized_siri_apple_intelligence_features) — 對應「今日案例」Apple 延期聲明原文
- [Apple Pulls iPhone 16 Ad Showing Off 'More Personal Siri' — MacRumors](https://www.macrumors.com/2025/03/10/apple-pulls-iphone-16-ad-more-personal-siri/) — 對應「今日案例」撤下廣告
- [Siri AI Settlement: Here's How Much Apple Will Pay You — MacRumors](https://www.macrumors.com/2026/11/21/apple-siri-ai-settlement-payment-amount/) — 對應「今日案例」集體訴訟和解金額與 Siri AI 推出時間
