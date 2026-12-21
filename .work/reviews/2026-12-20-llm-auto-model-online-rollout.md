# 審稿紀錄：2026-12-20-llm-auto-model-online-rollout（zh-TW＋en）

系列：AI Auto Model order 7。查證過程細節：`.work/2026-12-20-llm-auto-model-online-rollout/evidence.md`。

## post-verify

日期：2026-12-17。方法：每條對一手來源當天版本（官方文件 `.md`、公司部落格 HTML 轉文字、arXiv HTML／PDF），廠商數字標自述；樣本數用 python 重算。curl 讀不到的兩頁（Ramp 需 JS、Netflix 403）改用 Exa 讀全文，沒有讀不到的來源。結論：🔴 0、🟠 0、🔵 7（規劃卡與一手不符，動筆時依一手修正，見 evidence 第 1–7 點）、🟡 0。

| # | 主張 | 來源 | 判定 |
|---|---|---|---|
| 1 | Cursor：線上測試抓 token、快取、換模型成本；「offline analysis still cannot fully capture…」；資料集來自線上流量、遵守隱私模式與資料保留 | Cursor blog 2026-08-06 | 🟢 |
| 2 | Cursor 表現訊號＝使用者下一步（moving on 正、correcting 負） | 同上 | 🟢 |
| 3 | **GitHub：離線強的學習式路由器線上參與度下降，因獎勵忽略配額效應；之後每個政策要在真實流量站得住** | Fusion blog 2026-12-07 | 🔵→🟢：卡片寫「線上輸」，原文是 lost engagement；配額效應原文未展開，正文明寫 |
| 4 | **Copilot CLI 實驗：重新檢查任務 churn −10.5%、成本 +7%** | 同上 | 🔵→🟢：卡片「GitHub 看 churn」補「在一個實驗裡」 |
| 5 | Altman：autoswitcher 故障「GPT-5 seemed way dumber」；承諾更清楚哪個模型在回答 | TechCrunch 2025-08-08 | 🟢 |
| 6 | **OpenRouter metadata：`resolved_models`、`candidates`（含 estimated_cost，非計費）、`reason`** | OpenRouter Auto Router、Jev Router docs | 🔵→🟢：補 resolved_models 與預估非計費 |
| 7 | AgentCore：呼叫端看不到實際目的地；路由日誌記實際服務目的地與 breaker 跳過 | AWS docs | 🟢 |
| 8 | Netflix：shadow 定義、canary 流量切分、instant rollback、依使用者 A/B cell 選模；傳統 ML | Netflix Tech Blog 2026-05-01 | 🟢（正文標明傳統 ML） |
| 9 | **Databricks：將近 800 名工程師、兩週隨機交叉、每人一週開一週關；最長 session 近半、互動 session 少三分之一以上；回饋與流程指標無可量測下降；<2% session 退出** | Databricks 2026-12-09 | 🔵→🟢：照原文用字，標品質量法未公開 |
| 10 | **Databricks Day-1：早期採用者是重度使用者→固定同 cohort；仍偏（挑更難的題）→依單／多輪、改檔分層重新加權** | Databricks 2026-09-28 | 🔵→🟢：卡片「或」改「兩步都做」，並寫明是新模型上線情境 |
| 11 | Li et al. replay：均勻隨機紀錄、相同選擇才保留、不偏、保留約 1/K；非均勻需修正 | arXiv 1003.5956 §3 | 🟢 |
| 12 | PILOT：用 RouterBench 模擬線上學習；EMNLP 2025 Findings | arXiv 2508.21141 | 🟢 |
| 13 | **MixLLM：模擬回饋（品質 >0.7 且等待 <15 秒）；線上增益約 0.4–1.6 個百分點；線上只看得到被選模型** | arXiv 2502.18482 §4.3 Table 1 | 🔵→🟢：卡片「0.5–1.2 個百分點」是相對百分比且範圍不全，改絕對值 |
| 14 | **ParetoBandit：LLM 評審獎勵、公開基準模擬；品質悄悄下降時無閉環預算控制的基線成本超標最多 6.9×；作者列真實流量驗證為下一步** | arXiv 2604.00136 | 🔵→🟢：補「品質下降實驗」情境 |
| 15 | **Ramp：延遲用 Thompson sampling、失敗率 EWMA 只計供應商端；P(bad) 乘相對成本排序；跨服務等級；6 秒期限 reranker；成本 −26.3%、錯誤率 −0.09 pp** | Ramp blog 2026-07-20 | 🔵→🟢：卡片「TS 處理失敗與延遲」拆開寫 |
| 16 | 樣本數 6,280→約 6,300；31.4→32 天；22.4%→23% | 自算（evidence） | 🟢 |
| 17 | 參考資料網址、日期、作者、會議 | curl 200（Netflix 403 由 Exa 讀到）、arXiv abs 頁 meta | 🟢；PILOT 參考資料改用 arXiv 原標題 |

## post-review

審稿人：作者本人重讀（任務限制不再派子代理，非乾淨 context）。日期 2026-12-17。對照範圍卡「講／不講／讀完後能／例子／自我檢查／主圖」逐項檢查，並套用 order 6 獨立審稿的六項教訓。

| 等級 | 問題 | 處理 |
|---|---|---|
| 🟠 | 開頭寫「真正能回答品質的只有小流量實驗」，與 shadow 段「付費雙跑抽樣也能得到答案」矛盾（核心主張被自己的段落推翻） | 已修（中英）：改成「得觀察到被選模型的實際輸出：雙跑看答案本身，小流量才看得到使用者反應」 |
| 🟠 | 「A/B 與交叉試驗：證明品質沒有變差」：非劣檢定證明的是沒有掉出界，標題與開頭說過頭 | 已修：標題改「沒有掉出非劣界」，開頭改「沒有掉到容許範圍以外」 |
| 🟠 | 範圍卡例子「對 10% 使用者開啟」與自己的樣本數算例衝突（10% 要 32 天） | 已修：10% 定為 canary 起點，A/B 調到約 23%，並把落差寫成教學點；表格、圖說、正文數字一致 |
| 🟠 | 「Databricks 寫的是隨機交叉試驗」暗示文章寫明順序隨機（超出來源） | 已修：改「稱之為 randomized crossover，這個詞通常指隨機決定先開或先關」 |
| 🟡 | 「GitHub：看使用者流失」把單一實驗指標寫成通用做法 | 已修：「在一個實驗裡看使用者流失」 |
| 🟡 | 「holdout」在圖表出現前沒定義 | 已修：上線計畫一節首段補定義 |
| 🟡 | 算例的統計假設（單尾、檢定力、真實差 0、session 獨立） | 已在正文條列；同一使用者多 session 的影響寫明 |
| 🟡 | 精度一致性：6,280／6,300、31.4／32、22.4／23 | 正文用取整值，折疊區列原值與取整方式 |
| 🟡 | 「照卡片上」把規劃用語寫進正文 | 已修：改「照開頭」 |
| 🟡 | Netflix 英文引文不比轉述有力 | 已刪，只留中文轉述 |
| 🟡 | 配額效應的解釋可能被讀成 GitHub 的說法 | 寫明「文章沒有展開細節」，再以名詞說明呈現 |

🟢 已過：範圍卡「講」的每一項都有段落（日誌欄位含 OpenRouter 與 AgentCore、shadow 的反事實限制、canary 與依使用者分流、Databricks 交叉試驗、Cursor／GitHub 訊號與陷阱、GitHub learned router 與 ChatGPT、bandit 論文模擬、MixLLM、6.9×、Ramp、固定同一批人與重新加權）；「不講」守住（離線指標連 order 5、失效留 order 8、觀測平台只連結）；「讀完後能」對應上線計畫表；主圖是流程圖、五階段標指標與回滾條件；6→7 橋接在開頭（「成本離線算得出來，品質卻要在真實流量上才看得到」）；7→8 橋接用 fallback 欄位；bandit 直覺先行、公式折疊；order 8 純文字。

## post-polish

- 長句：register-scan 初掃 25 句 >60 字，拆開頭四步句與 Cursor 段兩處；其餘為引文、清單內定義與參考資料，保留。
- 但書密度 7%；引述區塊 0；模板化轉折 0；phrase ledger 0。
- 數字密度：樣本數條列與折疊區本身是計算，保留；MixLLM 條目 5 個數字（條件與結果各需要），保留。
- 英文術語：shadow、canary、A/B、bandit、holdout 是本篇主題詞，第一次出現都有中文定義。
- 掃描：`pnpm check:tw` 0／0；`check-process-leak.mjs` 中英皆無輸出；`check:lang-parity` 通過；`check:diagram-text`、`check-diagram-geometry` 中英 0 錯誤。
- 英文版：同步所有審稿修正；站內連結全指 `-en`；表格、清單、數字與中文版逐項對齊；圖框內英文縮短到 ≤ 29 字元（框內寬 220px），右側停止框三行各 ≤ 10 字元。
- 主圖截圖（2026-12-17，1-min load 降到 12 以下後執行，單一 headless shell，跑完即關）：zh/en 各 light desktop、dark desktop、light phone，diagram-preview 全 ✓（無重疊、裁切、過小文字），截圖目視檢查對齊與留白無問題。scratchpad 的 `diagram-preview-local.mts` 需設 `PW_EXE` 指向既有的 `chromium_headless_shell-1259`（腳本預設的 1208 不存在）。

## 獨立審稿（agy）與修正（2026-12-17）

審稿全文：scratchpad agy7.txt，10 項必修，zh 與 en 都已修：

1. 樣本數改用不等分配：10% 約需 3,485 個 session、約 18 天，兩週要 13%，五五分約 7 天。正文、折疊、計畫表、caption 都已改；「10% 兩週不夠」這個教學點仍然成立。
2. 分組單位（使用者）和分析單位（session）不一致：要改用使用者層級彙總，或 cluster-robust／delta method。擴大流量時不合併 canary 期間的資料。追問率的分母已定義。
3. 把 replay 和 IPS 分開寫，補上 positivity、變異數、單步限制；年份改成 WSDM 2011（2010 預印本）。
4. 決策日誌改稱第 0 步／前置條件，開頭、圖 desc、本節說明的說法一致。「只有 A/B」改成「A/B 或交叉試驗，從真實使用者行為」，圖中的框也改成「A/B 或交叉試驗」。
5. 兩個標題重寫：shadow（只記決策 vs 雙跑）、下一步（推量驗證 vs 全量後的靜默失效）。
6. 中途放棄和使用者流失分開；GitHub 10.5% 照原文寫，並註明原文沒有寫量測期間。
7. 「多半」改成指名 Ramp；配額效應標明是我的解讀；Ramp 寫成「合成分數、公式未公開」；−0.09 pp 補上符號意義，並註明沒有基準。
8. 補充為什麼要用非劣檢定、差值的方向、單尾 2.5% 用 1.96 的理由。
9. 首次出現時補定義：fallback、circuit breaker、contextual bandit、閉環預算控制、分層重新加權的目標、配額效應的前向指引；四組比較在說明文字與計畫表中一致。
10. canary 的護欄分成系統護欄與低頻行為護欄（600 個 session 只抓得到暴增）；多指標加上反覆查看，要用更嚴的門檻或序貫檢定。

檢查結果：check:tw、diagram-text、geometry、series-plan、lang-parity、lint 都全綠，references 只有原本就有的 WARN。
