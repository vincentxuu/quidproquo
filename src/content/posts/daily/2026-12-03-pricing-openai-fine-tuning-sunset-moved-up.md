---
title: "定價追蹤｜OpenAI 自助 Fine-tuning 收尾日提前三週，12/15 起不能再開新任務"
date: 2026-12-03
category: daily
type: digest
lang: zh-TW
tags: [ai-agent, pricing, daily, openai]
description: "OpenAI 在 2026-11-24 把自助 fine-tuning 新建任務的截止日從 2027-01-06 提前到 2026-12-15，是今年以來第三道收緊措施；已完成的 fine-tuned 模型仍可推論，但跟著底層 base model 的退役時鐘走，gpt-4.1／mini 排定 2027-01-14 退役"
tldr: "OpenAI 官方 fine-tuning 文件確認，自助 fine-tuning 新建訓練任務的截止日從原訂 2027-01-06 提前到 2026-12-15（11/24 公告，只剩約 12 天），是今年 5/7、7/2 兩輪收緊資格後的最後一步。已完成的 fine-tuned 模型不會立刻失效，但推論只能撐到底層 base model 退役——gpt-4.1／gpt-4.1-mini 排定 2027-01-14 關閉，屆時連帶的 fine-tune 一起消失，且官方不提供權重匯出。"
series:
  name: "AI Pricing Watch"
  order: 47
---

> :globe: [English version](/posts/daily/2026-12-03-pricing-openai-fine-tuning-sunset-moved-up-en)

## 變更摘要

OpenAI 官方 fine-tuning 指南已經把文字改成「符合資格的現有客戶可以建立新的訓練任務，直到 2026-12-15，前提是底層 base model 仍然可用」——這個日期原本是 2027-01-06，2026-11-24 被官方悄悄提前了三週。這不是一次孤立的公告，而是今年第三道收緊：5/7 先把從未用過 fine-tuning 的組織擋在門外，7/2 再把門縮小到「過去 60 天內有用 fine-tuned 模型做過推論」的組織，12/15 這道是對所有人關閉新建任務的最後一步。已經訓練好的 fine-tuned 模型不會立刻停，但推論能撐多久完全綁在底層 base model 的退役時鐘上——`gpt-4.1`、`gpt-4.1-mini` 排定 2027-01-14 退役，屆時連帶的 fine-tune 一起消失，而且官方從頭到尾沒有提供模型權重匯出的路徑。

## 前後對照

| 項目 | 舊 | 新 | 變化 | 生效日 |
|---|---|---|---|---|
| 自助 fine-tuning 新建任務截止日 | 2027-01-06 | 2026-12-15 | 提前 22 天 | 2026-11-24 公告 |
| 12/15 前的資格門檻 | 過去 60 天內有推論過 fine-tuned 模型（2026-07-02 起生效） | 12/15 後：不分資格，任何組織都不能再開新任務 | 門檻被終點取代 | 2026-12-15 |
| 已完成 fine-tuned 模型的推論 | 可用，無明確終止日 | 可用，但壽命綁定底層 base model | 隱性倒數開始 | 持續到 base model 退役 |
| `gpt-4.1`／`gpt-4.1-mini` base model | 可用 | 排定退役 | 連帶終止對應 fine-tune | 2027-01-14 |

```diagram
title: OpenAI 自助 fine-tuning 收尾時程
desc: 從 5/7 擋新手、7/2 再收緊資格，到 12/15 全面關閉新建任務（比原訂 2027-01-06 提前 22 天），最後 1/14 底層 base model 退役連帶終止所有 fine-tune。
caption: 以 2026-05-07 為 x=64 起點，每天 2.21px（x = 64 + 天數 × 2.21）；2026-07-02 為第 56 天、2026-12-15 為第 222 天、2027-01-14 為第 252 天。日期間距不均，是真實的時間間隔，不是為了排版平均分配。
---
<svg viewBox="0 0 680 300">
  <line class="dg-axis" x1="40" y1="124" x2="640" y2="124"/>
  <text class="dg-small" x="644" y="124" dominant-baseline="central">時間</text>

  <rect class="dg-band dg-band--warn" x="64" y="236" width="490" height="24"/>
  <text class="dg-small dg-text--warn" x="309" y="248" text-anchor="middle" dominant-baseline="central">自助 fine-tuning 收尾期：資格逐步收緊，12/15 全面關閉新建任務</text>

  <g>
    <line class="dg-rule" x1="64" y1="76" x2="64" y2="118"/>
    <circle class="dg-dot" cx="64" cy="124" r="4"/>
    <text class="dg-label" x="64" y="40" text-anchor="middle" dominant-baseline="central">5/7 擋新手</text>
    <text class="dg-sub" x="64" y="62" text-anchor="middle" dominant-baseline="central">從未用過的組織</text>
  </g>
  <g>
    <line class="dg-rule" x1="188" y1="130" x2="188" y2="172"/>
    <circle class="dg-dot" cx="188" cy="124" r="4"/>
    <text class="dg-label" x="188" y="186" text-anchor="middle" dominant-baseline="central">7/2 再收緊</text>
    <text class="dg-sub" x="188" y="208" text-anchor="middle" dominant-baseline="central">限近 60 天內推論過</text>
  </g>
  <g>
    <line class="dg-rule" x1="554" y1="76" x2="554" y2="118"/>
    <circle class="dg-dot dg-dot--accent" cx="554" cy="124" r="6"/>
    <text class="dg-label dg-text--accent" x="554" y="40" text-anchor="middle" dominant-baseline="central">12/15 全面關閉</text>
    <text class="dg-sub" x="554" y="62" text-anchor="middle" dominant-baseline="central">原訂 1/6，11/24 提前</text>
  </g>
  <g>
    <line class="dg-rule" x1="620" y1="130" x2="620" y2="172"/>
    <circle class="dg-dot dg-dot--accent" cx="620" cy="124" r="6"/>
    <text class="dg-label dg-text--accent" x="620" y="186" text-anchor="middle" dominant-baseline="central">1/14 連帶退役</text>
    <text class="dg-sub" x="620" y="208" text-anchor="middle" dominant-baseline="central">gpt-4.1／mini 停用</text>
  </g>
</svg>
```

## 成本試算

這次沒有 $/1M tokens 的價格表可比，真正的成本藏在「還剩多少天可以補訓練」。

**場景**：一個靠 fine-tuned `gpt-4.1-mini` 跑客服工單分類的團隊，原本計劃利用年底假期空檔整理新資料，1 月初補訓練一次。

| | 原計畫（截止日 2027-01-06） | 現狀（截止日 2026-12-15） | 差異 |
|---|---|---|---|
| 公告日起算的準備天數 | 43 天（11/24 → 1/6） | 21 天（11/24 → 12/15） | 少 22 天 |
| 聖誕／跨年假期落點 | 落在截止日前，假期後還有空檔補救 | 全部落在截止日之後，沒有緩衝 | 緩衝期歸零 |
| 若趕不上截止日 | 至少還有到 1/6 的視窗可以搶最後一次 | 12/15 後任何組織都不能再開新任務，沒有補救視窗 | 零容錯 |

原本「假期後再補一次訓練」這個最常見的規劃方式，正好被提前的 22 天完全卡死。

## 對開發者/企業的影響

### 誰最受衝擊

原本打算利用年底假期空檔、計劃 1 月初再補訓練一次的團隊受衝擊最大——提前的 22 天把「假期後再做」這個選項直接拿掉，聖誕和跨年假期全部落在新截止日之後。其次是只用小型 fine-tuned 模型（如 `gpt-4.1-mini`）做高量低成本分類任務的團隊：一旦錯過 12/15，就再也沒有「用新資料重訓」這個選項，只能等到 2027-01-14 `gpt-4.1` 系列退役後被迫整套換掉，而且因為官方不提供權重匯出，換平台等於從零開始重新蒐集訓練資料。

### 競爭格局影響

OpenAI 把 fine-tuning 定位成過渡期產品而非長期功能，這跟 Google 的路線一致——Gemini API／AI Studio 完全不提供自助 fine-tuning，客製化模型只在企業級的 Gemini Enterprise Agent Platform 裡才有。兩大廠同步把「客製化模型」讓位給 prompt engineering 和 retrieval，理由都是新一代旗艦模型的指令遵循能力已經好到能取代大部分早期 fine-tuning 的用途。這對還在賣代管 fine-tuning 服務、且保留模型權重匯出能力的中小型平台，反而是個機會窗口。

### 行動建議

- 如果你的 fine-tune 是為了省 token 成本或降延遲（小模型跑高量任務）：這類用途仍然值得繼續用 fine-tuning，但要現在就把最後一次訓練排進行程，12/15 之後連補救機會都沒有。
- 如果你的 fine-tune 只是為了固定輸出格式或語氣：先評估能不能用 system prompt + few-shot 範例在現有旗艦模型上達到同等效果，省掉整套遷移的麻煩。
- 不管哪種情況，先把訓練用的 JSONL 資料和評估集留好——這是唯一能帶著走的資產；官方不提供模型權重匯出，換平台只能靠這份資料重新訓練。

## 時效提醒

:warning: **截止日期**：2026-12-15（原訂 2027-01-06，2026-11-24 提前公告）。12/15 後任何組織都無法再建立新的自助 fine-tuning 任務。已有的 fine-tuned 模型可以持續推論，直到底層 base model 退役——`gpt-4.1`、`gpt-4.1-mini` 排定 2027-01-14 退役，屆時對應的 fine-tune 一併失效。遷移指南：[OpenAI Model optimization / fine-tuning 指南](https://developers.openai.com/api/docs/guides/model-optimization)、[Deprecations 頁面的 fine-tuning 收尾說明](https://developers.openai.com/api/docs/deprecations#update-to-openais-self-serve-fine-tuning)。

## 今日收穫

這次公告最值得記的不是日期本身，而是「提前公告」這個動作暴露的訊號——OpenAI 把原訂日期往前挪了 22 天，而不是像大多數 deprecation 公告那樣往後延，代表內部已經認定這項功能的維運成本（或策略優先度）不值得再撐過年底。比起只看一個 deprecation 公告的生效日，更該追蹤的是「公告日跟原訂日之間被改了幾次、往哪個方向改」——往前提通常代表廠商想盡快止血，往後延通常是遇到使用者反彈或遷移路徑還沒準備好。

## 參考資料

- [Model optimization / Fine-tuning guide | OpenAI API（官方文件，現行 2026-12-15 截止日原文）](https://developers.openai.com/api/docs/guides/model-optimization)
- [Deprecations | OpenAI API（官方 deprecation 清單與 fine-tuning 收尾時程連結）](https://developers.openai.com/api/docs/deprecations)
- [OpenAI ends self-serve fine-tuning on December 15. Inventory your tuned models now — Ideabro](https://www.ideabro.ai/article/openai-ends-self-serve-fine-tuning-on-december-15-inventory-your-tuned-models-now)
- [OpenAI ends self-serve fine-tuning on December 15. What happens to your models — Enjoy Agentic Industries](https://enjoy.dev/blog/openai-fine-tuning-december-15)
