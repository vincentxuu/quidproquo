# 審稿紀錄：2026-12-19-llm-auto-model-multi-turn-switching（zh-TW＋en）

系列：AI Auto Model order 6。查證過程細節：`.work/2026-12-19-llm-auto-model-multi-turn-switching/evidence.md`。

## post-verify

日期：2026-12-17。方法：每條對一手來源當天版本（官方文件 `.md` 版或 HTML 轉文字、GitHub 與 LiteLLM 部落格、arXiv），廠商數字標自述；算例與自我檢查用腳本重算（`o6work/bill.py`）。Groundlane 未使用，改用 curl 直接抓一手來源，沒有讀不到的頁面。結論：🔴 0、🟠 0、🔵 5（規劃卡與一手不符，動筆時依一手修正，見下）、🟡 0。

| # | 主張 | 來源 | 判定 |
|---|---|---|---|
| 1 | Misguided 只評單回合，逐輪套用因 KV 快取吃虧（原句） | 2610.02762 v1 Limitations | 🟢 |
| 2 | 快取＝存下前綴的 KV 狀態；`model` 列在影響前綴的設定表第一列 | OpenAI Prompt caching | 🟢 |
| 3 | 「A different model can't reuse another model's cache」；session 中途改 reasoning 會讓快取失效；子代理用便宜模型不影響主代理快取 | GitHub Docs〈Optimizing your AI usage〉 | 🟢 |
| 4 | 命中需要 100% 相同片段；5 分鐘 TTL 命中即刷新；寫入 1.25×（5m）、讀取 0.1×，Opus 5.5／Sonnet 5.5 為 0.05× | Anthropic Prompt caching 價目表與註腳 | 🟢 |
| 5 | OpenAI GPT-5.6 以後預設 `30m`（寫入 1.25×）、`12h` 選項 | OpenAI Prompt caching「Cache lifetime」 | 🟢 |
| 6 | **Fusion：早期遙測、某模型家族、同模型回合約 1/10 完整命中 vs 單獨近 9/10；原因是角色間移動改變前綴** | GitHub Blog 2026-12-07 | 🔵→🟢：規劃卡沒寫「早期遙測／某家族／前綴改變」，正文與圖說補 |
| 7 | root 模型擁有對話；keep by default 讓 root 更換回合 52%→37%；switch only when it pays；代價隨歷史長度與快取熱度增加 | 同上 | 🟢 |
| 8 | Copilot CLI 中途重新檢查任務：流失少 10.5%、成本多 7%（相對每 session 路由一次） | 同上 | 🟢 |
| 9 | **Copilot Auto 只在第一輪與 compaction 後換（cache-aware routing）** | GitHub Blog〈Getting more from each token〉**2026-06-17** | 🔵→🟢：任務說明把這篇標成 Fusion、2026-12-07；實為 2026-06-17 的 Auto 文章，正文分開引用 |
| 10 | **LiteLLM：4,684 次換回，97.4%（5m）仍熱；路由＋快取比全送前沿＋快取便宜 37–69%；不開快取約 4×；三檔全是 Claude、基線全送 Opus** | LiteLLM docs＋blog 2026-07-31 | 🔵→🟢：補基線與單一家族條件，標廠商自述 |
| 11 | Anthropic：thinking block 只有產生者與特定模型讀得懂；讀不了就丟、不計費、不報錯；Claude API 上 Opus 5.5→Fable 5.1 保留、反向丟 | Anthropic Thinking「Switching models mid-conversation」 | 🟢 |
| 12 | 換回後被丟的區塊會再被讀到（API 不改 messages）；不要刪 thinking、不要每模型各存歷史 | Anthropic Preserved thinking | 🟢 |
| 13 | **OpenAI：只在同家族重用；換家族或同家族換到較弱模型會移除（防蒸餾）；同家族往上保留；`input_transformations`／`model_mismatch`** | OpenAI Reasoning「Reasoning item removal」 | 🔵→🟢：規劃卡只寫跨家族，補「同家族往下」與原因碼 |
| 14 | 改 system／tools／較早訊息 → 之後 thinking block 前綴檢查失敗、可能 400（`prefix_mismatch_behavior` 可改丟棄）；改 thinking block 一律 400；OpenAI GPT-6.2 起移除不報錯 | Anthropic Thinking／Preserved thinking；OpenAI Reasoning | 🟢 |
| 15 | LiteLLM：thinking 區塊、`cache_control` 標記重播給非 Anthropic 檔次、工具呼叫格式不同 → 該開 session 黏著 | LiteLLM prompt_caching「When to pin anyway」 | 🟢 |
| 16 | `tool_result` 必須緊接 `tool_use`；turn 內不能切 thinking，中途切換靜默關閉 | Anthropic Handle tool calls、Thinking | 🟢（「工具迴圈跑完再換」寫成推論，見 evidence 第 9 點） |
| 17 | OpenRouter：克制換模型、先改 effort；session_id 或訊息指紋；任務改變或重複錯誤、測試失敗時換；供應商黏著 | OpenRouter Auto Router「Session stickiness」 | 🟢 |
| 18 | Requesty：每段對話分類一次、釘 60 分鐘、trace_id；新 trace_id 才重新決定 | Requesty Auto Routing | 🟢 |
| 19 | LiteLLM：`session_affinity` 預設關（舊版預設開）；v1.97.0 起 auto-router `deployment_affinity` 預設開；升級請求可上移釘選 | LiteLLM auto_routing、v1.97.0 release notes | 🟢 |
| 20 | **Foundry：預設每請求獨立；`previous_response_id` 延續時排名參考前幾輪；預覽 affinity：adaptive（預設）／sticky（30 分鐘失效）／none；政策、能力、故障轉移優先** | Microsoft Learn〈How model router works〉2026-11-18 | 🔵→🟢：規劃卡「previous_response_id 後續回合不重排」與現行文件不符，正文照文件 |
| 21 | effort：Anthropic「任何 thinking 或頂層 effort 變更都當成整份快取失效」；per-message effort（beta）用 system role 訊息保留前綴；OpenAI `configuration_update`（GPT-6 以後） | Anthropic Thinking、Per-message effort；OpenAI Prompt caching、Reasoning | 🟢（另見 evidence 第 6 點：order 1 一句要補條件） |
| 22 | 12.5×、115k、25×、0.0625、250×；六回合 153.5／157.75／97.55、97%／62%、161.75 | 自算（evidence） | 🟢 |
| 23 | 參考資料網址、日期 | curl 檢查 200；OpenAI 文件 platform.openai.com 轉址到 developers.openai.com，正文用轉址後網址 | 🟢 |

## post-review

審稿人：作者本人重讀（這一輪任務限制不再派子代理，所以不是乾淨 context 的審稿，列為與前幾篇不同之處）。日期 2026-12-17。對照範圍卡「講／不講／讀完後能／例子／自我檢查／主圖」逐項檢查，並對照 order 4、5 的語氣、段落結構與篇幅。

| 等級 | 問題 | 處理 |
|---|---|---|
| 🟠 | 「換下去當輪就回本，這是 LiteLLM 量到路由加快取比較省的主要原因」把自己的推論寫成來源結論 | 已修（中英）：改成「可以用這一點解釋」 |
| 🟠 | 自我檢查照範圍卡寫「12.5 倍」，但隱含兩模型同單價；不寫前提，讀者套到 S↔L 會算錯 | 已修：題目寫明「單價相同」，延伸題補換下去／換上去與 0.05× 讀取 |
| 🟠 | Copilot 欄「不在對話中途換」說過頭：文件只說在快取邊界路由，沒說健康度問題時不換 | 已修（中英）：改「只在快取邊界換」 |
| 🟠 | 算例若混用 S、M、L，每輪重選反而最便宜，主題會被價差蓋過 | 已修：每輪重選與邊界才換都用 3 L＋3 M，輸出費用相同，差別只剩快取；價差效果放在「換的方向」一節 |
| 🟡 | 中文段落直接放英文引文（Misguided、GitHub、Anthropic） | 已修：先中文意譯、原文放括號（order 5 的審稿意見同類） |
| 🟡 | 邊界策略看起來沒有缺點 | 已修：補第 6 輪任務變難時換回 L 的帳（161.75，比整段 L 貴），並給「開新 session 帶摘要」的替代 |
| 🟡 | 「工具迴圈跑完再換」沒有文件直接這樣寫 | 已修：寫成由兩條文件規則推出的建議 |
| 🟡 | Anthropic 讀得懂誰的 thinking 和平台有關 | 已修：補「在 Claude API 上」 |
| 🟡 | 價格段一段 8 個數字 | 已修：刪 GitHub「typically 10%」重複引述，合併寫法 |
| 🟡 | 範圍卡的「什麼情況值得換：模態需求改變」沒有單獨一家文件以「模態」為換模型理由 | 保留：放進規則 3 的「硬性條件」，以 Foundry「capability 優先於 affinity」與 OpenRouter 的視覺需求面向（order 1 已引）支撐，不另寫成來源主張 |

🟢 已過：範圍卡「講」的每一項都有對應段落（快取是 KV、GitHub 1/10 與做法、換去換回、推理狀態兩家、改寫歷史 400、工具呼叫、各家黏著、值得換的情況）；「不講」守住（快取機制連 KV cache 篇、fallback 與重試留給 order 8）；讀完後能做的兩件事對應「規則」與「自我檢查」；主圖是泳道時間線、三策略、標命中／重寫、圖說引 Fusion 線上數字；5→6 橋接在開頭；order 5 有連結、order 7／8 純文字；effort 節約占正文 8%，低於三分之一（D4 驗證）。

## post-polish

- 長句：register-scan 初掃 21 句 >60 字。拆分 5 處（開頭規則句、價格段、Fusion 遙測段、LiteLLM 段拆成兩段、重新檢查任務段）。其餘保留：引文附原文括號、表格內長句、參考資料。
- 數字密度：價格段由 8 個數字減到 5 個；算例與自我檢查本來就是計算，保留。
- 用字：英文引文改中文意譯加原文；「重新檢查任務」段改「和……相比」避免「比……，少」的歧義。
- 圖：440 寬，18 格用 `dg-chip`（不是流程節點，避開 9 節點上限），accent 只給邊界才換的第 4 輪。英文版格內狀態詞改短字（write／hit／part／miss），圖說解釋 part 與 miss。geometry、diagram-text 中英皆 0 錯誤；瀏覽器截圖結果見下。
- 掃描：`pnpm check:tw` 0 blocking／0 review；`check-process-leak.mjs` 中英皆無輸出；`check:lang-parity` 通過。
- 英文版：同步所有審稿修正；站內連結全指 `-en`；表格、清單、數字與中文版逐項對齊。

- 主圖截圖（2026-12-17）：zh/en 各 light desktop、dark desktop、light phone，diagram-preview 全 ✓。首輪 phone 的圖例標籤只有 8.1px（門檻 8.5px），圖例標籤由 dg-tag 改 dg-sub 後通過；geometry、diagram-text 重跑 0 錯誤。

- 獨立審稿 10 點（2026-12-17）已於 zh/en 修正：核心主張改為依價差分情況、LiteLLM 當輪回本說法依實際價目更正、輸出量假設、計價假設與精度統一、改寫歷史一節不再宣稱報錯／靜默二分、compaction 首次定義、GitHub 前綴機制只寫原文支持的部分、第 6 輪 55k 重寫原因、工具迴圈的回合定義與推理、Claude API 不寫快取 1.0× 的補充。另修第 5 輪「55k 裡的 40k」誤植。
