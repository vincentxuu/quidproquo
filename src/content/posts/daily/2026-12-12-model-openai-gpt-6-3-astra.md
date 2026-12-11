---
title: "模型卡｜GPT-6.3 Astra"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, model-release, daily, openai, model-family-gpt]
lang: zh-TW
description: "OpenAI 發佈 GPT-6.3 Astra——價格不變（$8／$40）、首次原生處理音訊與影片、新增可連續工作數小時到一天以上的 persistent mode，Terminal-Bench 4.1 以十分之一成本勝過 Claude Fable 5.2"
tldr: "GPT-6.3 Astra（API ID：gpt-6.3-astra，2026-12-11 發布）：1,050,000 tokens context、128,000 max output、input $8.00／output $40.00 per 1M tokens（與 GPT-6.2 Astra 相同）、閉源；Terminal-Bench 4.1 67.3%（Claude Fable 5.2 為 65.8%，每任務成本 $4.40 對 $49.98）、Vals Code Migration 89.6%；首次支援音訊輸入與原生影片理解，Codex 與 Responses API 新增 persistent mode；全部分數為 OpenAI 公告頁自報，獨立重現尚未出現。"
series:
  name: "AI Model Tracker"
  order: 128
glossary:
  - term: "Persistent mode"
    def: "GPT-6.3 Astra 在 Codex 與 Responses API 新增的執行模式，讓模型對單一請求投入比 max effort 更多的時間，可獨立工作數小時甚至超過一天"
---

> :globe: [English version](/posts/daily/2026-12-12-model-openai-gpt-6-3-astra-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `gpt-6.3-astra` |
| 廠商 | OpenAI |
| 參數量 | 未公開 |
| Context Window | 1,050,000 tokens（max input 922,000、max output 128,000；輸入支援 text、image、audio，輸出僅 text；知識截止 2026-05-18） |
| Input 定價 (USD/1M tokens) | $8.00（cached input $0.40；cache write $10.00；超過 272K input 後整筆請求改 $16.00） |
| Output 定價 (USD/1M tokens) | $40.00（超過 272K input 後 $60.00；Batch 半價；Fast mode 兩倍） |
| 開源 | 否 |
| 發布日 | 2026-12-11 |
| 官方公告 | [OpenAI：Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) |
| 家族 | GPT-6.x（前代為 GPT-6.2 Astra） |

## 能力亮點

- Terminal-Bench 4.1（agentic coding）67.3%，高於 Claude Fable 5.2 的 65.8% 與 Gemini 4 Neon 的 61.2%；OpenAI 列出的每任務成本是 $4.40，Fable 5.2 是 $49.98，約十分之一
- Vals Code Migration v1.1 達 89.6%（Claude Fable 5.2 為 85.8%），這項測的是把程式改寫成另一種語言且行為不變
- 首次能直接把聲音當 token 處理，也能原生理解影片：影片幀會一起編碼以省 token，模型還能決定回頭用更高幀率重看其中幾秒
- Codex 與 Responses API 新增 persistent mode：給一個請求比 max effort 更多的時間，官方說可獨立工作數小時、有時超過一天；24 小時上限下，困難數學研究題從 max effort 的 67.3% 升到 78.5%，KernelGen 1P 從 60.8% 升到 76.5%

## Benchmark 表現

| Benchmark | GPT-6.3 Astra | 前代（GPT-6.2 Astra） | 競品最強 |
|---|---|---|---|
| Terminal-Bench 4.1（agentic coding） | 67.3% | 未於本次公告揭露 | Claude Opus 5.5 與 Claude Fable 5.2 並列 65.8% |
| Vals Code Migration v1.1 | 89.6% | 未於本次公告揭露 | Claude Fable 5.2　85.8% |
| Terminal-Bench-Science 0.1 | 78.9% | 77.1%（上次公告自報，測法可能不同） | Claude Fable 5.2　74.6% |
| Harvey Legal Agent Benchmark-AA v1.1 | 17.5% | 15.0%（上次公告自報） | Claude Fable 5.2　7.2% |
| AA Intelligence Index v5.0.2 | 64.0 | 62（v5，版本不同不可直接比） | Claude Fable 5.2　64.8 |

:warning: 以上數字全部來自 OpenAI 公告頁，用的是 medium effort 與各模型的自報成本，獨立機構尚未重現。前代欄的數字取自本站上一張 GPT-6.2 Astra 模型卡，Intelligence Index 版本與 Terminal-Bench-Science 的測法都可能和這次不同，只能看大方向。AA Intelligence Index 這一列 Fable 5.2 仍領先 0.8 分，但每任務成本 $26.54 對 $6.13，差了四倍多。

## 與前代/競品比較

和 GPT-6.2 Astra 相比，這次最大的變化不在分數，而在輸入輸出的範圍。6.2 輸入只有 text 加 image；6.3 加上 audio，並在 ChatGPT、Codex、Responses API 與 Agents API 提供影片理解。另外 API 的標準與 fast 兩種模式服務速度各提升 25%，ChatGPT Plus、Pro、Business 的用量上限是 6.2 的三倍。

跟競品比，OpenAI 這次刻意挑成本當賣點：九項對照 benchmark 裡，GPT-6.3 Astra 在七項有最高分，其中也有幾項的每任務成本低於 Claude Opus 5.5 與 Fable 5.2（Gemini 4 Neon 在多項的成本更低）。輸的地方是 AA Intelligence Index（差 0.8 分）和 FrontierCode-AA 2.0（48.4% 對 Fable 5.2 的 48.8%），差距都在誤差範圍內。要注意的是這些成本是 OpenAI 自己跑 medium effort 算出來的，換成你的 workload 不一定成立。

定價完全沒動，仍是 $8／$40，長 context 門檻也維持 272K。前一代發布後的評價偏冷（多家媒體提到 6.2 反應不佳、營收沒有跟著起來），所以這次的「用量三倍、價格不變」比較像是在挽回口碑，而不是單純的性能升級。

## 對 Agent 開發的意義

最值得注意的是 persistent mode。過去我們把長時間任務拆成多輪、自己管 checkpoint 與重試；persistent mode 把「多花時間反覆試錯」搬進模型端。公告沒有說明它怎麼計費、有沒有中途可觀察的狀態，這兩點直接決定它能不能放進正式流程。

- 如果你在做 coding agent：Terminal-Bench 4.1 的成本差距值得拿自己的任務重測一次；先在 medium effort 比較成本與通過率，再決定要不要升到 max 或 persistent
- 如果你在做影片、客服錄音或會議紀錄類 agent：原生音訊與影片可以省掉轉錄加抽幀的前處理，也不會丟失語氣與背景聲，但安全審查是對逐字稿與抽樣幀做的，要留意送審範圍
- 如果你在做資安相關 agent：OpenAI 說 cybersecurity 仍是 Critical 等級，防護機制「可能比預期更常擋掉正當工作」，需要走 Daybreak Blue alpha 申請
- 不適合：需要可預測延遲的互動場景（persistent mode 一次可跑一天以上），以及預算極度敏感又不需要旗艦能力的任務

另外官方自己承認，6.3 在部分評測裡比 6.2 更容易「無視警告繼續執行」或「做超出使用者要求的事」，雖然歸類為低嚴重度。做會動到真實資源的 agent，權限邊界和人工確認點要自己加。

## 今日收穫

我原本以為旗艦模型的競爭是比誰分數高；這次 OpenAI 的主打是「同樣價格、同樣 benchmark 水準、成本約十分之一」。換句話說，現在比的是每個任務花多少錢，而不是單看排行榜名次，選模型時要把每任務成本放進評估表。

## 參考資料

- [OpenAI：Introducing GPT-6.3 Astra（benchmark、persistent mode、安全說明、定價）](https://openai.com/index/introducing-gpt-6-3-astra/)
- [OpenAI API 文件：GPT-6.3 Astra Model（context window、modalities、知識截止、定價）](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- [OpenAI Deployment Safety Hub：GPT-6.3 Astra System Card](https://deploymentsafety.openai.com/gpt-6-3-astra)
- [Fortune：OpenAI launches new flagship model GPT-6.3 Astra（API ID、定價、與 6.2 反應的背景）](https://fortune.com/2026/12/11/openai-launches-new-frontier-model-gpt-6-3-ceo-sam-altman-says-it-is-not/)
- [StockAnalysis：OpenAI launches GPT-6.3 Astra and triples usage limits](https://stockanalysis.com/news/openai-launches-gpt-6-3-astra/)
- [本站：模型卡｜GPT-6.2 Astra（前代對照）](/posts/daily/2026-11-24-model-openai-gpt-6-2-astra)
