# 查證紀錄：把設計判斷拆成四種（order 110）

查核日：2026-12-12。工具：Groundlane `web_fetch`（question 模式抓 arXiv HTML 原文段落）。第一輪 3 個平行呼叫回「upstream closed the stream」，改成逐一呼叫後全部成功（toolDegradation：無降級，只是改成序列呼叫）。

| 主張（正文） | 來源 | 原文 | 結果 |
|---|---|---|---|
| Draco 硬約束＝不合法、軟約束＝偏好扣分，權重可手調或從實驗學 | Draco 2 arXiv 2308.14247 §2.2；Draco 1 由 seg-E2 S15（OSF 全文 ✅） | "the hard constraints span the space of all designs considered valid, the soft constraints define the preferences"；"size_without_point_text … size channel only works when using point or text" | ✅ 例子改用 Draco 2 原文的 size 硬約束 |
| 「最早把設計知識寫成程式」 | — | APT 1986 更早（系列 102 篇） | ✗ 改成「常被引用的例子」 |
| VisEval：GPT-4V 判斷文字溢出準確度不夠、會從半個字推回整字；改用模擬瀏覽器量 SVG 邊界框；layout check 100% | arXiv 2407.00981 §3.2.3 | "GPT-4V's accuracy in this task was not sufficiently high … the model could infer complete words from partial text … simulating a browser environment"；"layout check attains a perfect accuracy rate of 100%" | ✅ |
| VisEval 可讀性 SRCC 0.843 > 專家兩兩 0.782 | 同上 | "SRCC score of 0.843 … average SRCC of 0.782 among pairs of experts" | ✅（正文不寫數字，只寫「比專家彼此之間還高」） |
| 檢索準則：70.8% 配對勝、design style 最大、data fidelity −0.066、分數由 VisJudge 模型打 | arXiv 2512.20306v3 §5 | "In 434 pairs (70.8%), the grounded chart scores higher … data fidelity shows the weakest effect (−0.066)"；"fixes the chart family or analytical strategy while leaving finer design choices unresolved" | ✅；準則數 v3 摘要為 744（研究筆記寫 781 是舊版），正文寫「七百多條」 |
| DesignRepair 硬約束約九成、軟約束約七成；軟約束樣本少；26 人；約 1/5 偏好修改前；理由是軟約束修改主觀 | arXiv 2411.01606 §IV-C2、IV-D | soft "70.4% recall … (27 V0 + 15 GitHub)"；hard "92.3% recall … 88% recall"（169＋100）；參與者 5+15+6=26；"20.1% of participants expressed a preference for the original … certain soft constraint repairs were subjective" | ✅；注意原文是 recall，不是「修復成功率」，正文寫「被找出並修好」 |
| UICrit：7 位設計師、983 個畫面；相似範例＋座標提示 +55%；6 位專家；人仍較高；Fleiss κ 0.29「fair」 | arXiv 2407.08850 abstract、§5.3 | "3,059 design critiques … 983 mobile UIs … seven experienced designers"；"outperformed the zero-shot baseline by 0.17 (p=5e-4) … 55 percent increase"；"Fleiss Kappa … 0.29, which implies fair agreement" | ✅ 正文改寫成「幾位資深設計師」「近千個」以降數字密度 |
| 挑範例方式：視覺＋任務兼顧 > 只任務 > 只視覺 | seg-E2 S19（Table 4，✅） | 0.58／0.42／0.38 | ✅（沿用研究筆記，本次未重抓 Table 4） |
| VisJudge：3,090 樣本、12 模型、GPT-5 相關 0.428；人平均 3.13，多數模型灌分，幾個模型尖峰在 4.0 | arXiv 2510.22373 abstract、§5.2.2 | "correlation with human ratings of only 0.428"；"Most models exhibit score inflation … sharp peaks around 4.0" | ✅ 正文「有幾個模型擠在 4 分」，不寫「多數」 |
| CHARTOM：每個模型在操弄圖錯得顯著較多；"like humans, LLMs are fooled"；被騙時程度比人大 | arXiv 2408.14419 §5.1–5.2 | "χ² test … p ≤ 0.05 for all LLMs"；"when LLMs are misled, they are misled much more significantly" | ✅ |
| Text2Vis：pass/fail Cohen's κ 0.78（236 樣本） | arXiv 2507.19969 §5.2 | "Cohen's Kappa … 0.78—indicating substantial alignment" | ✅ |
| κ 0.6 以上算相當一致 | Landis & Koch 慣例（0.61–0.80 substantial） | — | 常識性說明，未另列來源 |
| 本站：check:diagram-text 估字框；check:diagram-geometry MAX_NODES 9；check:tw A 級擋／B 級提示、「寧可漏抓也不要有噪音，因為紅燈要能被信任」 | scripts/*.mjs 開頭註解與常數 | 已讀 | ✅；三支在 origin/main 上（git cat-file 確認） |
| infographic-design：主檔五則＋流程；references 附檔；「先打開參考圖」規則 | SKILL.md；commit 8cf0f4d34（2026-12-08）「只看速查表名稱不算參考」 | 已讀 | ✅ |
| checklist.md 有 21 條 | `grep -c '^- \[ \]'` = 21 | — | ✅；表中引文逐字取自 checklist.md |
| Datawrapper 長條縱軸從 0 | 站內 order 106 文章 | — | 站內連結，未另查 |

沒用的來源：IGenBench r>0.8、PPTEval、ChartMimic（同一論點用 Text2Vis＋VisEval 已足）；Bakshi J7、Laskar J9（評審偏誤細節，留給其他篇）。
