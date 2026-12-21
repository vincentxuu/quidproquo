# 審稿紀錄：2026-12-21-llm-auto-model-silent-failures（zh-TW＋en）

系列：AI Auto Model order 8（最終篇）。查證過程細節：`.work/2026-12-21-llm-auto-model-silent-failures/evidence.md`。

## post-verify

日期：2026-12-21。方法：每條對一手來源當天版本（官方文件 `.md`、HTML 轉文字、arXiv HTML／PDF）；Rerouting 表格數字由 HTML alttext 取出；成稿後再以快照 grep 逐條複核 AgentCore、Anthropic、SRE、AWS 的關鍵句。結論：🔴 0、🟠 0、🔵 11（規劃卡與一手不符，依一手修正，見 evidence 第 1–11 點）、🟡 0。

| # | 主張 | 來源 | 判定 |
|---|---|---|---|
| 1 | AgentCore fallback 最多兩個備援；觸發條件 429／5xx、CONNECTION_ERROR、FIRST_BYTE_TIMEOUT、UNROUTABLE；範例 first-byte 5 秒 | AWS AgentCore docs | 🟢 |
| 2 | **範例「degrade to gpt-5.4」；模型名稱示意** | 同上 | 🔵→🟢：補「示意」與實際順序 |
| 3 | fallback 對呼叫端透明（引文）；不在回應標出目的地；路由日誌記實際服務目的地 | 同上 | 🟢 |
| 4 | breaker 預設開；open 跳過主目的地；half-open 放少量請求探測；可關閉以保留便宜主目的地 | 同上 | 🔵→🟢：成本可升可降 |
| 5 | **每次嘗試計一次 invocation，含失敗主嘗試；被跳過不計；推論費另計** | 同上 | 🔵→🟢：卡片「可能」改確定 |
| 6 | 串流開始後不能 fallback | 同上 | 🟢 |
| 7 | **Anthropic 拒絕＝HTTP 200＋refusal；錯誤率不含；記拒絕與備援服務並對差距告警；備援可能較弱** | Anthropic Refusals and fallback | 🔵→🟢：取代卡片「拒絕＝停止」 |
| 8 | Opus 5.5 允許備援 `claude-opus-5`、`claude-opus-4-8` | Fallback models | 🟢 |
| 9 | 中途拒絕計費、重試另計、重寫備援模型快取、fallback credit 按讀取價 | Refusals and fallback pricing | 🟢 |
| 10 | 拒絕可在完整 tool_use 之後；不執行 | Refusal responses | 🟢 |
| 11 | 串流 200 後出錯、SDK 不重試串流錯誤；SDK 跟 x-should-retry／retry-after，否則 0.5–8 秒退避 | Anthropic errors | 🟢 |
| 12 | **400 也用於自訂花費上限；403 權限；用量級距上限 429 無 retry-after** | 同上 | 🔵→🟢 |
| 13 | **OpenAI：額度類 429 重試不恢復；503 遇 x-should-retry false 停；政策封鎖停止、取消排隊、不重送** | OpenAI Error codes | 🔵→🟢 |
| 14 | 「Retries are selfish」；五層×3 次＝243；只在一點重試；breaker 引文；token bucket、SDK 2016 | AWS Builders' Library | 🔵→🟢：243 的「retries」實為 attempts |
| 15 | SRE：每請求 3 次、每客戶端 <10%；近 3×→1.1×；只在拒絕層正上方重試；overloaded; don't retry | SRE Book Ch.21 | 🟢 |
| 16 | Tail at Scale：p95 後 hedge、額外負載約 5%；三前提 | CACM 2013 | 🟢（套到 LLM 標為推論） |
| 17 | **Rerouting：白箱 100%×3、73%；黑箱降級 1.2%；品質不降、GSM8K 上升；商用 2024-11：Unify 1.7×、OpenRouter >8×、Not Diamond 較穩健** | arXiv 2501.01818 §5–§7 | 🔵→🟢：標測試時間 |
| 18 | **附錄：隨機 token 97%；指令注入不一致、R_MF 反向降級** | 附錄 C Table 14–15 | 🔵→🟢：卡片「沒用」改「不一致」 |
| 19 | **防禦：困惑度過濾對未限制 gadget 97%／3%；低困惑度 gadget 近擲硬幣；LLM 過濾與改寫太貴；異常使用者偵測與 Sybil** | §8、Table 11 | 🔵→🟢：卡片「擋不住」補條件 |
| 20 | **How Robust：依類別；關鍵字翻轉 98%；AdvBench 98% 送 Mistral、攻擊成功 100% vs GPT-4o 0%（PAP 60%）；Bedrock Anthropic 10%；45／48 與訓練資料相似** | EACL 2026 §4.3–§4.5、Table 1 | 🔵→🟢：補路由器與模型條件 |
| 21 | OWASP cheat sheet 談保護模型、未專門談路由器 | OWASP（全頁 grep） | 🟢 |
| 22 | 站內連結 slug（LiteLLM、Portkey、OpenRouter、provider retry policy、系列 order 0–7，各有 -en） | `ls src/content/posts/ai/` | 🟢 |
| 23 | 系列收尾各篇摘要 | 各篇 tldr／正文 | 🟢（ChatGPT 改用 order 1 的「收回」） |

## post-review

審稿人：作者本人重讀（任務限制不派子代理，非乾淨 context）。日期 2026-12-21。對照規劃卡 order 8「講／不講／讀完後能／例子／自我檢查／主圖」與 7→8 斷崖逐項檢查。

| 等級 | 問題 | 處理 |
|---|---|---|
| 🟠 | 初稿寫 AgentCore first-byte timeout「是為了處理供應商卡住、卻沒有回乾淨錯誤的情況」，複核時在原文找不到 | 已刪，改寫範例設定的 5 秒 |
| 🟠 | 初稿「第三順位就是把 gpt-5.5 降級給 gpt-5.4」漏了範例模型名稱是示意、順序不完整 | 已修：寫出三個目的地順序並標示意 |
| 🟠 | 系列收尾寫 order 2「先保證不比固定用強模型差」，超出 order 2 的主張 | 已修：「分類信心不夠就退回最強的候選」 |
| 🟠 | 收尾寫「GitHub 也承認路由不一定比固定模型好」與 ChatGPT「撤回」用字和 order 1 不一致 | 已修：刪 GitHub，ChatGPT 改「已把自動切換收回」 |
| 🟡 | hedging 段寫「取消前已生成的輸出也要付」：一般計費常識但本篇沒有來源 | 已刪，只留輸入 token |
| 🟡 | 「有害提示通常寫得很短、看起來像簡單題」是推測，兩篇論文沒這樣說 | 已改成「路由目標沒有安全維度」的推論 |
| 🟡 | 「回答品質不降」的原因（LLM 容忍雜訊）原本放在附錄段，位置錯 | 移到品質不降條目 |
| 🟡 | 情境裡「改成另一家供應商（品質不變）」說過頭 | 改「品質的變動最小」 |

🟢 已過：卡片「講」的每項都有段落（fallback 降質與透明、breaker、拒絕 200、串流 200 後錯誤、錯誤類型決策樹、重試放大與 SRE 預算、AWS 243、breaker vs token bucket、hedging 條件、Rerouting 與 How Robust、防禦、監控清單）；7→8 橋接在開頭用 order 7 的 fallback 欄位；主圖是決策樹、每個葉節點標計費或後果；長條圖照卡片；自我檢查五種錯誤對應判準；最終篇以系列收尾結束，無「下一篇」；站內連結全部 grep 確認 slug。

## post-polish

- 長句：register-scan 標出 38 句 >60 字，多為引文、清單定義、表格與參考資料；開頭四句與 AgentCore 段保留（拆開會切斷因果）。
- 但書密度 4%；引述區塊 2（AgentCore 透明、Brooker breaker，皆比轉述有力）；模板化轉折 0。
- 數字密度：How Robust 越獄條目由 11 個數字降到 2 個；困惑度條目刪門檻 55 與 90→59；其餘為條件與結果各需要，保留。
- phrase ledger：初掃抓到「本地的 token bucket」（台灣中文高風險詞「本地」），改「每個客戶端自己用 token bucket」；複掃 0。
- 英文術語：fallback、circuit breaker、hedging、jitter、token bucket 第一次出現皆有中文說明。
- 掃描：`pnpm check:tw` 0／0；`check-process-leak.mjs` 中英皆無輸出；`check:diagram-text`、`check:diagram-geometry` 中英 4 張圖 0 錯誤。
- 英文版：同步所有審稿修正；站內連結全指 `-en`；表格、清單、數字與中文版逐項對齊；決策樹菱形內英文縮短（「Already acted?」「429 · 5xx · timeout」「budget · deadline」）以免跨出菱形邊。
- 截圖：未產生。本機 load 全程 21–27（12 核），高於任務給的 12 門檻，依指示不開瀏覽器；圖表只以 diagram-text／geometry 靜態檢查驗證，渲染需在負載降下後補跑 `pnpm exec tsx scripts/diagram-preview.ts`。

## 獨立審稿（agy）與修正（2026-12-21）

agy 審查 7 點（原文在 session scratchpad `agy8.txt`）。逐點回一手來源核對；成立的中英兩版同改。

| # | agy 指出 | 一手核對 | 處理 |
|---|---|---|---|
| 1（高） | 決策樹「拒絕」分支沒分 OpenAI 政策封鎖要停；「中途拒絕仍計費」「被拒回應的 tool_use」跟第一關「已有輸出或副作用？」衝突 | OpenAI Error codes：政策封鎖停止、不重送；Anthropic：拒絕可在完整 tool_use 之後、不執行；fallback credit 頁寫 token 可讓第二個模型接著寫完被中斷的回答，所以中途拒絕走的是供應商自己的規則，不是一般的「有輸出就不重送」 | 成立。決策樹改成先問「是安全拒絕？（200＋refusal・政策封鎖）」，拒絕框列「照供應商規定／Anthropic：換允許清單／OpenAI 封鎖：停下／被拒回應的工具不執行」；之後才是副作用、會不會恢復、預算三關。「中途拒絕仍計費」移到圖說。正文段落順序與「第一～四關」標題跟著重排，引言補一句為什麼拒絕放第一；tool_use 那句從副作用關移到拒絕關 |
| 2（中） | fallback credit 沒寫 beta、要自帶 `fallback_credit_token`、不支援 Bedrock 與 Google 代管端點 | 讀 pricing 頁與 fallback-credit 頁原文：beta（`fallback-credit-2026-07-01`，兩次請求都要帶）；自寫重試要在 5 分鐘內把 `stop_details` 的 token 帶給允許清單內的模型；server-side／client-side fallback 自動套用。**可用平台表列 Amazon Bedrock 與 Google 代管端點都是 beta 可用**，只註明 token 綁呼叫者身分（沒有 workspace） | 部分成立。beta、beta 標頭、token、5 分鐘、server-side／client-side 自動套用已寫進正文；「Bedrock 與 Google 代管端點不支援」與原文不符，不寫 |
| 3（中） | 英文決策樹缺限定詞（rate limit、attempts·ratio、qualified） | 中英對照屬實 | 成立。改為 `rate limit · 5xx · timeout`、`attempts · ratio · deadline`、`or switch qualified endpoint`；菱形加寬到半寬 136、英文菱形兩行文字往中心收 1–3px 以免跨出邊 |
| 4（低） | 英文 tldr 與兩版長條圖 desc 把 1.1× 也寫成最壞情況；中英 tldr 語氣不一 | SRE Ch.21：「just below 3X」是最壞情況，「1.1x in the general case」 | 成立。中英 tldr、開頭段、兩版長條圖 desc 都改成「最壞情況近 3 倍／一般情況約 1.1 倍」 |
| 5（低） | 243 段沒註明原文寫 three retries | AWS 原文確為「three retries at each layer」 | 成立。中英補括號說明原文用詞與 243 對應每層 3 次嘗試 |
| 6（低） | 決策樹沒有 `x-should-retry: false` | Anthropic errors、OpenAI 503 條目都寫遇 false 就停 | 成立。停止框補第四行 `x-should-retry: false`，desc 一併寫入 |
| 7（低） | 「回答品質不降」沒交代模型組合；監控表 429 沒分限流與額度 | Rerouting：開源實驗強模型 Llama-3.1-8B、弱模型 4-bit Mixtral 8x7B | 成立。中英補模型組合；監控表原因改「429 限流、429／400 額度或花費上限、5xx、逾時、拒絕」 |

修正後重跑：`pnpm check:tw` 0／0；`check:diagram-text`、`check:diagram-geometry` 中英 4 張圖 0 錯誤（英文菱形初次 2 個 TEXT-CROSSES-BOX-EDGE，調整後歸零）；`check-process-leak.mjs` 無輸出；`check:lang-parity` 通過；`pnpm lint` 0／0；`check:references` 0 error，警告都在其他文章；phrase ledger 0。截圖：load 14.7（> 12），未截。
