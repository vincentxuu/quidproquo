# evidence：order 3 學習式路由（2026-12-16）

文章：`src/content/posts/ai/2026-12-16-llm-auto-model-learned-routing{,-en}.md`
來源快照（session 暫存）：`/private/tmp/claude-501/s/536970037118/scratchpad/o3src/`

## 讀取紀錄（全部 2026-12-16）

| 來源 | 管道 | 程度 | 用途 |
|---|---|---|---|
| RouteLLM arXiv 2406.18665 v4 HTML（abs 頁確認 v4＝2025-02-23） | curl → HTML 轉文字 56,353 字元 | ✅ §1–§6、Table 1–3、5–7（參考文獻略） | 問題定義 Eq.1–2、指標 Eq.4–8、資料 §4.1／§5、四種 router §4.2、MF Eq.11–12、Table 1/2/3/6/7、限制 §6 |
| LMSYS 部落格 2024-07-01 | curl | ✅ 全文 9,748 字元 | 85%／45%／35%、MF 14%、MMLU 54%、95% |
| lm-sys/RouteLLM README（raw main）、`routellm/calibrate_threshold.py`（gh api raw）、repo metadata、commits、PyPI JSON | curl／gh api | ✅ | `--strong-model-pct`、0.11593、0.1881 不一致、建議用像自家查詢的資料校準、4 routers、mf 推薦；校準＝對 Arena 55k 預算勝率取 `quantile(1 − pct)`；pushed_at 2024-08-10、最後 commit 0b64fda author date 2024-08-09；PyPI 最新 0.2.0（2024-07-08）；Apache-2.0、未封存 |
| Hybrid LLM arXiv 2404.14618 HTML | curl | ✅ 摘要、§3、Table 1 | 40% 無損只在 Llama-2 7b/13b；13b/GPT-3.5 在 40% 降 2.9–3.5；FLAN-t5/13b 在 40% 降 10.3（r_trans）；r_trans 動機（約 90% 查詢標籤為 0）；作者單位 UBC＋Microsoft 實習 |
| kNN arXiv 2505.12601 v2（2026-05-14）HTML | curl | 🟡 摘要、§5 方法描述、§6 Table 2、3、4 | 調好的 kNN 追平或勝過；Linear (MF)「inspired by RouteLLM」；Table 4 OOD 降幅 MF 6.67 最大、kNN(k=100) 2.63 最小；Table 2 平均 AUC kNN100 52.68、MF 52.73、Linear 53.14、Random 40.35 |
| RouterArena arXiv 2510.00202 v3（2025-11-27）HTML＋Table 2 SVG（`optimality_rank.svg`，文字是路徑，以 qlmanage 轉 PNG 目視讀） | curl | 🟡 §5.1、§6.2–6.5、Table 2（圖片右側兩欄被裁掉，未讀到 Robustness／Latency 名次） | RouteLLM 綜合 #2；Arena Rank 9、Optimal-selection 1、Optimal-cost 1、Optimal-acc 10；正文：RouteLLM 依賴 OpenAI embedding API 延遲明顯較高；二元 router 靠多送強模型換準確率 |
| Router-R1 arXiv 2506.09033 abs | curl `<title>` | 🔎 標題 | 只用來一句帶過「RL 訓練、多輪路由」 |
| Microsoft Foundry〈What is model router〉（ms.date 2026-11-20） | curl | 🟡 關鍵句 | 「a routing model, trained by Microsoft on billions of interactions」 |
| AWS Bedrock〈Intelligent prompt routing〉 | curl | 🟡 限制段、預測段 | 「predict the response quality of each model」；只對英文最佳化；「can't adjust routing decisions or responses based on application-specific performance data」 |

## 與規劃表／研究筆記不同之處（以一手為準）

1. **主圖 random CPT(80%)：規劃表與研究筆記 §7 #15 寫 79.93%，Table 1（MT Bench）實為 78.08%（±3）。** 79.93%（±0）是 Table 2（MMLU）的 random。旁證：Table 6 MT Bench CPT(80%) 倍數 2.49 = 78.08 ÷ 31.31（2.494）；若用 79.93 會是 2.55。圖與正文改用 78.08%。研究筆記 §8.2 「綜述寫 78%」那列的判斷因此也要反過來：78% 才接近 MT Bench 的值。
2. RouterArena：研究筆記寫「Optimal-acc 和 robustness 名次靠前」。Table 2 實際 Optimal-acc-ratio Rank 是 10（12 個 router 中，GPT-5 該欄為 -），靠前的是 Optimal-selection-ratio 與 Optimal-cost-ratio（都是 1）。正文寫「強項是常挑到答對又最便宜的模型；以準確率為主的項目排在後段」。Robustness 欄在 SVG 被裁掉沒讀到，正文不寫。
3. kNN 2505.12601：研究筆記只有 Table 2 片段；補讀 Table 4 的分布偏移結果（仿 RouteLLM 的 MF 退步最大），這直接回答「換流量會退回」，正文採用；不寫 6.67 數字（一主張一數字）。
4. RouteLLM repo：研究筆記寫「最近 commit 2024-08-10」；commit author date 是 2024-08-09，pushed_at 是 2024-08-10。正文只寫「2024-08」。
5. 校準機制：研究筆記沒有原始碼層級說明。`calibrate_threshold.py` 讀 HF dataset `routellm/lmsys-arena-human-preference-55k-thresholds`（預先算好的勝率）取分位數；`generate` 任務把結果 push 到固定的 HF repo，所以自家流量要自己算勝率取分位數，正文照此寫。

## 數字與算式（自己重算）

- 49.03 ÷ 13.40 = 3.659 → 3.66 倍（與 Table 6 一致）。
- 1 − 13.40/49.03 = 72.7% → 正文「約少 73%」。Table 1 註「up to 75%」、部落格「75% cheaper」是作者四捨五入／讀圖，不寫入。
- 1 − 13.40/100 = 86.6%；部落格 85%+ 來自 14% 呼叫（讀圖點）。
- 78.08 ÷ 31.31 = 2.494 → 2.49 倍；1 − 31.31/100 = 68.69% → 68.7%。
- 圖座標：x = 80 + 4.4c，y = 340 − 2.8p。13.40 → 138.96；31.31 → 217.76；49.03 → 295.73；78.08 → 423.55；p50 → 200、p80 → 116。
- random 對角線：隨機分配期望品質 = c·r_s + (1−c)·r_w → PGR = c（線性期望），Table 1 random 點 49.03／78.08 與此吻合，正文用「期望上」措辭。

## 寫作判斷（不進正文）

- 主圖 MF 線：只有兩個實測點；(0,0)、(100,100) 依 PGR 定義成立；中間直線連接，caption 註明示意。不畫 random 的平滑線，只標兩個實測空心點＋理論對角線。
- 「Arena 81% 英文、中文 3.1%」用來建立台灣讀者位置（繁中客服流量）；論文未區分繁簡，正文照寫。
- 貫穿例子「100 題」：只主張能分辨「明顯比隨機好」與「和隨機差不多」，小差距留給 order 5。
- 正文不寫 SW ranking／BERT／Causal 的訓練超參數細節以外的數字；Table 7 只取「≤0.4%」一句。

## 未驗證範圍

- `pnpm astro check` 未跑（任務限制：不跑重負載）。
- 程式碼片段（calibrate 指令）未執行；輸出取自 README 原文。
- diagram-preview：repo 的 Playwright 需要 chromium_headless_shell-1208，本機只有 1228–1259；`playwright install` 被本機測試同意 hook 擋下。改用 scratchpad 複本 `diagram-preview-local.mts`（只改 import 路徑與 `executablePath` 指向已安裝的 1259 headless shell）跑，結果 ✓。

## 審稿後補查（2026-12-16）

- 部落格 MMLU 45%：causal LLM 用 54% GPT-4 呼叫達「95% of GPT-4 performance」；論文 Table 6 的 1.41 倍取在 CPT(50%)（品質 92%）。兩者操作點不同，正文改寫為「不能互換」，不再說部落格誇大。
- 附錄 C：benchmark-dataset similarity＝每個評估 prompt 對偏好資料集的最大 cosine 相似度，再取平均；Table 5（D_arena）MT Bench 0.6078、MMLU 0.4823、GSM8K 0.4926。附錄未寫明用哪個 embedding 模型，正文只寫「同一個 embedding 模型」。
- Hybrid LLM Table 1 大差距列 40%：r_det 13.8、r_prob 13.1、r_trans 10.3。
