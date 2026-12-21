---
title: "路由器上線怎麼確認品質沒掉：決策日誌、shadow、canary、交叉試驗與 bandit"
date: 2026-12-20
category: ai
type: deep-dive
tags: [llm-routing, model-routing, ab-testing, multi-armed-bandit, observability, llm-evaluation, cost-optimization]
lang: zh-TW
math: true
tldr: "路由器離線過關後，先記決策日誌（政策版本、候選、選擇機率、實際服務模型、fallback、每次嘗試的成本），再跑 shadow 看它會怎麼選，接著對一部分使用者穩定開啟、用追問率這類線上訊號做非劣比較。shadow 只看得到決策分布，看不到被選模型的答案；bandit 線上學習的論文多用模擬回饋，能找到的公開上線案例（Ramp）只用在延遲與失敗。"
description: "LLM 路由器從離線評估走到全量的上線流程：決策日誌該記哪些欄位（OpenRouter router metadata、AgentCore 不回傳實際目的地）、shadow 能看與不能看的、canary 與依使用者穩定分流、Databricks 約 800 名工程師的交叉試驗、Cursor 與 GitHub 怎麼定義線上訊號與踩到的陷阱、比較時固定同一批人並重新加權，以及 bandit 線上學習的現況（MixLLM、ParetoBandit、Ramp）；附一份文件問答流量的上線計畫與樣本數算例。"
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 7
---

> :globe: [English version](/posts/ai/2026-12-20-llm-auto-model-online-rollout-en)

路由器在離線評估過關之後，到全量之前還有三個階段。前置條件是把每次路由決策記成日誌，後面每個階段都靠它，本文叫它第 0 步。接著跑 shadow，讓新路由器在不影響使用者的情況下先算「會選誰」。再對一小部分使用者穩定開啟（canary），盯錯誤率、fallback（首選模型失敗時改交給備援模型）與成本這類護欄。然後用 A/B 或交叉試驗，在事先定好的線上訊號上證明品質沒有掉到容許範圍以外，最後才全量。連同已經做完的離線評估與最後的全量，主圖畫成五步；每一步都要在開始前寫好回滾條件。

這些階段各自只回答一部分問題。只記決策的 shadow 看得到路由器的決策分布，看不到被選中的模型實際答得怎樣，因為那個答案從來沒有產生。小流量開啟能抓到明顯的故障，但樣本太少，證明不了品質持平。要回答「品質有沒有掉」，得觀察到被選中模型的實際輸出：抽樣付費雙跑看得到答案本身，但只有讓一部分使用者真的用上新路由器，才看得到使用者怎麼反應。至於讓路由器在線上自己邊跑邊學的 bandit 方法，論文多半用模擬的回饋做實驗；能找到的公開上線案例（Ramp）學的是延遲與失敗率，不是答案品質。

[order 6](/posts/ai/2026-12-19-llm-auto-model-multi-turn-switching) 算的是錢：換一次模型要多寫多少快取。成本離線算得出來，品質卻要在真實流量上才看得到。這一篇回答：離線評估過關後，怎麼在真實流量上確認路由器沒有讓品質悄悄下降？讀完你應該能替自己的路由器寫一份上線計畫：每個階段看哪些指標、什麼條件回滾。

範例沿用 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview) 的情境：小型 SaaS 團隊的 AI 助理，模型池有便宜快速的 S、中階的 M、前沿推理的 L。[order 5](/posts/ai/2026-12-18-llm-auto-model-router-evaluation) 的貫穿例子裡，團隊替文件問答流量做了一個 S/L 兩檔的規則路由器，離線評估在非劣界內；現行做法是文件問答全部送 L。這一篇把它推上線：先 shadow 一週，再對 10% 使用者開啟，用「追問率」與「轉人工率」當線上訊號。

## 離線過關為什麼還不夠

order 5 的離線評估回答的是：在一批凍結的題目上，路由器挑得比擲骰子準嗎？上線後有三件事是那批題目沒有的。

- **流量會變。** 評估集是某一週抽的，上線後的題目分布會隨產品、季節、使用者組成改變。
- **成本有離線算不到的部分。** Cursor 在[說明自家路由器的文章](https://cursor.com/blog/how-cursor-router-works)（2026-08-06）寫，線上測試抓得到離線難以模擬的效應，包括 token 用量、快取與換模型的成本。即使做了交叉驗證與保留測試集，離線分析仍然無法完整反映政策在線上的行為（「offline analysis still cannot fully capture how a policy will behave in production」）。
- **使用者會反應。** GitHub 在 [Copilot Fusion 的文章](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)（2026-12-07）提到一個例子：一個離線看起來很強的學習式路由器，上線後使用者參與度反而下降，原因是它的獎勵沒有把配額效應算進去（後面線上訊號一節再談）。之後他們要求每個候選政策都要在真實流量上站得住。

使用者也不會告訴你「路由錯了」。[order 1](/posts/ai/2026-12-14-llm-auto-model-products) 提過 ChatGPT 的例子：GPT-5 上線首日自動切換器故障了大半天，Sam Altman 事後說結果是 GPT-5 看起來笨很多（「GPT-5 seemed way dumber」，[TechCrunch](https://techcrunch.com/2025/08/08/sam-altman-addresses-bumpy-gpt-5-rollout-bringing-4o-back-and-the-chart-crime/) 轉引），同一段話也承諾會讓使用者更清楚每個問題是哪個模型在回答。路由出錯時，使用者感受到的是模型變差；要分辨是不是路由造成的，得先有紀錄。

## 第 0 步：決策日誌

決策日誌是每次路由決策一筆的紀錄。它不是一個階段，而是所有階段的前置條件：shadow 要比新舊路由器的決策，小流量實驗要把線上訊號接回「這次用了哪個模型」，order 8 要從裡面看 fallback 率。

| 欄位 | 為什麼要記 |
|---|---|
| 請求、session、使用者的識別碼（去識別化） | 把之後才出現的訊號（追問、轉人工）接回這次決策；依使用者分組比較 |
| 路由政策版本、模型目錄版本 | 規則或候選清單一改，同一題的決策就會變；沒有版本號，前後兩週的數字不能比 |
| 候選清單與各自的分數或預估成本 | 知道路由器在什麼選項裡挑，事後才能分析「差一點就選另一個」的題目 |
| 選中的模型與選擇理由 | 對照規則或分數，找出系統性偏差，例如 order 5 提過的「依題目來源分流」 |
| 選擇機率 | 路由器有隨機成分時，記下它選這個模型的機率；之後要用日誌評估新政策時需要它（後面 bandit 一節說明） |
| 實際服務的模型、是否 fallback | 選中的不一定是回答的；fallback 之後，日誌要記的是真正產生答案的那一個 |
| 每次嘗試的 token、快取讀寫、延遲、成本 | 一個請求可能嘗試好幾次，每次都要付錢；只記最後一次會低估成本 |
| 被移除的推理內容 | order 6 提過的 `input_transformations`，換模型時推理被丟掉，錯誤率看不到 |

這張表裡有兩欄要特別注意，因為產品不一定給你。

- **選擇理由與候選。** [OpenRouter 的 Auto Router](https://openrouter.ai/docs/guides/routing/routers/auto-router) 在請求帶 `X-OpenRouter-Metadata: enabled` 標頭時，會回傳路由器那一段的細節：`resolved_models`（依 fallback 順序列出選中的模型）、`candidates`（每個候選的模型、effort、能力等級與預估成本）與 `reason`（選擇或保留這條路由的理由）。[欄位說明](https://openrouter.ai/docs/guides/routing/routers/jev-router)特別註明預估成本不是最後的計費金額。
- **實際服務的模型。** [AWS Bedrock AgentCore gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html) 的 fallback 對呼叫端是透明的：你送一個請求、收一個回應，gateway 不會在回應裡標出這次用了哪個目的地。哪個目的地真正服務了請求、circuit breaker（某個目的地持續失敗時，暫時直接跳過它）跳過了誰，要去它產生的路由日誌裡查。

所以日誌不能只靠回應本身。用的是會揭露選擇的產品，就把回應裡的 metadata 存下來；用的是不揭露的產品，就要把 gateway 的日誌和你的請求紀錄用請求 ID 接起來。各家 gateway 的 logging 怎麼設定，站上的 [Cloudflare AI Gateway 篇](/posts/ai/2026-08-30-cloudflare-ai-gateway-model-control)有一個例子；要把日誌接上評估與儀表板，可以看 [Arize Phoenix](/posts/ai/2026-08-22-arize-phoenix-observability-evaluation)、[LangSmith](/posts/ai/2026-08-22-langsmith-observability-evaluation)、[Braintrust](/posts/ai/2026-08-22-braintrust-llm-evaluation) 三篇。

日誌裡會有使用者的問題內容。路由決策本身只需要識別碼、版本、分數和用量；完整的問題與答案是否要存、存多久，照你們原本的資料保留規定處理。Cursor 在同一篇文章裡也寫明，他們用線上流量建資料集時遵守使用者的隱私模式與資料保留設定。

## shadow：只記決策看得到會選誰，要看答案就得雙跑

shadow 是讓新版本接收真實流量、但不讓它的結果影響使用者。Netflix 在[模型服務路由的文章](https://netflixtechblog.com/state-of-routing-in-model-serving-16e22fe18741)（2026-05-01）把它定義成把正式流量導到新模型版本、不影響使用者體驗，用來比較表現。那是推薦、詐欺偵測這類傳統 ML 模型，新版本會真的跑一次，產生可以拿來比的輸出。放到 LLM 路由器上，「真的跑」代表每個請求要多呼叫一次被選中的模型、多付一份推論費，所以常見的做法是只記決策的 shadow：每個請求照舊由現行路徑服務，同時把請求交給新路由器，只記下它「會選哪個模型」，不呼叫那個模型。下面先講這種，最後再講怎麼抽樣補上真的跑的版本。

一週只記決策的 shadow 能回答的問題：

- **決策分布。** 新路由器會把多少比例送 S、送 L？分流量類型、語言、高風險類別各是多少？和離線評估時的比例差多少？差很多，代表流量已經和評估集不一樣。
- **和現行做法不一致的地方。** 現在全送 L 的話，新路由器送 S 的那些請求是哪些？抽幾十筆人工看，常常就能發現規則漏掉的類別。
- **預估成本。** 輸入 token 數已知，可以準確算出輸入費；沒被呼叫的模型會產生多少輸出 token 不知道，只能用歷史平均估。所以 shadow 的成本是區間，不是帳單。
- **路由器本身的代價。** 多一次分類呼叫或 embedding 增加多少延遲、多少失敗率。

它回答不了的問題只有一個，卻是最重要的那個：**被選中的模型答得好不好。** 新路由器說要送 S 的請求，實際上是 L 回答的，S 在這些題目上的答案從來沒有產生。只記決策的 shadow 收集到的是決策，不是結果。

要補上結果，有兩條路：

- **付費雙跑一部分**，也就是在樣本上做 Netflix 那種真的跑的 shadow。從 shadow 的請求裡抽樣，真的再呼叫一次新路由器選的模型，答案不給使用者，拿去和現行答案比，人工或 LLM 評審判定。代價是多付一份推論費，而且只適用沒有副作用的請求：文件問答可以，會改檔案、發信、寫資料庫的 agent 工具呼叫不能重跑。雙跑也代表使用者的問題多送給一個模型處理，要先確認這在你們的資料處理承諾之內。
- **小流量實驗。** 讓一部分使用者真的用上新路由器，看他們的行為。這是下面兩節的主題。

## canary：小流量、依使用者穩定分流

canary 是把新版本先開給一小部分流量，確認沒有明顯壞掉再擴大。Netflix 的路由層提供動態流量切分，用途就是先把新模型開給一小部分使用者，再全面上線，出問題時能立即把流量切回穩定版本。

分流的單位要是**使用者**，不是請求，而且同一個使用者要穩定落在同一組（例如對使用者 ID 做雜湊後取餘數）。Netflix 的做法是向實驗平台查詢這個使用者被分到哪一組，再依組別選模型。對 LLM 路由器，依使用者分流有三個額外理由：

- **多回合對話不會在中途換路由器。** 同一個 session 前半走舊規則、後半走新規則，order 6 講的快取與推理狀態問題會混進實驗結果。
- **訊號是使用者層級的。** 追問、轉人工、對話中途放棄是某個人在某段對話裡的行為，使用者流失（之後不再回來用）更是以人為單位；同一個人一下在實驗組、一下在對照組，訊號就分不清是誰造成的。
- **使用者體驗一致。** 同一個人問同類問題，品質忽好忽壞比穩定地差一點更讓人困惑。

canary 的目的是抓故障，看的是**護欄指標**。護欄的意思是它們不是你想改善的目標，只要沒有明顯變差就好。護欄分兩類，處理方式不同：

- **系統護欄**：錯誤率、延遲（p95）、fallback 率、每個 session 的成本。每個請求都有、反應快，適合事先設好告警門檻，例如 fallback 率超過對照組兩倍就回滾。
- **低頻的行為護欄**：轉人工率。它很少發生，10% 使用者跑三天，實驗組只有約 600 個 session，只抓得到倍數級的暴增，抓不到小幅上升；小幅變化留給 A/B 判斷。

同時盯好幾個指標、每天看一次，只要任何一個「顯著」就回滾，誤判回滾的機率會比單一檢定高很多。做法是把每個指標的門檻設得更嚴，或改用專為反覆查看設計的序貫檢定（sequential testing）。

canary 不負責證明品質持平：樣本通常不夠把小幅的品質下降和雜訊分開，下一節會算給你看。

## A/B 與交叉試驗：證明品質沒有掉出非劣界

### A/B：兩組使用者，事先定好非劣界

A/B 測試是把使用者隨機分成兩組，一組用新路由器、一組維持現狀，比較同一段時間內的線上訊號。判斷方式和 order 5 一樣：跑之前先定**非劣界**，例如「追問率最多比對照組高 2 個百分點」，差值定義為實驗組減對照組，跑完看差值的信賴區間上端有沒有越過這條線（追問率是越低越好，所以看上端）。為什麼不直接做一般檢定、看兩組有沒有顯著差異？因為「沒有顯著差異」只代表證據不夠，樣本小到一定程度，品質掉很多也不會顯著；非劣檢定反過來要求資料主動證明差距落在界內。

這裡有一個常被忽略的問題：要多少樣本。以貫穿情境的數字算：

- 文件問答每天約 2,000 個 session，現行追問率 20%。追問率定義為「至少有一次同主題追問的 session 數 ÷ session 數」。
- 非劣界 2 個百分點，單尾顯著水準 2.5%，檢定力 80%，假設兩組真實的追問率相同。單尾 2.5% 的臨界值是 1.96，和雙尾 95% 信賴區間相同：雙尾 95% 是左右各留 2.5%，非劣檢定只看其中一側。
- 兩組一樣大時，每組約需 6,272 個 session。

兩組不一樣大時，要的是兩組合起來夠多：條件是 1/n_實驗 + 1/n_對照 不超過一個固定值（算法見下方折疊）。照開頭「對 10% 使用者開啟」、其餘 90% 當對照組的做法，實驗組約需 3,485 個 session，每天約 200 個，要約 18 天。想在兩週內做完，實驗組要占約 13% 的流量；直接五五分的話，約 7 天就夠。

所以 10% 適合當 canary 的起點：故障時影響小。要在兩週內證明品質持平，就得在護欄沒事之後把比例調高一點。調高時要從調整那天重新起算，或把調整前後分期計算再合併，不能把 canary 期間的資料直接併進來：兩段期間的流量與使用者組成可能不同，混在一起會讓差值偏掉。

上面的算法還假設每個 session 彼此獨立，但分組的單位是使用者，同一個使用者通常有好幾個 session，結果彼此相關。實際需要的樣本會更多；更要緊的是分析時不能直接用 session 獨立的公式算信賴區間，那樣算出的區間太窄，會讓不該過關的路由器過關。做法是先把指標彙總成每個使用者一個值再比，或用考慮使用者群聚的變異數估計（cluster-robust 標準誤或 delta method）。完整的檢定與樣本數做法見站上的[嚴謹比較 agent 前後差異篇](/posts/ai/2026-06-04-agent-change-rigorous-evaluation)。

<details>
<summary>樣本數怎麼算</summary>

兩組比例的非劣檢定，樣本數要滿足：

$$\frac{1}{n_T} + \frac{1}{n_C} \le \frac{\delta^2}{(z_{1-\alpha} + z_{1-\beta})^2 \, p(1-p)}$$

$n_T$、$n_C$ 是實驗組與對照組的 session 數，$p$ 是基準比例 0.2，$\delta$ 是非劣界 0.02，$z_{1-\alpha} = 1.96$（單尾 2.5%），$z_{1-\beta} = 0.84$（檢定力 80%）。右邊等於 $0.0004 \div (2.80^2 \times 0.16) = 1/3{,}136$。

- 兩組相等：$2/n \le 1/3{,}136$，每組 $n = 6{,}272$。
- 實驗組 10%、對照組 90%（$n_C = 9n_T$）：$n_T = 3{,}136 \times 10/9 \approx 3{,}484.4$，取整為 3,485；每天 200 個要 17.4 天，取整為 18 天。
- 兩週共 28,000 個 session、實驗組占比 $r$：要 $r(1-r) \ge 3{,}136 \div 28{,}000 = 0.112$，解得 $r \ge 12.85\%$，取整為 13%。
- 五五分：總共需 $4 \times 3{,}136 = 12{,}544$ 個 session，每天 2,000 個要 6.3 天，取整為 7 天。

</details>

### 交叉試驗：每個人當自己的對照

使用者人數不多、但每個人都會持續用一段時間時，可以讓**同一個人輪流用兩種設定**，這叫交叉試驗。Databricks 在 [Unity Gateway Smart Router 的文章](https://www.databricks.com/blog/how-we-cut-our-coding-agent-costs-50-production-unity-gateway-smart-router)（2026-12-09）寫他們對將近 800 名工程師做了兩週的隨機交叉試驗：每個人一週開路由、一週不開，所以每個人都是自己的對照組。

他們自述的結果：最長的 session 成本降到將近一半，一般互動式 session 少三分之一以上；開發者回饋與工作流程指標都沒有顯示程式碼品質或生產力有可量測的下降；工程師在不到 2% 的 session 裡選擇退出路由。文章沒有公開品質是怎麼量的，這些數字是廠商自述。

交叉試驗的道理和 order 5 的配對比較一樣：有的人天生用得多、題目難，有的人用得少；拿同一個人的兩週比，人和人之間的差異就抵銷了，同樣的人數能偵測更小的差距。它也有自己的限制：

- **順序要隨機。** 如果所有人都是第一週不開、第二週開，第二週剛好碰上專案截止或新模型發布，差異就分不清是路由還是時間造成的。Databricks 稱之為隨機交叉試驗（randomized crossover），這個詞通常指隨機決定每個人先開還是先關。
- **前一期會影響後一期。** 使用者在第一週學會怎麼對付路由器，第二週的行為就不再是「沒用過」。
- **要能認出同一個人。** 面向外部客戶、使用者來來去去的服務，常常只能做 A/B。

### 比較時固定同一批人

不管哪一種實驗，都要避免「開了路由的人」本身就和其他人不一樣。Databricks 在另一篇[新模型上線流程的文章](https://www.databricks.com/blog/how-databricks-rolls-out-frontier-models-12000-employees-day-1)（2026-09-28）記了一個例子。他們比較新模型的每個 session 成本時，發現先試用的人多半是重度使用者，於是拿同一批人和他們一週前的用量比；結果還是有偏差，因為這批人拿新模型去處理比平常更難的問題。他們最後把 session 依單回合／多回合、有沒有改檔案分層，再依分層重新加權，讓兩期的 session 組成一致（例如都按前一週各層的占比加權平均），才得到可以比的數字。

這個例子講的是新模型上線，不是路由器，但教訓一樣：讓使用者自己選擇要不要開路由，開的人就會是另一群人、問另一種問題。路由要由你隨機指派；做不到時，至少固定同一批人比前後，並依流量類型重新加權。

## 線上訊號：怎麼定義「品質沒掉」

離線評估有標準答案，線上沒有。線上只能用使用者的行為當代理訊號，訊號定義錯了，實驗做得再嚴謹也只是精確地量錯東西。

### 兩家怎麼定義

- **Cursor：看使用者下一步做什麼。** 他們的路由器資料集來自線上流量，表現訊號從使用者的下一個動作推斷：接著做下一件事是強烈的正訊號，回頭糾正 agent 是強烈的負訊號。
- **GitHub：在一個實驗裡看使用者流失。** order 6 引過 Copilot CLI 的線上路由實驗：session 中途用使用者最近的訊息重新判斷任務，和整個 session 只路由一次相比，使用者流失（原文 user churn，沒有說明量測期間）少 10.5%，成本多 7%。

文件問答沒有「下一個任務」，可以用兩個訊號：

- **追問率（主要指標）：** 使用者在同一個 session 裡、短時間內針對同一主題再問一次的比例。答案沒解決問題，使用者會換個說法再問。
- **轉人工率（護欄）：** 使用者要求轉真人客服的比例。它比追問少見、但更嚴重。

### 訊號的三個陷阱

**一、只看單輪的獎勵，會漏掉跨輪的代價。** GitHub 那個離線強、線上輸的學習式路由器，原因是獎勵忽略了配額效應。文章沒有展開細節，以下是我的解讀：使用者有用量額度時，這一輪選了貴模型，消耗的是之後幾輪的額度，可能讓使用者更早用完，或因為扣得快而少用；只按單輪結果計分的路由器看不到這筆帳。你的線上訊號要涵蓋夠長的時間範圍，至少到 session 或使用者層級。

**二、同一個數字可能有兩種意思。** 追問率下降，可能是答案變好，也可能是使用者放棄了，直接關掉視窗或去找真人。所以主要指標要配護欄：追問率下降的同時，轉人工率和 session 中途放棄的比例不能上升。

**三、訊號會晚到。** 追問可能在幾分鐘後，轉人工可能隔天才發生，使用者流失（不再回來用）要幾週才看得出來。事先定好觀察窗（例如「回答後 30 分鐘內的追問」），並等觀察窗結束才計算最近一批資料。

最後，線上訊號要先證明它和品質有關，再拿來做決定。做法是抽一批對話，由熟悉產品的人標「答案有沒有解決問題」，看追問的對話是不是真的比較常被標成沒解決。order 4 用同樣的方法量 LLM 評審和人工的一致率。

## bandit：讓路由器邊跑邊學，現況到哪

前面的流程都是「先固定一個路由器，再評估」。另一條路是讓路由器在線上自己學：每來一個請求，選一個模型，看結果好不好，更新下次的選擇。這類方法叫 bandit（多臂吃角子老虎機），名字來自賭場：每個模型是一台機器，你不知道哪台的期望報酬最高，只能邊拉邊學。

### 直覺

bandit 要同時處理兩件事：

- **只看得到選中的那一個。** 這次選了 S，就只知道 S 的結果；L 會不會更好，永遠不知道。這和 shadow 碰到的是同一個問題。
- **探索與利用的取捨。** 一直選目前看起來最好的模型，可能錯過其實更好、只是一開始運氣差的那個；一直探索，又會在明顯較差的模型上浪費流量。

Thompson sampling 是常見的解法：對每個模型的表現維持一個「可能落在哪裡」的分布，每次從每個分布各抽一個值，選抽到最好的那個。資料少的模型分布寬，偶爾會抽到很高的值而被選中，這就是探索；資料多了，分布變窄，選擇就穩定下來。

<details>
<summary>從日誌評估一個新政策：為什麼要記選擇機率</summary>

shadow 的問題可以換個方式解：如果舊政策選模型時帶有隨機性，就可以從舊日誌裡評估新政策。Li 等人的 [replay 方法](https://arxiv.org/abs/1003.5956)（WSDM 2011，2010 年預印本）是最直接的版本：假設紀錄時每個選項都是均勻隨機選的，就逐筆看日誌，新政策剛好選了和日誌相同的選項時，保留這筆並計入它的結果，選不同時就跳過。因為紀錄是隨機的，保留下來的那些和新政策真的上線時會遇到的分布相同，所以估計不偏。代價是丟掉大部分資料：K 個選項時只保留約 1/K。

紀錄不是均勻隨機時，replay 不適用，要改用反向傾向加權（inverse propensity scoring，IPS）：每筆紀錄的結果除以它當時被選中的機率再平均，被選中機率低的紀錄權重大，補償它被抽到的次數少。它有三個條件：

- **新政策可能選的，舊政策都要有機會選到**（positivity）。完全確定的規則路由器，選擇機率永遠是 1 或 0，日誌就無法評估任何會做不同選擇的新政策。所以前面的日誌表要記「選擇機率」，並在一部分流量上保留隨機選擇。
- **機率太小，估計就不穩。** 只在一小部分流量上隨機探索時，冷門模型被選中的機率很低，除以它之後權重很大，幾筆紀錄就能左右結果，估計的變異數會暴增。
- **只適用單步決策。** 這些方法假設每次決策的回饋彼此獨立；追問、轉人工、流失這類 session 層級的結果是一連串決策共同造成的，不能直接拿單步的 replay 或 IPS 評估。

</details>

### 論文：多半是模擬的回饋

LLM 路由的 bandit 論文，回饋多半是拿現成基準的答案模擬出來的：

- [PILOT](https://arxiv.org/abs/2508.21141)（EMNLP 2025 Findings）把路由當成 contextual bandit（每次依請求本身的特徵來選模型，不是每個模型只有一個固定分布），作者明寫是用 RouterBench 資料集模擬線上學習。
- [MixLLM](https://arxiv.org/abs/2502.18482)（NAACL 2025）的使用者回饋是假設出來的：回答品質超過 0.7、等待時間少於 15 秒，就當作使用者滿意。線上訓練帶來的提升，依資料切分和回饋類型不同，約在 0.4 到 1.6 個百分點之間；作者也說明，線上只看得到被選中那個模型的回饋，所以效果比離線訓練有限。
- [ParetoBandit](https://arxiv.org/abs/2604.00136)（2026 預印本）的獎勵由 LLM 評審打分，在公開基準的題目上模擬。它點出一個上線風險：在某個模型品質悄悄下降的實驗裡，沒有閉環預算控制（把實際花費持續回饋給路由器，超出預算就收緊選擇）的 bandit 基線，成本最多超出目標 6.9 倍。路由器發現原本的便宜模型變差，就把流量移到貴模型，沒有人踩煞車。作者把「在真實流量上驗證」列為下一步。

### 上線案例：學的是延遲與失敗

我找到的公開上線案例是 Ramp，它學的也不是答案品質。[Ramp](https://builders.ramp.com/post/thompson-sampling-model-routing)（2026-07-20）在自家 LLM gateway 上，對呼叫端給的候選清單（同一批模型在 flex、standard、priority 等不同服務等級）做動態排序：

- 失敗率用指數加權移動平均估計，而且只算供應商端的失敗，呼叫端送錯格式不算在模型頭上。
- 延遲分布用 Thompson sampling 學。
- 算出「失敗，或沒失敗但超過期限」的機率，再和該模型的相對成本合成一個分數，排序後依序嘗試，失敗就換下一個。文章沒有寫兩者怎麼合成。

他們在一個期限 6 秒的重排序用途上上線，自述在較大範圍的流量實驗中成本降 26.3%，錯誤率差 −0.09 個百分點（負值代表新策略的錯誤率較低；文章沒有給基準錯誤率，看不出相對幅度）。

這個選擇有道理：延遲與失敗的回饋是立即的、客觀的，每個請求都有，不需要猜使用者滿不滿意。品質的回饋則是延遲的、有雜訊的、只有一部分請求有。在線上訊號還沒驗證過之前，讓 bandit 依品質訊號自動調整流量，等於讓它最佳化一個你還不確定意義的數字。比較穩的順序是：先用前面的流程上線一個固定的路由器，同時記好選擇機率；等線上訊號證明和品質有關，再考慮讓 bandit 接手，而且一定要加預算上限。

## 一份上線計畫

把前面的步驟排成一條流程，每一步都寫好要看什麼、什麼情況停下來。離線 holdout 指 order 5 從真實流量抽樣、凍結起來的那份評估集，在那裡比了固定 S、固定 L、同成本 S/L 隨機與路由器四組。決策日誌是五步共用的前置條件，沒有畫成一步。

```diagram
title: 路由器從離線到全量分五步，每一步都事先寫好停下來的條件
desc: 離線 holdout、shadow 一週、canary 10% 使用者、A/B 到樣本數、全量加持續監控，依序往下。每一步標出主要看的指標與停止條件，任何一步不過就停下、退回現行版本並查日誌。只有 A/B 或交叉試驗這一步能從真實使用者的行為回答品質有沒有變差；決策日誌是五步共用的前置條件。
caption: 示意，指標與數字是本文貫穿情境的設定：文件問答每天約 2,000 個 session，追問率非劣界 2 個百分點；實驗組占 10% 時約需 3,485 個 session（約 18 天），占 13% 時兩週可完成。shadow 只記錄新路由器會選誰，不呼叫被選的模型；canary 只看護欄指標。
step: 離線 holdout：四組比較與非劣界
step: shadow 一週：只看決策分布與預估成本
step: canary：10% 使用者，盯護欄
step: A/B 或交叉試驗：追問率與轉人工率的非劣比較
step: 全量後持續監控各模型占比與 fallback 率
step: 任何一步不過，就停下來退回現行版本
---
<svg viewBox="0 0 440 512">
  <path class="dg-line" d="M138 88V112" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M138 188V212" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M138 288V312" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M138 388V412" marker-end="url(#arrow)" data-step="5"/>
  <path class="dg-line dg-line--warn" d="M260 52H320" marker-end="url(#arrow-warn)" data-step="6"/>
  <path class="dg-line dg-line--warn" d="M260 152H320" marker-end="url(#arrow-warn)" data-step="6"/>
  <path class="dg-line dg-line--warn" d="M260 252H320" marker-end="url(#arrow-warn)" data-step="6"/>
  <path class="dg-line dg-line--warn" d="M260 352H320" marker-end="url(#arrow-warn)" data-step="6"/>
  <path class="dg-line dg-line--warn" d="M260 452H320" marker-end="url(#arrow-warn)" data-step="6"/>

  <g data-step="1">
    <rect class="dg-box" x="16" y="16" width="244" height="72" rx="6"/>
    <text class="dg-label" x="138" y="34" text-anchor="middle" dominant-baseline="central">離線 holdout</text>
    <text class="dg-sub" x="138" y="56" text-anchor="middle" dominant-baseline="central">看：同成本隨機、非劣界</text>
    <text class="dg-sub" x="138" y="74" text-anchor="middle" dominant-baseline="central">停：區間越過非劣界</text>
  </g>
  <g data-step="2">
    <rect class="dg-box" x="16" y="116" width="244" height="72" rx="6"/>
    <text class="dg-label" x="138" y="134" text-anchor="middle" dominant-baseline="central">shadow 一週</text>
    <text class="dg-sub" x="138" y="156" text-anchor="middle" dominant-baseline="central">看：決策分布、預估成本</text>
    <text class="dg-sub" x="138" y="174" text-anchor="middle" dominant-baseline="central">停：分布偏離評估集</text>
  </g>
  <g data-step="3">
    <rect class="dg-box" x="16" y="216" width="244" height="72" rx="6"/>
    <text class="dg-label" x="138" y="234" text-anchor="middle" dominant-baseline="central">canary 10% 使用者</text>
    <text class="dg-sub" x="138" y="256" text-anchor="middle" dominant-baseline="central">看：錯誤率、延遲、成本</text>
    <text class="dg-sub" x="138" y="274" text-anchor="middle" dominant-baseline="central">停：超過告警門檻</text>
  </g>
  <g data-step="4">
    <rect class="dg-box dg-box--accent" x="16" y="316" width="244" height="72" rx="6"/>
    <text class="dg-label" x="138" y="334" text-anchor="middle" dominant-baseline="central">A/B 或交叉試驗</text>
    <text class="dg-sub" x="138" y="356" text-anchor="middle" dominant-baseline="central">看：追問率、轉人工率</text>
    <text class="dg-sub" x="138" y="374" text-anchor="middle" dominant-baseline="central">停：區間越過非劣界</text>
  </g>
  <g data-step="5">
    <rect class="dg-box" x="16" y="416" width="244" height="72" rx="6"/>
    <text class="dg-label" x="138" y="434" text-anchor="middle" dominant-baseline="central">全量＋持續監控</text>
    <text class="dg-sub" x="138" y="456" text-anchor="middle" dominant-baseline="central">看：各模型占比、fallback</text>
    <text class="dg-sub" x="138" y="474" text-anchor="middle" dominant-baseline="central">停：占比或護欄異常</text>
  </g>
  <g data-step="6">
    <rect class="dg-box dg-box--warn" x="324" y="32" width="100" height="440" rx="6"/>
    <text class="dg-label" x="374" y="232" text-anchor="middle" dominant-baseline="central">停下</text>
    <text class="dg-sub" x="374" y="256" text-anchor="middle" dominant-baseline="central">退回現行版</text>
    <text class="dg-sub" x="374" y="274" text-anchor="middle" dominant-baseline="central">查決策日誌</text>
  </g>

  <text class="dg-edge dg-text--warn" x="290" y="40" text-anchor="middle" dominant-baseline="central" data-step="6">不過</text>
  <text class="dg-edge dg-text--warn" x="290" y="140" text-anchor="middle" dominant-baseline="central" data-step="6">不過</text>
  <text class="dg-edge dg-text--warn" x="290" y="240" text-anchor="middle" dominant-baseline="central" data-step="6">不過</text>
  <text class="dg-edge dg-text--warn" x="290" y="340" text-anchor="middle" dominant-baseline="central" data-step="6">不過</text>
  <text class="dg-edge dg-text--warn" x="290" y="440" text-anchor="middle" dominant-baseline="central" data-step="6">異常</text>
</svg>
```

套到貫穿情境，計畫可以寫成這樣：

| 階段 | 時間與範圍 | 主要看 | 停下的條件 |
|---|---|---|---|
| 離線 holdout | 已完成（order 5） | 四組比較（固定 S、固定 L、同成本 S/L 隨機、路由器） | 和固定 L 差值的區間下端低於 −2 個百分點 |
| shadow | 一週、全部流量只記決策 | 送 S 的比例（依類別）、預估成本區間、路由器延遲 | 送 S 的比例和離線評估差超過事先定的幅度；路由器報錯或拖慢回應 |
| canary | 10% 使用者、前三天 | 系統護欄：錯誤率、p95 延遲、fallback 率、每 session 成本；行為護欄：轉人工率 | 系統護欄超過告警門檻；轉人工率明顯暴增 |
| A/B | 護欄沒事後調到 13%，從那天重新起算，跑滿 14 天 | 追問率（主要）、轉人工率與對話中途放棄率（護欄） | 追問率差值（實驗組 − 對照組）的區間上端高於 +2 個百分點；護欄顯著變差 |
| 全量 | 持續 | 各模型服務占比、fallback 率、每 session 成本、追問率趨勢 | 占比或 fallback 率突然偏離；追問率持續上升 |

兩件事要在第一天就做好：日誌欄位要齊（後面每一步都靠它），回滾要是一個開關（把流量切回現行版本不需要重新部署）。全量之後監控的「各模型占比」與「fallback 率」，order 8 會說明為什麼它們比錯誤率更早反映問題。

## 自我檢查

問題：只記決策的 shadow 跑了一週後，日誌顯示新路由器「會把 60% 的文件問答請求送 S」。能不能據此估計上線後的品質？

答案：不能。只記決策的 shadow 只觀察到決策分布，沒有 S 在那 60% 題目上的實際答案，因為 shadow 期間那些請求都是現行路徑在回答。60% 這個數字可以拿來估成本（輸入費準確、輸出費是區間），也可以拿來檢查流量有沒有偏離評估集，但品質要從下面兩條路之一得到：

- **付費雙跑抽樣**：從 shadow 請求裡抽一部分，真的呼叫 S，答案不給使用者，拿去和現行答案比。要注意隱私（問題多送給一個模型處理）與副作用（會寫入、發信的工具呼叫不能重跑）。
- **小流量實驗**：讓一部分使用者真的用上新路由器，拿追問率、轉人工率和對照組做非劣比較。

判準：有沒有觀察到被選中模型的實際輸出。

## 下一步：從推量驗證到全量後的靜默失效

這一篇的流程在推量前與推量中確認品質：每擴大一次流量，都先證明沒有掉出界。全量之後，問題換了形式：路由器本身沒改，供應商、流量和使用者卻在變，有些失效不會出現在錯誤率上。決策日誌裡的 fallback 欄位就是第一個徵兆：fallback 率開始上升，代表選中的模型越來越常沒有回答，請求被交給另一個模型；成本可能下降、錯誤率不變，品質卻在變。[order 8](/posts/ai/2026-12-21-llm-auto-model-silent-failures) 接著處理這類失效：fallback 降質、重試放大，以及路由器被刻意操弄。

## 參考資料

- [Cursor — How Cursor Router chooses the right model for the task](https://cursor.com/blog/how-cursor-router-works)（2026-08-06；廠商自述；Building a dataset、Evaluating performance in production）
- [GitHub Blog — Copilot Fusion: #1 among coding agents, at one-third the cost](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)（2026-12-07；廠商自述，含線上實驗；What we learned building Copilot Fusion）
- [TechCrunch — Sam Altman addresses 'bumpy' GPT-5 rollout](https://techcrunch.com/2025/08/08/sam-altman-addresses-bumpy-gpt-5-rollout-bringing-4o-back-and-the-chart-crime/)（2025-08-08）
- [OpenRouter — Auto Router](https://openrouter.ai/docs/guides/routing/routers/auto-router)、[Jev Router: Seeing what the router did](https://openrouter.ai/docs/guides/routing/routers/jev-router)
- [AWS — Amazon Bedrock AgentCore: Model routing and fallback](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html)（Observability and billing）
- [Netflix Technology Blog — State of Routing in Model Serving](https://netflixtechblog.com/state-of-routing-in-model-serving-16e22fe18741)（2026-05-01；Key Capabilities of Switchboard）
- [Databricks — How we cut our coding agent costs by 50% in production with Unity Gateway Smart Router](https://www.databricks.com/blog/how-we-cut-our-coding-agent-costs-50-production-unity-gateway-smart-router)（2026-12-09；廠商自述）
- [Databricks — How Databricks rolls out frontier models to 12,000 employees on Day 1](https://www.databricks.com/blog/how-databricks-rolls-out-frontier-models-12000-employees-day-1)（2026-09-28；廠商自述；Cost tracking）
- [Li et al. — Unbiased Offline Evaluation of Contextual-bandit-based News Article Recommendation Algorithms](https://arxiv.org/abs/1003.5956)（WSDM 2011；§3 replay 方法）
- [Panda et al. — Adaptive LLM Routing under Budget Constraints（PILOT）](https://arxiv.org/abs/2508.21141)（EMNLP 2025 Findings）
- [Wang et al. — MixLLM: Dynamic Routing in Mixed Large Language Models](https://arxiv.org/abs/2502.18482)（NAACL 2025；§4.3 Table 1）
- [Taberner-Miller — ParetoBandit: Budget-Paced Adaptive Routing for Non-Stationary LLM Serving](https://arxiv.org/abs/2604.00136)（2026-03-31；預印本）
- [Ramp Builders — Online Learning for Cost-Efficient LLM Routing](https://builders.ramp.com/post/thompson-sampling-model-routing)（2026-07-20；廠商自述）
- 站內：[調整 agent 之後，怎麼嚴謹比較前後差異](/posts/ai/2026-06-04-agent-change-rigorous-evaluation)、[Cloudflare AI Gateway](/posts/ai/2026-08-30-cloudflare-ai-gateway-model-control)、[Arize Phoenix](/posts/ai/2026-08-22-arize-phoenix-observability-evaluation)、[LangSmith](/posts/ai/2026-08-22-langsmith-observability-evaluation)、[Braintrust](/posts/ai/2026-08-22-braintrust-llm-evaluation)、本系列 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview)、[order 1](/posts/ai/2026-12-14-llm-auto-model-products)、[order 5](/posts/ai/2026-12-18-llm-auto-model-router-evaluation)、[order 6](/posts/ai/2026-12-19-llm-auto-model-multi-turn-switching)
