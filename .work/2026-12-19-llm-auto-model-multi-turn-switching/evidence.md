# 查證紀錄：2026-12-19-llm-auto-model-multi-turn-switching（order 6）

正文只寫結果；這裡記查證過程。一手來源快照在 session scratchpad（`o6src/`，2026-12-17 以 curl 抓取官方頁面或官方 `.md` 版、HTML 轉文字），重開機會清掉，必要時照下列網址重抓。算例腳本在 `o6work/bill.py`（同一 scratchpad）。

## 讀取紀錄（全部 2026-12-17，curl 直接抓一手來源，沒有用到第三方轉述）

| 來源 | 版本／日期 | 讀了哪裡 |
|---|---|---|
| GitHub Docs〈Optimizing your AI usage〉 https://docs.github.com/en/copilot/tutorials/optimize-ai-usage | 抓取當天版本 | 全文（1–7 節）；重點「Use Copilot Fusion as your default」「Use cheaper models for subagents」「4. Preserve the cache」 |
| GitHub Blog〈Getting more from each token〉 https://blog.github.com/ai-and-ml/github-copilot/getting-more-from-each-token-how-copilot-improves-context-handling-and-model-routing/ | datePublished 2026-06-17 | 全文 |
| GitHub Blog〈Copilot Fusion: #1 among coding agents, at one-third the cost〉 https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/ | datePublished 2026-12-07 | 全文 |
| LiteLLM〈Auto Router: Prompt Caching〉 https://docs.litellm.ai/docs/auto_router/prompt_caching（.md 版） | last_updated 2026-12-16 | 全文 |
| LiteLLM Blog〈Prompt Caching Works with Auto Router〉 https://docs.litellm.ai/blog/auto-router-prompt-caching-benchmark | 2026-07-31 | 全文（量測方法、switch-back 表、warming） |
| LiteLLM〈[Beta] Auto Routing〉 https://docs.litellm.ai/docs/proxy/auto_routing（.md 版，68k 字元） | 抓取當天版本 | Session affinity、DeploymentAffinityCheck、Reported savings 三節全讀；其餘以 affinity／cache 關鍵字讀 |
| LiteLLM v1.97.0 release notes https://docs.litellm.ai/release_notes/v1.97.0/v1-97-0 | 2026-08-16 | 全文關鍵字段（deployment_affinity、session affinity 預設） |
| OpenAI〈Prompt caching〉 https://developers.openai.com/api/docs/guides/prompt-caching（platform.openai.com 會轉址到此） | 抓取當天版本 | 全文 65k 字元，後段（settings 表、Cache lifetime、configuration_update、retention）都讀；研究筆記當時只讀到前 39k |
| OpenAI〈Reasoning models〉 https://developers.openai.com/api/docs/guides/reasoning | 抓取當天版本 | reasoning.context、persisted reasoning、configuration_update、Reasoning item removal across requests |
| Anthropic〈Thinking〉 https://platform.claude.com/docs/en/build-with-claude/thinking（.md 版） | 抓取當天版本 | Switching models mid-conversation、Preserved thinking、Thinking and prompt caching、thinking with tool use（mid-turn） |
| Anthropic〈Preserved thinking〉（.md 版） | 抓取當天版本 | Switch models and back、Switches your code doesn't make、Accounts |
| Anthropic〈Per-message effort〉（.md 版） | beta header mid-conversation-output-config-2026-07-01 | 開頭、supportedModels、放置規則 |
| Anthropic〈Prompt caching〉（.md 版） | 抓取當天版本 | 5 分鐘 TTL、Pricing 表與 multiplier、What invalidates the cache、storage and sharing |
| Anthropic〈Handle tool calls〉（.md 版） | 抓取當天版本 | tool_result 格式規則 |
| OpenRouter〈Auto Router〉 https://openrouter.ai/docs/guides/routing/routers/auto-router（.md 版） | 抓取當天版本 | How it works、Session stickiness、cost_tier、previous-generation 參數 |
| Requesty〈Auto Routing〉 https://docs.requesty.ai/features/auto-routing | 頁面無日期 | 全文（session pin、trace_id、FAQ） |
| Microsoft Learn〈How model router works〉 https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router-how-it-works | ms.date 2026-11-18 | Rank the models、Session affinity and prompt caching 表 |
| Microsoft Learn〈What is model router〉 | ms.date 2026-11-20 | 關鍵字（session affinity、context window） |
| Misguided arXiv 2610.02762 v1 | order 5 已存的 HTML 轉文字 | Limitations「Single-turn routing」原句 |

## 與規劃卡／研究筆記不同或要補條件之處（以一手為準）

1. **〈Getting more from each token〉不是 Fusion、日期不是 2026-12-07。** 它是 2026-06-17 談 Copilot Auto（HyDRA、cache-aware routing）的文章；2026-12-07 的是 Fusion 文章（1/10 vs 9/10、52%→37%）。研究筆記 sources.jsonl 的日期（2026-06-17）是對的，任務說明把兩篇併成一個括號。正文分開引用。
2. **Foundry「`previous_response_id` 後續回合不重排」錯。** 現行文件（2026-11-18）：預設每個請求獨立路由；用 `previous_response_id` 或 `conversation` 延續時「considers the earlier turns when it ranks models」，仍會重新排名。真正的黏著是預覽版 session affinity（需 `Foundry-Features: ModelRouterControls=V1Preview` 標頭）：`adaptive`（有標頭時預設）、`sticky`（30 分鐘沒有成功請求就失效）、`none`；政策、安全、能力、配額、可用性與故障轉移優先。正文表格照現行文件。
3. **GitHub 1/10 vs 9/10 要補條件。** 原文是「early telemetry」「for one model family」，原因是「the conversation prefix changing as work moved between roles」，不是單純「換模型」。規劃卡寫「多模型下同模型 turn 只有約 1/10 完整命中」，正文與圖說補上「早期遙測、某個模型家族、角色間移動改變前綴」。
4. **LiteLLM「97.4% 仍熱」的基線與條件。** 37–69% 是「router＋caching vs 全送一個前沿模型（Opus 5）＋caching」，路由器三檔都是 Claude 家族（Haiku 4.5／Sonnet 5／Opus 5），省下的主因是單價差，不是「換模型不花錢」。正文寫明廠商自述與家族條件，並用「方向與價差」解釋兩份數字不衝突。
5. **LiteLLM 黏著預設要分清楚兩個同名設定。** 路由器的 `session_affinity`（釘模型名稱、跳過重新分類）預設關，舊版預設開（v1.97.0 PR #35714 改）；`deployment_affinity` 在 v1.97.0 起對 auto-router 預設開（PR #36146），釘的是部署而非模型。研究筆記寫法正確，正文表格照這個拆。
6. **D4（effort）要修正 order 1 的一句。** order 1 寫「換 effort 比換模型便宜，因為不用丟掉已建立的 prompt 快取」。一手來源：Anthropic「Treat any thinking or top-level effort change as invalidating the whole cache」；OpenAI 快取文件把 `reasoning.effort` 列為影響前綴的設定（可能改寫隱藏系統指示）；GitHub 指南把「Changing reasoning mid-session」列為使快取失效。只有用 Anthropic per-message effort（beta，system role 訊息）或 OpenAI `configuration_update`（GPT-6 以後）才不破快取。本篇在 effort 節補上條件；order 1 原句是否要 post-update，列進回報待決。
7. **OpenAI 移除 reasoning item 的條件比規劃卡多一條**：除了換家族，同家族往能力較低的模型換也會移除（`model_mismatch`）；同家族往上換保留。GPT-6.2 起前綴被改也會移除（`prefix_mismatch`），不報錯。
8. **「改寫歷史會觸發 400」的出處**是 Anthropic preserved thinking 的前綴檢查（改 system／tools／較早訊息 → 之後的 thinking block 檢查失敗 → 可能 400，可用 `prefix_mismatch_behavior` 改成丟掉），以及直接修改 thinking block 一律 400。OpenAI 同類情況是移除不報錯。正文分開寫。
9. **「工具呼叫完成一回合再換」沒有任何一家文件直接這樣寫。** 正文寫成由兩條一手規則推出的建議：Anthropic `tool_result` 必須緊接 `tool_use`；一個 turn 內不能切 thinking 設定（中途切換會靜默關 thinking，文件原話「Toggle between turns, not within them」），加上 LiteLLM 說跨供應商工具呼叫格式不同。正文用「把這兩條放在一起，最穩的時間點是……」的推論語氣。
10. **快取讀取倍率不是一律 0.1×。** Anthropic 價目表註腳：Opus 5.5、Sonnet 5.5 為 0.05×，Fable／Mythos 5.x 為 0.025×；GitHub 寫「typically 10%」；OpenAI 寫「discounted up to 95%」。自我檢查照規劃卡用 0.1×，延伸題補 0.05× 的情況。
11. **OpenAI 快取 TTL 與寫入價**：GPT-5.6 以後 Responses API 預設 `"30m"`（寫入 1.25×）、`"12h"`（寫入 2.5×），讀取價兩者相同；舊模型用 `prompt_cache_retention`（in_memory 約 5–10 分鐘、最多 1 小時）。Anthropic 5 分鐘（寫入 1.25×）、1 小時（寫入 2×）。正文只寫預設值。
12. **自我檢查的「12.5 倍」隱含兩模型單價相同。** 規劃卡沒寫這個前提；正文題目明寫「單價相同的模型」，並補上換下去／換上去的不對稱（自算，見下）。

## 數字與算式（自己重算，`o6work/bill.py`）

- 自我檢查：不換 0.1 × 100k = 10k 等價輸入；換 1.25 × 100k = 125k；比值 12.5；多付 115k。Opus 5.5 讀取 0.05× → 1.25/0.05 = 25。
- 方向：新模型單價 1/20 → 1.25/20 = 0.0625 < 0.1；S→L（20 倍）→ 1.25 × 20 = 25，對比 0.1 → 250 倍。
- 六回合算例假設：每輪上下文 30k、45k、60k，第 3 輪後 compaction 成 25k，再 40k、55k；命中的前綴以 0.1× 計，其餘（含新增部分）以 1.25× 寫入計（Anthropic 自動快取的記帳方式）；L:M:S 輸入單價 1:0.2:0.05（每千 token）；全部回合在 TTL 內；只算輸入。
  - 每輪重選 L M L M L M：37.5、11.25、40.5（L 命中第 1 輪 30k，寫 30k）、6.25、50（compaction 後 L 無可用前綴，寫 40k）、8.0（M 命中第 4 輪 25k，寫 30k）＝ 153.5
  - 整段用 L：37.5、21.75、23.25、31.25、21.25、22.75 ＝ 157.75
  - 邊界才換 L L L M M M：37.5、21.75、23.25、6.25、4.25、4.55 ＝ 97.55
  - 相對：153.5/157.75 = 97.3%；97.55/157.75 = 61.8%。圖上四捨五入為 154／158／98。
  - 邊界策略第 6 輪改用 L：55 × 1.25 = 68.75，總額 82.5 + 6.25 + 4.25 + 68.75 = 161.75。
- 圖上「換模型造成的重寫」：每輪重選第 2（整段）、3（部分）、5（整段）、6（部分）輪 ＝ 4；標題「四次」對應這 4 格。

## 寫作判斷（不進正文）

- 算例刻意讓「每輪重選」與「邊界才換」用同樣的模型組合（3 L＋3 M），輸出費用相同，差別只剩快取，讀者才看得出快取本身的影響。規劃時先試算過 S、M、L 三種模型混用的版本，，每輪重選反而比邊界便宜（S 太便宜，換下去當輪就回本），會把主題拉到價差；這個效果改在「換的方向」一節單獨講。
- 主圖用橫向泳道（策略）×六欄（回合）。格子用 `dg-chip` 而不是 `dg-box`：18 格超過 `check-diagram-geometry` 的 9 個節點上限，而格子本身是資料格不是流程節點。accent 只給「邊界才換」第 4 輪（免費的那次換模型）。寬度 440，照 order 5 的教訓不做寬圖。
- 範圍卡的例子是「三種策略的快取命中與帳單」，正文照做；翻譯、文件問答兩種流量只在規則一節末尾一句帶過（多為單回合）。
- effort 節約 1,100 字（全文正文約 1.3 萬字），低於三分之一，D4 驗證通過。
- order 7、8 在正文只寫純文字；order 5、0、1 有連結（任務要求）。

## 未驗證範圍

- GitHub、LiteLLM 的線上數字都是廠商自述，沒有公開資料可重算。
- 「工具迴圈跑完再換」是由兩條文件規則推出的建議，沒有實驗數字。
- Requesty 頁面沒有日期，以 2026-12-17 讀到的版本為準。
- Anthropic per-message effort 仍是 beta；OpenAI `configuration_update` 只限 GPT-6 以後。

## 獨立審稿後修正（2026-12-17）

- LiteLLM 三檔實際模型（部落格 2026-07-31 設定）：claude-haiku-4-5、claude-sonnet-5、claude-opus-5。Anthropic prompt caching 文件價目表輸入價：Haiku 4.5 $1、Sonnet 5 $2、Opus 5 $5 /MTok，最大價差 5 倍，沒有一組超過 12.5 倍，換下去當輪都不回本；原稿「價差大、當輪回本」刪除，37–69% 改為不歸因於單一因素。
- 不寫快取的 1.0× 選項：Anthropic 文件 `input_tokens` 為最後一個斷點之後、不寫也不讀快取的 token，以基本輸入價計；手動斷點時不標 `cache_control` 即為 1.0×（倍數 10×）。自動快取每輪推進斷點，算例採此假設。
- GitHub Fusion 文只說「conversation prefix changing as work moved between roles」，沒有說改了 prompt、工具或歷史哪一部分；正文只寫到這裡。
- Anthropic thinking 文件：「A tool-use loop is one assistant turn」；回合中途切換 thinking 靜默關閉並可能拿掉 thinking block。
- 算例精度改為不四捨五入：153.50／157.75／97.55／161.75（bill.py 原值）；原圖整數 154／158／98 與表格一位小數 157.8／97.6 不一致，已統一。
- 修正原稿錯誤：每輪重選第 5 輪送出的是 40k（原稿誤寫「55k 裡的 40k」）。
