---
title: "模型卡｜Clef 2（Cloudflare）"
date: 2026-12-14
category: daily
type: digest
tags: [ai-agent, model-release, daily, cloudflare, model-family-clef]
lang: zh-TW
description: "Cloudflare 發布第二代開源決策模型 Clef 2——換上 Qwen4 MoE 骨幹，單次最多讀 32 張圖，價格維持 $0.24/1M input tokens，MMLU-Pro 從 66.0 跳到 91.0"
tldr: "Clef 2：Workers AI 模型 ID @cf/cloudflare/clef-2，Apache-2.0 開源，context window 65,536 tokens，input $0.24/1M tokens、output 不計費；單次最多 32 張圖（Clef 為 4 張），BFCL 99.4、MMLU-Pro 91.0（Clef 66.0）、PhishNChips 99.8，但 ToolRet 65.3 低於 Clef 的 69.1，且分數皆為 Cloudflare 自測。"
series:
  name: "AI Model Tracker"
  order: 130
glossary:
  - term: "Clef"
    def: "Cloudflare 的開源決策模型家族，不生成文字，一次前向傳遞就對多個型別化問題輸出每個選項的機率"
---

> :globe: [English version](/posts/daily/2026-12-14-model-cloudflare-clef-2-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `@cf/cloudflare/clef-2`（Hugging Face：`Cloudflare/clef-2`；呼叫時 `model` 欄位填 `clef-2`） |
| 廠商 | Cloudflare（Workers AI） |
| 參數量 | 官方未公開；骨幹為 Qwen/Qwen4-35B-A3B（MoE，含視覺編碼器），外加 joint schema head |
| Context Window | 65,536 tokens（Workers AI） |
| Input 定價 (USD/1M tokens) | $0.24 |
| Output 定價 (USD/1M tokens) | 不計費（模型只回傳機率，不生成文字） |
| 開源 | 是（Apache-2.0） |
| 發布日 | 2026-12-11（Hugging Face repo 12-08 建立） |
| 官方公告 | [Cloudflare Changelog：Introducing Clef 2](https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/) |
| HuggingFace | [Cloudflare/clef-2](https://huggingface.co/Cloudflare/clef-2) |
| 家族 | Clef（第二代；初代見[模型卡：Clef](/posts/daily/2026-10-03-model-cloudflare-clef)） |

## 能力亮點

- **換骨幹**：初代 Clef 是 Qwen3.8-27B 後訓練，Clef 2 改成 Qwen4-35B-A3B 的 MoE 骨幹加 joint schema head。一次前向傳遞後，對每個問題的所有合法選項各輸出一個 logit，沒有自由文字生成，也不用解析輸出。
- **圖片上限從 4 張變 32 張**：一個請求可以塞整組商品照、文件頁面或截圖，再問跨圖問題。想要「每張圖各一個答案」，官方建議一次不超過 12 張。Clef 2 不收音訊與影片，要用 Clef-omni。
- **推理類基準大幅躍升**：MMLU-Pro 91.0（Clef 66.0）、MuSR 94.9（83.8）、When2Call 96.7（72.5）；分類類的 PhishNChips 99.8（79.4）、Amazon ESCI 72.9（57.4）。
- **更快**：官方說典型請求約 100 ms；八個輸入最長的基準中，Clef 2 比 Clef 快 1.9 到 2.7 倍（ToolRet 中位數 677 ms 對 1,802 ms）。

## Benchmark 表現

| Benchmark | Clef 2 | Clef | 競品最強 |
|---|---|---|---|
| BFCL（case exact） | 99.4 | 98.5 | Clef-flash 98.8；Baseten Bison 1 98.1 |
| MMLU-Pro（accuracy） | 91.0 | 66.0 | Jev 1.14 82.1 |
| When2Call（accuracy） | 96.7 | 72.5 | Baseten Bison 1 94.0 |
| PhishNChips（accuracy） | 99.8 | 79.4 | Baseten Bison 1 98.1 |
| ToolRet（nDCG@10） | 65.3 | 69.1 | Baseten Bison 1 72.9 |
| Home appliances（case exact） | 87.5 | 80.7 | Baseten Bison 1 100.0 |

:warning: 以上都是 Cloudflare 自測：Clef 2 的分數來自各基準的公開測試集，其他模型取自公開報告的數字（Jev 1.14 的 workflow evals 例外，由 Cloudflare 用 TypeSafe 的開源 harness 自跑）。目前沒有獨立第三方覆現。表中 ToolRet 輸給前代與 Baseten Bison 1，Home appliances 輸給 Baseten Bison 1 的 100.0。

## 與前代/競品比較

跟 Clef 比，進步最大的是推理與分類：MMLU-Pro 多 25 個百分點，PhishNChips 多 20.4 個百分點。這正好補上初代的弱點。初代 Clef 在 BBH、MMLU-Pro 這類需要多步推理的基準輸給 Jev，換成 Qwen4 MoE 骨幹後，Clef 2 在官方的 12 項短名單上，每一項都高於 Jev 1.14。不過兩處反退步：ToolRet 從 69.1 降到 65.3，BRIGHT 從 47.5 降到 47.2，工具檢索與檢索型任務沒有跟著進步。

跟其他決策模型比，Clef 2 在 12 項裡拿下 9 項第一，輸的是 ToolRet、Home appliances（Baseten Bison 1）和 BRIGHT（Perplexity Decider v1.3）。官方另外用 Decision Score（獎勵答對、懲罰高信心答錯）對比 OpenAI、Microsoft、Google 的決策模型：When2Call 99.5、EvalSafe-O*NET 95.2、HLE 60.1，皆高於 OpenAI GPT-6 Luna（Decisions）的 79.5／85.2／42.6。TypeSafe 的 workflow evals 上，四個流程拿下三個第一，但客服流程的 Exact actions 74.5，低於 Clef 的 76.3 與 Jev 1.14 的 78.3。

定價完全不變：$0.24/1M input tokens、output 免費、64 個問題上限不變。換言之，準確率與速度的提升不加價；從 Clef 遷移，只要把模型 ID 換成 `@cf/cloudflare/clef-2`、`model` 設成 `clef-2`。

## 對 Agent 開發的意義

決策模型的角色仍是 Agent 流程裡的路由與判斷層，不是取代生成式 LLM。Clef 2 這次把「判斷層」能吃的內容擴大了。

- 如果你在做商品審核、文件合規或截圖檢查：32 張圖一次問完，不用再逐張呼叫。要逐張答案時改成每批 12 張以內。
- 如果你在做需要「該不該呼叫工具」判斷的 Agent：When2Call 96.7、BFCL 99.4 都是目前這份對照表裡的高分，可以放在工具呼叫前當閘門，輸出是機率，程式可以直接設門檻分流。
- 如果你的瓶頸是工具目錄檢索（上百個工具要先挑出候選）：ToolRet 反而比初代低，Baseten Bison 1 的 72.9 更高，不要只看 BFCL 就替換。
- 不適合：需要音訊或影片輸入（改用 Clef-omni），或需要自由文字回答的場景，以及要把官方數字當作定論的採購決策；請先在自己的資料集上量。

## 今日收穫

我原本以為換骨幹的升級會全面進步，Clef 2 的表格卻顯示推理與分類大漲、工具檢索小退。決策模型的版本升級要逐項看，不能只看標題上的「最準確」。

## 參考資料

- [Cloudflare Changelog：Introducing Clef 2: our most accurate decision model, now on Workers AI](https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/)
- [Cloudflare Workers AI 文件：clef-2 模型頁（Context Window、定價）](https://developers.cloudflare.com/workers-ai/models/clef-2/)
- [Hugging Face：Cloudflare/clef-2（模型卡、骨幹、授權、Decision Index 對照表）](https://huggingface.co/Cloudflare/clef-2)
- [Cloudflare Blog：Introducing Clef（初代）](https://blog.cloudflare.com/clef-decision-models/)
- [本站模型卡：Clef（Cloudflare）](/posts/daily/2026-10-03-model-cloudflare-clef)
