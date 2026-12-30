# 查證紀錄：2026-12-18-llm-auto-model-router-evaluation（order 5）

正文只寫結果；這裡記查證過程。一手來源快照在 session scratchpad（`o5src/`，arXiv abs＋HTML 轉文字，2026-12-16 以 curl 抓取），重開機會清掉，必要時照下列 arXiv 版本重抓。

## 讀取紀錄（全部 2026-12-16）

| 來源 | 版本 | 讀了哪裡 |
|---|---|---|
| Dynamic LLM Routers are Often Misguided | arXiv 2610.02762 v1（2026-10-02，Wang et al.，Fastino Labs） | 摘要、§1–§8、Table 1、Table 6、附錄 A（路由器設定、存取日期）、Limitations |
| Most of the LLM Routing Gap Is Task Type | 2608.23023 v2（v1 2026-08-24，v2 08-25；Lee，Redrob，單一作者） | 摘要、§1、§2、§4.3、§7 |
| RouterBench | 2403.12031 v2（2024-03-28；Hu et al.，Martian／UC Berkeley 等） | §3（Zero router、AIQ）、§5（KNN/MLP、RAG） |
| LLMRouterBench | 2601.07206 v1（2026-01-12；Li et al.） | §3.4 指標、§4（兩種設定）、Fig.4 段落、結論 |
| RouteLLM | 2406.18665 v4 | §4 Eq.6（PGR）、APGR、Table 1 |
| RouterEval | 2503.10657 v2 | §3 r_o(p) 模擬、§5 實測 |
| kNN routing | 2505.12601 v2（2026-05-14） | Table 2、Table 4 |
| Cost-of-Pass | 2504.13359 v2 | §2 定義 v = C/R |
| Do NOT Think That Much | 2412.21187 v2（2025-02-01） | §2、Table 1 |
| OpenRouter Auto 公告 | 2026-11-06 blog；另讀 2026-08 版公告 | 兩段引文、7 天排名的說法 |
| GitHub Copilot Fusion | 2026-12-07 blog | 多回合引文 |
| Python docs | random、argparse（Context7） | `random.Random`、`randrange`、`ArgumentParser.add_argument` |

## 與規劃表／研究筆記不同或要補條件之處（以一手為準）

1. **Table 1 區間是 95% 配對 Wald 區間**，不是 bootstrap；規劃表只寫「95% CI」。圖說與正文照原文寫 Wald。
2. **Table 1 共 14 列**（6 家路由器的 14 種設定），規劃表只列 5 列；5 列數字抄寫正確。正確敘述是「13 個顯著輸、vLLM SR 落在雜訊內」，不是「全都輸」。vLLM SR 是作者用評估集 8 類別與同分布 2,508 題訓練資料設定（附錄 A），條件偏有利。
3. **5.37% 出自 2608.23023**，不是 Misguided；範圍卡把兩者並列，容易誤讀。正文分開兩節寫。
4. **Misguided 的 OpenRouter** 同時測 openrouter/auto 與 auto-beta，存取日 2026-08-25～26，屬 2026-08「依過去 7 天使用排名」版本；Misguided 寫「most frequently called」，OpenRouter 8 月公告寫「spends on」。現行 11 月版未被評測，正文明寫。
5. **Table 6（改用各路由器當時可用的模型組）**：五個落在雜訊內、其餘仍輸；沒有 Flash 的路由器改和 {GPT 5.6 Luna (high), GPT 5.6 Sol (xhigh)} 比。
6. **LLMRouterBench −24.7% 是相對比例**（PerfGain = AvgAcc/AvgAcc(B) − 1），不是百分點；「接近 Dataset Oracle」出自 performance-oriented 設定（20 個約 7B 模型），原文用「may be attributable」，正文改寫成「作者推測」。
7. **RouterBench 的「significant」是 AIQ 比較，不是統計檢定**；作者多數來自路由公司 Martian，正文註明。
8. **2608.23023 的 29／21**：只計兩次都答對；所有數字在同一批 294 題上擬合與評分，無保留測試集，正文標「樂觀上限」。
9. **Misguided 隨機基線用期望值**（§3：p 加權平均），貫穿例子與附錄腳本照這個做法。

## 數字與算式（自己重算）

- 配對算例：n=500，b=15（路由器對 L 錯）、c=20。差 = (15−20)/500 = −1.0 點；配對 Wald SE = √[(b+c)/n² − (b−c)²/n³] = 1.18 點，95% 區間 [−3.32, +1.32]。配對 bootstrap（B=10,000，seed 0）[−3.4, +1.4]。未配對 SE = √(.86·.14/500 + .85·.15/500)，半寬 ±4.36 點。
- 非劣界 2 點所需題數：每題差值變異 ≈ 0.07 − 0.01² = 0.0699，要 1.96·SE = 1 點 → n ≈ 0.0699/(0.01/1.96)² ≈ 2,685，正文寫「大約 2,700」。
- 審稿後補：上式是「下端期望值剛好在 −2」的題數，過關機率約 50%；80% 檢定力需 (1.96+0.84)² × 0.0699 / 0.01² ≈ 5,480，正文寫「約 5,500」。
- 每答對一題的 token：166.4/0.956 = 174.1；741.8/0.969 = 765.5（4.40 倍、+1.3 點）；553.4/0.754 = 734.0；2,407.9/0.930 = 2,589.1（3.53 倍、+17.6 點）。論文本身沒算 cost-of-pass，這是自己的推導，正文寫「用 token 代替金額算」。
- 自我檢查：S 成本為 L 的 1/20 時，60% 成本的 p_L = (12−1)/19 = 57.9%（只在答案裡用「60% 成本的 S/L 隨機」，不寫算式）。
- 圖座標：x = 150 + 18.4 × (Δ + 14)，0 在 407.6；14 列 Δ±半寬逐列對 Table 1。

## 寫作判斷（不進正文）

- 主圖原本 640 寬，手機縮到 0.75 倍後右側被截斷（preview 第一輪截圖），改成 440 寬，拿掉右側數值欄，改把兩個關鍵數字（vLLM SR、Orca）寫進圖說。
- 貫穿例子的路由器：order 2 原設計是 S/M/L（查價格→S、退款與技術問題→M），本篇為了四組只用兩個模型，簡化成 S/L 兩檔並註明三模型版改用 Zero router。
- 統計只講為什麼與一個算例，方法連到 `ai/2026-06-04-agent-change-rigorous-evaluation`（範圍卡橋接 4→5）。
- 線上實驗留給 order 7，coding agent 多回合留給 order 6，正文只各一句。
- 附錄腳本：只用標準函式庫；`random.Random(seed)`、`rng.randrange(n)` 依 Python 官方文件（Context7 查）；只做 `python3 -m py_compile` 語法檢查，未執行，正文註明。

## 未驗證範圍

- 附錄腳本沒有實際執行（任務要求只寫不跑）；只過了語法編譯。
- Misguided 是預印本，未經同儕審查；正文已標註。
- OpenRouter 11 月新版 Auto 沒有獨立評測可引，正文只寫「不在評測範圍內」。
- GitHub Fusion 的多回合結論是廠商自述，沒有公開資料可重算。
