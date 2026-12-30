# 審稿紀錄：2026-12-17-llm-auto-model-cascade（zh-TW＋en）

系列：AI Auto Model order 4。查證過程細節：`.work/2026-12-17-llm-auto-model-cascade/evidence.md`。

## post-verify

日期：2026-12-16。方法：每條對一手來源全文（arXiv HTML 轉文字、GitHub Docs、GitHub Blog 當天版本），會議收錄以 OpenReview 確認；數字自己重算。Groundlane 未使用（本 session 無授權），改用 curl 直接抓一手來源。結論：🔴 0、🟠 0、🔵 2（動筆時修正，見下）、🟡 0。

| # | 主張 | 來源 | 判定 |
|---|---|---|---|
| 1 | 級聯三零件：模型鏈、驗證器（打分函數）、門檻式升級規則 | FrugalGPT §3、RouterBench §5.2 | 🟢 |
| 2 | Cascade Routing：事前／事後品質估計；級聯只在事後估計明顯較準時值得 | 2410.10347 v6 §1、§3「Post-Hoc Quality Estimation」 | 🟢 |
| 3 | Cascade Routing 是 ICML 2025 | OpenReview venue「ICML 2025」 | 🟢（arXiv 頁無會議資訊，另查） |
| 4 | 成本公式 C＝C_SLM＋C_ver＋w·C_LLM，C_ver＝C_SLM | AutoMix v5 §5.1 | 🟢 |
| 5 | 40%、33.5%、1.3 單位、90% 損益兩平、低估四分之一 | 自算 | 🟢 |
| 6 | Fusion：cascade／critique「take longer」 | GitHub Docs | 🟢 |
| 7 | FrugalGPT：DistilBERT 迴歸打分器、需標註資料、預算限制下最大化表現 | 2305.05176 §3、§4、§5 | 🟢 |
| 8 | HEADLINES 例：預算＝GPT-4 成本 1/5、GPT-J→J1-L→GPT-4、門檻 0.96／0.37 | 2305.05176 §4 Case Study | 🟢 |
| 9 | **主圖 98.3%／73.3%／59.2%；COQA 對照 GPT-3；價格 2023-03** | 2305.05176 Table 1、Table 3 | 🔵→🟢：規劃表數字正確；補「COQA 對照 GPT-3」（規劃表未寫） |
| 10 | HEADLINES 是金價四分類（up/down/neutral/none） | 2305.05176 §4 | 🟢 |
| 11 | 限制：同分布標註資料；整條鏈都問、答案不變的失敗例是開放問題 | 2305.05176 §4 Fig.5 段、§5 | 🟢 |
| 12 | AutoMix：NeurIPS 2024；entailment 自驗證、few-shot、取樣 8 次 | 2310.12963 abs comments、§4.1、附錄 B | 🟢（附錄 B 兩處溫度 1 與 0.7 不一致，正文不寫溫度） |
| 13 | AutoMix 只測 context-grounded 任務；不含事實問答與常識推理 | §4、Limitations | 🟢 |
| 14 | POMDP 三類題目、不可解不升級、qasper 例、查表、<1ms | §5.5「When Does POMDP Routing Help?」、附錄 A.3.1、§5 延遲段 | 🟢 |
| 15 | 驗證取樣 8 次算一次成本，因上下文長、答案短 | 附錄 B | 🟢 |
| 16 | RouterBench：完美知識＋ε 翻轉模擬；≤0.1 勝過單一模型與 Zero router；>0.2 快速劣化；模擬上限；MMLU／MBPP／GSM8K | 2403.12031 v2 §5.2–§5.3、Fig.5 | 🟢 |
| 17 | ε＝0.2 例：錯殺 14%、升級率 38%、成本 48%、放過 6% | 自算（套 RouterBench 翻轉模型於自設 70／30） | 🟢（正文寫明是套用方式，不是論文數字） |
| 18 | 評審偏好長答案、偏好同系列模型 | 站內 Self-Reflection＋LLM-as-Judge 篇（引 MT-Bench 論文） | 🟢 |
| 19 | Cascade Routing：SWE-Bench 以測試當事後估計、routing 不贏 trivial baseline、最多好 14%；logprob 估計時最多 1.2% | 2410.10347 §5.2 | 🔵→🟢：初稿寫「所有方法的差距都縮到很小」，原文只說 cascade routing 的領先幅度縮小，改寫為 cascade routing 的優勢 |
| 20 | Conformal Cascade：預印本 2026-07；N＝16；單一候選才接受；18 基準、72 組、49 組勝 | 2607.25018 v3 §3.3、§5.1–§5.2 | 🟢（兩邊都以測試集 argmax 挑設定，正文以「只用來說明條件」處理） |
| 21 | 條件：有限答案集合、≥200 校準、分布改變要重校、marginal 保證 | §6 Deployment recipe、Scope | 🟢 |
| 22 | 接受率需 > c1/c2；2.7 → 約 37%；Phi 一題都沒接受、100% 升級 | §3.5、§5.5、§6 | 🟢 |
| 23 | Fusion 三模式；唯讀評審 1–5、≥3 接受、低於 3 交更強模型修補 | Blog 2026-12-07 | 🟢（1–5 分只在部落格，文件未寫） |
| 24 | Fusion 計費每模型照標準費率、無另外費用 | GitHub Docs Billing 段 | 🟢 |
| 25 | 丟棄草稿不還原檔案（原句引用） | GitHub Docs Limitations | 🟢 |
| 26 | 長、多步、可驗證任務多模型勝；多回合對話沒有工作流勝過單一模型；多數回合跑 Single | Blog「What we learned」 | 🟢（廠商自述，正文標明） |

未驗證範圍：`pnpm astro check` 未跑（任務限制）；Conformal Cascade 與 Cascade Routing 的附錄表格未逐表讀，正文不引附錄數字。範圍聲明：本次只檢查了文中已提出的宣告，未評估覆蓋是否完整（交 post-review）。

另外 post-verify 階段補修：#19 的 1.2% 句（「所有方法差距縮小」→「cascade routing 仍不輸任何基線，但領先縮到最多 1.2%」），中英同步。

## post-review

審稿人：乾淨 context 子代理（Opus，沒看過寫作過程），只拿到中英稿、post-review／writing-guide、範圍卡、order 3 結尾；可抓一手來源抽查。日期 2026-12-16。

冷讀結論：讀完能說出三點（成本關寬鬆、90% 才虧；真正門檻是驗證器 0.1／0.2，放過的壞答案不上帳；有客觀驗證器才優先級聯）。範圍卡達成約九成，缺「同成本比較」方法。

| 等級 | 問題 | 處理 |
|---|---|---|
| 🔴 | EN 開頭 order 3、order 0 兩個 inline 連結指到中文頁 | 已修：補 `-en` |
| 🔴 | Cascade Routing「兩者差不多時直接路由比較省」超出原文 | 部分成立：原文確有「Cascading approaches are only advantageous when the post-hoc quality estimate provides significantly better information than the ex-ante estimate」（§3），審稿人說原文沒有比較是誤判；但「直接路由比較省」是我的推論。已改為原文的兩句：路由靠事前估計準、級聯靠事後估計準；事後估計沒有明顯更多資訊時，級聯多付的呼叫換不到更好的決策。中英同步 |
| 🟡 | 讀完後「比直接預測便宜嗎」少同成本比較 | 已修：加「8 單位交給路由器可送 (8−1)/19≈37% 給 L；問題是驗證器挑的 30% 是否比路由器挑的 37% 準」 |
| 🟡 | ε＝0.2 例 38% 少一步，易算成 44% | 已修：補「30 − 6 ＋ 14 ＝ 38」 |
| 🟡 | FrugalGPT 圖下第三點拿 98.3 對 59.2 說「快四成」，與前一點「對照組不同不能比」矛盾 | 已修：改用同對照 GPT-4、同為分類題的 HEADLINES vs OVERRULING（差 25 個百分點） |
| 🟡 | RouterBench 段把我們的推論（錯誤不對稱、與難度相關）掛在「作者提醒」下 | 已修：拆成作者說法＋「模擬沒涵蓋的一點」 |
| 🟡 | Conformal Cascade 49/72 少比較條件 | 已修：補 6 平 17 負，兩邊都以測試集挑設定，非部署勝率 |
| 🟡 | 翻譯量測步驟放過率分母不清 | 已修：寫明放過率分母是「不可用」那些（約 30 則）、使用者拿到錯翻譯＝不可用比例×放過率、放過率誤差較大 |
| 🟡 | Fusion 少「Standard 只選一個模型」限制；Critique 寫成「多模型互評」不準 | 已修：加一點（引文件 Effort levels 表）；Critique 改為「一個起草、其他平行批評、原模型修訂」 |
| 🟡 | AutoMix 機構漏 IIT Delhi（第一作者） | 已修：「IIT Delhi、CMU 與 Google 等」 |
| 🟡 | 接 order 3 的段落在第三段 | 不改：前兩段是答案先行（post skill 要求），第三段第一句就接 order 3 |
| 🟡 | few-shot 未解釋 | 不改：系列讀者已知，order 3 用過同類術語 |

🟢 已過（審稿人重算／抽查）：全部算式；主圖數字與寬度換算；FrugalGPT、AutoMix、RouterBench、Cascade Routing、Conformal Cascade、Copilot Fusion 各主張抽查一致；中英段落對應；inline 連結覆蓋；機械檢查全過。

## post-polish

- 長句：register-scan 初掃 15 句 >60 字，拆分 13 處（級聯定義、Cascade Routing 定義、FrugalGPT 失敗例、AutoMix 自驗證與成本假設、RouterBench 模擬、Cascade Routing SWE-Bench、Conformal 37%、Fusion 不用 cascade、CSV 例等），剩 5 句（含 Fusion 原文引句、order 5 交棒）保留，語意需要連在一起。
- 數字密度：計算段落本來就要數字，保留；每段只承載一組算式。
- 「CSV 例」改寫：「該做的是轉人工……不是升級給 L」→「該轉人工或請使用者補錯誤訊息，升級給 L 只是多付一次錢」，去掉「不是 X 而是 Y」句型。
- 圖：第一版 640 寬在手機縮放後框內橫捲、98.3% 標籤被切；改為 440 寬、類別名放長條上方，重跑 geometry／diagram-text／preview（淺、深、手機）皆過並目視確認。
- 掃描：`pnpm check:tw` 0 blocking／0 review；`scan-ledger.sh` 無命中；`check-process-leak.mjs` 中英皆無輸出；register-scan 一般英文術語 2 處皆為 Zero router（專有名詞，保留）。
- 英文版：同步所有修正；站內連結全指 `-en`。
