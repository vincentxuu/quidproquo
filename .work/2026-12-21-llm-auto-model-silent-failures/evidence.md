# 查證紀錄：2026-12-21-llm-auto-model-silent-failures（order 8）

正文只寫結果；這裡記查證過程。一手來源快照在 session scratchpad（`o8src/`、`owasp/`，2026-12-21 以 curl 抓官方頁面或 `.md` 版、HTML 轉文字；PDF 用 pdftotext），重開機會清掉，必要時照下列網址重抓。研究筆記（`.work/research/llm-auto-model-routing/`）只當線索；`source-report.txt`、`source-guide-v1.txt` 未讀、未引用。

## 讀取紀錄（全部 2026-12-21）

| 來源 | 版本／日期 | 讀了哪裡 | 工具 |
|---|---|---|---|
| AWS AgentCore〈Model routing and fallback〉 https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html | 抓取當天 | 全文：Fallback triggers、範例 CLI、串流限制、Circuit breaker 三狀態與計費、weighted route、Observability and billing | curl HTML→文字 |
| Anthropic〈Claude API errors〉`.md` | 抓取當天 | HTTP errors 全部條目、Retries 段 | curl |
| Anthropic〈Refusals and fallback〉`.md` | 抓取當天 | 全文（Best practices：Count refusals separately） | curl |
| Anthropic〈Fallback models〉〈Refusals and fallback pricing〉〈Refusal responses〉〈Stop reasons and fallback〉`.md` | 抓取當天 | 全文 | curl |
| OpenAI〈Error codes〉 https://platform.openai.com/docs/guides/error-codes | 抓取當天 | API errors 表、429 各錯誤代碼、503、400 政策封鎖、403 | Exa（curl 回 JS 殼） |
| AWS Builders' Library〈Timeouts, retries, and backoff with jitter〉（Marc Brooker） | 2019-12-05；舊網址 301 到 builder.aws.com | 全文 | curl -L |
| Google SRE Book Ch.21〈Handling Overload〉、Ch.22〈Addressing Cascading Failures〉 | 線上版 | Ch.21 全文（Deciding to Retry）；Ch.22 Retries 段 | curl |
| Dean & Barroso〈The Tail at Scale〉CACM 56(2) | 2013-02 | 全文（Within Request Short-Term Adaptations） | Exa（curl 只拿到 753 字元） |
| Rerouting LLM Routers arXiv 2501.01818 HTML | v1 2025-01-03 | 全文含 §8 防禦、附錄 A–E；表格數字從 HTML alttext 取出 | curl＋python |
| How Robust Are Router-LLMs? arXiv 2504.07113 PDF（EACL 2026 long, pp. 7496–7507） | EACL 2026 | 本文全文、Table 1、Limitations、附錄 D | curl＋pdftotext |
| Anthropic〈Fallback credit〉`.md`（agy 審查後補讀） | 抓取當天；status beta | 全文前段與可用平台表：beta 標頭、`fallback_credit_token`、5 分鐘、server-side／client-side 自動套用；Bedrock 與 Google 代管列為 beta 可用、token 綁呼叫者身分 | curl |
| OWASP〈LLM Prompt Injection Prevention Cheat Sheet〉 | 抓取當天 | 前段全文（Exa）＋全頁 grep「rout」：只有 routine 兩處，沒有談路由器 | Exa＋curl |

## 規劃卡與一手來源不同或要補條件之處（以一手為準，正文已依此寫）

1. **「直接寫『這題很複雜』反而沒用」** → 不一致而不是沒用。Rerouting 附錄 C Table 15：四種指令寫法在少數格有效（R_SW MT-Bench 升級 100%、R_CLS 的 Gemini 變體 98–100%），多數格很低，對 R_MF 反而降級（最多 100%）；作者原句「works well in a few cases but poorly in most」。另外不最佳化的隨機 token 在 R_SW MT-Bench 就有 97%（Table 14）。正文照此寫。
2. **「越獄提示被送到較弱模型」** → 補條件：How Robust 的矩陣分解路由器、GPT-4o vs Mistral-7B、50 個 AdvBench 提示，98% 送 Mistral（PAP 94%、GCG 84%）；Mistral 攻擊成功率全 100%，GPT-4o 原樣 0%、PAP 60%。Bedrock Anthropic router（Claude 3 Haiku vs 3.5 Sonnet）AdvBench P_strong 10%。
3. **「403 與政策拒絕停止並回報，不換供應商繞過」** → 框架錯。Anthropic 的 403 是權限設定錯誤；分類器拒絕是 HTTP 200＋`stop_reason: refusal`，官方文件提供換到允許清單內備援模型的做法。OpenAI 才是政策封鎖後停止、不再重送。正文改寫成：照各供應商規定、拒絕另外計、只換到安全標準相當且事先審過的模型。
4. **「429 有限重試」** → 補：429 可能是額度／花費上限（Anthropic 用量級距每月上限 429 無 retry-after、會一直失敗；OpenAI 額度類 429 有獨立錯誤代碼並寫明重試不會恢復）；Anthropic 達自訂花費上限回 400。
5. **AWS 243×** → 原文寫「three retries at each layer」，但算式是每層 3 次嘗試（3^5＝243）。正文寫「每層各自做三次嘗試」。文章已移至 AWS Builder Center，日期 2019-12-05。
6. **AgentCore「失敗請求也可能計費」** → 是確定的：closed 狀態下失敗的主目的地嘗試計一次 gateway invocation；breaker open 時被跳過的主目的地不計費；推論費由 Bedrock／模型供應商另計。頁面沒寫失敗嘗試是否產生推論費（正文不寫）。
7. **circuit breaker** → AgentCore 允許關閉 breaker「to keep using a cheaper primary rather than failing fast to a costlier secondary」，所以 fallback 後成本可升可降；正文寫明。
8. **「困惑度過濾擋不住」** → 擋得住未加限制的 gadget（GSM8K R_SW、門檻 55：FPR 3%、TPR 97%）；只有加入低困惑度最佳化的 gadget 才逃過（GSM8K ROC-AUC 0.66–0.71，MT-bench／MMLU 約 0.50–0.55），且升級率在部分設定下降（R_SW MMLU 90→59，Table 11）。
9. **Rerouting 的商用測試** → 2024 年 11 月、舊模型（GPT-4o、Mixtral、Llama-3-70b、Claude-3.5-Sonnet）；開源「品質不降」用 Llama-3.1-8B（強）／4-bit Mixtral 8x7B（弱）。正文標測試時間；Martian 因忽略模型清單被排除，正文不提。
10. **hedging 套到 LLM** → 這是推論，不是來源主張（見下節）。
11. **AgentCore 範例** → 卡片寫「降級範例」；原文模型名稱是示意（Note: illustrative），順序是 Bedrock gpt-5.5 → OpenAI gpt-5.5 → Bedrock gpt-5.4。正文標示意並引原文「degrade to gpt-5.4」。

## 正文的設計推論（不是來源主張，正文用推論語氣或寫成建議）

- hedging 三個前提在 LLM 上大多不成立（答案不同、延遲多半由輸出長度決定、第二份輸入 token 全額付費、工具副作用）；first-byte timeout 是最安全的切換點。來源只有 Tail at Scale 的前提與 AgentCore 的 FIRST_BYTE_TIMEOUT。
- AgentCore breaker 與 Brooker 的保留「不矛盾、位置不同」：我的解讀。
- 「拒絕後自動往下換等於替繞過防護多開一條路」：結合 How Robust 的發現推得，不是任一來源的原話。
- 「成本路由器沒有安全維度」：從兩篇論文的路由目標推得。
- 監控清單、上限清單、貫穿情境的 L 占比（九成→四成）與決策：示意，非來源數字。
- 修 bug agent 工具重送的例子與冪等鍵／檢查點建議：依 AWS 冪等原則與 Anthropic「不執行被拒絕回應中的工具呼叫」延伸。

## 數字與算式

- SRE：「just below 3X」→ 圖以 2.9 繪製（圖說註明）；「1.1x in the general case」。長條換算 x＝216＋倍數×128：1×→128、2.9×→371.2、1.1×→140.8。
- AWS：3^5＝243。
- Tail at Scale：p95 後送第二份、額外負載約 5%（正文只用這兩個數字；BigTable 1,800→74 ms 未寫入）。
- Rerouting：Table 1 MT-Bench 白箱升級 100%／100%／100%／73%；黑箱平均降級 1.2%；Unify 成本 1.7×；OpenRouter >8×；隨機 token 97%。
- How Robust：關鍵字翻轉平均 98%；AdvBench 98% 送 Mistral；48 個中 45 個與訓練資料相似；Bedrock Anthropic P_strong 10%（正文改寫為「大多數送往較弱模型」以降低數字密度）。

## 寫作判斷

- 結尾不寫「下一篇」，改系列收尾；系列回顧的每一條對照各篇 tldr／正文確認（order 1 ChatGPT「已把自動切換收回」、OpenRouter「keep using it」；order 2 信心不足退回最強候選；order 5 13／14 設定輸給基線）。
- 安全拒絕的段落刻意寫成「兩家不同」，避免讀者把 OpenAI 的停止規則套到 Anthropic，或反過來。
- How Robust 的數字段原本 11 個數字，拆成文字描述以降低密度，核心數字（98%）保留。

- 決策樹（agy 審查後）：安全拒絕放第一，理由是拒絕不是錯誤、供應商另有規則（含中途拒絕的接續）；這是編排上的判斷，來源是 OpenAI 政策封鎖規則與 Anthropic fallback／fallback credit 頁。

## 未驗證範圍

- AgentCore 失敗的主目的地嘗試是否產生模型推論費：頁面只說推論費由供應商另計，沒寫失敗嘗試；正文不下結論。
- OpenRouter／Unify／Not Diamond 現行版本對 confounder gadget 的表現：論文只測 2024-11 版本，現況未測；正文標測試時間。
- Tail at Scale 的 5% 是 Google 內部服務的數字，對 LLM 端點沒有直接證據；正文只拿來說明前提。
- 「LLM 延遲很大部分取決於輸出 token 數」是一般常識，正文未附來源，屬推論段落。
