# 研究筆記：AI Auto Model（自動選模與 LLM 路由）

- 研究日期：2026-12-11（所有讀取日期同日，另註者除外）
- 用途：系列規劃 `.work/series-plans/llm-auto-model-routing.md` 的研究底稿。本檔是最終狀態，補讀結果已回填進各表。
- 精讀抽取紀錄（每個來源的原文引句、讀取紀錄、作者自列限制）：`deep-read/` 下六份
  - `products-a.md`：消費產品與 coding agent（ChatGPT、Copilot Auto／Fusion、Grok Build（原 Cursor）Router、OpenRouter、Claude Code、Kiro、Windsurf、Codex）
  - `products-b.md`：雲端與路由廠商（Bedrock IPR、AgentCore、Foundry model router、Not Diamond、Martian、semantic-router、vLLM SR、LiteLLM、Arch-Router）
  - `papers-a.md`：RouteLLM（論文＋部落格＋repo）、FrugalGPT、AutoMix、Hybrid LLM
  - `papers-b.md`：RouterBench、LLMRouterBench、RouterEval、兩篇綜述、Rerouting LLM Routers、Router-R1、LLMRouter
  - `eng.md`：快取、推理狀態、工具呼叫、線上評估、重試與 hedging、素材第三方文章核對、安全
  - `scan.md`：母群掃描（摘要層級，只用來決定讀哪些）
- 來源登錄：`sources.jsonl`（260 筆，含彙整時補讀與抽查的 8 筆）
- 素材（使用者提供，只當線索）：`source-report.txt`（下稱素材 A）、`source-guide-v1.txt`（下稱素材 B）

## 1. 子問題

1. 產品：主流 Auto 各看什麼訊號選模、讓使用者控制什麼、揭露什麼、怎麼計價？近兩年有哪些撤回或改版？
2. 方法：規則／語意、學習式、級聯三條路線各自的機制、資料需求與適用邊界？
3. 證據：獨立基準與 2024 後研究，對「路由器比固定用最好的單一模型划算」怎麼說？
4. 評估：該拿什麼基線、什麼指標判斷路由器值不值得？
5. 多輪與 agent：對話中途換模型，快取、推理狀態、工具呼叫會發生什麼？
6. 上線：fallback 與重試、決策日誌、shadow 與線上實驗、被操弄與治理。

## 2. 母群定義

**自動選模**＝在多個獨立 LLM（含同一家不同等級模型）之間，於每次請求或任務階段，由系統而非使用者決定由哪個模型處理；含「先便宜後升級」的級聯，也含同時決定 reasoning effort 的做法（OpenRouter、Gemini Apps 都把 effort 一起選）。

不算（鄰接類，只連結或一句帶過）：單一模型內部 MoE；只依健康度在同一模型的多個供應商端點間切換（端點路由，站上 OpenRouter／LiteLLM／Portkey 篇已講）；故障時換模型的 fallback（屬上線失效處理，order 8 只講它和路由的交互）；只依 metadata 不看內容的條件路由（Portkey conditional routing）；AutoML；多模型投票／critique 協作（Copilot Fusion 的 critique 模式）。

## 3. 掃描方法與結果

掃描細節與完整清單見 `deep-read/scan.md`。用了五種方法：

| 方法 | 來源 | 結果 |
|---|---|---|
| 分類目錄 | GitHub topic `llm-routing`／`llm-router`／`model-routing` 星數前 30；awesome list 四份（Not Diamond、ymoslem、dstripelis、wwdda） | 約 40 個開源專案（含停更 7 個） |
| 綜述 related work | arXiv 2502.00409、2603.04445 的分類 | 分類法：六範式（difficulty、preference、clustering、RL、uncertainty、cascade）＋ when／what／how 三軸 |
| 產品逐類搜尋 | Exa 搜消費、coding agent、雲端、API 聚合、gateway；中文「智能路由」「模型路由」、韓日歐 | 約 45 個產品（含中國雲 6、韓 2、日 2、歐 1） |
| 研究檢索 | arXiv export API 標題檢索（"LLM routing" 93、router AND LLM 54、"model routing" 63、cascade AND LLM 98，去重 253）＋awesome list 補標題不含關鍵字者 | 約 150 篇分十類（F1–F10） |
| 失敗與停更 | 官網現況、GitHub archived／pushed_at、官方 release notes | ChatGPT 撤回、Martian／Unify 轉型、Not Diamond legacy API 2026-12-16 停止、RouteLLM 等 2024 後停更 |

## 4. 覆蓋矩陣

維度判準：沿這個維度的不同值，讀者會得出不同的做法結論。

### 4.1 產品（order 1 選案）

| 維度 | 值 | 選入 | 缺口與處理 |
|---|---|---|---|
| 使用場景 | 消費聊天 | ChatGPT（含撤回）、Gemini Apps Auto | Perplexity Best 只到 highlights，正文不寫 |
| 使用場景 | coding agent | Copilot Auto＋Fusion、Grok Build Router（原 Cursor）、Windsurf Adaptive、Kiro Auto | Claude Code 無內容式 Auto，只有 opusplan（階段規則），寫成對照 |
| 使用場景 | 開發者 API／雲端 | OpenRouter Auto、Foundry model router、Bedrock IPR、阿里雲百煉智能路由 | Vertex AI Model Optimizer 疑似停在實驗版，正文一句帶過並標日期 |
| 路由依據 | 規則／健康度 | Copilot（健康＋複雜度）、Claude Code opusplan | — |
| 路由依據 | 學習式品質預測 | Foundry、Bedrock IPR（有論文 2509.06274）、Grok Build Router | — |
| 路由依據 | 社群行為訊號 | OpenRouter 2026-08 版（7 日花費） | 已被 2026-11 版取代，當成改版案例 |
| 透明度 | 顯示所選模型 | Copilot、OpenRouter（`model` 欄位＋metadata）、百煉（回應標注實際模型） | — |
| 透明度 | 預設隱藏 | Grok Build Router（Balance／Intelligence） | — |
| 生命週期 | 撤回／換引擎／停售 | ChatGPT 自動切換兩度撤回；OpenRouter 兩度換引擎；Martian、Unify 轉型；Not Diamond legacy API 停止 | Martian／Unify 只有「官網改了」的一手，沒有停售公告（⚪） |
| 地區／語言 | 非英語圈 | 百煉智能路由（一手） | 火山方舟、騰訊雲 CMR 只到 highlights；DeepSeek 智能模式、豆包 Auto 只有第三方。正文偏誤段寫明 |

### 4.2 方法（order 2–4 選案）

| 維度 | 值 | 代表作（讀取程度） |
|---|---|---|
| 決策時點 | 生成前預測 | RouteLLM ✅、Hybrid LLM ✅、Arch-Router 🟡、Bedrock IPR 論文 🟡 |
| 決策時點 | 生成後驗證（級聯） | FrugalGPT ✅、AutoMix ✅、Copilot Fusion cascade ✅ |
| 決策時點 | 多輪／序列 | Router-R1 🟡、GitHub Fusion 線上實驗 ✅ |
| 資料需求 | 零標註 | 規則、semantic-router ✅（README＋原始碼）、決策模型當分類器（站上已有篇） |
| 資料需求 | 偏好或品質標註 | RouteLLM、Hybrid LLM、Not Diamond custom router 🟡 |
| 資料需求 | 線上回饋 | PILOT 🟡、MixLLM 🟡、ParetoBandit 🟡、Ramp ✅、Cursor 🔎 |
| 證據方向 | 支持 | 各方法原論文、廠商自述 |
| 證據方向 | 反證 | RouterBench ✅、LLMRouterBench ✅、Misguided 🟡、Task-type gap 🟡、kNN 2505.12601 🟡、RouterEval 🟡、Rerouting 🟡 |

### 4.3 證據類型

| 類型 | 有 | 缺 |
|---|---|---|
| 獨立學術基準 | RouterBench、LLMRouterBench、RouterArena、Misguided、RouterEval | 多數用公開 benchmark，非真實流量 |
| 廠商自述（含線上數字） | GitHub Fusion、Cursor、OpenRouter、Databricks、Ramp、AWS | 沒有第三方重現 |
| 真實使用者實驗 | Databricks 800 人兩週交叉試驗（自述）、GitHub 線上實驗（自述） | 沒有獨立研究 |

## 5. 偏誤

1. **英語圈與美國廠商偏重**：一手讀到的非英語產品只有阿里雲百煉；中國消費端（DeepSeek、豆包）只有第三方轉述，不寫進正文事實。order 1 開頭要寫明。
2. **評估數字多是廠商自述**：產品端的節省率（AWS 30%／16–56%、OpenRouter 74%、Cursor 68%、Databricks 50%、GitHub 三分之一成本）都是自家資料、自選基準，正文一律標「廠商自述」並附條件。
3. **學術基準不是真實流量**：RouterBench、LLMRouterBench、Misguided 都用公開 benchmark；Misguided 作者自承「benchmark tasks may not resemble real user traffic」。
4. **時效**：本研究在一個產品快速改版的時點（OpenRouter 2026-11、Copilot Fusion 2026-12、Grok Build 改名、ChatGPT 2026-09 撤回），每篇動筆前要重查產品文件，正文寫「截至 YYYY-MM」。
5. **反證多為 2025–2026 新論文**：部分（Misguided、Task-type gap）尚未看到同儕審查或重現；只讀關鍵段，引用時寫明研究條件。
6. **單回合偏重**：多數基準與反證只評單回合；多輪的證據幾乎都是廠商自述（GitHub、OpenRouter、Cursor）。

## 6. 來源表（結論會靠它的來源）

完整 260 筆見 `sources.jsonl`；下表只列規劃會引用的來源。符號：✅ 讀過正文全文／🟡 部分（摘要、關鍵段或截斷）／🔎 只有搜尋片段／🔴 讀不到。讀取日期皆 2026-12-11。

### 6.1 產品

| 來源 | 程度 | 管道與備註 |
|---|---|---|
| OpenAI〈Introducing GPT-5〉 | ✅ | Exa 19,495 字元，剩餘為貢獻者名單 |
| OpenAI GPT-5 System Card 網頁版 | 🟡 | 摘要頁全讀，PDF 未讀；路由描述與上同 |
| ChatGPT release notes | 🟡 | r.jina.ai 存 364k 字元，以 auto-switch／router 等關鍵字讀 10 處；2025-12-11、2026-03-17、2026-09-14 三則原文已抽 |
| OpenAI Help〈GPT-6 and other models in ChatGPT〉 | 🟡 | 20,829 字元，關鍵字抽段 |
| GitHub Docs〈About Copilot auto model selection〉 | ✅ | 全文 |
| GitHub changelog 2025-12-10（VS Code GA） | ✅ | 彙整時 curl 補讀全文 |
| 其他 Copilot changelog（2026-05-20、07-01、09-14） | 🔎 | Exa highlights；短文，動筆時補讀 |
| GitHub Docs〈About Copilot Fusion〉 | ✅ | 全文 |
| GitHub Blog〈Copilot Fusion: #1 among coding agents〉（2026-12-07） | ✅ | 全文；廠商自述 |
| Grok Build Router 參考頁、help、Available models | ✅ | cursor.com/llms.txt 導向 docs.grok.com |
| Grok Build Models & pricing | 🟡 | 前 19,798 字元＋關鍵字 |
| Gemini Apps〈About Gemini models〉 | ✅ | 彙整時 curl 補讀 |
| Devin／Windsurf Adaptive 文件 | ✅ | 彙整時 curl 補讀主文 |
| Kiro Models | 🟡 | curl 16,529 字元，關鍵字讀 Auto 段；治理缺口那句（可路由到白名單外）只在 highlights 🔎，動筆前補讀 available-models 頁 |
| OpenRouter Docs Auto Router | ✅ | 34,066 字元分兩段讀完 |
| OpenRouter Blog 2026-11-06（New Auto and Auto Code） | ✅ | 全文 |
| OpenRouter Blog 2026-08-10（Wisdom of the Market） | ✅ | 全文 |
| OpenRouter Blog 2025-01-01（Not Diamond 測試） | ✅ | 全文（極短） |
| OpenRouter Insights〈How model routing works〉 | 🟡 | 前 17,983 字元；本頁 2026-09-24 更新仍寫 7 日花費版，與 docs 有時差 |
| Claude Code〈Model configuration〉 | 🟡 | 145k 字元，前 19,701＋關鍵字段 |
| Microsoft Foundry〈What is model router〉（更新 2026-11-20） | ✅ | 全文 |
| Microsoft Foundry〈model router with AI Gateway〉 | ✅ | 全文兩段 |
| AWS Bedrock〈Intelligent prompt routing〉 | ✅ | 全頁 |
| AWS ML Blog IPR GA（2025-04-22） | 🟡 | highlights 涵蓋表格與 Caveats |
| IPR 論文 arXiv 2509.06274 | 🟡 | 摘要＋部分結果 |
| AWS Bedrock AgentCore〈Model routing and fallback〉 | ✅ | 全頁 |
| 阿里雲百煉〈智能路由〉 | 🟡 | 彙整時 curl；讀概述、策略、備選集與定價表，後段程式範例未讀 |
| Not Diamond docs（What is／training） | ✅／🟡 | 首頁短文全讀，其餘 highlights |
| Martian docs | ✅ | 兩頁短文 |
| WIRED 2025-12-16、TechCrunch 2025-08-08 | 🔎 | 媒體；Altman 引文多家一致，X 原文未讀 |
| Cursor 社群論壇（員工回覆） | 🔎 | 只當反證線索 |
| Codex issue #34278 | 🔎 | 只當「Codex 無 Auto」的旁證 |

### 6.2 方法與基準

| 來源 | 程度 | 備註 |
|---|---|---|
| RouteLLM arXiv 2406.18665 v4（v1 對照） | ✅ | 56,127 字元，參考文獻段略過；v1 以關鍵字對照 |
| LMSYS RouteLLM 部落格 | ✅ | 9,747 字元 |
| lm-sys/RouteLLM README＋`gh api` | ✅ | |
| FrugalGPT 2305.05176 | ✅ | |
| AutoMix 2310.12963 v5 | ✅ | 正文全讀，附錄 C.2、E.1 後半略讀 |
| Hybrid LLM 2404.14618 | ✅ | 附錄 C.2 略讀 |
| RouterBench 2403.12031 v2 | ✅ | 62,416 字元三段讀完 |
| LLMRouterBench 2601.07206 | ✅ | 97,209 字元；圖中數字只引正文有述者。彙整時抽查 31.7%、−24.7% 原句一致 |
| RouterEval 2503.10657 | 🟡 | 前 38,700／133,125 字元（正文與 Table 1–3 全），附錄未讀 |
| 綜述 2502.00409 | 🟡 | 相關章節＋回查原研究 |
| 綜述 2603.04445（TMLR） | 🟡 | §1、§9 |
| Malekpour et al. 2411.04319（SQL routing） | 🟡 | 回查 Table 1 |
| Dynamic LLM Routers are Often Misguided 2610.02762 | 🟡 | 彙整時 curl 補讀摘要、§3、Table 1、附錄 A.3、Limitations；Table 1 數字與 products-b 片段一致 |
| Most of the LLM Routing Gap Is Task Type 2608.23023 | 🟡 | 彙整時補讀摘要與 Limitations 7.1 |
| When Simple kNN Beats Complex Learned Routers 2505.12601 | 🟡 | 摘要＋表格片段 |
| How Robust Are Router-LLMs?（EACL 2026） | 🟡 | 摘要＋Table 1 片段 |
| RouterArena 2510.00202 | 🟡 | §1、Conclusion、表格片段 |
| When LLM Routers Overpay 2602.03478 | 🟡 | 摘要 |
| False Floors 2610.01535 | 🟡 | 摘要 |
| Router-R1 2506.09033 | 🟡 | 主要段落 |
| Arch-Router 2506.16655 | 🟡 | 缺 15,993–24,000 字元（評估設定、Table 1） |
| aurelio-labs/semantic-router README＋原始碼 | ✅ | 三個 ref 的原始碼核對 |
| vLLM Semantic Router README、intro、2025-09 部落格 | ✅ | |
| LiteLLM auto routing／strategies 文件 | 🟡 | highlights；動筆 order 2、6 前補讀全文 |

### 6.3 工程

| 來源 | 程度 | 備註 |
|---|---|---|
| Anthropic Prompt caching | ✅ | 156k 字元，主文與表全讀，程式範例抽查 |
| OpenAI Prompt caching | 🟡 | 前 39,405 字元（含「Which settings affect the cached prefix」表） |
| GitHub Docs〈Optimizing your AI usage〉 | 🔎 | 「Preserve the cache」段；動筆 order 6 前補讀 |
| GitHub Blog〈Getting more from each token〉 | 🔎 | 同上 |
| Anthropic Building with thinking | 🟡 | 換模型段落全讀 |
| Anthropic Preserved thinking | ✅ | |
| OpenAI Reasoning models | 🟡 | 前 39,758 字元 |
| Anthropic Handle tool calls | ✅ | |
| Google SRE Book Ch.21 Handling Overload | ✅ | |
| Google SRE Book Ch.22 Cascading Failures | 🟡 | 重試相關段 |
| AWS Builders' Library〈Timeouts, retries and backoff with jitter〉 | ✅ | |
| Dean & Barroso〈The Tail at Scale〉 | 🟡 | hedged／tied 全段＋表 |
| Cost-of-Pass 2504.13359 | 🟡 | §2–3、Table 1 |
| Do NOT Think That Much 2412.21187 | 🔎 | 動筆 order 5 前補讀 |
| PILOT 2508.21141、MixLLM 2502.18482、ParetoBandit 2604.00136 | 🟡 | |
| Databricks Smart Router（2026-12-09） | ✅ | 廠商自述 |
| Ramp〈Thompson sampling model routing〉 | ✅ | 廠商自述 |
| Cursor〈How Cursor Router works〉 | 🔎 | 動筆 order 7 前補讀（可能已轉 docs.grok.com 網域） |
| Rerouting LLM Routers 2501.01818 | 🟡 | 摘要至 §7、§8、§10；附錄未讀 |
| OWASP LLM Prompt Injection Prevention Cheat Sheet | 🟡 | 全標題＋相關段 |
| LiteLLM prompt_caching／auto_routing（session affinity） | 🔎 | 動筆 order 6 前補讀 |
| Requesty 比較文（廠商） | ✅ | |
| 素材第三方文章 theaiengineering、willianpinho、llms.blog | ✅／🟡 | 只當線索，不列參考資料 |

## 7. 關鍵主張 → 來源（依規劃篇目）

| # | 主張（寫進文章的說法） | 來源（程度） | 證據類型 |
|---|---|---|---|
| 1 | GPT-5 路由器依對話類型、複雜度、工具需求、明確意圖選模，用使用者切換、偏好、正確性持續訓練 | Introducing GPT-5 ✅ | 廠商自述 |
| 2 | ChatGPT 自動切換：2025-12-11 Free／Go 移除；2026-09-14 Plus／Pro 退役 Instant→Thinking 自動切換，安全用途仍會切換 | ChatGPT release notes 🟡（原句已抽） | 官方公告 |
| 3 | 上線首日 autoswitcher 故障讓 GPT-5「seemed way dumber」 | TechCrunch 等轉引 Altman 🔎 | CEO 公開說法，媒體轉引 |
| 4 | Copilot Auto＝即時健康度＋任務複雜度兩套系統，沿自然快取邊界路由，付費方案 10% 折扣（2026-07 起是 AI credits 的 model cost 折扣） | GitHub Docs ✅、changelog ✅／🔎 | 官方 |
| 5 | Copilot Fusion：Single／Cascade／Critique；cascade 由唯讀 judge 打 1–5 分，≥3 接受；丟棄草稿不會還原已改的檔案 | Fusion Docs ✅、Blog ✅ | 官方 |
| 6 | 多模型下某家族同模型 turn 只有約 1/10 完整快取命中（單獨跑約 9/10）；預設保留 root 讓換模型 turn 從 52% 降到 37%；每輪重檢查比每 session 一次 churn 少 10.5%、成本多 7% | GitHub Fusion Blog ✅ | 廠商自述（線上實驗） |
| 7 | 「On multi-turn conversational tasks, no workflow beat the best single model」；離線強的 learned router 上線因忽略配額效應而輸 | 同上 ✅ | 廠商自述 |
| 8 | Grok Build Router（原 Cursor Auto 重新上線）：分類器依任務類型與複雜度選「品質相當中最省」；僅 Teams／Enterprise；預設隱藏所選模型（Balance／Intelligence） | Grok Build docs ✅ | 官方 |
| 9 | OpenRouter Auto 三代：2025-01 測試 Not Diamond meta model；2026-08-10 依 ~30 類任務＋過去 7 日社群花費；2026-11-06 起決策模型評 11 個面向＋即時價格、快取、benchmark，並同時選 reasoning effort | OpenRouter blog ×3 ✅、docs ✅ | 官方 |
| 10 | OpenRouter 自承「no router on the market beats the single best frontier model at every point on the cost and quality curve」 | 2026-11-06 blog ✅ | 廠商自述（反證） |
| 11 | Foundry model router：Balanced（品質差 1–2% 內挑最省）、Quality、Cost（5–6%）；45 個模型；有效 context＝池中最小；只依文字路由；每 1M input tokens 收 routing fee | Foundry docs ✅ | 官方 |
| 12 | Bedrock IPR：同家族兩模型，預測品質，fallback model 是決策錨點不是故障轉移；只對英文最佳化；不依應用資料調整 | AWS docs ✅ | 官方 |
| 13 | Gemini Apps Auto 在 Hydrogen 與輕量模型間選，並選 thinking level | Gemini Help ✅ | 官方 |
| 14 | 百煉智能路由 `auto-model-xxxx`：效果優先／成本優先、至少 2 個備選、回應標注實際模型、僅文本 | 百煉 docs 🟡 | 官方 |
| 15 | RouteLLM：學 P(強模型贏)，門檻 α 越高越偏弱模型；MF 在 MT Bench（Arena＋GPT-4 judge 擴增）CPT(50%)=13.40%、CPT(80%)=31.31%，random 為 49.03%／78.08%（2026-12-16 更正：79.93% 是 Table 2 MMLU 的值） | RouteLLM Table 1 ✅ | 作者實證 |
| 16 | RouteLLM 只用 Arena 資料時，MMLU 各 router ≈ random、GSM8K 全部比 random 差；作者歸因分佈外 | RouteLLM Table 2–3 ✅ | 作者實證（自承限制） |
| 17 | 部落格「85%／45%／35%」相對「全用 GPT-4」、只算 GPT-4 呼叫數；論文 Table 6 的倍數相對 random（3.66×／1.41×／1.49×，品質 95%／92%／87%） | 部落格 ✅、論文 ✅ | 兩個基準不能混用 |
| 18 | Hybrid LLM：「40% 少呼叫大模型、品質不降」只在 Llama-2 7b／13b 這種差距小的模型對成立；差距大時 40% 對應 10.3% 品質下降 | Hybrid LLM Table 1 ✅ | 作者實證 |
| 19 | FrugalGPT 98% 只在 HEADLINES（金價分類）一個資料集；其他兩個 73.3%、59.2%；價格是 2023-03 | FrugalGPT Table 3 ✅ | 作者實證 |
| 20 | AutoMix 自驗證只為 context-grounded 推理設計，不含事實問答與常識推理 | AutoMix 限制 ✅ | 作者自承 |
| 21 | RouterBench：KNN／MLP 只追平最佳單一模型，沒有顯著勝過 Zero router；級聯在 judge 錯誤率 >0.2 時快速劣化（judge 是模擬的） | RouterBench §5.3 ✅ | 獨立基準 |
| 22 | LLMRouterBench：最佳方法在追平 GPT-5 準確率下最多省 31.7%、最多 +4% 準確；多個 router 追不上 Best Single；OpenRouter（當時版本）−24.7%；簡單分群的 Avengers-Pro 近乎支配前沿；固定每資料集選一模型（Dataset Oracle）就接近學習式 router | LLMRouterBench §4.2 ✅（抽查一致） | 獨立基準 |
| 23 | 六個商用 router（OpenRouter 7 日版、Azure、Not Diamond、vLLM SR、Nadir、Orca）沒有一個贏過「在兩個選好的模型間隨機挑」的配對成本基線，有的落後 >10 個百分點；四種模式：difficulty blindness、length reversal、semantic matching、roster suboptimality | Misguided 2610.02762 🟡（Table 1、§3、附錄 A.3 已讀） | 獨立研究（未同儕審查） |
| 24 | 同一矩陣跑兩次，5.37% 的模型–題目配對分數不同；按任務類型事先固定選模就補回大部分可路由差距（29 題中 21 題） | 2608.23023 🟡 | 獨立研究，作者自承無 holdout |
| 25 | 調好的 kNN 追平或勝過學習式 router | 2505.12601 🟡 | 獨立研究 |
| 26 | RouterEval 的「超越最佳單一模型」是 oracle／r_o(p≥0.5) 模擬；實測 router 多數 V_B ≤ 1 | RouterEval §3、§5.3 🟡 | 獨立基準 |
| 27 | 換模型就要重建快取：OpenAI 文件把 `model` 列為影響快取前綴的設定；GitHub 文件「A different model can't reuse another model's cache」 | OpenAI caching 🟡、GitHub 🔎 | 官方 |
| 28 | 換模型時 Anthropic 丟掉新模型讀不到的 thinking block、不報錯不計費；OpenAI 跨模型家族省略 reasoning item | Anthropic ✅、OpenAI 🟡 | 官方 |
| 29 | 每次 fallback attempt 計一次 gateway invocation，模型推論費另計；串流開始後不能 fallback | AgentCore ✅ | 官方 |
| 30 | 每請求最多 3 次重試＋每客戶端 10% 重試預算，負載成長從近 3× 降到約 1.1×；五層各重試三次放大 243× | SRE Book ✅、AWS ✅ | 權威實務 |
| 31 | hedged request 在超過 p95 延遲才發第二個，額外負載約 5%；前提是唯讀複本 | Tail at Scale 🟡 | 經典研究 |
| 32 | confounder gadget 讓 RouteLLM 白箱 router 升級率多為 100%，黑箱可轉移，回答品質不降，perplexity 過濾可被規避；商用 router 也受影響 | Rerouting 🟡 | 獨立研究 |
| 33 | 只看準確率偏好推理模型、只看單價偏好輕量模型；cost-of-pass＝取得一次正確解的期望成本 | Cost-of-Pass 🟡 | 獨立研究 |
| 34 | Databricks 約 800 名工程師兩週交叉試驗：最長 session 成本近半、互動 session 少三分之一以上，退出率 <2% | Databricks blog ✅ | 廠商自述 |
| 35 | bandit 路由論文多用基準模擬回饋；MixLLM 線上訓練增益 0.5–1.2 個百分點；無閉環預算控制時成本可超標 6.9× | MixLLM 🟡、ParetoBandit 🟡 | 作者實證（模擬） |

## 8. 素材說法核對

### 8.1 被一手來源推翻

| 素材 | 說法 | 一手來源怎麼說 |
|---|---|---|
| A §1 表、§1 第三點 | OpenRouter Auto 現在依近 7 日社群花費選模 | 2026-08-10 版確實如此，但 2026-11-06 已換成決策模型評 11 個面向＋即時價格、快取狀態、benchmark（OpenRouter blog、docs） |
| A §5.4 | `from semantic_router import RouteLayer` | `RouteLayer` 只存在 0.0.x；0.1.0（2025-03）改名 `SemanticRouter`，1.x 再改 `IndexedRouter`（原始碼核對） |
| A §5.4 | `score_threshold=0.75` 是 text-embedding-3-small 起點 | 0.x 原始碼預設 0.3；1.x 沒有預設門檻、改名 `confidence_threshold` |
| A §6 | 依 p90 提早發出備援請求 | Tail at Scale 原文是 p95，額外負載約 5%；p90 是第三方部落格轉述 |
| 綜述 2502.00409（素材 A §3 引用） | 某方法「81% 請求送 GPT-4o」 | 原研究 81% 是 router 判 None 後退回 GPT-4o 的比例，加上直接選 GPT-4o 的 13%，實際約 94% 送 GPT-4o |
| 素材 A §2.2 表 | Not Diamond「曾驅動 OpenRouter Auto」、隱含仍是現役路由產品 | 官方用詞是 2025-01「testing out routing powered by Not Diamond」；Not Diamond legacy API 2026-12-16 停止處理請求 |
| 素材 B 第三章暗示 | Claude Code 等 coding agent 都有自動選模 | Codex 目前沒有 Auto（官方 issue 仍在請求）；Claude Code 現行文件沒有「用量門檻自動由 Opus 降到 Sonnet」，只有 opusplan 階段切換與可用性／安全 fallback |

### 8.2 部分正確、要補條件

| 說法 | 要補的條件 |
|---|---|
| RouteLLM「MT-Bench 省 >85%、MMLU 45%、GSM8K 35%，維持 GPT-4 95%」 | 相對「全用 GPT-4」、只算 GPT-4 呼叫數；MT Bench 用 judge 擴增的 MF（14% 呼叫）；論文主表在 MMLU、GSM8K 對應品質是 92%、87% 而不是 95%；GSM8K 35% 部落格正文沒有細節 |
| RouteLLM「五種 router」 | 4 種訓練出來的 router＋random 基線 |
| LLMRouterBench「混合或成本優先情境省約 32%、準確率不降」 | 31.7%；是「performance-cost 設定（13 個旗艦模型）中最佳方法、在追平 GPT-5 準確率時的最大降幅」；「混合／成本優先」不是原文 |
| LLMRouterBench「HybridLLM、FrugalGPT、OpenRouter 沒勝過最佳單一模型」 | 二元 router 被限定在 Qwen3-235B↔GPT-5；OpenRouter 用的是 2025-12 當時的平台池、不支援 τ²-Bench |
| 綜述「MF 只需 30% 強模型呼叫達 80% 品質增益」 | 80% 是 PGR（補回強弱差距的 80%），不是「80% 品質」；只在 MT Bench＋GPT-4 judge 擴增資料成立（CPT(80%)=31.31%）；random 是 78.08%（2026-12-16 重讀 Table 1 更正；原記 79.93% 是 Table 2 MMLU 的值），綜述的「78%」反而接近正確值 |
| FrugalGPT「最高 98%」 | 只在 HEADLINES 一個資料集 |
| RouterBench「有效路由器應優於任何單一模型」 | RouterBench 的門檻更嚴：要贏 Zero router（單一模型的機率混合凸包），而 KNN／MLP 沒做到 |
| RouterEval「router 能超越最佳單一模型」 | 是 oracle 模擬上限，實測 router 多數沒做到 |
| Copilot「10% 折扣」 | 2025-12～2026-06 是 premium request multiplier 折扣；2026-07 起改成 AI credits 的 model cost 折扣 |
| Cursor「Cost／Balance／Intelligence、預設隱藏所選模型」 | 產品已改名 Grok Build Router；三模式只在 Teams／Enterprise，個人方案只有 Cost；隱藏只適用 Balance／Intelligence |
| ChatGPT Auto 模式 | 已兩度撤回，現行只剩 Business 的 Higher intelligence、安全用途切換與額度用完的降級 |
| Bedrock IPR「省 30%」 | 「up to 30%」無條件；GA 部落格 16%／35%／56%（Meta／Nova／Anthropic，達強模型品質，AWS 內部資料）；論文 43.9%；現行支援表只列 Nova、Llama |
| AgentCore「每次 fallback 可能額外計費」 | 不是「可能」：每次 attempt 必計一次 gateway invocation，推論費另計 |
| vLLM SR「Envoy ExtProc＋BERT、公開測試版」 | 2025-09 狀態；現行 v0.5.0 正式 release、Envoy 選配、改為 decision model＋多種 signals |
| LiteLLM「路由偏規則式」「session affinity 預設關」 | 預設 heuristic 是規則式，但也有 LLM classifier、bandit；session affinity 預設關，但 v1.97.0 起 deployment affinity 預設開 |
| OpenRouter「隨對話進展重新挑選」 | 可以每輪重選，但官方寫明會克制換模型、優先改 reasoning effort、把快取狀態算進去 |
| 「最常出問題的是備援失效、靜默降質與重試風暴，而不是分類不準」 | 引用文章沒有和「分類不準」比較；「而不是」是素材自加 |

### 8.3 無法證實

| 說法 | 試過 |
|---|---|
| Not Diamond 何時正式採用、何時停用於 OpenRouter | OpenRouter 2025-01、2026-08、2026-11 三篇公告、docs 全頁 grep「Not Diamond」0 筆；只有第三方（aireiter）寫明 → ⚪ 確認無公開一手 |
| 日誌要記「路由分數、原本選擇」（素材 A 掛 [15]） | [15] 沒有這些欄位；一手旁證只有 OpenRouter metadata 的 `candidates`／`reason`。改寫成本站自己的設計建議，不掛來源 |
| 延遲回饋「數分鐘後才到、要設對帳時間窗」 | [16] 已讀段只有 60 秒、30 秒視窗；一手旁證 ParetoBandit 的非同步回饋（數小時）。改用 ParetoBandit |
| 「推理模型在難題產生更多 token」（素材無來源） | 補到一手：2412.21187（🔎，動筆前補讀）、cost-of-pass 2504.13359 🟡 |

## 9. 交叉表：來源之間的衝突（不選邊，寫法見規劃）

| 衝突 | 一方 | 另一方 | 處理 |
|---|---|---|---|
| 換模型是否等於丟快取 | GitHub：「can't reuse another model's cache」；Fusion 線上量到 1/10 vs 9/10 | LiteLLM（自述）：切換不是驅逐，切回時 97.4% 仍熱；router＋caching 比單一模型便宜 37–69% | 兩者不衝突：換去那一輪必重寫，切回時 TTL 內可用。order 6 用「換的頻率 × TTL」框架講 |
| circuit breaker 要不要 | 第三方文章、AgentCore 預設開 | AWS Builders' Library 持保留，改用 token bucket | order 8 並列兩種做法與條件 |
| OpenRouter Auto 現況 | Insights 頁（2026-09-24 更新）寫 7 日花費 | docs、2026-11-06 公告寫 11 因子 | 以 docs 為準，正文註明官方頁面有時差 |
| RouteLLM 現在還強不強 | RouterArena：2025 標準化排名第 2 | kNN 2505.12601：MF 與簡單基線差不多；LLMRouterBench：RouteLLM 67.67 > GPT-5 65.96 但遠低於 Oracle | order 3 並列，結論落在「依賴流量與訓練資料相近程度」 |
| Not Diamond 最低訓練樣本 | quickstart 15 | API reference 25 | 不寫具體數字 |
| Copilot Fusion GA 日期 | GitHub Blog 2026-12-07 寫 now GA | 第三方說 2026-10-28 | 只寫「2026 年底 GA」，動筆前查 changelog |

## 10. 五關檢查（依段）

| 段（對應 order） | ①一手 | ②作者主張 vs 實證 | ③時效 | ④反證 | ⑤飽和 | 結論 |
|---|---|---|---|---|---|---|
| 產品（0、1） | 過：每家至少一份官方文件全讀或主段讀過（Kiro 治理缺口那句待補讀） | 過：節省數字全標廠商自述；獨立對照 Misguided、LLMRouterBench | 過：2025-08～2026-12 | 過：ChatGPT 撤回、OpenRouter 自承、社群不透明抱怨、Misguided | 部分：英文關鍵字飽和；中文只讀到百煉一手，火山／騰訊雲 highlights、DeepSeek／豆包第三方 | 動筆前補讀 Kiro available-models、火山方舟；DeepSeek／豆包標偏誤不寫 |
| 規則與語意（2） | 過：semantic-router 原始碼、Foundry、Bedrock、vLLM SR | 過 | 過 | 部分：語意比對的失效引站上既有篇（相似 ≠ 相關）＋Misguided 的 semantic matching | 部分：LiteLLM 只 highlights | 動筆前補讀 LiteLLM auto routing 全文 |
| 學習式（3） | 過：RouteLLM、Hybrid LLM 全讀 | 過：實證數字附條件 | 過：kNN 2025、RouterArena 2025、LLMRouterBench 2026 | 過：Arena-only ≈ random、kNN 追平、類別偏誤 | 過：換「preference router」「win-rate router」「cost-quality router」三組，回來的都是已讀或同類 | 可動筆；kNN 篇動筆前補讀正文表格 |
| 級聯（4） | 過：FrugalGPT、AutoMix 全讀；Fusion 官方 | 過 | 過：AutoMix NeurIPS 2024、Fusion 2026 | 過：RouterBench judge 錯誤率、FrugalGPT 自承失敗案例、AutoMix 適用邊界 | 部分：2025–2026 cascade 論文（Cascade Routing ICML'25、conformal cascade）只到標題 | 動筆前補讀 Cascade Routing（ICML'25）與一篇 conformal cascade |
| 評估（5） | 過：RouterBench、LLMRouterBench 全讀 | 過 | 過 | 過：本段本身就是反證主體 | 過：中文兩組、calibration 一組都回到已知主題 | router 校準的專門研究查無（已試：Keenable 三組、arXiv API；結果只有 MoE 校準）→ ⚪；Misguided 動筆前補讀 §5–§7 |
| 多輪與快取（6） | 部分：Anthropic ✅、OpenAI 🟡；GitHub 快取段只有 highlights | 過：GitHub、LiteLLM 數字標自述 | 過 | 過：LiteLLM 切回仍熱 | 部分 | 動筆前補讀 GitHub〈Optimizing your AI usage〉、〈Getting more from each token〉、LiteLLM prompt_caching |
| 上線驗證（7） | 部分：Databricks、Ramp ✅；Cursor 方法文 🔎 | 過：bandit 論文標「模擬回饋」 | 過 | 過：GitHub learned router 上線輸、ChatGPT 撤回、ParetoBandit 6.9× | 部分：Shopify／Airbnb／Microsoft 工程文查無（已試：Exa 搜尋） | 動筆前補讀 Cursor 方法文 |
| 上線失效（8） | 過：SRE、AWS、AgentCore 全讀 | 過 | 過：Rerouting 2025、Robust Router-LLMs 2026 | 過：circuit breaker 爭議、gadget | 過 | Rerouting 附錄未讀，引用只用正文數字 |

## 11. 未關閉缺口（結局）

| 缺口 | 結局 | 試過 |
|---|---|---|
| Not Diamond 在 OpenRouter 的採用與停用時間 | ⚪ 確認無公開一手 | OpenRouter 三篇公告、docs grep、Not Diamond docs；只有第三方寫明 |
| Martian、Unify 的路由產品是否正式停售 | ⚪ | 官網首頁 fetch（一手：已無 router 字樣）、docs、GitHub org；無停售公告 |
| ChatGPT 路由撤回的內部原因（DAU 影響） | ⚪（只有 WIRED 匿名來源） | release notes、Help Center；官方只說使用者偏好預設聊天體驗 |
| router 校準的專門研究 | ⚪ | Keenable 三組關鍵字、arXiv export API |
| DeepSeek 智能模式、豆包 Auto 一手公告 | 待補（order 1 動筆前） | 已試：Exa 中文搜尋只回第三方；下一步：DeepSeek 官方 API 文件 news 頁、豆包官網更新日誌 |
| Cursor Router 方法文全文 | 待補（order 7 動筆前） | 已試：Exa highlights；下一步：web_fetch_exa、docs.grok.com 同名頁 |
| GitHub 快取兩篇、LiteLLM 文件全文 | 待補（order 2、6 動筆前） | 已試：Exa highlights；短文，fetch 即可 |
| Arch-Router 評估設定與 Table 1 | 待補（order 2 若引用其數字） | 已讀其餘段落 |

上表「待補」都是單篇動筆前的補讀，不影響篇目切分。

## 12. 工具降級紀錄

Groundlane MCP 本 session 未授權；jina `read_url`／`search_arxiv` 回 HTTP 402（額度不足）。改用 Exa `web_fetch_exa`／`web_search_exa`、Keenable keyless 搜尋、arXiv export API、`gh api`、`curl`（arXiv HTML、官方 `.md` 版、r.jina.ai）。沒有因工具失敗而標 🔴 的來源。

## 13. 站上既有文章盤點

既有篇已涵蓋的部分只連結、不重寫：

| 既有文章 | 已涵蓋 | 系列中由誰連過去 |
|---|---|---|
| `ai/2026-08-22-openrouter-model-routing` | OpenRouter 三層（換模型、換供應商、故障換模型）、BYOK、隱私 | order 0、1、8 |
| `ai/2026-08-22-litellm-gateway` | 路由、重試、fallback 三件事；預算與觀測 | order 0、8 |
| `ai/2026-08-22-portkey-ai-gateway` | fallback 策略樹、conditional routing | order 8 |
| `ai/2026-08-30-cloudflare-ai-gateway-model-control` | gateway 的 logging、cache、dynamic routing | order 7 |
| `ai/2026-08-30-coding-agent-provider-retry-policy` | 有界 retry 與 fallback | order 8 |
| `ai/2026-08-30-coding-agent-model-catalog-routing` | per-role 指定模型（靜態） | order 1、2 |
| `ai/2026-04-02-multi-model-routing-opensource-tools` | 開源規則式評分器、budget ladder | order 2 |
| `ai/2026-04-02-agent-cli-subscription-multi-model-routing` | 各 CLI 訂閱與手動切換 | order 1 |
| `ai/2026-06-04-agent-resource-rational-decisions` | cascade／router 的一段概述、Pareto 曲線 | order 4、5 |
| `ai/2026-06-04-tool-selection-at-scale` | semantic router 用在工具選擇 | order 2 |
| `ai/2026-06-04-semantic-similarity-retrieval-relevance-gap` | 語意相似 ≠ 相關 | order 2 |
| `ai/2026-03-12-query-classification-adaptive-routing` | RAG 查詢分類與動態選模 | order 2 |
| `tech/2026-10-22-ai-model-family-decision-models` | Jev、Clef 等決策模型（多家路由器的分類器底座） | order 2 |
| `tech/2026-08-24-ai-model-family-gpt` | GPT-5 即時路由器、OpenAI 回到分層 | order 1 |
| `ai/2026-10-21-cs2680-lecture-08-cost-latency-harness` | 成本拆解、關鍵路徑 | order 5 |
| `ai/2026-06-04-agent-change-rigorous-evaluation` | golden set、配對檢定 | order 5、7 |
| `ai/2026-03-12-self-reflection-llm-as-judge` | LLM-as-judge | order 4、7 |
| `ai/2026-08-22-cs224n-benchmark-evaluation` | benchmark 過期與污染 | order 5 |
| `ai/2026-04-02-agent-cli-cursor` | Cursor 計費、Auto 與 Cursor Router（推出中） | order 1 |

研究中發現既有文章可能過時（另走 post-update，不在本系列範圍）：
- `ai/2026-04-02-agent-cli-cursor`：Cursor Router 寫「推出中」；現況是 Auto 的重新上線版、限團隊方案，文件已轉到 Grok Build 網域。
- `tech/2026-08-24-ai-model-family-gpt`：可補 ChatGPT 2026-09-14 對 Plus／Pro 退役自動切換。
- `ai/2026-04-02-multi-model-routing-opensource-tools`：「Classifier routing 是目前主流」「超過三層分級只會增加錯誤率」兩句未見來源；LLMRouterBench（模型越多報酬遞減）可佐證後者方向，但原文沒有「三層」這個數字。
