# 審稿紀錄：2026-12-15-llm-auto-model-rule-semantic-routing（zh-TW＋en）

系列：AI Auto Model order 2。查證過程細節：`.work/2026-12-15-llm-auto-model-rule-semantic-routing/evidence.md`。

## post-verify

日期：2026-12-15。方法：每條對一手來源（官方文件、原始碼、論文 HTML）；有原始碼可對的，文件＋原始碼兩源。結論：🔴 0、🟠 0、🟡 0（研究筆記中的過時說法已在動筆時改正，見 evidence「與研究筆記不同之處」）。

| # | 主張 | 來源 | 判定 |
|---|---|---|---|
| 1 | semantic-router 1.x 匯出 `IndexedRouter`、`DecisionRouter`；`RouteLayer` 只在 0.0.x；0.1 起 `SemanticRouter` | main／v0／v0.0.72 `__init__.py`（gh api）＋遷移指南對照表 | 🟢 |
| 2 | 0.x OpenAI `text-embedding-3-small` 預設 0.3、FastEmbed 0.5；1.x 無預設門檻、改名 `confidence_threshold` | v0 `encoders/openai.py`、遷移指南〈There's no default threshold〉、main `routers/base.py`（`= None`） | 🟢 |
| 3 | 最新版 1.4.0（2026-12-08） | PyPI JSON、GitHub releases | 🟢 |
| 4 | `fit()` Platt 預設／isotonic；FitReport 有 accuracy、ece；不可用 stored utterances fit；需 None 樣本；evaluate 用 held-out | calibration.md 全文；quickstart.md | 🟢（單一官方來源，屬 API 行為，原始碼 base.py 有對應欄位） |
| 5 | 門檻優先序 call > route > router；文件例 0.95／0.6 | calibration.md、routes.md | 🟢 |
| 6 | 例句每類 5–20 句起步 | routes.md | 🟢 |
| 7 | LiteLLM heuristic 七維與權重 0.30/0.25/0.25/0.10/0.05/0.03/0.02；兩個以上 reasoning markers → REASONING | auto_routing.md＋`complexity_router/config.py` 原始碼 | 🟢 |
| 8 | 分類只讀最後一則真人提問、剝 system-reminder；system prompt 不觸發 reasoning marker | auto_routing.md〈What gets classified〉 | 🟢 |
| 9 | context-window escalation v1.101.0、預設關、buffer 0.95、估算含 system／instructions／工具定義 | auto_routing.md＋config.py（`default=0.95`、`enable_context_window_escalation`） | 🟢 |
| 10 | router 項目不宣告 context window，強制靠 pre-call checks | auto_routing.md〈Context window〉 | 🟢 |
| 11 | 分類器失敗退回 heuristic；引文「A plugin that is down degrades routing; it never fails the request」 | auto_routing.md 逐字 | 🟢 |
| 12 | 引文「describe TypeSafe's choice, not independently measured correctness」 | auto_routing.md 逐字 | 🟢 |
| 13 | assistant turns 例子（plan…should I execute／yes）、預設關、原因含外送 | auto_routing.md | 🟢 |
| 14 | 內建關鍵字有 tcp 無 udp、有 api 無 kafka | auto_routing.md〈Custom technical keywords〉 | 🟢 |
| 15 | Savings 基線＝最難 tier 最貴模型、扣 classifier 成本、可為負 | auto_routing.md〈Reported savings〉 | 🟢 |
| 16 | 舊 semantic auto router deprecated，底層是 aurelio semantic-router | auto_routing.md 表格＋litellm `auto_router.py` import | 🟢 |
| 17 | Foundry：「effective context window is the smallest…」、Balanced 1–2%、Cost 5–6%、Quality 不管成本、建議長 context 子集 | Foundry 文件（ms.date 2026-11-20）＋研究筆記 2026-12-11 讀取一致 | 🟢 |
| 18 | Bedrock：fallback model 當錨點、10% 例子 Nova Lite→Nova Pro | Bedrock 文件＋研究筆記一致 | 🟢 |
| 19 | Misguided：六個商用路由器、semantic matching 定義、vLLM SR AMI 最高、數學題例子、三個（多數兩個）模型；單回合英文基準題 | arXiv 2610.02762 v1 HTML §1、§4、§5.3、§8 | 🟢 |
| 20 | 自我檢查算術：100+16+6＝122 ≤ 128；128×0.95＝121.6 | 計算 | 🟢 |
| 21 | 程式碼：`RouteChoice` 低於門檻時 name、confidence 為 None | calibration.md 輸出 `RouteChoice(name=None, confidence=None, calibrated=True)` | 🟢（範例未執行，正文已註明） |

未驗證範圍：`pnpm astro check` 未跑（本機負載限制，任務指示不跑 build 類）；程式碼範例未執行。

## post-review

日期：2026-12-15。方法：另開乾淨 context 的審稿 subagent，只給兩篇正文、規劃表 Order 2 範圍卡與斷崖表、寫作指南，逐條對照範圍卡並冷讀。

結論：範圍卡「講」的項目全部做到（硬性篩選六條＋Foundry 反例、Bedrock／Foundry 品質旋鈕、semantic-router 0.x／1.x 門檻差異與「相似度不是成功機率」、Misguided semantic matching、決策模型當分類器、LiteLLM 七維評分器）；「讀完後讀者能」可達成；主圖放行與失敗路徑都到終點、與正文一致；斷崖 1→2（order 1 結尾已有「如果要自己做」）與 2→3（結尾〈下一步：有資料之後〉）到位。

修了什麼（中英同步）：
- 🔴「沒有標註資料」與合格清單評估集、校準集矛盾，且寫「唯一需要的標註」→ 開頭加一段界定「沒有標註資料＝不需要訓練路由器的大批偏好／品質標註，仍需兩份小資料」；tldr 改成「不需要訓練路由器用的標註資料」；刪「唯一」。
- 🔴「四個判斷」實為三個菱形 → 改「三個判斷」。
- 🟡 自我檢查 (c) 判準有「協定開銷」卻沒給值 → 題目加「協定開銷約 2k」、表頭註明 k＝1,000 token；答案改為 124k、只剩 4k 餘裕，95% 時排除。
- 🟡 分類器故障在程式碼沒有路徑 → `pick` 加 try/except，分類器出錯退回強基線並記 `cause=classifier_error`；正文補一句對應圖上「信心不夠」路徑。
- 🟡 程式碼：`PermissionError` 改自訂 `NoEligibleModel`、訊息補 permissions；退回時日誌記 confidence。
- 🟡 TypeSafe 首次出現沒解釋 → 括號註明是提供 Jev 的公司。
- 🟡 gateway 設定細節略越界 → 移除 `classifier_context_include_assistant_turns` 參數名，改述「讓分類器看到前一輪助理回覆的選項」；`keyword_tier_rules`、`custom_technical_keywords` 保留（範例用途，在括號內）。
- 🟡 一句兩個數字（v1.101.0 與 95%）→ 正文移除版本號（evidence 保留）。
- 🟢 harness、isotonic regression、budget ladder 首次出現補一句定義。
- 未改：圖例「依類別放行」與方框「選最便宜的」措辭不同（英文版圖例寬度放不下同詞，維持）；「無候選」檢查放在分類前與範圍卡順序不同，正文已說明理由，審稿人判可接受。

## post-polish

日期：2026-12-15。力度 standard、範圍 bounded（未刪內容）。掃描：`register-scan.sh`、`writing-phrase-ledger/scan-ledger.sh`。

- 長句（>60 字）：22 → 20 句，拆開頭四步長句與 Foundry 引文段；其餘多為含程式識別字或表格說明的句子，拆開會損失資訊，保留。
- 但書密度 6／79 段（7%），綠。引述區塊 0。
- 模板化轉折：2 處（「不是憑印象排的，而是…」「最危險的不是 import 失敗，而是門檻消失」），用法不同，未超過閾值，保留。
- 數字密度：4 段 ≥ 4 個數字（Foundry 品質帶、semantic-router 版本演進、校準段、自我檢查答案）；前兩者是版本／官方旋鈕值，自我檢查答案是算式本身，保留；校準段刪掉「只有兩個參數」。
- 一般英文術語：一般敘述的「router」改「路由器」（Foundry 長度段、Bedrock 例子、決策模型例子）；產品名、API 欄位、官方 UI 詞（fallback model、response quality difference、Platt scaling）保留。
- 台灣用語：`pnpm check:tw` 0 blocking、0 to review；phrase ledger 高風險用詞 0。
- 保真回讀：數字、引文、版本號、程式碼識別字未改；立場強度未降。
