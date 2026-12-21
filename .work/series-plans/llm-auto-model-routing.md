# 系列規劃：AI Auto Model——自動選模與 LLM 路由（llm-auto-model-routing）

日期：2026-12-11
狀態：全系列 9 篇已發佈（2026-12-21 完成）。
使用者確認：2026-12-15（D2–D5；原話「D2–D4 照建議，D5 可以」。D2：9 篇弧線、範圍卡與斷崖處理照草案；D3：實作收尾併入 order 5 附錄；D4：reasoning effort 分在 order 1 與 order 6；D5：已上線的 order 0、1 核可。2026-12-14 的「ok」同時掛四題，依 `user-approval` 不算逐題核准）；2026-12-16 D6（order 2 發佈）核可，原話「ok」，當時只有 D6 一題待決；2026-12-16 D7（order 3 發佈）核可，原話「ok」，當時只有 D7 一題待決；2026-12-16 D8（order 4 發佈）核可，原話「ok」，當時只有 D8 一題待決；2026-12-17 D9（order 5 發佈）核可，原話「繼續」，當時只有 D9 一題待決；2026-12-17 D10（order 6 發佈）、D11（order 1 修正 effort 與快取一句）核可：使用者先回「可以」（同時掛兩題，依 `user-approval` 逐題重問），逐題選「Publish (recommended)」「Push it too (recommended)」；2026-12-18 D12（修正發佈日期截止時間 bug、台北午夜後推）核可，原話「ok」，當時只有 D12 一題待決；2026-12-21 D13（order 7 發佈）核可，原話「可」，當時只有 D13 一題待決；2026-12-21 D14（order 8 發佈）核可，原話「ok」，當時只有 D14 一題待決
category：`ai`（2026-12-16 更正：已發佈各篇實際用 `ai`）
研究筆記：`.work/research/llm-auto-model-routing/research-note.md`（精讀抽取紀錄在同資料夾 `deep-read/`，來源登錄 `sources.jsonl`）

## 目標讀者

在做 AI 應用、或天天用 coding agent 的工程師與 PM：會呼叫 LLM API、知道 token 計價與 prompt caching 是什麼，碰過「要不要開 Auto」「要不要自己做 Auto」的決定。不預設讀過路由論文，不預設懂矩陣分解或 bandit（order 3、7 直覺先行）。

## 與既有內容的分工

- 既有篇講的是**路由的管線**：OpenRouter、LiteLLM、Portkey、Cloudflare AI Gateway 講「同一模型換供應商」與「故障時換模型」；coding agent 系列講有界 retry 與 per-role 靜態指定模型；決策模型篇講 Jev、Clef 這類分類器本身。這個系列講**路由的判斷**：每個請求該交給哪個模型、這個判斷值不值得做、做了之後付出什麼代價。
- 端點路由、gateway 設定、retry 基礎、決策模型介紹一律連結既有篇，不重講（對照表見研究筆記 §13）。
- 不講：單一模型內部 MoE；多模型投票或互評協作（Copilot Fusion 的 critique 模式、LLM council）；AutoML；模型微調。

## 弧線與入口

弧線：看得到的 Auto（產品怎麼做、為什麼撤回）→ 自己做的第一版（不用資料的規則與語意）→ 用資料學（學習式）→ 先答再驗（級聯）→ 值不值得（基線、指標、獨立評測）→ 放進長對話的代價（快取、推理狀態、工具）→ 上真實流量（日誌、shadow、交叉試驗、線上學習）→ 上線後的失效（fallback 降質、重試放大、被操弄）。

入口：order 0 是總覽。回答「按下 Auto 之後系統做了哪幾個決定」，用一張架構圖把每篇放在流程的哪一段，並在開頭寫明偏誤（評估數字多為廠商自述、一手讀到的非英語產品只有阿里雲百煉、基準多為單回合公開題）。

設計取向：系列的主軸不是「教你做一個路由器」，而是「判斷路由值不值得、值得的話怎麼做才不賠」。研究結論支持這個取向：LLMRouterBench、RouterBench 與 2026 年對六個商用路由器的獨立評測都發現多數路由器追不上簡單基線，OpenRouter 與 GitHub 也在官方文章自承。每篇都要回扣「對照基線是什麼」。

## 貫穿例子

一個小型 SaaS 團隊的 AI 助理，模型池三個：便宜快速模型（S）、中階模型（M）、前沿推理模型（L）。三種流量：
1. 短翻譯、改寫語氣（單回合、無工具）
2. 依產品文件回答客戶問題（RAG、單回合，偶有追問）
3. 工程師在 coding agent 裡修 bug（多回合、工具呼叫、會改檔案）

每篇用同一個情境問一個問題：這一步的決定，在三種流量上各會發生什麼？

## 規劃總表

| order | 主題 | 聚焦問題 | 狀態 | 對應來源（✅／🟡，詳見研究筆記 §6–§7） |
|---|---|---|---|---|
| 0 | 系列導讀：按下 Auto 之後 | 使用者選 Auto 時系統做了哪幾個決定？每篇回答哪一段？ | 已發佈 | Introducing GPT-5 ✅、OpenRouter docs ✅、AgentCore ✅、Bedrock IPR ✅ |
| 1 | 十個產品的 Auto 怎麼選模 | 各家 Auto 看什麼訊號、讓你控制什麼、告訴你什麼、怎麼收費？ChatGPT 為什麼把自動切換收回？ | 已發佈 | ChatGPT release notes 🟡、Copilot docs／Fusion ✅、Grok Build Router ✅、OpenRouter blog ×3 ✅、Foundry ✅、Bedrock ✅、Gemini ✅、Windsurf ✅、Kiro 🟡、百煉 🟡 |
| 2 | 沒有標註資料的第一版 | 沒有任何標註資料時，怎麼做出可控、可解釋、不會比固定用強模型差的 Auto？ | 已發佈 | semantic-router 原始碼 ✅、Foundry ✅、Bedrock ✅、vLLM SR ✅、LiteLLM 🟡、Misguided 🟡 |
| 3 | 學習式路由：從偏好資料學勝率 | 學習式路由器學的是什麼、門檻怎麼定，為什麼換一批流量就可能退回 random？ | 已發佈 | RouteLLM 論文／部落格／repo ✅、Hybrid LLM ✅、kNN 2505.12601 🟡、RouterArena 🟡 |
| 4 | 級聯：先答再驗，不夠好才升級 | 什麼時候「先生成再驗證」比「事先預測」划算？驗證器多不準就開始賠？ | 已發佈 | FrugalGPT ✅、AutoMix ✅、RouterBench ✅、Copilot Fusion docs／blog ✅ |
| 5 | 路由器值不值得 | 怎麼判斷一個路由器真的比固定用一個模型、或在兩個選好的模型間隨機挑更好？ | 已發佈 | RouterBench ✅、LLMRouterBench ✅、Misguided 🟡、Task-type gap 🟡、RouterEval 🟡、Cost-of-Pass 🟡 |
| 6 | 多輪對話裡換模型的代價 | agent 長對話中每輪重新選模為什麼常更貴？什麼時候才該換？ | 已發佈 | GitHub Fusion blog ✅、Anthropic caching／preserved thinking ✅、OpenAI caching／reasoning 🟡、OpenRouter docs ✅、LiteLLM 🔎 |
| 7 | 從離線到真實流量 | 離線評測過關後，怎麼在真實流量上確認路由器沒有讓品質悄悄下降？ | 已發佈 | Databricks ✅、Ramp ✅、GitHub Fusion blog ✅、ChatGPT release notes 🟡、MixLLM／ParetoBandit 🟡、Cursor 方法文 🔎（動筆前補） |
| 8 | 上線後看不見的失效 | 路由器上線後，哪些失效不會出現在錯誤率上？怎麼設計才能早點看到？ | 已發佈 | AgentCore ✅、SRE Book ✅、AWS Builders' Library ✅、Tail at Scale 🟡、Rerouting 🟡、Robust Router-LLMs 🟡 |

篇數依據：九篇各有獨立聚焦問題，且都能對應到至少兩個讀過正文的一手來源。沒有獨立成篇的題目：semantic-router 實作（併入 2）、bandit 路由（併入 7，證據多為模擬）、路由安全（併入 8，一手證據兩篇）、reasoning effort 自動選擇（分在 1、6，見「待使用者決定」第 2 點）。

## 範圍卡

### Order 0：系列導讀——按下 Auto 之後
- 聚焦問題：使用者選「Auto」時，系統其實做了哪幾個決定？這個系列每篇回答其中哪一段？
- 講：三個獨立決定（選模型與 reasoning effort／選端點與供應商／失敗時換誰），以及它們和級聯、MoE 的差別；Bedrock「fallback model」是決策錨點、AgentCore 的 fallback 是故障轉移，同一個詞兩種意思；三條方法路線各一句；Auto 想解決的問題（使用者不用懂模型、營運端控成本）和目前的證據（多數路由器追不上簡單基線、ChatGPT 把自動切換收回）；系列路線圖；偏誤聲明。
- 不講：各家產品細節（1）、方法機制（2–4）、評估方法（5）。
- 讀完後讀者能：看到任何一個產品的 Auto，說出它在哪一層做決定，並提出三個問題：看什麼訊號、能不能限制候選、會不會告訴你選了誰。
- 例子：貫穿情境的三種流量，逐一標出三個決定點落在哪裡。
- 自我檢查：四個情境各屬哪一種決定——(a) 呼叫回 429 後改送另一家模型；(b) Auto 判斷這題簡單改用 mini；(c) 同一個模型改由另一家供應商服務；(d) 先讓小模型寫草稿、judge 不滿意再交給大模型。答案：(a) 故障轉移、(b) 模型路由、(c) 端點路由、(d) 級聯。判準：決定是在呼叫前依內容做（路由）、呼叫後依答案品質做（級聯）、還是呼叫失敗才做（故障轉移）。
- 主圖：架構流程圖，回答「一個請求經過哪些決定點」。請求 → 硬性篩選 → 路由訊號 → 選模型與 effort → 選端點 → 呼叫 → 失敗處理 → 決策日誌，每一段標對應 order。非數據圖。
- 前置：無。
- 連結：端點路由 → OpenRouter 篇、LiteLLM 篇；故障轉移 → coding agent retry policy 篇；分類器底座 → 決策模型篇。

### Order 1：十個產品的 Auto 怎麼選模——訊號、控制、透明度與撤回
- 聚焦問題：ChatGPT、Gemini、Copilot、Grok Build（原 Cursor）、Windsurf、Kiro、OpenRouter、Microsoft Foundry、Bedrock、阿里雲百煉的 Auto 各看什麼訊號、讓你控制什麼、告訴你什麼、怎麼收費？ChatGPT 為什麼把自動切換收回？
- 講：每家一段，固定四欄（路由訊號／使用者與管理員控制／是否揭露所選模型／計價）；開頭寫明選案偏誤（美國廠商為主、中國消費端只有第三方資料故不收）；ChatGPT 時間線（2025-08 路由上線、首日 autoswitcher 故障、2025-12 Free／Go 移除、2026-09 Plus／Pro 退役，只剩 Business、安全切換與額度降級）；OpenRouter 三代引擎（Not Diamond 測試 → 7 日社群花費 → 11 面向決策模型）與它自承「沒有路由器在每個成本點都贏最強單一模型」；透明度的兩派（Copilot、OpenRouter、百煉揭露；Grok Build 預設隱藏）；治理差異（多數受管理員白名單約束，Kiro Auto 可路由到白名單外模型）；Claude Code 與 Codex 沒有內容式 Auto，只有 opusplan 的階段切換，當對照。
- 不講：方法細節（2–4）；快取與多輪（6，只預告 Copilot「沿自然快取邊界路由」一句）；各家節省率不做橫向排名（條件不同，研究筆記 §5）。
- 讀完後讀者能：拿到一個新產品的 Auto，用四欄表自己查出它的行為，並判斷團隊要不要開、要不要鎖定候選模型。
- 例子：貫穿情境的 coding agent 流量，在 Copilot Auto、Grok Build Router、OpenRouter Auto 下各會被怎麼處理、帳單怎麼算。
- 自我檢查：給三個需求——(a) 要稽核每次回覆是哪個模型產生；(b) 公司只核准兩個供應商；(c) 預算固定、品質可以讓一點——各該選哪種 Auto 設定或乾脆不開。答案：(a) 選有揭露的（Copilot hover、OpenRouter `model` 欄位與 metadata），Grok Build 要管理員改成 Displayed；(b) 用 OpenRouter `allowed_models` 或 Copilot 管理員政策，Kiro 要直接封鎖 Auto；(c) Foundry Cost 模式或 Copilot Efficiency，並對照固定用便宜模型的基線。
- 主圖：能力矩陣，回答「十家 Auto 在四個面向上各做了什麼」。列＝產品，欄＝路由訊號、可限制候選、揭露所選模型、計價方式、會不會同時選 effort。資料出處：各家官方文件，讀取日期 2026-12-11（研究筆記 §6.1），每格可回溯到一份文件。
- 前置：order 0。
- 連結：GPT-5 路由與 OpenAI 回到分層 → AI 模型家族 GPT 篇；Cursor 計費 → Agent CLI Cursor 篇；各 CLI 訂閱 → Agent CLI 訂閱比較篇；per-role 靜態指定 → coding agent model catalog 篇。
- 動筆前補讀：Kiro available-models 頁（治理缺口原句）、Copilot changelog 2026-05-20／09-14 全文、火山方舟智能模型路由；再查一次各家文件是否改版。

### Order 2：沒有標註資料的第一版——硬性篩選、規則與語意路由
- 聚焦問題：沒有任何標註資料時，怎麼做出可控、可解釋、而且不會比「固定用強模型」差的 Auto？
- 講：硬性篩選永遠先於打分（權限、資料區域、模態、工具、JSON schema、context 長度，Foundry 的「有效 context＝池中最小」是反例）；任務類別 → 通過品質門檻的候選清單 → 選最便宜，分類信心低就走強基線；Bedrock 的「品質差距」與 Foundry 的「品質帶 1–2%／5–6%」是可解釋的旋鈕；語意路由的機制與限制（semantic-router 現行 API 與門檻要自己校準：0.x 預設 0.3、1.x 沒有預設；相似度不是成功機率）；Misguided 研究指出的 semantic matching 模式（依題目來源而非難度分流）；決策模型當分類器（連結既有篇）；LiteLLM 預設 heuristic 的七維加權當成規則式範例。
- 不講：學習式（3）；決策模型本身（連結）；gateway 設定細節（連結 LiteLLM、Portkey 篇）。
- 讀完後讀者能：為自己的模型池寫出硬性篩選清單與「任務類別 → 候選」對照表，並說出語意門檻要用什麼資料校準。
- 例子：貫穿情境——翻譯流量用規則直接走 S；文件問答用語意路由分「查價格／退款／技術問題」三類；修 bug 流量因為要工具與長 context，硬性篩選後只剩 M、L。
- 自我檢查：給五條請求與一張模型能力表，判斷哪些模型在打分前就該被排除。答案附判準：模態不支援、context 不夠（輸入＋預留輸出＋協定開銷）、資料區域不符、工具不支援，任一條成立就排除；全部被排除時回明確錯誤，不放寬政策。
- 主圖：決策樹，回答「一個請求怎麼一路被篩到一個模型」。硬性篩選 → 分類信心高嗎 → 任務類別的合格清單 → 最便宜；信心低或清單空 → 強基線；仍無候選 → 明確失敗。非數據圖。
- 前置：order 0、1。
- 連結：開源規則評分器與 budget ladder → Multi-Model Routing 開源工具篇；語意相似 ≠ 相關 → 語意相似檢索失靈篇；semantic router 用在工具選擇 → tool selection 篇；RAG 查詢分類 → Query Classification 篇；分類器底座 → 決策模型篇。
- 動筆前補讀：LiteLLM auto routing 文件全文、semantic-router v1 文件的 `confidence_threshold` 校準段。

### Order 3：學習式路由——從偏好資料學「強模型會不會贏」
- 聚焦問題：學習式路由器學的是什麼、門檻怎麼定，為什麼換一批流量就可能退回 random？
- 講：RouteLLM 的問題定義（強弱二選一、學 P(強模型贏)、門檻 α 越高越偏弱模型）；四種 router 一句一個，矩陣分解直覺先行、公式折疊；訓練資料（Chatbot Arena 偏好、golden label 與 GPT-4 judge 擴增）；指標「強模型呼叫比例 vs 補回強弱差距的比例」（PGR、CPT，先用直覺講，order 5 正式化）；門檻校準（`--strong-model-pct`，要用像自家流量的資料）；兩組節省數字的基準不同（部落格相對全 GPT-4、論文相對 random）；邊界：只用 Arena 資料時 MMLU ≈ random、GSM8K 比 random 差；Hybrid LLM 的「40% 無損」只在差距小的模型對成立；近年證據：調好的 kNN 追平、RouterArena 仍排前段、repo 2024-08 後停更。
- 不講：級聯（4）；完整評估方法（5）；多模型 N 選一與 RL 路由（Router-R1 一句帶過）。
- 讀完後讀者能：判斷手上的路由器訓練資料和自家流量差多遠，並用「強模型呼叫比例」為門檻選一個操作點。
- 例子：貫穿情境——拿 RouteLLM 預訓練的 MF 直接用在文件問答流量，校準在 30% 強模型呼叫，為什麼仍要先抽一百題人工對照。
- 自我檢查：給一張 RouteLLM Table 1 的節選，問「用 13.4% 強模型呼叫補回一半差距」相對 random 省多少、相對全用 GPT-4 省多少。答案：random 要 49.03%，所以相對 random 約省 3.66 倍呼叫；相對全用強模型省約 86.6% 強模型呼叫。判準：先說清楚基準是什麼再報節省率。
- 主圖：成本－品質曲線，回答「學習式路由器比 random 好多少」。x＝強模型呼叫比例，y＝PGR；畫 random 對角線與 MF 曲線，標 CPT(50%)、CPT(80%) 兩點。數字出處：RouteLLM arXiv 2406.18665 v4 Table 1（MT Bench，Arena＋GPT-4 judge 擴增；MF 13.40%／31.31%，random 49.03%／78.08%；79.93% 是 Table 2 MMLU 的值，2026-12-16 更正）。只能標這四點，曲線形狀用示意，圖說寫明。
- 前置：order 2。
- 連結：偏好資料與 Bradley-Terry → CS224N post-training 篇；成本與 Pareto → Agent 資源理性篇。

### Order 4：級聯——先讓便宜模型答，驗證不過再升級
- 聚焦問題：什麼時候「先生成再驗證」比「事先預測該用誰」划算？驗證器多不準就開始賠？
- 講：級聯的成本結構（被升級的請求付兩次、延遲疊加）；FrugalGPT 的打分器與門檻、98% 只在一個資料集；AutoMix 用同一個小模型自驗證、POMDP 判斷「哪個模型都解不了就別升級」，只適用有 context 可對照的任務；RouterBench 的模擬 judge：錯誤率 ≤0.1 時明顯勝出、>0.2 快速劣化；Copilot Fusion 的 cascade（judge 打 1–5 分、≥3 接受；丟棄草稿不會還原已改的檔案）；有客觀驗證器的任務（schema、單元測試）才適合首選級聯。
- 不講：多模型投票、critique（範圍外）；LLM-as-judge 的偏誤細節（連結）。
- 讀完後讀者能：估算自己任務的升級率與驗證器錯誤率，判斷級聯會不會比直接預測或固定用強模型便宜。
- 例子：貫穿情境——翻譯流量沒有客觀驗證器，級聯的 judge 錯誤率決定成敗；修 bug 流量有單元測試可當驗證器，但草稿已改檔案時要先回滾。
- 自我檢查：給升級率 30%、強弱單價比 20:1、驗證成本約等於一次小模型呼叫，問級聯的期望成本是全用強模型的幾成。答案：(1＋1＋0.3×20)/20＝40%（以小模型一次呼叫為 1 單位），再問品質靠什麼保證——驗證器的錯誤率。判準：成本公式要算進第一次生成與驗證，不是只算升級那部分。
- 主圖：長條圖，回答「FrugalGPT 的 98% 在不同資料集差多少」。三個資料集達到最佳單一模型準確率時的成本節省：HEADLINES 98.3%、OVERRULING 73.3%、COQA 59.2%。數字出處：FrugalGPT arXiv 2305.05176 Table 3（2023-03 價格）。
- 前置：order 3。
- 連結：cascade 概述 → Agent 資源理性篇；judge → Self-Reflection＋LLM-as-Judge 篇。
- 動筆前補讀：Cascade Routing（ICML'25）與一篇 2025 後的 conformal cascade 論文。

### Order 5：路由器值不值得——基線、指標與獨立評測怎麼說
- 聚焦問題：怎麼判斷一個路由器真的比「固定用一個模型」或「在兩個選好的模型間隨機挑」更好？
- 講：四種基線與它們分別擋掉什麼錯覺（最佳單一模型、配對成本的兩模型隨機、Zero router＝單一模型機率混合的凸包、事後 oracle 只是上界）；指標（PGR／APGR、AIQ、追平最佳單一模型時的最大省幅、每次成功的成本）；獨立評測的結論與條件（RouterBench：KNN／MLP 沒有顯著勝過 Zero router；LLMRouterBench：最佳方法在追平 GPT-5 下最多省 31.7%、多個 router 追不上、簡單分群近乎支配前沿、每資料集固定選一模型就接近學習式；2026 對六個商用路由器的評測：全都輸給兩模型隨機，四種模式；同一矩陣跑兩次 5.37% 配對分數變動，小幅勝出不能算數）；廠商自承；自己評估的做法（同時段、同分布、相同成功定義、配對 bootstrap 信賴區間、分語言與高風險子群）。
- 不講：線上實驗（7）；各基準的完整排行榜。
- 讀完後讀者能：為自己的路由器設計一份離線評估——選基線、選指標、決定「贏多少才算贏」。
- 例子：貫穿情境——同一週的三種流量各抽樣，跑固定 S、固定 L、S/L 隨機、路由器四組，畫在同一張成本－品質圖上。
- 2026-12-17 實寫偏離：只用翻譯與文件問答兩種流量，修 bug 流量多回合、要沙箱重播，留給 order 6、7；模型池簡化為 S/L，文中說明擴成三模型的做法。
- 自我檢查：給一個路由器的結果「準確率比固定用 L 低 1 點、成本省 40%，兩次重跑的配對分數有 5% 變動」，問能不能宣稱它划算。答案：不能直接宣稱；要先和同成本的兩模型隨機比、算差值的信賴區間，並確認 1 點落差在事先定的非劣界內。判準：基線、變動幅度、事先定的門檻三件都要有。
- 主圖：點圖（含 95% 信賴區間），回答「商用路由器比『兩個選好的模型隨機挑』好還是差」。每列一個路由器設定，x＝與隨機基線的準確率差（百分點）。數字出處：Dynamic LLM Routers are Often Misguided（arXiv 2610.02762）Table 1，例：Azure balanced −8.4±2.6、Azure quality −2.2±1.9、Not Diamond cost −8.8±2.7、vLLM SR −1.0±1.8、Orca adaptive −10.5±2.8；圖說寫明 OpenRouter 為 2026-08 的 7 日花費版本、題目是 800 題公開基準。動筆前補讀 §5–§7 並確認所有列。
- 前置：order 3、4。
- 連結：配對檢定與 golden set → 嚴謹比較 agent 前後差異篇；benchmark 過期與污染 → CS224N 第 11 堂；成本拆解 → CS2680 第 8 堂。
- 動筆前補讀：Misguided §5–§7、kNN 2505.12601 表格、Do NOT Think That Much 2412.21187（每次成功成本的推理模型例子）。

### Order 6：多輪對話裡換模型的代價——快取、推理狀態與工具呼叫
- 聚焦問題：在 agent 的長對話裡，每輪重新選模為什麼常常更貴？什麼時候才該換？
- 講：快取是模型的 KV 狀態，換模型就要重寫（OpenAI 文件把 `model` 列為影響快取前綴的設定）；GitHub 線上量到的代價（多模型下同模型 turn 只有約 1/10 完整命中、單獨跑約 9/10）與做法（預設保留 root、只在自然快取邊界換：第一輪與 compaction 後）；換去與換回的差別（LiteLLM 自述切回時 97.4% 仍熱，取決於換的頻率與 TTL）；推理狀態跨模型會被丟（Anthropic 丟掉讀不到的 thinking block、OpenAI 跨家族省略 reasoning item，都不報錯）；改寫歷史會觸發 400；工具呼叫完成一回合再換；各家黏著策略（OpenRouter 先改 effort 再換模型、Requesty 釘 60 分鐘、LiteLLM session affinity 預設關但 deployment affinity 預設開、Foundry `previous_response_id` 後續回合不重排）；什麼情況值得換（模態需求改變、任務明顯變難、健康度）。
- 不講：快取機制本身（連結 KV cache 篇）；fallback 與重試（8）。
- 讀完後讀者能：為自己的 agent 寫出換模型的時機規則，並估算一次換模型要多付多少快取重寫成本。
- 例子：貫穿情境的修 bug 流量，六回合 session 在「每輪重選」「整個 session 釘住」「只在 compaction 後重選」三種策略下的快取命中與帳單。
- 自我檢查：100k token 的上下文，快取讀取是輸入價的 0.1×、寫入 1.25×，第 4 輪換模型要多付多少？答案：換去的那一輪付 1.25×100k 的寫入，而不是 0.1×100k 的讀取，這段輸入成本是不換時的 12.5 倍；若之後又換回、且原快取還在 TTL 內，換回那一輪不用再重寫。判準：把換的次數和 TTL 一起算。
- 主圖：泳道時間線，回答「三種換模型策略在一個六回合 session 裡各丟了幾次快取」。三條泳道（每輪重選／session 釘住／自然邊界重選），格子標命中或重寫。示意圖，圖說引 GitHub Fusion 部落格（2026-12-07）的線上數字：多模型下同模型 turn 約 1/10 完整命中、單獨跑約 9/10。
- 前置：order 1、5。
- 連結：KV cache → 台大 ML2026 KV cache 篇、CMU 11-868 serving 篇；prompt caching 計價 → Agent CLI Claude Code 篇。
- 動筆前補讀：GitHub〈Optimizing your AI usage〉與〈Getting more from each token〉全文、LiteLLM prompt_caching 與 auto routing 全文、OpenAI Prompt caching 後段。

### Order 7：從離線到真實流量——決策日誌、shadow、交叉試驗與線上學習
- 聚焦問題：離線評測過關後，怎麼在真實流量上確認路由器沒有讓品質悄悄下降？
- 講：決策日誌要記什麼（政策與目錄版本、候選清單、選擇理由、實際服務模型、是否 fallback、每次 attempt 的用量與成本；OpenRouter metadata 的 `candidates`／`reason` 當例子；AgentCore 不回傳用了哪個目的地，要另外查 log）；shadow 只能算出「會選誰」，看不到反事實品質；canary 與依使用者穩定分流；交叉試驗（Databricks 約 800 名工程師兩週一開一關，自述）；線上訊號怎麼定義（Cursor 用使用者下一步行為、GitHub 看 churn），以及訊號的陷阱（GitHub 離線強的 learned router 因忽略配額效應在線上輸；ChatGPT 撤回）；bandit 線上學習的現況（論文多用模擬回饋、MixLLM 增益 0.5–1.2 個百分點、沒有閉環預算控制時成本可超標 6.9×；Ramp 用 Thompson sampling 只處理失敗與延遲）；比較時固定同一批人或重新加權（Databricks 發現早期採用者在挑更難的題）。
- 不講：離線指標（5）；失效處理（8）；可觀測平台比較（連結）。
- 讀完後讀者能：寫出一份路由器的上線計畫：每個階段看哪些指標、什麼條件回滾。
- 例子：貫穿情境——文件問答流量先 shadow 一週，再對 10% 使用者開啟，用「追問率」與「轉人工率」當線上訊號。
- 2026-12-21 實寫偏離：貫穿例子用 10% canary 與 13% A/B 兩種分流（10% 約 17.4 天、13% 兩週內完成，用不等分流樣本數公式）；補 Li 等人 WSDM 2011 replay 當離線重播方法；Cursor Compass 的數字未取得一手出處，不寫進正文。
- 自我檢查：shadow 一週後路由器「會把 60% 請求送 S」，能不能據此估計上線後的品質？答案：不能；shadow 只觀察到決策分布，沒有 S 在那些題目上的實際答案。要嘛付費雙跑抽樣（注意隱私與工具副作用），要嘛小流量實驗。判準：有沒有觀察到被選模型的實際輸出。
- 主圖：流程圖，回答「從離線到全量每一步看什麼、何時回滾」。離線 holdout → shadow → canary → 交叉試驗或 A/B → 全量，每階段標主要指標與回滾條件。非數據圖。
- 前置：order 5、6。
- 連結：嚴謹比較 → agent 變更評估篇；觀測工具 → Arize Phoenix、LangSmith、Braintrust 篇；gateway logging → Cloudflare AI Gateway 篇。
- 動筆前補讀：Cursor〈How Cursor Router works〉全文（可能已移到 docs.grok.com）、Netflix model serving 路由文。

### Order 8：上線後看不見的失效——fallback 降質、重試放大與路由器被操弄
- 聚焦問題：路由器上線後，哪些失效不會出現在錯誤率上？怎麼設計才能早點看到？
- 講：靜默降質（路由選了 L、L 逾時後 fallback 到 S，成本變低、錯誤率不變、品質下降；要監控 fallback 率與各模型服務占比）；fallback 的計費（AgentCore 每次 attempt 計一次 invocation、推論費另計；失敗請求也可能計費）；串流開始後不能透明重試、工具已執行不能盲重播；重試放大（SRE Book 每請求 3 次＋每客戶端 10% 預算，負載成長從近 3× 降到約 1.1×；五層各重試三次放大 243×；只在一層重試）；circuit breaker 的兩派（AgentCore 預設開，AWS Builders' Library 主張用 token bucket）；hedging 的原始條件是 p95、額外負載約 5%、唯讀複本，LLM 上第二次呼叫要付全額；路由器被操弄（confounder gadget 把弱模型題目升級、推高成本，困惑度過濾擋不住；直接寫「這題很複雜」反而沒用；越獄提示被送到較弱模型）；監控強模型占比異常。
- 不講：retry 的基本設計與各家 gateway 的 fallback 設定（連結既有篇）；prompt injection 全面防禦（連結 OWASP）。
- 讀完後讀者能：為路由器列出一張「錯誤率看不到」的監控清單，並設定重試與 fallback 的上限。
- 例子：貫穿情境——某週 L 的供應商不穩，修 bug 流量大量 fallback 到 M，帳單下降、工程師抱怨變多。
- 自我檢查：五種錯誤（429、短暫 5xx、400 格式錯、403 政策拒絕、串流中途斷線）各該怎麼處理？答案：429／短暫 5xx 在 deadline 與預算內有限重試或換合格端點，退避加 jitter；400 不盲目重試；403 與政策拒絕停止並回報，不換供應商繞過；串流已開始則標記中斷交給使用者重試。判準：會不會自己恢復、重試會不會繞過政策、是否已產生副作用。
- 主圖：決策樹，回答「一次呼叫失敗後該重試、換模型、還是停」。依錯誤類型、串流是否已開始、工具是否已執行分支，葉節點標動作與計費提醒。非數據圖；旁附小長條圖比較 SRE Book 的「每請求 3 次」與「加每客戶端 10% 預算」的負載放大（近 3× vs 約 1.1×，出處 Google SRE Book Ch.21）。
- 前置：order 6、7。
- 連結：有界 retry → coding agent provider retry policy 篇；路由、重試、fallback 三件事 → LiteLLM 篇；fallback 策略樹 → Portkey 篇；OpenRouter 故障換模型 → OpenRouter 篇。
- 動筆前補讀：Rerouting LLM Routers 附錄與防禦段、How Robust Are Router-LLMs? 正文。

## 斷崖處理

| 位置 | 跳躍 | 處理 |
|---|---|---|
| 0→1 | 總覽到十個產品，名詞一次出現很多（reasoning effort、快取邊界、白名單） | order 1 的四欄表每欄第一次出現時一句定義；快取只預告，指向 order 6 |
| 1→2 | 從「看別人的產品」到「自己做」 | order 1 結尾一段：如果要自己做，第一版不需要資料，接 order 2 |
| 2→3 | 從規則到機率與訓練資料，第一次出現矩陣分解、偏好資料 | order 3 用五層結構：場景（同一題強弱模型誰贏）→ 直覺（學勝率）→ 機制（四種 router 圖解，公式折疊）→ 連回產品（Foundry、Bedrock 也在預測品質）→ 想深入（CS224N post-training） |
| 3→5 | order 3 用到「補回差距的比例」，正式指標在 order 5 | order 3 只用直覺說法並標「order 5 會正式定義」；order 5 回收 PGR、APGR |
| 4→5 | 進入統計：信賴區間、配對 bootstrap、非劣界 | order 5 的統計部分只講「為什麼要」與一個算例，做法連到嚴謹比較篇 |
| 5→6 | 前面的基準幾乎都是單回合 | order 6 開頭引 Misguided 作者自承「只評單回合，逐輪套用會因 KV 快取而吃虧」當橋 |
| 6→7 | 從機制到流程 | order 7 開頭：離線算得出成本，但品質要在真實流量上才看得到 |
| 7→8 | 從「確認有效」到「確認沒壞」 | order 8 開頭用 order 7 的 fallback 欄位當橋：日誌裡 fallback 率開始上升時代表什麼 |

## 站內前置知識連結

- 端點路由、gateway、fallback：OpenRouter、LiteLLM、Portkey、Cloudflare AI Gateway 四篇
- 重試：跟成熟 coding agent 學設計（7）Provider retry policy
- 分類器底座：決策模型怎麼選
- 語意相似的限制：語意相似 ≠ 檢索相關
- 偏好資料與 RLHF：CS224N post-training
- 評估與統計：調整 agent 後怎麼嚴謹比較、CS224N 第 11 堂、LLM-as-Judge
- 快取：台大 ML2026 KV cache、CMU 11-868 serving at scale
- 成本與延遲：CS2680 第 8 堂、Agent 的資源理性

## 主圖總覽

| order | 圖型 | 回答的問題 | 數字出處 |
|---|---|---|---|
| 0 | 架構流程圖 | 一個請求經過哪些決定點 | 非數據 |
| 1 | 能力矩陣 | 十家 Auto 各看什麼、控什麼、揭露什麼、怎麼收費 | 各家官方文件（2026-12-11） |
| 2 | 決策樹 | 請求怎麼被篩到一個模型 | 非數據 |
| 3 | 成本－品質曲線 | 學習式比 random 好多少 | RouteLLM Table 1（MT Bench） |
| 4 | 長條圖 | 98% 在不同資料集差多少 | FrugalGPT Table 3 |
| 5 | 點圖＋95% 信賴區間 | 商用路由器比兩模型隨機好還是差 | arXiv 2610.02762 Table 1 |
| 6 | 泳道時間線 | 三種換模型策略丟幾次快取 | 示意；引 GitHub Fusion 部落格線上數字 |
| 7 | 流程圖 | 離線到全量每步看什麼、何時回滾 | 非數據 |
| 8 | 決策樹＋小長條圖 | 失敗後重試、換模型還是停；重試預算的放大差異 | SRE Book Ch.21 |

## 研究足夠的判準

五關逐段結果記在研究筆記 §10，2026-12-11 狀態：

- ①一手：九篇都有讀過正文的一手來源。產品段每家至少一份官方文件全讀或主段讀過；方法段 RouteLLM、FrugalGPT、AutoMix、Hybrid LLM、RouterBench、LLMRouterBench 全文讀完並有抽取紀錄。過。
- ②作者主張 vs 實證：產品節省率一律標廠商自述並附條件；方法數字都連著資料集、模型對與基準記；bandit 論文標「模擬回饋」。過。
- ③時效：產品文件皆 2025-08～2026-12；方法段補到 2025–2026 的 kNN、RouterArena、LLMRouterBench、Misguided、Task-type gap。過。
- ④反證：每篇至少一個反證或失敗案例（ChatGPT 撤回、OpenRouter 自承、Arena-only ≈ random、judge 錯誤率 >0.2、商用路由器輸給兩模型隨機、learned router 上線輸、confounder gadget）。過。
- ⑤飽和：英文關鍵字三組以上回到已讀來源；中文兩組回到已知主題。未全過的兩處：非英語圈產品（中國消費端只有第三方）、2025 後 cascade 論文只到標題。前者在 order 0、1 寫明偏誤；後者列為 order 4 動筆前補讀。
- 已確認查無公開一手（⚪，不再追）：Not Diamond 在 OpenRouter 的採用與停用時間、Martian／Unify 停售公告、ChatGPT 撤回的內部原因、router 校準的專門研究。
- 每篇動筆前要補讀的來源列在各範圍卡「動筆前補讀」，補完再對該篇重跑五關。
- 素材中被推翻或要補條件的說法見研究筆記 §8，寫作時以一手來源為準。

## 待使用者決定

1. **要不要加一篇實作收尾（order 9：用貫穿情境的流量做一份可執行的離線評估，比較固定 S、固定 L、兩模型隨機與一個規則路由器）？**
   - 建議：不另開一篇，把可執行的最小評估腳本放進 order 5 的附錄。理由：order 5 的結論就是「先在自己的資料上比基線」，腳本是它的直接延伸；另開一篇會和 order 5 的內容重疊。
   - 官方與業界做法：RouteLLM README 要求「calibrating on a dataset that closely resembles the types of queries you receive」；OpenRouter 2026-11-06 公告寫「If you know the model that works best for your specific work, keep using it」；Databricks、Cursor、Uber 都用自家真實流量建評估集（研究筆記 §6.3）。沒有另外搜尋同主題的教學系列怎麼安排收尾篇；本站前例是 ai-agent-memory 的 order 22 實作收尾，但那個系列有現成程式碼可以檢查，這個系列沒有。
   - 第一性原理：讀者最可能做錯的是「沒比基線就上線」，所以實作要落在評估而不是路由器本身；評估腳本放在講評估的那篇，讀者不用跨篇對照。
   - 怎麼驗證：order 5 發布後，看讀者能否用附錄腳本在自己的資料上產出四組基線的成本－品質圖；若 order 5 篇幅超過其他篇約 1.5 倍，再拆成獨立篇。
2. **單一模型的 reasoning effort 自動選擇（Gemini Apps Auto 選 thinking level、OpenRouter 同時選模型與 effort、ChatGPT Instant→Thinking）要不要獨立成篇？**
   - 建議：不獨立，分在 order 1（產品怎麼做）與 order 6（換 effort 比換模型便宜，因為不必重建快取；但 Anthropic 文件提醒改 effort 也可能讓快取失效）。
   - 官方做法：OpenRouter 文件寫「It favors a change in reasoning effort when that's enough, and switches models only when the gain is worth it」；Gemini Apps 把模型與 thinking level 一起選；Anthropic 把 effort 改放在訊息內的 system role 以免破快取。
   - 第一性原理：effort 和模型是同一個「花多少算力」決定的兩個旋鈕，拆成兩篇會讓讀者以為是兩個獨立問題。
   - 怎麼驗證：order 6 寫完後檢查 effort 段是否超過全文三分之一；超過就代表題目夠大，再拆。

## 產出節奏

先寫 order 0＋order 1 給使用者看（每批最多 2 篇，中文＋英文），交出後停下等回覆。每篇審稿紀錄 `.work/reviews/<slug>.md` 要有 post-verify、post-review、post-polish 三節。產品段的版本、價格、預設值在動筆當天重查。
