# papers-a：RouteLLM／FrugalGPT／AutoMix／Hybrid LLM 精讀

讀取日期：2026-12-11。抓取方式：`curl -A 'Mozilla/5.0'` 取 arXiv abs＋HTML 與 LMSYS 部落格，本地 Python HTML→文字後分段讀；repo 用 `gh api`。Groundlane 本 session 未授權，視為不可用。Exa 只用在「反證與近年」的搜尋。

---

## 1. RouteLLM: Learning to Route LLMs with Preference Data（arXiv:2406.18665）

- URL：https://arxiv.org/html/2406.18665（實際取得的是 v4）；版本比對另讀 https://arxiv.org/html/2406.18665v1
- 類型：paper。版本：v1 2024-06-26、v2 2024-07-01、v3 2024-07-21、v4 2025-02-23。作者：Ong, Almahairi, Wu, Chiang, Wu, Gonzalez, Kadous, Stoica（UC Berkeley／Anyscale／Canva）
- 讀取程度：✅ read
- 讀取紀錄：v4 HTML 轉成文字共 56,127 字元，依序讀完 0–22,436（摘要到 §4.2 MF）、22,436–42,400（§4.2 BERT 到 §6 結論與限制、參考文獻開頭），再讀 49,364 到結尾（附錄 A–F）。中間 42,400–49,364 只有參考文獻條目，略過。v1 HTML 轉成文字 52,025 字元，用關鍵字抽出摘要、各表標題、§4.3、Table 6、Table 7 和限制段，用來比對版本差異（這部分算 🟡）。

### 抽取

**問題定義（§3.1）**
- 二選一路由：在強模型類 M_strong 和弱模型類 M_weak 之間選一個。"we focus on routing between two classes of models: (1) strong models … (2) weak models"
- 勝率模型 P_θ(win_s|q) 用偏好資料的最大概似估計訓練（Eq.1）。偏好標籤 L={win_s, tie, win_w}。
- 門檻 α∈[0,1]：P(win_s|q) < α 時送弱模型，否則送強模型（Eq.2）。α 越高越省錢："a higher value of α enforces stricter cost constraints by favoring weak models more often"
- 作者把二元路由當作延伸到 N 路的基礎："solving the binary routing challenge provides a foundation for extending to a more complex N-way routing scenario"

**評估指標（§3.2）**
- c(M)：呼叫強模型的比例（Eq.4），拿來代表成本。
- PGR =（router 分數 − 弱模型分數）/（強模型分數 − 弱模型分數）（Eq.6）。
- APGR：PGR 對呼叫比例 c 的積分，實作上把 c 切成 10 段取平均（Eq.7–8）。"APGR corresponds to the area between the router's performance curve and the weak model's performance curve"
- CPT(x%)：PGR 達到 x% 所需的最少強模型呼叫比例。圖 1 的例子是 CPT(50%)≈37%。

**訓練資料（§4.1、§5）**
- Chatbot Arena 80K 場對戰，留 5K 當驗證集；剔除少於 16 字元的 prompt 後剩 65K 筆比較，涵蓋 64 個模型。對話橫跨 100 多種語言，英文佔 81%、中文 3.1%、俄文 2.2%。
- 標籤稀疏："the percentage of comparison labels between any two models is less than 0.1%"。所以依 Arena 分數把模型分成 10 個 tier，前兩個 tier（Tier 0–1）算強，第三個 tier（Tier 2，含 mixtral-8x7b-instruct）算弱（附錄 A）。
- 只保留勝負，不用模型回覆本身："we exclude model responses and retain only the winner identities in training"
- 資料增強之一 D_gold：MMLU validation split，約 1,500 題，拿答案和標準答案比對產生勝負標籤，佔總訓練資料不到 2%。
- 資料增強之二 D_judge：從 Nectar 資料集挑有 GPT-4 回覆的 query，補產 Mixtral-8x7B 的回覆，再用 GPT-4 當評審。"approximately 120K samples costing around $700 USD in total"

**四種 router（§4.2）**
- SW ranking：用 embedding 相似度替訓練樣本加權（γ=10），再解 Bradley-Terry 係數。"no training is required—solving is performed at inference time"
- Matrix factorization：δ(M,q)=w2ᵀ(v_m ⊙ (W1ᵀv_q + b))，勝率 = σ(δ(強)−δ(弱))。用 8GB GPU 訓練約 10 個 epoch。
- BERT classifier：BERT_BASE 取 CLS 向量接 logistic head，全參數微調，2×L4、約 2000 步。
- Causal LLM classifier：Llama 3 8B，把勝負標籤加成新 token，用 next-token 預測勝率，8×A100、約 2000 步。
- MF 和 SW 都用 OpenAI `text-embedding-3-small` 做 embedding。評估時強模型是 gpt-4-1106-preview，弱模型是 Mixtral 8x7B，baseline 是 random router。

**結果（§5.1；v4 與 v1 數字相同）**
- MT Bench（Table 1）：只用 D_arena 時，MF 的 APGR 0.580（比 random 高 16%）、SW 0.610；BERT 0.391，比 random 還差（−21.8%）。加上 D_judge 後，MF 的 CPT(50%) 13.40%、CPT(80%) 31.31%、APGR 0.802（+60.4%），是最好的組合。表註："the MT Bench score at CPT(50%), 8.8, is 95% that of GPT-4's score (9.3)… reducing costs by up to 75% as compared to the random router"
- MMLU 5-shot（Table 2）：只用 Arena 時各 router 都和 random 差不多（APGR 0.473–0.524）。加上 D_gold 後 APGR 0.572–0.603，CPT(50%) 約 35%。表註："the MMLU score at CPT(50%), 75, is 92% that of GPT-4's score (81)"
- GSM8K 8-shot（Table 3）：只用 Arena 時四種 router 全都比 random 差（−4.3% 到 −11.8%）。加上 D_judge 後 Causal LLM 最好，APGR 0.622、CPT(50%) 33.64%。表註："GSM8K score at CPT(50%), 75, is 87% that of GPT-4's score (86)"
- 成本換算（§5.4，Table 6）：GPT-4 以 $24.7／M tokens、Mixtral 以 $0.24／M tokens 估算（附錄 D）。節省倍數的算法是「random 所需 GPT-4 呼叫數 ÷ 最佳 router 所需 GPT-4 呼叫數」：MT Bench 3.66×（95% GPT-4 品質）、MMLU 1.41×（92%）、GSM8K 1.49×（87%）；在 CPT(80%) 下分別是 2.49×、1.14×、1.27×。原文："we calculate the inverse of the ratio of GPT-4 calls made by our top-performing router relative to the random baseline"。也就是說，論文的倍數**相對的是 random router**，不是相對「全部丟 GPT-4」。
- 摘要與引言："reduce costs by over 2 times without sacrificing response quality"。v1 的寫法是 "by over 2 times **in certain cases**"，v4 拿掉了 "in certain cases"。
- 路由開銷（Table 7，v4）：SW ranking 每百萬請求 $39.26、2.9 req/s（CPU VM）；MF $3.32、155 req/s；BERT $3.19、70 req/s；Causal LLM $5.23、42 req/s（L4 GPU）。最貴的 SW 加上去的成本 "no more than 0.4% as compared to GPT-4 generation"。v1 的 MF 是 $1.42、SW 是 $37.36，v4 改了。
- 和商用 router 比（附錄 E）：對手是 Unify AI 和 Martian，強模型 gpt-4-turbo-2024-04-09，弱模型是 Mixtral 或 llama-2-70b-chat。MF 和 Causal LLM "achieving the same performance with up to 40% fewer calls routed to GPT-4"

**換模型對（§5.2，Table 4，v4）**
- 不重新訓練，直接換成 Claude 3 Opus／Claude 3 Sonnet，以及 Llama 3.1 70B／Llama 3.1 8B（都不在訓練資料裡）。
- Claude 這組：SW 的 APGR 0.772（+56.6%）、MF 0.762（+54.6%）。Llama 3.1 這組：SW 0.767（+49.8%）、MF 0.738（+44.1%）。原文："our best routers requiring approximately half the GPT-4 calls of the random router to achieve CPT(80%)"
- **版本差異**：v1 的 §4.3 Table 5 用的是 **Claude 3 Opus／Llama 3 8B**，最好的 MF APGR 0.703（+42.2%），而且只用 Arena 訓練的 BERT 是 −3.9%。v1 的說法是 "requiring up to 30% less GPT-4 calls than random to achieve CPT(80%)"。LMSYS 部落格引的是 v1 這組模型。
- §5.3 Table 5：benchmark 和訓練資料的相似度越高，router 表現越好。MT Bench 對 Arena 是 0.6078，MMLU 是 0.4823，GSM8K 是 0.4926。

### 作者自列的限制（§6）
- "real-world applications may have distributions that differ substantially from these benchmarks"，作者建議蒐集少量 in-domain 資料做增強。
- 只處理兩個模型，延伸到多模型列為未來工作。
- "performance between different routers trained on the same dataset can vary widely on the same benchmark without a clear explanation"
- v4 新增一句：選哪個 router 要綜合考量延遲、成本和查詢類型。
- 從表格可推（標為推論）：只用 Arena 訓練時，MMLU／GSM8K 接近或低於 random，「開箱即用」的效果高度依賴查詢分布和訓練資料相近。

### 與摘要或素材說法不一致之處
- 摘要說 "reduce costs by over 2 times without sacrificing response quality"，但 Table 6 只有 MT Bench 超過 2×（3.66×、2.49×）。MMLU 1.41× 和 GSM8K 1.49× 都不到 2 倍，而且這些倍數對應的品質是 92%／87%，不是無損。v1 的 "in certain cases" 比較精確。
- 倍數的基準是 random router，不是「全部用 GPT-4」。部落格的 85%／45%／35% 用的是另一個基準（全 GPT-4），兩邊不能直接對換。
- 「泛化到其他模型」在 v1 與 v4 用的模型對不同（Llama 3 8B 換成 Llama 3.1 70B/8B，Claude 3 Opus 改搭 Claude 3 Sonnet），引用時要註明版本。

---

## 2. LMSYS 部落格：RouteLLM: An Open-Source Framework for Cost-Effective LLM Routing

- URL：https://lmsys.org/blog/2024-07-01-routellm
- 類型：official blog（作者團隊自述）。發布日期 2024-07-01
- 讀取程度：✅ read
- 讀取紀錄：HTML 轉成文字共 9,747 字元，一次全讀。圖片內容讀不到，只有圖說。

### 抽取
- 核心主張："cost reductions of over 85% on MT Bench, 45% on MMLU, and 35% on GSM8K as compared to using only GPT-4, while still achieving 95% of GPT-4's performance"
- 對照條件：強模型 "GPT-4 Turbo"，弱模型 Mixtral 8x7B，baseline random router。成本只算 GPT-4 呼叫次數："the cost of a Mixtral call is negligible"
- MT Bench：只用 Arena 訓練時，"matrix factorization is able to achieve 95% of GPT-4 performance using 26% GPT-4 calls, which is approximately 48% cheaper as compared to the random baseline"。加上 LLM judge 增強後，"further halved at 14% of total calls, 75% cheaper than the random baseline"。14% 的 GPT-4 呼叫，換算就是比全 GPT-4 省 86%，即「>85%」的來源。
- MMLU：加上 golden-label 增強後，"best-performing causal LLM router now requiring only 54% GPT-4 calls to achieve 95% of GPT-4 performance, 14% cheaper than the random baseline"。54% 呼叫等於省約 46%，即「45%」的來源。
- GSM8K 35%：部落格只在摘要段出現，正文和圖都沒有 GSM8K 的細節。
- 商用比較："achieving the same performance as these commercial routers while being over 40% cheaper"
- 泛化：部落格寫的是 **Claude 3 Opus 和 Llama 3 8B**，對應論文 v1。

### 限制
部落格沒有列限制。只提到 MMLU 在只用 Arena 訓練時 "near-random level"。

### 與論文的不一致
- 部落格的「95% of GPT-4 performance」對三個 benchmark 都是 95%。論文 Table 6 是用 CPT(50%) 換算，對應的品質是 95%／92%／87%。MMLU 和 GSM8K 在論文主表裡沒有「95% 品質」這個點；部落格的 54% 呼叫數也不是 Table 2 的 CPT(50%)＝35.49%，而是另一個操作點，推測是從圖上讀的。
- 部落格的節省是相對「全 GPT-4」（85%／45%／35%），論文是相對 random（3.66×／1.41×／1.49×）或用 "over 2 times"。兩組數字都對，但基準不同，不能混用。
- 部落格寫 "GPT-4 Turbo"，論文主實驗是 gpt-4-1106-preview，兩者是同一代（1106-preview 就是 GPT-4 Turbo preview），沒有矛盾。

---

## 3. RouteLLM repo（github.com/lm-sys/RouteLLM）

- URL：https://github.com/lm-sys/RouteLLM
- 類型：repo。讀取程度：✅ read（README 全文 14,103 bytes，另有 `gh api` 取得的 metadata）
- 讀取紀錄：`gh api repos/lm-sys/RouteLLM`、`commits?per_page=5`、`search/issues`，加上 README 原文。PyPI JSON 取自 https://pypi.org/pypi/routellm/json

### 抽取（2026-12-11 查詢）
- license：**Apache-2.0**（`gh api` 的 `.license.spdx_id`）
- pushed_at：**2024-08-10T19:10:15Z**。最近一個 commit 是 `0b64fda`（2024-08-10），"create /health endpoint for health checks"；前一個是 `36dda0b`（同日），"pin dep numpy<2"
- created_at 2024-06-03。stars 5,762、forks 465。open_issues_count 43，其中 issue 29 個、PR 14 個（search API）。沒有封存（archived:false）。
- PyPI `routellm`：版本 0.0.1（2024-06-30）、0.1.0（2024-07-01）、0.2.0（2024-07-08），之後沒有新版。
- README 宣稱："reduce costs by up to 85% while maintaining 95% GPT-4 performance on widely-used benchmarks like MT Bench"，以及 "**>40% cheaper**" than commercial offerings。
- 安裝：`pip install "routellm[serve,eval]"`
- Router 清單："Out of the box, RouteLLM supports 4 routers trained on the `gpt-4-1106-preview` and `mixtral-8x7b-instruct-v0.1` model pair"，但下面列了 5 個：`mf`（recommended）、`sw_ranking`、`bert`、`causal_llm`、`random`。
- 推薦：作者 "For most use-cases, **we recommend the `mf` router** as we have evaluated it to be very strong and lightweight"
- 用法：在 model 欄位寫 `router-[ROUTER NAME]-[THRESHOLD]`，例如 `model="router-mf-0.11593"`
- 校準門檻：`python -m routellm.calibrate_threshold --task calibrate --routers mf --strong-model-pct 0.5 --config config.example.yaml`，輸出 `threshold = 0.11593`。Quickstart 那段的指令沒有 `--task calibrate`。預設用 Chatbot Arena 的 `lmsys-arena-human-preference-55k` 來校準，並提醒實際比例會隨真實查詢分布變動："we recommend calibrating on a dataset that closely resembles the types of queries you receive"
- 依賴：不論路由哪一對模型，`mf` 和 `sw_ranking` 都仍需要 `OPENAI_API_KEY` 來產生 embedding。模型呼叫走 LiteLLM，也支援任何 OpenAI 相容端點。

### 限制
- README 本身沒有列限制。依 metadata 推論：2024-08 之後沒有推送，PyPI 停在 0.2.0，內建 router 訓練於 2024 年初的模型對。

### 不一致
- README 寫 "4 routers" 卻列了 5 項（含 `random` baseline）。
- 門檻校準段落內部自相矛盾：指令輸出 0.11593，接著卻寫 "the threshold should be set to 0.1881"，又寫成 `router-mf-0.1159`。0.1881 應是改版遺留的筆誤。
- README 的「up to 85%」和部落格一致，基準是全 GPT-4、只限 MT Bench。

---

## 4. FrugalGPT（arXiv:2305.05176）

- URL：https://arxiv.org/html/2305.05176（v1，2023-05-09；arXiv 上只有 v1）。作者 Lingjiao Chen, Matei Zaharia, James Zou（Stanford）
- 類型：paper。讀取程度：✅ read
- 讀取紀錄：HTML 轉成文字共 42,762 字元，從正文開頭讀到 §5 結束、參考文獻開頭（約 0–33,000），參考文獻條目略過。

### 抽取
- 三種策略（§3）："1) prompt adaptation, 2) LLM approximation, and 3) LLM cascade"
  - Prompt adaptation：prompt selection（減少 in-context 範例）、query concatenation（多筆查詢共用 prompt）
  - LLM approximation：completion cache、model fine-tuning（用貴模型的輸出微調便宜模型）
  - LLM cascade：依序呼叫多個 API，回答「可靠」就停下。
- Cascade 的組成："(i) a generation scoring function and (ii) an LLM router"。打分函數 g(q,a)∈[0,1]，"obtained by training a simple regression model that learns whether a generation is correct from the query and a generated answer"。第 i 個模型的分數超過門檻 τ_i 就回傳。挑選清單 L 和門檻 τ 是一個混合整數最佳化問題，在預算約束下最大化期望 reward；作者寫了專用的最佳化器，會剪掉答案歧異小的組合並做內插近似。
- 實驗設定（§4）：12 個 API、5 家供應商（OpenAI、AI21、CoHere、Textsynth、ForeFrontAI），價格取自 2023 年 3 月。資料集 HEADLINES（金融，10,000 筆）、OVERRULING（法律，2,400 筆）、COQA（閱讀理解，7,982 筆）。cascade 長度固定為 3。打分器是 DistilBERT。
- 案例（Fig.3，HEADLINES）：預算 $6.5，是 GPT-4 成本的五分之一。學到的 cascade 是 GPT-J → J1-L → GPT-4，門檻 0.96 和 0.37。"cost is reduced by 80%, while the accuracy is even 1.5% higher"
- **Table 3「達到最佳單一模型準確率所需成本」**：HEADLINES 對 GPT-4 是 33.1 → 0.6，**省 98.3%**；OVERRULING 對 GPT-4 是 9.7 → 2.6，省 73.3%；COQA 的最佳單一模型是 GPT-3，72.5 → 29.6，省 59.2%。
- 摘要："match the performance of the best individual LLM (e.g. GPT-4) with up to 98% cost reduction or improve the accuracy over GPT-4 by 4% with the same cost"
- LLM 多樣性（MPI，Fig.4）：在 HEADLINES 約 6% 的資料上 GPT-4 答錯、便宜模型答對；在 COQA 有 13% 的資料 GPT-4 錯但 GPT-3 對。

### 作者自列的限制（§5）
- "To train the LLM cascade strategy in FrugalGPT, we need some labeled examples… the training examples should be from the same or similar distribution as the test examples"
- 學習 cascade 本身要成本，作者視為一次性的前期成本。
- 沒有考慮延遲、公平、隱私、環境影響。
- 文中自承 cascade 失敗的案例：所有模型給出同一個答案，但 FrugalGPT 不確定前面的模型是否正確，結果整條鏈都呼叫了。"Identifying how to avoid such cases remains an open problem"

### 不一致
- 98% 只出現在 **HEADLINES 一個資料集**（98.3%），對照組是 GPT-4。其他資料集只省 73%／59%。
- 正文寫 "Table 3 … range from 50% to 98%"，但表內最低是 59.2%。
- 摘要說 "improve the accuracy over GPT-4 by 4%"，Fig.5 圖說說 "up to 5%"。
- 素材說的「最高 98%」本身正確，但要加註：單一資料集、分類型任務（金價漲跌）、2023 年 3 月的價格。

---

## 5. AutoMix: Automatically Mixing Language Models（arXiv:2310.12963，NeurIPS 2024）

- URL：https://arxiv.org/html/2310.12963（實際取得 v5，2025-01-19）。v1 是 2023-10-19。arXiv comment："38th Conference on Neural Information Processing Systems (NeurIPS 2024)… This version adds results on additional models and datasets"
- 類型：paper。讀取程度：✅ read
- 讀取紀錄：HTML 轉成文字共 90,674 字元。正文（第 45–321 行，去空行後 40,737 字元）全讀；附錄從 54,701 起讀了 A、A.3、B、C 開頭、D.1–D.3、E 開頭。C.2 各小節和 E.1 後半是 few-shot prompt 範例與圖說，只略讀。

### 抽取
- 三步流程："solution generation – using a small LM … self-verification – using the same LM_i to assess … selective routing – picking a larger LM"
- Few-shot self-verification（§4.1）：把驗證寫成 entailment 問題，判斷答案是否被 context 支持。用同一個 4-shot prompt、不訓練。高溫抽樣 k 次取比例，附錄 B 寫 "we generate eight samples per question (temperature = 1)"
- Router（§4.2）有兩種：Thresholding（v ≥ t 就接受小模型的答案），以及 POMDP meta-verifier。POMDP 的狀態 =〈目前用的模型 i，各模型在這題的表現〉，觀測值是驗證機率，reward 是 R = P − λ·C。用 KDE 估觀測機率 P(o|s)，用 AdaOps solver 求解。附錄 A.3.1 說明：因為 horizon 有限、觀測值只有 9 種，可以離線算出策略，"POMDP is reduced to a simple lookup table at inference"
- POMDP 能辨識三種題目：小模型可解、只有大模型可解、哪個模型都解不了。第三種直接回傳小模型答案，不浪費錢升級。
- 新指標 ibc（Incremental Benefit per Cost）=（P_M − P_SLM）/（C_M − C_SLM）。Δibc 是相對「SLM 和 LLM 連線斜率」的提升百分比。
- 設定（§5.2）：小模型是 gpt-3.5、llama2-13b、mistral-7b-instruct-v0.2，大模型是 gpt-4。相對成本是小模型 1，大模型分別 60／100／200。驗證成本 C_ver = C_SLM。資料集是 qasper、quality、coqa、mutual、diplomat（context-grounded 推理和對話），每個從 validation 抽 1,000 筆。
- 主結果 Table 1（Δibc）：AutoMix+POMDP 在 mistral-7b 下 diplomat 156.8、mutual 46.7、coqa 12.4、qasper 69.3、quality 51.6。FrugalGPT 在 mistral-7b／coqa 是 −16.7，在 llama2-13b 下有 3 個是負值。原文："AutoMix-POMDP is the only method that yields positive gains across all configurations"。diplomat 跨三個模型平均提升 122%。
- 比較時給 baseline 的條件：FrugalGPT 和 HybridLLM 的 router 成本都算 0。
- 低資料情境（Fig.5）："with just 50 training examples, AutoMix maintains 15% Δibc and beats the baselines by more than absolute 20%"。但附錄 A 承認："as training data increases, FrugalGPT narrows the performance gap"
- OOD（附錄 D.3 Table 5，在一個資料集訓練、其他四個測試）：平均 Δibc，AutoMix 在 Mistral-7b／Llama-13b／GPT-3.5 下分別 28.3／31.5／70.9，Frugal 12.5／0.0／14.3，Hybrid 2.4／−2.8／7.6。
- 三模型版（§5.5）：llama2-13b → llama2-70b → gpt-4，表現優於 FrugalGPT、Chained 和 Union 兩種 AutoMix 組合。
- 延遲：POMDP 每題 <1ms。
- 摘要："reducing computational cost by over 50% for comparable performance"；引言："reducing cost by over two times while achieving the same performance"

### 作者自列的限制
- "AutoMix is designed with a dialogue-related or context-grounded reasoning setup in mind for effective self-verification, which does not include tasks like factual question-answering and commonsense reasoning"
- 適用性可能隨模型和資料集而異。
- 如果開源模型變強、推論變便宜，可能直接全部用強模型就好。
- 推論（文中有數據支持）：自驗證要先跑小模型生成再驗證，屬於多次呼叫架構。成本模型假設「抽樣 8 次的成本約等於 1 次」，前提是 context 很長、輸出很短。

### 不一致
- 摘要說「>50%」，引言說「over two times」，兩者大致等價（成本減半就是省 2 倍），沒有矛盾。
- 成本比的敘述前後不一：§5.4 說 "as low as 1:10" 就開始有效，附錄 B 說 "1:25"，附錄 D.2 說 "20:1" 時仍勝。
- 附錄 B 寫 "cost ratio of 1:100 between GPT-4 and gpt-4"，是筆誤，應是 llama2-13b:gpt-4。Fig.6 圖說 "llama2-13b, GPT-4 and gpt-4" 也是筆誤，正文是 llama2-70b。
- Fig.4 圖說寫 mistral-7b/GPT-4，但圖例寫 llama2-13b (SLM)，圖說和圖例對不上。

---

## 6. Hybrid LLM: Cost-Efficient and Quality-Aware Query Routing（arXiv:2404.14618，ICLR 2024）

- URL：https://arxiv.org/html/2404.14618（v1，2024-04-22）。arXiv comment "Accepted to ICLR 2024 (main conference)"。作者 Ding, Mallick, Wang, Sim, Mukherjee, Ruhle, Lakshmanan, Awadallah（UBC／Microsoft）
- 類型：paper。讀取程度：✅ read
- 讀取紀錄：HTML 轉成文字共 65,489 字元。正文（去空行後 46,917 字元）分兩段讀完：0–25,000 和 25,000 到結尾。附錄 A、B、C.1 讀完；C.2 的 BART score 案例只讀開頭（約 3,700 字元），算略讀。

### 抽取
- 設定：二選一 router r: X→{0,1}，每題只呼叫一個 LLM，和 cascade／ensemble 不同。品質用 BART score，成本用 "cost advantage = percentage of queries routed to the smaller model"
- 品質差 H(x) = q(S(x)) − q(L(x))，是隨機變數，因為 LLM 生成是非確定性的。
- 三種 router，都用 DeBERTa-v3-large（300M）：
  - r_det：硬標籤 1[q(S) ≥ q(L)]，每個模型只抽一次回覆。
  - r_prob：軟標籤 Pr[H≥0]，每個模型抽 10 次回覆估計。
  - r_trans：放寬成 Pr[H ≥ −t]，t* 用 grid search 讓標籤分得最開。專門處理兩個模型差距很大、Pr[H≥0] 幾乎都是 0 的情況（"0 for almost 90% of the queries" when FLAN-t5 800m vs Llama-2 13b）。
- 資料：MixInstruct，訓練集抽 10K，驗證和測試各 5K。
- 主結果 Table 1（相對「全部丟大模型」的品質下降%）：
  - Llama-2 7b→13b（差距小）：r_trans 在 cost advantage 20% 時下降 0.0、40% 時也是 0.0。
  - Llama-2 13b→GPT-3.5-turbo（差距中）：20% 時下降 0.8、40% 時下降 2.9（r_trans）。
  - FLAN-t5 800m→Llama-2 13b（差距大）：40% 時下降 10.3（r_trans），r_det 是 13.8。
- 摘要："up to 40% fewer calls to the large model, with no drop in response quality"。這個 40% 無損只在差距小的那組成立。
- Fig.1：Llama-2 13b vs GPT-3.5-turbo 這組，"22% fewer calls to GPT-3.5-turbo … with 1% drop in response quality"
- Router 延遲：0.036 秒，比 FLAN-t5 800m 的 0.46 秒快約 10 倍。
- 門檻校準（Table 3，用 500 筆驗證樣本、限制品質下降 ≤1%）：Llama-2 7b/13b 這組測試集 cost advantage 96–98.6%，但品質下降 1.4–1.6%，超過 1%；13b/GPT-3.5 這組 8–16%；FLAN-t5/Llama-13b 這組 4–5%。
- 換評估指標（§4.6）：改用 GPT-4 評分時，如果它和 BART score 相關係數高（r=0.46），20% cost advantage 只下降 ≤1%；相關越弱，效果越差。
- 換模型對（§4.7）：新舊模型對的品質差相關係數 >0.7 時，20%／40% cost advantage 分別下降 ≤1.6%／≤4.1%；相關係數 r=0.06 時效果明顯變差。

### 作者自列的限制（§5）
- "In this work, the model pair and data distribution is fixed across training and testing"，OOD 泛化列為未來工作。
- 只路由兩個模型；只看 query，不用任務標籤。
- 品質指標（BART score）和人類判斷的相關程度有限，需要更好的指標。

### 不一致
- 摘要的「up to 40% fewer calls … no drop」只對差距最小的同家族模型對（Llama-2 7b/13b）成立。差距中等時 40% 對應 2.9–3.5% 品質下降，差距大時超過 10%。
- §4.2 有一句重複的句子（"r_trans is able to achieve even 20% cost advantage without quality drop"），屬於筆誤，和表格內容不衝突。
- 論文說 "there has been no prior work specifically on routing between LLMs"，但同時引用了 FrugalGPT（cascade）。作者把 cascade 排除在「routing」定義之外，閱讀時要注意定義差異。

---

## 素材主張核對表

| 素材主張 | 判定 | 說明 |
|---|---|---|
| RouteLLM 授權 Apache-2.0 | ✅ 一手確認 | `gh api repos/lm-sys/RouteLLM` 回 `license.spdx_id = Apache-2.0`（2026-12-11 查） |
| RouteLLM 最後推送 2024-08-10 | ✅ 一手確認 | `pushed_at: 2024-08-10T19:10:15Z`，最後 commit `0b64fda`；PyPI 停在 0.2.0（2024-07-08） |
| 五種 router（mf/sw_ranking/bert/causal_llm/random） | ⚠️ 部分正確 | README 列了 5 項，但原文說 "supports 4 routers"，第 5 項 `random` 是 baseline，不是訓練出來的 router。論文也只算 4 種 router 加 random baseline。建議寫成「4 種訓練好的 router 加 random 基線」 |
| MT Bench 省 >85%、MMLU 45%、GSM8K 35%（維持 GPT-4 的 95% 表現） | ⚠️ 部分正確 | 部落格原文確實這樣寫。對照條件是：相對「只用 GPT-4」（gpt-4-1106-preview／GPT-4 Turbo），弱模型 Mixtral 8x7B，只計 GPT-4 呼叫比例（Mixtral 成本當作 0），95% 指的是 benchmark 分數達 GPT-4 的 95%。MT Bench 用增強後的 MF，14% 的 GPT-4 呼叫；MMLU 用增強後的 Causal LLM，54% 呼叫。GSM8K 35% 部落格正文沒有細節。論文 v4 的 Table 6 用 CPT(50%)，對應品質是 95%／92%／87%，表達成「相對 random 的倍數」3.66×／1.41×／1.49×。兩組數字基準不同，不能混用；說「三者都維持 95%」和論文主表不一致 |
| FrugalGPT 最高 98% 成本降低 | ⚠️ 部分正確 | 數字正確，但只在 HEADLINES 一個資料集（金價趨勢分類）上，是「達到 GPT-4 同等準確率」時的 98.3%（33.1 → 0.6）。另外兩個資料集是 73.3%（OVERRULING）和 59.2%（COQA，對照組是 GPT-3）。價格是 2023 年 3 月的 API 定價 |
| 「RouteLLM 在特定 benchmark 報告超過 2 倍成本降低」 | ✅ 一手確認（附條件） | v1 摘要原文 "by over 2 times in certain cases"；v4 摘要拿掉 "in certain cases"，改成 "by over 2 times without sacrificing response quality"。Table 6 只有 MT Bench 達到 >2×（3.66×，品質 95%），MMLU 和 GSM8K 是 1.4–1.5×。所以「特定 benchmark」這個限定是對的，而且比 v4 摘要更準確 |

---

## 反證與近年（2024 後）

1. **Rethinking Predictive Modeling for LLM Routing: When Simple kNN Beats Complex Learned Routers**（arXiv:2505.12601；v1 2025-05-19，v2 2026-05-14）。讀取程度：🟡 abstract＋Exa highlights（含 Table 2、3 片段）。原文："a well-tuned k-Nearest Neighbors (kNN) approach not only matches but often outperforms state-of-the-art learned routers"。在 AlpacaEval／HELM-Lite／OpenLLM／RouterBench 上，utility prediction 的平均 AUC：kNN(k=100) 52.68，"Linear (MF)"（作者標明是 RouteLLM 啟發的 MF）52.73，Linear 53.14，MLP 51.71，Random 40.35。意思是 MF 的優勢在標準化評估下和簡單 baseline 差不多。
2. **How Robust Are Router-LLMs? Analysis of the Fragility of LLM Routing Capabilities**（arXiv:2504.07113，2025-03-20）。讀取程度：🟡 abstract。測了 3 個偏好資料訓練的 router 和 2 個商用 router。原文："they often make suboptimal, category-driven decisions. For instance, a BERT-based router directs all coding and mathematics queries to the most powerful LLM even when simpler models would suffice, while routing jailbreaking attempts to weaker models"。摘要沒點名是 RouteLLM 的 BERT router，但 RouteLLM 屬於「preference-data-based routers」這一類，要引用前得讀正文確認。
3. **Rerouting LLM Routers**（arXiv:2501.01818，2025-01-03，Shafran／Schuster／Ristenpart／Shmatikov）。讀取程度：🟡 abstract＋Exa 片段。片段顯示他們評估了 RouteLLM 開源的多種 router（similarity、MF、BERT…）。原文："an adversary can generate query-independent token sequences we call 'confounder gadgets' that, when added to any query, cause LLM routers to send the query to a strong LLM"，在白箱和黑箱下都成功，"perplexity-based filtering is not an effective defense"
4. **RouterArena: An Open Platform for Comprehensive Comparison of LLM Routers**（arXiv:2510.00202，v3 2025-11-27）。讀取程度：🟡 abstract＋Exa 片段（Table 2 排名）。在它的平均排名中 RouteLLM 排第 2（平均名次 4），Optimal-acc 和 robustness 名次靠前，但 Arena Rank 是 9、latency rank 是 8。這是正面的近年證據：在第三方評測中仍有競爭力。版本與數字要讀全文才能定案。
5. **The Routing Plateau**（arXiv:2606.07587）和 **EACL 2026 SRW "A Few-Shot Router is Sufficient"**：讀取程度：🔎 snippet。片段說 kNN 提供強的局部估計，學習型 router 在難題上幾乎沒有增益。未讀正文，只能當線索。

綜合判斷（推論）：RouteLLM 論文本身已承認分布外表現接近 random（只用 Arena 訓練時的 MMLU／GSM8K）。2025 年後的第三方研究再補上三點：簡單 kNN 或線性模型就能追平；router 會依類別做出系統性的錯誤決策；router 容易被對抗字串操縱。另一方面，RouterArena 顯示 RouteLLM 在 2025 年的標準化排名中仍屬前段。
