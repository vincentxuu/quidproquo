# 審稿紀錄：2026-12-16-llm-auto-model-learned-routing（zh-TW＋en）

系列：AI Auto Model order 3。查證過程細節：`.work/2026-12-16-llm-auto-model-learned-routing/evidence.md`。

## post-verify

日期：2026-12-16。方法：每條對一手來源全文（arXiv HTML 轉文字、官方部落格、repo README 與原始碼、gh api metadata、PyPI JSON、雲端官方文件）；數字自己重算。Groundlane 未使用（本 session 無授權），改用 curl／gh api 直接抓一手來源。結論：🔴 0、🟠 0、🔵 1（已在動筆時修正）、🟡 0。

| # | 主張 | 來源 | 判定 |
|---|---|---|---|
| 1 | 二選一、學 P(win_s\|q)、α 越高越偏弱模型 | RouteLLM v4 §3.1 Eq.1–2 | 🟢 |
| 2 | PGR、CPT 直覺定義；random 期望 PGR＝呼叫比例 | v4 §3.2 Eq.4–8；線性期望自算 | 🟢 |
| 3 | Arena 約 8 萬場、6.5 萬筆、64 模型、<0.1%、10 tiers 前二強第三弱、只留勝負 | v4 §4.1、§5 | 🟢 |
| 4 | MMLU 驗證集約 1,500 題、<2%；Nectar＋GPT-4 judge 約 12 萬筆、約 700 美元 | v4 §4.1.1、§5.1 | 🟢 |
| 5 | 四種 router 機制與訓練資源（8GB GPU ~10 epoch、2×L4、8×A100）、text-embedding-3-small | v4 §4.2、§5 | 🟢 |
| 6 | MF 公式 Eq.11–12 | v4 §4.2 | 🟢 |
| 7 | 路由開銷最貴 SW ≤ GPT-4 生成成本 0.4% | v4 §5.5／Table 7 | 🟢 |
| 8 | GPT-4 24.7、Mixtral 0.24 美元／百萬 token | v4 §5.4、附錄 D | 🟢 |
| 9 | **主圖四點 MF 13.40%／31.31%、random 49.03%／78.08%** | v4 Table 1 | 🔵→🟢：規劃表寫 random CPT(80%) 79.93%，實為 Table 2（MMLU）的值；Table 1 是 78.08%（Table 6 的 2.49＝78.08/31.31 佐證）。正文與圖用 78.08% |
| 10 | CPT(50%) 時 MT Bench 8.8＝GPT-4 9.3 的 95% | Table 1 表註 | 🟢 |
| 11 | Table 6：3.66／2.49 倍，相對 random | v4 §5.4 原文「inverse of the ratio … relative to the random baseline」 | 🟢 |
| 12 | 部落格 85%（MF 14%）、95% 表現，相對只用 GPT-4；MMLU／GSM8K 數字取在 95% 操作點 | LMSYS 部落格全文 | 🟢（審稿後改寫：部落格與論文在 MMLU／GSM8K 操作點不同） |
| 13 | Arena-only：MMLU ≈ random、GSM8K 四種全比 random 差；擴增後全贏 | Table 2、3 及正文 | 🟢 |
| 14 | 相似度：平均最大相似度；MT Bench 0.6078、MMLU 0.4823、GSM8K 0.4926 | Table 5、附錄 C | 🟢 |
| 15 | 81% 英文、3.1% 中文 | v4 §5 | 🟢 |
| 16 | 限制：真實分布可能差很多、建議蒐集少量 in-domain 資料 | v4 §6 | 🟢 |
| 17 | 換 Claude 3／Llama 3.1 不重訓仍比 random 好（MT Bench） | v4 §5.2 | 🟢 |
| 18 | calibrate 指令、0.11593、README 後文門檻值不一致、建議用像自家查詢的資料校準、mf 推薦 | README raw | 🟢 |
| 19 | 校準＝預算勝率取 quantile(1−pct)，預設 Arena 55k | `calibrate_threshold.py` | 🟢 |
| 20 | repo 最後 commit 2024-08；PyPI 0.2.0（2024-07）；內建 router 用 gpt-4-1106-preview／Mixtral 訓練 | gh api、PyPI JSON、README | 🟢 |
| 21 | Hybrid LLM：40% 無損只在 Llama-2 7b/13b；中差距約 3%；大差距 r_det 13.8%、r_trans 10.3%；標籤幾乎全 0 | 2404.14618 摘要、§3.3、Table 1 | 🟢（審稿後把 10.3% 標明是改標籤後） |
| 22 | kNN 追平或勝過學習式；仿 RouteLLM 的 MF 跨資料集退步最大、kNN 最小 | 2505.12601 v2 摘要、§5、Table 4 | 🟢 |
| 23 | RouterArena：RouteLLM 綜合第 2；最佳選擇／成本名次第 1、準確率類後段；依賴 OpenAI embedding 延遲高 | 2510.00202 v3 Table 2（SVG 轉 PNG 目視）、§6.2 | 🟢（研究筆記「Optimal-acc 名次靠前」被推翻） |
| 24 | Foundry「trained by Microsoft on billions of interactions」 | Foundry 文件（2026-11-20） | 🟢 |
| 25 | Bedrock 預測品質、只對英文、不能依應用資料調整 | Bedrock 文件限制段 | 🟢 |
| 26 | Router-R1 是 RL 多輪路由 | arXiv 2506.09033 標題 | 🟢 (single-source) |
| 27 | 自我檢查：49.03/13.40≈3.66；1−13.40/49.03≈72.7%；1−13.40/100＝86.6%；78.08/31.31≈2.49；1−31.31/100＝68.7% | 自算 | 🟢 |

未驗證範圍：`pnpm astro check` 未跑（任務限制）；calibrate 指令未執行（輸出取自 README）；RouterArena Table 2 的 Robustness／Latency 欄在 SVG 中被裁切，正文不引用。範圍聲明：本次只檢查了文中已提出的 27 條宣告，未評估覆蓋是否完整（交 post-review）。

## post-review

日期：2026-12-16。方法：另開乾淨 context 的審稿 subagent（沒看過寫作過程），給兩篇正文、規劃表 Order 3 範圍卡與斷崖表、前一篇結尾、post-review skill 與寫作指南；它自行抽查 RouteLLM v4 Table 1–3、6、Hybrid LLM Table 1、部落格。

結論：範圍卡「講／不講」約九成五做到；3→5 斷崖（PGR 直覺、標 order 5 正式定義）到位；開頭接住 order 2 結尾；冷讀可說出「學勝率、門檻用分位數推回比例、換流量勝率排序失效」；主圖四點與出處一致、示意部分有標。

修了什麼（中英同步）：
- 🔴 部落格 vs 論文段把不同操作點當成同一點換基準，並誤指部落格「沒到 95%」→ 表格只留 MT Bench 一組；改寫為「MT Bench 同一點換基準；MMLU、GSM8K 連操作點都不同（部落格取 95% 表現點、論文取補回一半差距點），不能互換」；數字從 12 個降到 3 個。
- 🟡「讀者能判斷訓練資料和自家流量差多遠」只做一半 → 貫穿例子加第 2 步「先估距離」：論文附錄 C 的平均最大相似度，附 MT Bench 約 0.61、MMLU／GSM8K 0.48–0.49 當參考。
- 🟡 第 4 步「算補回差距」沒有算法 → 改成 +1／−1 加總的近似算法，並說明 S 較好很少時的簡化。
- 🟡 Hybrid 10.3% 是改標籤後的值 → 改為 r_det 13.8%、改標籤後 10.3%。
- 🟡 en 缺「論文沒有區分繁簡」→ 補上；README 門檻不一致那句改成「以自己跑校準的輸出為準」，不再寫 0.1881。
- 未改：caption 的座標換算（審稿人建議刪）——diagram skill 折線圖規範要求把換算寫進 caption 供讀者核對，保留；斷崖表「四種 router 圖解」改用表格＋MF 直覺段（審稿人判可接受，回報中列為偏離）；RouterArena 名次審稿人未能核到（HTML 無文字表），本人已從 Table 2 SVG 轉圖核對（evidence 有紀錄），保留。

## post-polish

日期：2026-12-16。力度 standard、範圍 bounded（未刪內容）。掃描：`register-scan.sh`、`writing-phrase-ledger/scan-ledger.sh`、`pnpm check:tw`。

- 長句（>60 字）：8 → 5 句。拆開 RouteLLM 介紹句、貫穿例子第 4（現第 5）步、「如果它在這 100 題上…」；剩下的含論文標題或括號說明，拆開會斷資訊，保留。
- 但書密度 5／93 段（5%），綠。引述區塊 0。模板化轉折 0。phrase ledger 高風險用詞 0。
- 數字密度：基準段由 12 個降到 3 個（併入審稿修正）；圖表解讀三條（3.66／2.49、8.8／9.3）與訓練資料段的數字是讀圖與資料規模本身，保留。
- 一般英文術語：只剩 Foundry 官方原句引文與 Router-R1、Pareto 專名，保留。一般敘述的「random router」統一寫「隨機分配」。
- 台灣用語：`pnpm check:tw` 0 blocking、0 to review。
- 保真回讀：數字、引文、版本、程式碼未改；立場強度（「門檻校準只保證比例」「不如回到 order 2」）未降。
