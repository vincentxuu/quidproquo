---
title: "定價追蹤｜Salesforce 公布 AI Agent 定價：個人代理免費、企業代理按動作計費"
date: 2026-12-05
category: daily
type: digest
lang: zh-TW
tags: [ai-agent, pricing, daily, salesforce]
description: "Salesforce 12/2 公布外部 AI Agent（Claude、ChatGPT、Copilot）存取 Salesforce 的正式定價：個人代理隨現有方案免費，企業代理按動作計費，標準動作 $0.01、觸發 Flow/Apex 的進階動作 $0.10，目前尚未開始收費"
tldr: "Salesforce 12/2 公布外部 AI Agent 存取定價：個人代理（Claude／ChatGPT／Copilot 代替使用者操作）隨現有方案免費，企業代理（代表整個組織自主執行）按 Flex Credits 計費，一般動作 $0.01、觸發 Flow 或 Apex 的進階動作 $0.10；目前尚未開始計費，正式收費前會提前 30 天書面通知。"
series:
  name: "AI Pricing Watch"
  order: 49
---

> :globe: [English version](/posts/daily/2026-12-05-pricing-salesforce-agent-metering-en)

## 變更摘要

Salesforce 在 2026 年 12 月 2 日公布了外部 AI Agent（Claude、ChatGPT、Microsoft Copilot 等）存取 Salesforce 平台的正式定價與分級規則，把這塊從今年 9 月就掛著「費率 TBA」的待定項目補上了實際數字：個人代理（登入身份綁定某個使用者、只能做那個人能做的事）在現有方案裡免費使用，企業代理（不綁定任何人、代表整個組織自主執行的流程）則按 Flex Credits 計費，一般的單物件 CRUD 動作 $0.01、會觸發 Flow 或 Apex 的進階動作 $0.10。放進整個企業軟體產業的脈絡裡看，Salesforce 是目前唯一一家把「外部 Agent 存取費」寫成具體美元數字公開的主要廠商——SAP 選擇技術性封鎖第三方 Agent，ServiceNow 已經上線計量層但沒公開費率，Salesforce 這次等於把整個產業最含糊的一塊變成了可以拿來算帳的數字。

## 前後對照

| 項目 | 舊（2026-09-17 公告方向，費率 TBA） | 新（2026-12-02 公布實際費率） | 變化 | 生效日 |
|---|---|---|---|---|
| 個人代理（登入身份綁定使用者） | 方向未定，預計按 Headless Platform Interaction 計費 | 隨現有方案免費，每位使用者每月有額度（見下方成本試算前的說明），用盡可買 Flex Credits 或升級方案 | 從「待定可能收費」變成「免費額度」 | 2026-12-08 GA |
| 企業代理（不綁定使用者、自主執行） | 費率 TBA | 標準動作 2 Flex Credits（$0.01）；進階動作 20 Flex Credits（$0.10） | 從 TBA 變成具體美元價格 | 2027 年 2 月 GA（目前尚未計費） |
| 傳統（非 Agent）API 整合 | 原有 API 配額與定價 | 不變 | 無變化 | 已施行 |
| Discover／Describe 探索類呼叫 | （此次新規則才首次定義） | 一律免費（在合理使用範圍內） | 新增說明 | 2026-12-08 起 |

各方案每位使用者每月的免費代理動作額度（跨全組織使用者共用、每月重置）：Starter／Pro Suite 200 次，Enterprise／Unlimited 500 次，Core／Advanced 5,000 次，Max／Agentforce 1 版 12,500 次。Salesforce 表示其前 1,000 大 MCP beta 客戶中，一般使用者每月用不到 200 次代理動作，額度設計上比實際用量寬鬆。

```diagram
title: Salesforce 外部 AI Agent 定價公告時間軸
desc: 2026-12-02 公布個人代理免費、企業代理按動作計費的規則，個人代理 12/8 起 GA，企業代理預計 2027 年 2 月 GA 後才可能開始計費，且需提前 30 天書面通知。
caption: 以 2026-12-02 為 x=64 起點，每天約 7.15px（x = 64 + 天數 × 7.15）；2026-12-08 為第 6 天、2027 年 2 月中（估）為第 75 天。
---
<svg viewBox="0 0 680 300">
  <line class="dg-axis" x1="40" y1="124" x2="640" y2="124"/>
  <text class="dg-small" x="644" y="124" dominant-baseline="central">時間</text>

  <rect class="dg-band dg-band--warn" x="107" y="236" width="493" height="24"/>
  <text class="dg-small dg-text--warn" x="353" y="248" text-anchor="middle" dominant-baseline="central">企業代理尚未計費：正式收費前會提前 30 天書面通知</text>

  <g>
    <line class="dg-rule" x1="64" y1="130" x2="64" y2="172"/>
    <circle class="dg-dot" cx="64" cy="124" r="4"/>
    <text class="dg-label" x="64" y="186" text-anchor="middle" dominant-baseline="central">12/2 公布定價</text>
    <text class="dg-sub" x="64" y="208" text-anchor="middle" dominant-baseline="central">代理分級規則</text>
  </g>
  <g>
    <line class="dg-rule" x1="107" y1="76" x2="107" y2="118"/>
    <circle class="dg-dot dg-dot--accent" cx="107" cy="124" r="6"/>
    <text class="dg-label dg-text--accent" x="107" y="40" text-anchor="middle" dominant-baseline="central">12/8 個人代理 GA</text>
    <text class="dg-sub" x="107" y="62" text-anchor="middle" dominant-baseline="central">含註冊起算；12/14 Claude 版同步 GA</text>
  </g>
  <g>
    <line class="dg-rule" x1="600" y1="130" x2="600" y2="172"/>
    <circle class="dg-dot dg-dot--accent" cx="600" cy="124" r="6"/>
    <text class="dg-label dg-text--accent" x="600" y="186" text-anchor="middle" dominant-baseline="central">2027/2 企業代理 GA</text>
    <text class="dg-sub" x="600" y="208" text-anchor="middle" dominant-baseline="central">GA 後才可能開始計費</text>
  </g>
</svg>
```

## 成本試算

這次沒有既有 $/token 價格可比，真正該算的是「同一批自動化工作，會不會觸發既有流程」造成的 10 倍價差。

**場景**：一個企業代理，每月自主執行 100 萬筆客服單狀態更新。情境 A 是單純改一個欄位、不觸發任何自動化；情境 B 是同一批更新都會觸發既有的 Record-Triggered Flow（用 Salesforce 多年的公司，Case／Opportunity 這類核心物件上幾乎都掛了這類自動化）。

| | 情境 A：標準動作（無 Flow/Apex 觸發） | 情境 B：進階動作（觸發 Flow/Apex） | 差異 |
|---|---|---|---|
| 每筆動作價格 | $0.01 | $0.10 | 10 倍 |
| 100 萬筆/月 | $10,000 | $100,000 | 多付 $90,000 |

這筆帳的重點不是「Salesforce 開始收費」——企業代理目前根本還沒開始計費。真正該現在就做的，是去盤點這個代理會碰到的物件上，掛了哪些既有的 Flow 或 Apex Trigger，因為決定帳單差 10 倍的不是用了哪個 LLM，是這個物件上有沒有自動化。

## 對開發者/企業的影響

### 誰最受益

個人代理這塊的受益者最明確：日常用 Claude、ChatGPT、Copilot 連 Salesforce 處理自己份內工作（查資料、更新幾筆 Case、調整 Opportunity）的一般使用者，這次等於官方確認「不會額外收錢」，而且額度刻意設得比 beta 期間的真實用量寬鬆很多——前 1,000 大 beta 客戶裡一般使用者每月用不到 200 次，Starter／Pro Suite 的免費額度就已經是 200 次。沙箱、scratch org、Developer Edition 裡的開發測試也完全免費，不會因為反覆測試代理流程而產生費用。

### 競爭格局影響

目前主要企業軟體平台對「外部 AI Agent 存取」的立場分成三種，查核日期 2026-12-04：

| 廠商 | 立場 | 費率是否公開 |
|---|---|---|
| Salesforce | 個人代理免費、企業代理按動作計量收費 | 公開：標準 $0.01／進階 $0.10 每動作 |
| ServiceNow | 已上線 Action Fabric 計量層，按操作收費 | 未公開（僅確認計費模式是「按操作」） |
| Workday | 走向 Flex Credits 計量，CEO 公開表態「收費對公司有商業上行空間」 | 不同報導的單位經濟數字彼此不一致，暫無法確認 |
| SAP | 技術性封鎖第三方 Agent，只能走 SAP 自家 Agent Gateway／A2A | 不適用（不開放第三方直接付費存取） |

Salesforce 這次公布的是目前唯一一組可以直接拿來試算的美元費率，這對正在評估「要不要讓 Agent 自主跑生產流程」的團隊是實質利好——至少在 Salesforce 這端，成本是可以先算出來的，不用等到帳單出來才知道。

### 行動建議

- 如果你們是個人代理的輕度使用者（例如用 Claude 查資料、更新幾筆 Case）：這次公告不影響你，維持現狀即可，額度上限遠高於一般用量。
- 如果你們準備在 2027 年 2 月後上線不綁定使用者、自主執行的「企業代理」：現在先盤點該代理會碰到哪些物件，這些物件上有沒有掛 Record-Triggered Flow 或 Apex Trigger——同一個動作「有沒有觸發自動化」會讓價格差 10 倍，這比選哪個 LLM 更先決定月費帳單。
- 如果你是用 Salesforce 多年、物件上累積了大量自動化的老客戶：目前（2027 年 2 月 GA 前）是免費的規劃期，先跑一次「這個 Agent 工作流會觸發哪些既有自動化」的盤點，比等 GA 後收到帳單再回頭查更划算。

## 時效提醒

:warning: 企業代理計量目前尚未開始收費，Salesforce 承諾正式開始計費前至少提前 30 天書面通知。已確定的時間表：**2026-12-08** 個人代理與 Agent 註冊 GA（既有個人代理需在 2027-03-08 前完成註冊）；**2026-12-14** Salesforce in Claude 目標 GA；**2027-01-21** Premium Agentic Security 目標 GA；**2027 年 2 月** 企業代理與夥伴代理目標 GA（屆時才可能開始計費，仍需另外 30 天通知）。

## 今日收穫

這次公告真正有意思的地方不是價格本身，而是 Salesforce 刻意把「代理動作」和「傳統 API 呼叫」切成兩套完全獨立的計費邏輯——同一個組織的物件讀寫，人直接呼叫 API 跟 Agent 代替人呼叫，價格邏輯可以完全不同，而且決定差價的關鍵不是「誰在呼叫」，是「有沒有觸發自動化」。放進 ServiceNow 用模糊計量層觀望、SAP 乾脆技術性封鎖第三方 Agent 的對照裡看，會發現幾家企業軟體巨頭對「Agent 存取算不算一個新的收費項目」這個問題，給出了三種完全不同的答案——這比任何一家的費率數字本身，更能說明「Agent 經濟」目前還沒有業界共識的定價邏輯，每家都在用自己的商業模式賭一個方向。

## 參考資料

- [How Agents Will Work with Salesforce, and What It Will Cost | Salesforce（官方公告原文，12/2）](https://www.salesforce.com/news/stories/agents-pricing-packaging-update/)
- [Salesforce Agent Pricing Meters Outside AI | Futurum Group（產業分析師解讀，12/4）](https://futurumgroup.com/insights/salesforce-agent-pricing-meters-outside-ai/)
- [Salesforce Finally Confirms New Agent and MCP Pricing | Salesforce Ben（第三方報導交叉驗證）](https://www.salesforceben.com/salesforce-finally-confirms-new-agent-and-mcp-pricing)
- [ServiceNow, SAP, and Workday Are Making Three Different Bets on Whether to Charge AI Agents | AI SaaS Radar（競爭格局對照）](https://aisaasradar.com/article/servicenow-sap-workday-agent-fees)
