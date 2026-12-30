---
title: "模型卡｜MOBIUS-1 Flash"
date: 2026-12-31
category: daily
type: digest
tags: [ai-agent, model-release, daily, vllm-sr, model-family-mobius]
lang: zh-TW
description: "vLLM Semantic Router 團隊（AMD SR Team）開源 MOBIUS-1 Flash——把中間 12 層重跑一遍的 9B 迴圈 Transformer 決策模型，不產生長文，只回答選擇、是非、評分、抽取、驗證，Decision Bench 自測 93.1%"
tldr: "MOBIUS-1 Flash（vllm-sr/mobius-1-flash）：Apache-2.0、約 8.4B 參數的迴圈 Transformer，32 層裡中間 12 層重跑一次（等效 44 層深），一次讀取後回答最多 4,096 個問題，並附信心值。Decision Bench 自跑 93.1%（1,071 題對 997 題），校準誤差 0.02；數字全是團隊自測，官方榜單分數尚未收錄。BF16 約 15.7 GiB，INT4 約 6.4 GiB。"
series:
  name: "AI Model Tracker"
  order: 153
glossary:
  - term: "MOBIUS"
    def: "vLLM Semantic Router 團隊的決策模型家族，用迴圈 Transformer 讀一次輸入、回答多個結構化問題並給出信心值"
  - term: "Loop Transformer"
    def: "讓網路中間幾層用同一組權重重複執行的架構，用多跑幾遍換深度，不增加參數"
---

> :globe: [English version](/posts/daily/2026-12-31-model-vllm-sr-mobius-1-flash-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `vllm-sr/mobius-1-flash`（BF16 參考版）；量化版 `vllm-sr/mobius-1-flash-FP8`、`vllm-sr/mobius-1-flash-INT4` |
| 廠商 | vLLM Semantic Router 專案（README 署名 The AMD SR Team） |
| 參數量 | 官方稱 9B；safetensors 實際載入約 7.94B（HF 統計）、docs 頁寫 8.39B loaded；後端為 Qwen3.5 文字骨幹加視覺編碼器 |
| Context Window | 262,144 tokens（`config.json` 的 `max_position_embeddings`，官方 README 沒另外宣傳） |
| Input 定價 (USD/1M tokens) | 不適用（自架權重，官方沒有託管 API 定價） |
| Output 定價 (USD/1M tokens) | 不適用（模型不產生文字，輸出 token 數為 0） |
| 開源 | 是（Apache-2.0） |
| 發布日 | 2026-12-28（HF 倉庫建立時間，UTC；官方沒有另發公告日期） |
| 官方公告 | [MOBIUS-1 Flash 文件頁（vLLM Semantic Router）](https://vllm-sr.ai/docs/model-runtime/supported-models/mobius/mobius-1-flash) |
| HuggingFace | [vllm-sr/mobius-1-flash](https://huggingface.co/vllm-sr/mobius-1-flash) |
| 家族 | MOBIUS（旗艦 [MOBIUS-1 30B](https://huggingface.co/vllm-sr/mobius-1) 於 2026-12-22 先上架；Flash 是 9B 小號） |

這不是聊天模型。MOBIUS-1 Flash 是「決策模型」：你給它一段文字、圖片、影片或 PDF，加上一組結構化問題，它直接回傳每題的答案與機率，輸出 token 數是 0。官方範例的 `usage` 寫 `output_tokens: 0`，因為答案是從最後一層的讀出頭（readout）算出來的，不是逐 token 生成。

## 能力亮點

- **深度靠重跑，不靠加大**：32 層模型的中間 12 層（三組、每組 4 層）用同一組權重各跑兩遍，等效深度 44 層（前置 4 層、迴圈區 12 層跑兩遍、尾段 16 層），參數量不增加。
- **一次讀取，多題作答**：同一份輸入讀一次，64 題 222 毫秒（逐題問要 4.5 秒），單次請求最多 4,096 題、約 8.3 秒；數字來自一張 AMD Instinct MI325X、FP8、約 2,000 token 的文字，是官方自測。
- **會說自己有多確定**：Decision Bench 上模型自述信心約 92%、實際答對 93%，校準誤差 0.02；換成其他作者的文字，信心 83%、答對 78%，誤差升到 0.06。
- **九種題型**：Choice、Yes/No、Score 讀所有模態；Extract、Span、Verify、Relation 讀文字和 PDF；Box 讀圖片與影片；Track 讀影片。後六種是掛在凍結核心上的擴充，官方稱載入與否不影響核心答案「到最後一個 bit 都一樣」。
- **小卡就能跑**：BF16 15.7 GiB（建議 24GB 顯卡）、FP8 9.2 GiB（16GB）、INT4 6.4 GiB（12GB）。

## Benchmark 表現

| Benchmark | MOBIUS-1 Flash（9B） | 同家族旗艦 MOBIUS-1（30B） | 競品／同級 |
|---|---|---|---|
| Decision Bench（1,071 題答對率，BF16） | 93.1%（997 題） | 95.1%（1,019 題） | Claude Sonnet 5 92.6%、GPT-5.6 Luna 92.6%、GLM-5.3-Flash 92.3%、Claude Haiku 4.5 90.6%（榜單自己的數字，bench-v4，2026-12-25） |
| Jev Decision Index（37 項公開基準，猜測校正後） | 71.5 | 73.5 | Nemotron-3.5-Decision-8B 70.6、Meteor 9B 70.5、Jev 1.16 64.6 |
| 自家封存題（權重凍結前保留） | 72.0 | 無 | Nemotron-3.5-Decision-8B 71.1 |
| 自家 15 類決策測試 | 78.5 | 無 | 38 個 10B 以下開源模型中最佳者 68.3 |

**這張表全是 vLLM-SR 團隊自跑的結果**：Flash 的 Decision Bench 與 Jev 分數是團隊用榜單的工具跑的 BF16，EVALUATION.md 明說「榜單的分數會在公布後補上」，也就是官方榜單目前還沒收錄 Flash。對照模型的數字是榜單自己的；同尺寸開源模型則是團隊重跑。量化後 Decision Bench 分數：FP8 92.8%、INT4 92.3%。

## 與前代/競品比較

**最大的賣點是性價比，不是榜首**：Decision Bench 上 Flash 的 93.1% 高過榜單裡的 Claude Sonnet 5（92.6%）與 GPT-5.6 Luna（92.6%），但低於同家族旗艦 MOBIUS-1（95.1%）、Microsoft Decision 1.1（95.0%）、Gemini Decision 2（94.6%）。換句話說，它在「9B 還能放進 12GB 顯卡」這個重量級贏過一般的大型通用模型，在榜單頂端仍輸給更大的專用決策模型。差距全部落在 1 至 2 個百分點，而且是自跑，不能當成穩定排名。

**逐項來看贏輸不平均**：Jev 的 37 項裡 Flash 贏在語言、工具類的多項（BFCL 98.4、BANKING77 94.5、HoVer 90.5），輸在需要深度推理與知識的項目：GPQA Diamond 49.0（Jev 1.16 是 75.5）、MMLU-Pro 70.2（Jev 1.16 是 84.9）、GSM8K 78.9（旗艦 30B 是 91.7）。這符合設計取向：不寫出推理過程，「多跑兩遍」只補一點深度。

**定價**：沒有。這是權重，不是 API。成本是顯卡本身；官方提供 vLLM Semantic Router 的 engine 模式服務（`vllm-sr serve`），目前文件寫的驗證硬體是 AMD Instinct MI300X／MI325X（gfx942）；其他平台要等官方補上原生的 vLLM、SGLang、Ollama、llama.cpp 支援（README 列為「下一步」）。

## 對 Agent 開發的意義

Flash 適合放在 Agent 的**路由與把關層**，不是推理層。它一次讀取回答 64 題的設計，剛好對應 Agent 迴圈裡每一輪都要做的小判斷：這個請求該交給哪個工具、需不需要升級給人、這段輸出有沒有被來源支持、有沒有 PII。這些判斷用大模型生成文字來做又慢又貴，用它只要約 70 毫秒（官方宣稱的單次延遲）。

- 如果你在做客服或工單路由 Agent：把「哪個團隊、有沒有期限、多生氣」一次問完，拿機率值設門檻，高於門檻自動放行，其餘轉人工——官方就是這樣設計「說出信心值」這件事的。
- 如果你在做 RAG 或有幻覺風險的 Agent：Verify 題型把答案拿去對來源，回傳哪幾句沒被支持；Span 題型可以抓 PII。但這些是擴充題型，官方說只在自己的 System One API 開放，一般路由規則問不到，接入前先確認你的部署路徑。
- 不適合：需要寫出推理過程的任務（它不生成文字）、需要最高準確度的場合（官方自己建議追求最後幾個百分點時用 30B 旗艦）、非 AMD 平台的正式部署（目前驗證只列 MI300X／MI325X，其他框架支援還在路上）。另外，量化版與原始版 99% 的答案相同，不是 100%。

## 今日收穫

我以為「更強的判斷力」要靠更長的推理或更大的模型，MOBIUS 走的是第三條路：不推理、不加參數，只把中間層多跑一遍，然後直接讀出機率。它提醒我 Agent 裡很多「小決定」根本不需要生成文字，而是需要一個便宜、快、說得出自己有多確定的分類器；但在你相信它之前，要記得這份 93.1% 目前只有作者自己跑過。

## 參考資料

- [vllm-sr/mobius-1-flash 模型頁與 README（Hugging Face）：架構、功能、尺寸、使用方式、授權](https://huggingface.co/vllm-sr/mobius-1-flash)
- [MOBIUS-1 Flash EVALUATION.md：Decision Bench、Jev Decision Index、校準誤差的完整表格與方法](https://huggingface.co/vllm-sr/mobius-1-flash/raw/main/EVALUATION.md)
- [MOBIUS-1 Flash config.json：max_position_embeddings 262144、32 層設定](https://huggingface.co/vllm-sr/mobius-1-flash/raw/main/config.json)
- [MOBIUS-1 Flash 文件頁（vLLM Semantic Router）：參數量 8.39B、記憶體需求、題型支援、驗證硬體](https://vllm-sr.ai/docs/model-runtime/supported-models/mobius/mobius-1-flash)
- [vllm-sr/mobius-1（30B 旗艦）模型頁（Hugging Face）](https://huggingface.co/vllm-sr/mobius-1)
- [Decision Bench 榜單](https://decisionbench.ai)
- [vLLM Semantic Router（GitHub）：原生支援進度 issue 與 engine 模式服務](https://github.com/vllm-project/semantic-router/issues/10366)
