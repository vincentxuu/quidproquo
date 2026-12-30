---
title: "融資速報｜White Circle Series A $60M"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, funding, daily, white-circle, agent-security]
lang: zh-TW
description: "巴黎 AI 安全實驗室 White Circle 完成 $60M Series A，DST Global 領投，估值 $500M，距離 $11M 種子輪不到七個月，資金拿去訓練毫秒級監督 agent 行為的模型"
tldr: "White Circle 完成 $60M Series A，由 DST Global 領投，估值 $500M，距離 5 月的 $11M 種子輪不到七個月。投資人賭的是 agent 行為需要一層獨立於模型廠的即時監督，而且要用自家模型才能做到夠快。"
series:
  name: "AI Agent Funding"
  order: 179
---

> :globe: [English version](/posts/daily/2026-12-09-funding-white-circle-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | White Circle（法國巴黎，美國德拉瓦州登記為 PBC） |
| 輪次 | Series A |
| 金額 | $60M |
| 領投 | DST Global Partners |
| 跟投 | BOND, QuantumLight；既有投資人 Abstract, Saga VC, SV Angel, BoxGroup, Hummingbird Ventures（種子輪領投）等，FinSMEs 另列出 Olivier Pomel、François Chollet、Durk Kingma、Thomas Wolf 等個人投資人 |
| 估值 | $500M（種子輪估值未揭露，無法算倍數） |
| 累計融資 | 已知 $71M（2026/5 種子輪 $11M 加這輪 $60M） |
| 成立年份 | 2025（Dealroom 資料） |
| 員工數 | 約 20 人（2026/5 種子輪時 Fortune 報導；這輪未更新） |

## 這家公司做什麼

White Circle 是做 AI 即時監督的公司：在企業的使用者、模型和 agent 之間放一層獨立的控制層，依照企業自訂的政策檢查每一個輸入、輸出和 agent 動作，必要時當場攔下。

它的論點是：只檢查單一 prompt 和回答的防護，對 agent 不夠用，因為一次 agent 互動可能牽涉上百個彼此相連的決策與動作。所以平台除了擋有害輸出、prompt injection，還要判斷 agent 是否做了未授權的動作，並有儀表板讓管理者看到攻擊趨勢，例如客服 agent 收到的惡意 prompt 突然暴增（SiliconANGLE）。另外兩條產品線是開源的：RISE 是針對文字生圖模型的演化式紅隊測試框架；Halo 是後訓練（post-training）框架，讓企業用自己的資料和政策微調模型，公司說部分訓練任務比 Nvidia 的 Megatron-Bridge 快 4 倍。

客戶涵蓋金融科技、教育和軟體業，公開點名的是 Lovable。種子輪時 Fortune 報導平台已處理超過 10 億次 API 請求。執行長 Denis Shilov 在 2024 年底因為公開一個對主流模型都有效的「通用越獄」提示而在 X 上爆紅，之後受邀私下測試模型，才決定做這家公司。

```diagram
title: White Circle 不到七個月，單輪金額放大約 5.5 倍
desc: White Circle 2026 年 5 月種子輪 $11M，12 月 Series A $60M，估值 $500M。
caption: 資料來源：Fortune（2026/5）、Tech.eu、Dealroom（2026/12）。換算：基線 y=300，每 $1M 對應 4 單位，縱軸從 0 起。
---
<svg viewBox="0 0 640 340">
  <text class="dg-small" x="64" y="32" dominant-baseline="central">金額（$M）</text>
  <line class="dg-grid" x1="72" y1="60" x2="612" y2="60"/>
  <line class="dg-grid" x1="72" y1="180" x2="612" y2="180"/>
  <text class="dg-small" x="64" y="60" text-anchor="end" dominant-baseline="central">60</text>
  <text class="dg-small" x="64" y="180" text-anchor="end" dominant-baseline="central">30</text>
  <text class="dg-small" x="64" y="300" text-anchor="end" dominant-baseline="central">0</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="180" y="256" width="80" height="44"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="380" y="60" width="80" height="240"/>
  <line class="dg-axis" x1="72" y1="300" x2="612" y2="300"/>

  <text class="dg-sub" x="220" y="244" text-anchor="middle" dominant-baseline="central">11</text>
  <text class="dg-label dg-text--accent" x="420" y="48" text-anchor="middle" dominant-baseline="central">60</text>
  <text class="dg-sub" x="476" y="120" text-anchor="start" dominant-baseline="central">估值 $500M</text>

  <text class="dg-sub" x="220" y="320" text-anchor="middle" dominant-baseline="central">2026/5 種子輪</text>
  <text class="dg-label dg-text--accent" x="420" y="320" text-anchor="middle" dominant-baseline="central">2026/12 Series A</text>
</svg>
```

## 這筆融資的訊號

### 對 Agent 生態的意義

這筆錢主要買算力：取得專用 GPU，訓練更快的自家監督模型，目標是在幾毫秒內判斷一個 agent 動作有沒有風險；其次是讓 Halo 支援更多模型家族，並擴編研究與工程團隊。這說明 agent 監督正在從「在 agent 前面加一層規則」走向「用另一個專門的模型即時審 agent」，延遲成了主要的技術門檻，所以才需要自己訓練小而快的模型。

Shilov 在種子輪時對 Fortune 講過他的切入點：模型廠做的安全調校很通用，不會知道一家銀行或法律 app 的 agent 該被允許做什麼；而且模型廠就算拒絕回答也照樣收 token 費，攔截濫用的財務誘因不強。這是他自己的觀點，但點出了第三方監督層存在的理由。

### 投資人在賭什麼

DST Global 這週在歐洲連下兩筆 AI 單：前一天剛領投波蘭的 Viktor $100M Series B（見 [融資速報｜Viktor Series B $100M](/posts/daily/2026-12-08-funding-viktor)），Dealroom 也點出這是 DST 本週第二筆歐洲 AI 投資。一筆押「agent 接手整件工作」，一筆押「監督 agent 做的事」，剛好是同一趨勢的兩面。我沒有查到 DST 針對 White Circle 的公開投資論述，所以不替它代言。

種子輪的投資人名單本身就是訊號：OpenAI 的 Romain Huet、OpenAI 共同創辦人（現任職 Anthropic）Durk Kingma、Mistral 共同創辦人 Guillaume Lample、Hugging Face 共同創辦人 Thomas Wolf 都以個人身分投資。模型廠的人願意投一家「替模型廠補安全缺口」的公司，表示他們也認為這層不會由模型廠自己做完。

### 值得觀察的數字

- 單輪金額：$11M → $60M，間隔不到七個月，約 5.5 倍；估值跳到 $500M，但種子輪估值未揭露，無法算估值倍數
- 種子輪時約 20 人、幾乎全是工程師，以 $500M 估值計，每位員工對應約 $25M 估值（以舊人數估，這輪擴編後會下降）
- 已處理超過 10 億次 API 請求（2026/5 公司說法），這輪沒有更新營收或客戶數，估值主要押在研究能力與成長速度
- 同一天 Formal 拿到 $35M（見 [融資速報｜Formal Series A $35M](/posts/daily/2026-12-09-funding-formal)），兩家都把 Lovable 列為客戶：一家管 agent 碰得到什麼，一家管 agent 決定做什麼

## Watchlist 狀態

White Circle 尚未在 watchlist 中。建議加入 section B7（Agent 安全 / 治理 / 資安技術），追蹤重點：毫秒級監督模型的實際延遲數字、Halo 開源採用、Lovable 以外的具名客戶、是否揭露營收。

## 今日收穫

之前以為 agent 監督靠規則引擎加大模型判斷就夠了，White Circle 把 $60M 大多投進 GPU，說明在正式環境要跟得上 agent 的速度，監督者自己也得是一顆專門訓練的模型。同一天 Formal 從網路層、White Circle 從行為層各拿到一輪，agent 資安正在分成好幾層，每層都有人收錢。

## 參考資料

- [White Circle raises $60M at a $500M valuation to build a control layer for AI | Tech.eu](https://tech.eu/2026/12/08/white-circle-raises-60m-at-a-500m-valuation-to-build-a-control-layer-for-ai/)
- [AI agent safety startup White Circle closes $60M investment | SiliconANGLE](https://siliconangle.com/2026/12/08/ai-agent-safety-startup-white-circle-closes-60m-investment/)
- [Paris AI safety lab White Circle raises $60M at $500M, led by DST Global, seven months after its seed | Dealroom News](https://dealroom.co/news/180150-paris-ai-safety-lab-white-circle-raises-60m-at-500m-led-by-dst-global-se/)
- [White Circle Raises $60M in Series A Funding | FinSMEs](https://www.finsmes.com/2026/12/white-circle-raises-60m-in-series-a-funding.html)
- [White Circle Raises $60 Million to Build Real-Time Supervision for AI Agents | Business Wire（公司新聞稿）](https://www.businesswire.com/news/home/20261208520276/en/White-Circle-Raises-%2460-Million-to-Build-Real-Time-Supervision-for-AI-Agents)
- [Exclusive: White Circle raises $11 million to stop AI models from going rogue | Fortune](https://fortune.com/2026/05/12/exclusive-white-circle-raises-11-million-to-stop-ai-models-from-going-rogue-in-the-workplace/)
