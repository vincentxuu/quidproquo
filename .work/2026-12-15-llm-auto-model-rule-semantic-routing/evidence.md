# evidence：order 2 沒有標註資料的第一版（2026-12-15）

文章：`src/content/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing{,-en}.md`
本機副本：`/private/tmp/claude-501/s/536970037118/scratchpad/src/`（session 暫存）

## 動筆前補讀（範圍卡要求）

| 來源 | 管道 | 讀取程度 | 結果 |
|---|---|---|---|
| LiteLLM〈[Beta] Auto Routing〉https://docs.litellm.ai/docs/proxy/auto_routing | `curl` 官方 `.md` 版（68,574 bytes，last_updated 2026-12-14） | ✅ 全文 | 見下「與研究筆記差異」 |
| semantic-router v1〈Calibration and thresholds〉docs/user-guide/features/calibration.md | `gh api` raw（main） | ✅ 全文 8,799 bytes | `fit()` 用 Platt（預設）或 isotonic；不能用 stored utterances fit；三層門檻優先序 call > route > router；`evaluate()` 回準確率 |
| semantic-router〈migration-to-v1〉 | `gh api` raw | 🟡 關鍵段（threshold、class 對照表） | 「0.3 for OpenAI, 0.5 for FastEmbed」；1.0 無預設門檻 |
| semantic-router〈routes.md〉、〈quickstart.md〉 | `gh api` raw | ✅ | 安裝 `semantic-router[fastembed]>=1.0.0`；例句 5–20 條起步；測試／校準問題與 utterances 分開 |
| semantic-router 原始碼 | `gh api`：main `__init__.py`、`routers/base.py`；v0 `encoders/openai.py`、`__init__.py`；v0.0.72 `__init__.py` | ✅ | main 匯出 Route/IndexedRouter/DecisionRouter/Chain/Merge/load_router；`confidence_threshold: float | None = None`；v0 text-embedding-3-small threshold=0.3；v0.0.72 才有 RouteLayer |
| PyPI semantic-router、litellm | `curl pypi.org/pypi/<pkg>/json` | ✅ | semantic-router 最新 1.4.0（2026-12-08）；0.x 線最新 0.3.4（2026-11-09）；litellm 最新 1.113.5 |
| Dynamic LLM Routers are Often Misguided（arXiv 2610.02762 v1） | `curl` arXiv HTML，去標籤後讀 §1、§3–§5.4、§8、Table 1／7 | 🟡（附錄 A.4、C、F 未讀） | semantic matching 定義、vLLM SR 依類別路由 AMI 最高、數學題例子、「三個（多數情況兩個）模型」 |
| Microsoft Foundry〈What is model router〉 | `curl`（ms.date 2026-11-20） | ✅ | Balanced 1–2%、Cost 5–6%、有效 context＝池中最小、只依文字路由、45 個模型、管理員可限模型 |
| AWS Bedrock〈Intelligent prompt routing〉 | `curl` | ✅ | fallback model 是 anchor；10% 品質差例子；同家族恰好兩個模型；只對英文最佳化 |
| vLLM Semantic Router releases | `gh api` | ✅ | 最新 v0.5.0（2026-12-02），未變 |

## 與研究筆記（2026-12-11）不同之處

1. semantic-router 0.x 線不是止於 0.3.0：PyPI 有 0.3.4（2026-11-09）。正文只寫「0.x 每個 encoder 有預設門檻」，不寫 0.x 末版號。
2. LiteLLM Auto Routing：研究筆記只有 highlights。全文補到：
   - semantic auto router 已 deprecated（embedding 比對例句）；v2 預設 heuristic 七維、零 API 呼叫。兩個以上 reasoning markers 直接 REASONING。
   - 分類只讀「最後一則真人提問」並剝掉 `<system-reminder>`，system prompt 另外抽出餵部分維度（筆記沒有）。
   - router 項目本身不宣告 context window；強制靠 `enable_pre_call_checks` 與各 tier 部署的 `max_input_tokens`；`enable_context_window_escalation` 預設關（v1.101.0 起），估算含 system、instructions、工具定義，預設留 5%。
   - 圖片請求不送到宣告為純文字的部署（模型群組內預設開）。
   - LLM／JEV／custom classifier 失敗時退回 heuristic，「A plugin that is down degrades routing; it never fails the request」——是可用性失敗，不是政策失敗（正文用來區分兩種失敗）。
   - JEV「Probabilities describe TypeSafe's choice, not independently measured correctness」——支援「信心不是答對機率」。
   - Reported savings：基線＝最難 tier 中最貴的模型，扣掉 classifier 成本，可為負（換模型冷快取）。
   - `session_affinity` 預設 false（舊版預設 true）。
3. semantic-router v1 補到 calibration 的完整機制（Platt／isotonic、ECE、不能 fit stored utterances、route 層門檻）。研究筆記只有「`fit()` 後是校準機率」。
4. Misguided：筆記只有摘要層級；補讀 §5.3 的「source routing 只在實際成本計價時看起來好，改成每模型平均成本就輸或打平」與數學題例子。

## 寫作判斷（不進正文）

- 決策樹把「還有候選？」放在分類之前：硬性篩選後沒有候選就不必呼叫分類器（省成本、少一次資料外送）。強基線定義為「候選中最強的模型」，因此只要有候選就一定存在，失敗終點只有一個。
- semantic-router 範例用英文例句與 `BAAI/bge-small-en-v1.5`（官方 quickstart 的 encoder）；中文流量要換多語 encoder 並重新 fit。程式未執行，正文寫明依 1.4.0 文件 API、無執行輸出。
- 自我檢查的模型能力表是虛構情境（S／M／L），不是真實產品。

## 補查

- LiteLLM 舊 semantic auto router 與 aurelio semantic-router 的關係：docs（auto_routing_semantic.md）沒寫出處；`gh api` 讀 `litellm/router_strategy/auto_router/auto_router.py`，import `from semantic_router.routers import SemanticRouter`。正文寫「底層用的就是這個套件」。
- 參考資料 URL 6 個以 curl 確認 200（2026-12-15）。
