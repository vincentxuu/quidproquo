---
title: "定價追蹤｜OpenAI 自助微調 12/15 關閉：新任務停收、API 查不到歷史，已微調模型仍可推論"
date: 2026-12-14
category: daily
type: digest
tags: [ai-agent, pricing, daily, openai]
lang: zh-TW
description: "OpenAI 官方 deprecations 頁確認，自助微調 API 與 Platform 的 Fine-tuning 分頁將在 2026-12-15 關閉，比原訂 2027-01-06 提早三週；已微調的模型 ID 在基底模型下架前仍可透過 Chat Completions 與 Responses 推論"
tldr: "OpenAI 將於 2026-12-15 停止受理新的自助微調任務並移除 Platform 的 Fine-tuning 分頁，比原訂的 2027-01-06 提早。關閉後無法再查任務狀態與歷史，已微調的模型 ID 在基底模型下架前仍可推論。"
series:
  name: "AI Pricing Watch"
  order: 54
---

> :globe: [English version](/posts/daily/2026-12-14-pricing-openai-fine-tuning-self-serve-shutdown-en)

## 變更摘要

OpenAI 在官方 deprecations 頁更新了自助微調的時間表：2026-12-15 起不再受理新的自助微調任務，Platform 儀表板的 Fine-tuning 分頁一併移除，原訂的截止日是 2027-01-06，等於提早約三週。這不是漲價或降價，而是整條微調產品線退場：先在 5 月停止新組織建立任務，7 月停止閒置 60 天的組織，12 月再整個關掉。對還在靠微調壓成本的團隊來說，訊號很直接：微調過的模型能繼續跑，但「再訓練一版」的路明天就沒了。

## 前後對照

這次沒有 token 單價變動，變的是功能可用性與日期。

| 項目 | 舊 | 新 | 變化 | 生效日 |
|---|---|---|---|---|
| 新自助微調任務截止日 | 2027-01-06 | 2026-12-15 | 提早約 3 週 | 2026-12-15 |
| Platform 的 Fine-tuning 分頁 | 可用 | 移除 | 下架 | 2026-12-15 |
| `/v1/fine_tuning/jobs` 及子路徑 | 可建立、查詢、列出事件與 checkpoint | 全部不可用 | 下架 | 2026-12-15 |
| checkpoint 權限 API（`/checkpoints/{...}/permissions`） | 可跨專案列出、授權、撤銷 | 不可用（既有權限維持不變） | 下架 | 2026-12-15 |
| `/alpha/graders/run`、`/alpha/graders/validate` | 可執行、驗證獨立 grader | 不可用 | 下架 | 2026-12-15 |
| `/model_limits` | 可查訓練上限 | 不可用 | 下架 | 2026-12-15 |
| 已微調模型的推論 | 可用 | 可用，直到其基底模型下架 | 不變 | 持續 |

## 退場時間線

| 日期 | 事件 |
|---|---|
| 2026-05-07 | 從沒跑過微調的組織，不能再建立微調任務 |
| 2026-07-02 | 過去 60 天沒對已微調模型做過推論的組織，不能再建立訓練任務 |
| 2026-12-15 | 自助微調 API 與 Platform 的 Fine-tuning 分頁關閉 |

## 對開發者/企業的影響

### 誰最受益

沒有人因價格受益，受影響最大的是兩類人。第一類是有固定再訓練節奏的團隊：資料每月更新、每月重訓一版的流程，12 月 15 日後就走不通了。第二類是只在儀表板或 API 上追蹤歷史任務的團隊：官方明講關閉後查不到任務狀態與歷史，訓練檔、驗證檔、結果檔的 ID 不先存下來，之後就很難對帳。

### 競爭格局影響

OpenAI 官方 deprecations 頁沒有把微調導向特定替代方案，只寫了時間表與備份步驟，這點我們只能照實記錄，不替官方補一個「建議替代」。對選型的實際意義是：把客製化押在廠商託管微調上，風險是廠商整條產品線可以在公告後不到一年收掉；提示詞、檢索與評測集留在自己手上，搬家成本才可控。

### 行動建議

- 今天（12/14）還有任務要跑：在截止前送出，之後無法再建立。
- 逐一備份：列出所有任務，每筆存 `id`、`model`（基底模型）、`fine_tuned_model`、`training_file`、`validation_file` 與完整的 `result_files`；用 checkpoint 的話，也要列出並存下每個 `fine_tuned_model_checkpoint`。
- 下載你有權保留的訓練、驗證與結果檔，用檔案 ID 對應回任務。
- 已微調的模型用 `GET /v1/models` 找出專案能存取的 ID，這些 ID 仍可用 Chat Completions 與 Responses 推論，但壽命綁在基底模型；基底下架那天，微調模型跟著失效，要把這個日期排進遷移行事曆。
- 還依賴 grader 的評測流程：`/alpha/graders/*` 同日關閉，要把 grader 邏輯搬到自己的評測程式裡。

## 時效提醒（如有促銷/sunset）

**停用日期**：2026-12-15。自助微調 API 與 Platform 的 Fine-tuning 分頁不可用，請在此之前完成備份與最後一批任務。

**同日到期的促銷**：Perplexity 文件頁寫明，到 2026-12-15 為止，Orchestrator API 對 `perplexity/deepseek-v4.1-flash` 與 `perplexity/glm-5.3-flash` 的計價是 $0.00/1M tokens；之後恢復標價，文件頁沒有在這段寫出恢復後的單價，請改看其模型費率頁。另外 `google/gemini-3.7-flash` 與 `google/gemini-3.8-flash` 的現行費率標示適用到 2026-12-31。

## 今日收穫

以前看到 sunset 預設是「模型換代」，這次是整個流程環節（訓練、查歷史、grader）被拿掉，而已訓練出的產物卻留著：模型 ID 還能用，但產生它的工廠沒了。盤點依賴時，除了「我呼叫哪個模型」，還要問「這個模型是靠哪個我之後再也操作不了的功能做出來的」。

## 參考資料

- [OpenAI Developers：Deprecations（自助微調 2026-12-15 關閉、端點清單與備份步驟）](https://developers.openai.com/api/docs/deprecations)
- [Business Upturn：OpenAI retires the GPT-5 family and o3 from its API today（提到 12/15 微調關閉並較 1/6 提前）](https://businessupturn.com/technology/openai-retires-the-gpt-5-family-and-o3-from-its-api-today-2/)
- [Perplexity Docs：Pricing（Orchestrator API 免費期到 2026-12-15）](https://docs.perplexity.ai/docs/getting-started/pricing)
