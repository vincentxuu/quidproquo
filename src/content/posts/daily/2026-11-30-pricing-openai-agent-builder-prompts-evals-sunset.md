---
title: "定價追蹤｜OpenAI 同日停用 Agent Builder、Prompts API、Evals：免費路徑剩兩條"
date: 2026-11-30
category: daily
type: digest
tags: [ai-agent, pricing, daily, openai]
lang: zh-TW
description: "OpenAI 的 Agent Builder、/v1/prompts 和 Evals dashboard/API 於 2026-11-30 同日停用或轉唯讀，是 2025 年 10 月同批發布的 AgentKit 整套退場；免費替代路徑只剩自己改寫 Agents SDK 或換用開源 Promptfoo，想留在 no-code／內建 dashboard 就要升級付費 ChatGPT Workspace"
tldr: "OpenAI 的 Agent Builder（no-code 畫布）、/v1/prompts（共用 prompt 物件）、Evals dashboard/API 三個工具在 2026-11-30 同日停用或轉唯讀，是 2025 年 10 月同批發布的 AgentKit 整套退場。免費路徑只剩自己改寫 Agents SDK 或搬到開源 Promptfoo，想留在 no-code 介面或內建 dashboard 就要換成 ChatGPT Business/Enterprise/Edu 的付費 Workspace Agents。"
series:
  name: "AI Pricing Watch"
  order: 44
---

> :globe: [English version](/posts/daily/2026-11-30-pricing-openai-agent-builder-prompts-evals-sunset-en)

## 變更摘要

OpenAI 在 2026-11-30 讓三個開發工具同一天退場：Agent Builder（no-code 畫布）正式 deprecated，新建 workflow 一律得改用 Agents SDK 或 ChatGPT Workspace Agents；`/v1/prompts` 共用 prompt 物件 deprecated，內容要自己搬進應用程式碼；Evals dashboard、API 和 graders 轉成唯讀，只能看舊結果，不能再建新的 eval。三者的 notice date 同為 2026-06-03，給了近六個月的準備期，也同屬 2025 年 10 月 OpenAI 用「AgentKit」一次發布的同一批產品——這不是三個獨立的小棄用，是整套工具鏈的世代交替。這篇不是傳統的「舊價降新價」，但完全符合本欄「API sunset / deprecation 公告」的追蹤範圍：三個原本免費內建在 API Console 裡的工具退場後，兩條替代路徑的成本結構完全不同，一條免費、一條要先買訂閱。

## 前後對照

| 項目 | 舊 | 新 | 變化 | 生效日 |
|---|---|---|---|---|
| Agent Builder（no-code 畫布） | 可用，免費內建於 API Console | Deprecated，可匯出成 Agents SDK 程式碼或轉為 ChatGPT Workspace Agent | 服務轉移 | 2026-11-30 |
| `/v1/prompts` 共用 prompt 物件 | 可用，OpenAI 代管版本與內容 | Deprecated，需自行把內容搬進應用程式碼 | 服務轉移 | 2026-11-30 |
| Evals dashboard／API／graders | 可用，可建立並執行新 eval | 唯讀，無法建立新 eval，官方建議改用 Promptfoo | 功能降級 | 2026-11-30 |

## 成本試算

這次沒有 $/1M tokens 的價格表可比，真正的成本差異藏在「換哪條遷移路徑」。

**場景**：一個團隊同時用 Agent Builder 畫 workflow、靠 Evals dashboard 驗證新 prompt 版本。

| 功能 | 舊成本結構 | 新成本結構（路徑一） | 新成本結構（路徑二） |
|---|---|---|---|
| Agent Builder | 免費，內建於 API Console（只付 token 費） | Agents SDK：免費開源，只付 token 費，但要自己寫程式碼維護 workflow | ChatGPT Workspace Agents：需要 ChatGPT Business／Enterprise／Edu 方案（額外訂閱費），換到 no-code 但要先買門票 |
| Evals | 免費，內建 dashboard 可直接建立/執行 | Promptfoo Community：開源免費，自架或接 CI，含每月 10,000 次紅隊探測額度 | Promptfoo Enterprise：客製報價，雲端部署與團隊協作 |
| `/v1/prompts` | 免費，OpenAI 代管版本與介面 | 存進自己的 git repo 或 prompt 管理工具：免費，但失去 OpenAI 端的版本介面 | — |

想完全不多花錢，就得接受「從 no-code／內建 dashboard 退回自己寫程式碼和自架工具」；想保留 no-code 體驗和團隊協作介面，就要先有一張 ChatGPT Business 以上的訂閱。

## 對開發者/企業的影響

### 誰最受衝擊

用 Agent Builder 畫 workflow、但沒有 ChatGPT Business/Enterprise/Edu workspace 的個人開發者和小團隊受衝擊最大——他們唯一不多花錢的路徑只剩「自己把匯出的程式碼改寫成 Agents SDK」，no-code 的優勢直接消失。同樣地，只靠內建 Evals dashboard 跑 prompt 迴歸測試的團隊，11/30 後連「建一個新 eval 看看新版 prompt 有沒有退步」都做不到，必須先完成 Promptfoo 或自建管線的遷移才能恢復這個能力。

### 競爭格局影響

Agent Builder 的 no-code 定位原本在和 Microsoft Copilot Studio、Google Agentspace 等平台搶同一群「不想寫程式但要搭 Agent」的使用者。這次退場等於 OpenAI 把「免費 no-code」讓位給付費的 ChatGPT Workspace Agents，短期內把這群使用者推向兩個方向：願意付費留在 OpenAI 生態的人升級訂閱，不願意的人則可能轉向其他仍提供免費 no-code 入口的平台。

### 行動建議

- 如果你在用 Agent Builder 但沒有 Workspace 訂閱：今天之前把 workflow 匯出成 Agents SDK 程式碼（在畫布選 Code → Agents SDK → TypeScript 或 Python），這是唯一不多花錢的路徑，拖到服務真正下架才做會更趕。
- 如果你的 eval 流程卡在內建 Evals：改用 Promptfoo Community 版，開源、每月 10,000 次紅隊探測免費，官方遷移手冊有對照步驟可以直接跟著做。
- 如果你還在用 `/v1/prompts` 存共用 prompt：現在就把內容搬進自己的程式碼或 prompt 管理工具，不要等到這個 deprecated 端點真正 shutdown 才動手——deprecated 不代表還有緩衝期保證。

## 時效提醒

:warning: **停用日期**：2026-11-30（今天）。Agent Builder、`/v1/prompts`、Evals dashboard/API 同步停用或轉唯讀。遷移指南：[Agent Builder migration guide](https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder)、[Prompts migration guide](https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object)、[Evals → Promptfoo cookbook](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo)。

## 今日收穫

這三個端點不是分別退場，而是同一個 notice date（2026-06-03）綁在一起公告——查一下來源才發現它們也是同一批產品：2025 年 10 月 OpenAI 用「AgentKit」把 Agent Builder、新版 Evals 和 RFT for agents 一次性發布。一年多後同一套工具鏈同一天謝幕，比起把每個 deprecation 公告當獨立事件追蹤，看「同一個 notice date 底下綁了幾個端點」這個模式，更能提前判斷下一波要退場的會是什麼。

## 參考資料

- [Deprecations | OpenAI API](https://developers.openai.com/api/docs/deprecations)
- [Agent Builder migration guide | OpenAI API](https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder)
- [Moving from OpenAI Evals to Promptfoo | OpenAI Cookbook](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo)
- [Promptfoo Pricing](https://www.promptfoo.dev/pricing)
- [OpenAI Agent Builder shutdown — CamelAI](https://camelai.com/blog/openai-agent-builder-shutdown.md)
- [Model and API Retirement Calendar — Since.dev](https://since.dev/calendar)
