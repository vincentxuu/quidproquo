# E2. 把設計判斷做成 agent skill：方法與本站個案

研究日期：2026-12-09。範圍：怎麼把「資訊圖表的設計判斷」寫進 agent skill、有什麼證據說它有效或無效，以及本站 `infographic-design` skill 的四輪實測紀錄。

---

## 1. 子題清單

| # | 子題 | 狀態 |
|---|---|---|
| E2-1 | Agent skill 的官方寫法：Anthropic Agent Skills（漸進揭露、description、評測先行）、OpenAI Codex skill 評測、AGENTS.md、Cursor rules | 已讀原文 |
| E2-2 | 公開的設計類 skill 怎麼寫：Anthropic `frontend-design`、`canvas-design`、`theme-factory`，以及官方部落格〈Improving frontend design through Skills〉 | 已讀原文 |
| E2-3 | 「品味」怎麼變成可執行的東西：可檢查規則（Draco 約束、lint）、知識庫 grounding、少樣本範例、LLM 當評審的可靠度 | 已讀 2024–2026 實證 |
| E2-4 | 本站個案：skill 演進史與四輪盲選實測 | 已讀本機檔案與 git |
| E2-5 | 反證：指令太多會變差、skill 沒被觸發、自己寫的 skill 沒用、自我修正原地打轉 | 已讀 2024–2026 實證 |

---

## 2. 來源表

讀取程度：✅ 讀過正文（至少方法與結果章節）／⚪ 整條管道試完仍無公開全文（補查紀錄見 gap-closure.md）。

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| S1 | Anthropic Engineering〈Equipping agents for the real world with Agent Skills〉 | 2025-10（2025-12 更新：開放標準） | 規範／作者主張 | ✅ 全文 | https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| S2 | Claude Docs〈Skill authoring best practices〉 | 現行版（2026-12 抓） | 規範 | ✅ 讀到「Executable code」之前，約 30k／41k 字；剩下的是腳本相關內容 | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices |
| S3 | Anthropic〈Improving frontend design through Skills〉（Rajasekaran、Wei、Bricken） | 2025-11-12 | 作者主張＋前後對照截圖（無量化） | ✅ 前半全文（9k／17.8k 字：問題、各維度提示詞、約 400 token 提示詞）；後半是 artifact 範例 | https://claude.com/blog/improving-frontend-design-through-skills |
| S4 | anthropics/skills `frontend-design/SKILL.md`（最後更新 2026-09-03，PR #1713「avoid generic design defaults」） | 2026 | 規範（實作檔） | ✅ 全文 | https://github.com/anthropics/skills/tree/main/skills/frontend-design |
| S5 | anthropics/skills `canvas-design/SKILL.md` | 2025 | 規範（實作檔） | ✅ 全文 | https://github.com/anthropics/skills/tree/main/skills/canvas-design |
| S6 | anthropics/skills `theme-factory/SKILL.md` | 2025 | 規範（實作檔） | ✅ 全文 | https://github.com/anthropics/skills/tree/main/skills/theme-factory |
| S7 | anthropics/skills `skill-creator/SKILL.md` | 2026 | 規範（實作檔） | ✅ 全文（485 行，用 grep 定位後讀相關段落） | https://github.com/anthropics/skills/tree/main/skills/skill-creator |
| S8 | OpenAI〈Testing Agent Skills Systematically with Evals〉 | 2025–26 | 規範 | ✅ 全文 33k 字已讀（含評分器段落）："a small set of 10–20 prompts is enough to surface regressions" | https://developers.openai.com/blog/eval-skills |
| S9 | agents.md 官網 | 2025– | 規範 | ✅ 全文 | https://agents.md/ |
| S10 | Cursor Rules 文件（cursor.com/docs 轉址到 docs.grok.com） | 2026 | 規範 | ✅ 全文 18k 字已讀："Start simple. Add rules only when you notice Agent making the same mistake repeatedly." | https://cursor.com/docs/context/rules |
| S11 | Vercel〈AGENTS.md outperforms skills in our agent evals〉（Jude Gao） | 2026-01-27 | 廠商評測（方法沒公開、題數沒寫） | ✅ 讀了 8.9k／13k 字，含完整結果表 | https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals |
| S12 | Li et al.〈SkillsBench〉arXiv 2602.12670（v3 2026-03；v4 2026-06） | 2026 | 實證（基準測試） | ✅ 方法、主結果、Finding 3–7、討論與限制（Exa 抓到的正文段落，涵蓋 v3 與 v4） | https://arxiv.org/abs/2602.12670 |
| S13 | Gloaguen et al.〈Evaluating AGENTS.md〉arXiv 2602.11988（v3 2026-09） | 2026 | 實證 | ✅ 摘要、設定、主結果、顯著性檢定表 | https://arxiv.org/abs/2602.11988 |
| S14 | Jaroslawicz et al.〈How Many Instructions Can LLMs Follow at Once?〉（IFScale） | 2025-07 | 實證 | ✅ 方法、衰退型態、逐模型表 | https://arxiv.org/abs/2507.11538 |
| S15 | Moritz et al.〈Formalizing Visualization Design Knowledge as Constraints〉（Draco） | 2018 | 方法＋展示 | ✅ OSF 預印本全文 https://osf.io/3eg9c | https://doi.org/10.1109/tvcg.2018.2865240 |
| S16 | Yang et al.〈Draco 2〉arXiv 2308.14247 | 2023 | 方法＋小型驗證 | ✅ 引言、知識庫章節、與 Draco 1 的比較 | https://arxiv.org/abs/2308.14247 |
| S17 | Gyarmati, Moritz, Möller, Koesten〈Structured Visualization Design Knowledge for Grounding Generative Reasoning and Situated Feedback〉arXiv 2512.20306 | 2025-12（html 版 2026-06） | 實證 | ✅ grounding 條件、生成實驗結果、觀察到的挑戰 | https://arxiv.org/abs/2512.20306 |
| S18 | Sinnona et al.〈Do LLMs Understand Data Visualization Principles?〉arXiv 2602.20084 | 2026-02 | 實證 | ✅ 偵測表（Table 1）、修正實驗（§6） | https://arxiv.org/abs/2602.20084 |
| S19 | Duan et al.〈UICrit〉UIST 2024，arXiv 2407.08850 | 2024 | 實證 | ✅ 少樣本實驗表、使用者研究（§5.3） | https://dl.acm.org/doi/fullHtml/10.1145/3654777.3676381 |
| S20 | Yuan et al.〈DesignRepair〉ICSE 2025，arXiv 2411.01606 | 2024–25 | 實證 | ✅ 知識庫結構、各步驟精確率表、使用者研究 | https://arxiv.org/abs/2411.01606 |
| S21 | Ghent Univ.〈Are LLMs ready to help non-expert users to make charts of official statistics data?〉arXiv 2510.01197 | 2025 | 實證 | ✅ 模組化提示詞設計、評分架構、Table 2 | https://arxiv.org/html/2510.01197 |
| S22 | 〈VisJudge-Bench〉ICLR 2026 | 2026 | 實證（基準測試） | ✅ 摘要、標註流程、§5.2 結果、限制 | https://proceedings.iclr.cc/paper_files/paper/2026/file/8a8b9c7f979e8819a7986b3ef825c08a-Paper-Conference.pdf |
| S23 | Haraguchi et al.〈Can GPTs Evaluate Graphic Design Based on Design Principles?〉SIGGRAPH Asia 2024 | 2024 | 實證 | ✅ 資料集、與人類分數的相關、敏感度、穩定度章節 | https://doi.org/10.1145/3681758.3698010 |
| S24 | Shin, Hong, Elmqvist〈Visualizationary〉TVCG 2025 | 2025 | 實證（n=13 縱貫研究） | ✅ 全文 https://arxiv.org/pdf/2409.13109v3 | https://doi.org/10.1109/tvcg.2025.3579700 |
| S25 | Shao et al.〈Do Language Model Agents Align With Humans in Rating Visualizations?〉IEEE CG&A 2025 | 2025 | 實證 | ✅ 全文 https://arxiv.org/pdf/2505.06702 | https://doi.org/10.1109/mcg.2025.3586461 |
| S26 | Choi, Lee, Jo〈Bavisitter〉IEEE VIS 2024 short | 2024 | 系統展示（無對照評測） | ✅ 全文 https://idclab.skku.edu/assets/Bavisitter.pdf | https://doi.org/10.1109/vis55277.2024.00032 |
| S27 | 〈Textual-to-Visual Iterative Self-Verification for Slide Generation〉arXiv 2502.15412 | 2025 | 實證 | ✅ 版面生成結果表（Table 2）與錯誤分析 §5.2 | https://arxiv.org/html/2502.15412v1 |
| S28 | 〈Revision Matters: Generative Design Guided by Revision Edits〉arXiv 2406.18559 | 2024 | 實證 | ✅ §5.1–5.2 自我修改 vs 人類修改 | https://arxiv.org/html/2406.18559v1 |
| S29 | 〈Is Feedback All You Need? Random Search vs Iterative Refinement for Parametric Icon Design〉IUI 2026 Companion | 2026 | 實證（小型） | ✅ 方法、結果、限制 | https://dl.acm.org/doi/full/10.1145/3742414.3794725 |
| S30 | Ge et al.〈AutoPresent〉arXiv 2501.00912 | 2025 | 實證 | ✅ 全文 https://arxiv.org/pdf/2501.00912 | https://arxiv.org/html/2501.00912v2 |
| S31 | Jiang et al.〈Artificial Hivemind〉NeurIPS 2025 D&B | 2025 | 實證 | ✅ §3 模型內重複、模型間同質 | https://arxiv.org/abs/2510.22954 |
| L1 | 本站 `.agents/skills/infographic-design/`（SKILL.md 72 行＋7 份 references，共 655 行） | 2026-12 | 個案（一手） | ✅ | 本機 |
| L2 | git log／`git show --stat`：af5fbd537、e42b2bcbf、ed1dea411、ea13ecd3f、8cf0f4d34、e44a1199b | 2026-12-07～08 | 個案 | ✅ | 本機 |
| L3 | `.work/gate-trial{,2,3}/`（blind_key、gate_v2/v3、A/B/X/Y 的 notes／plan） | 2026-12-08 | 個案 | ✅ | 本機 |
| L4 | `.work/concept-l07-maint/`（brief.md、S02/S03/S10/S22 note.md） | 2026-12-08 | 個案 | ✅ | 本機 |
| L5 | `.work/infodesign-collect/`（BRIEF.md、index.md、review/ 11 張圖） | 2026-12-07 | 個案 | ✅ 文字檔；review/ 的圖沒逐張開 | 本機 |

---

## 3. 各子題的發現

### E2-1 官方怎麼教寫 skill

**主張 1：skill 是分三層載入的資料夾。** 名稱和 description 一直放在 context；觸發後才讀 SKILL.md；附檔要用到才讀。
- 證據類型：規範與作者主張，沒有附評測。
- 原文：「This metadata is the **first level** of _progressive disclosure_ … The actual body of this file is the **second level** … additional linked files are the **third level**」（S1）。
- 寫法限制（S2）：SKILL.md 本文建議「under 500 lines」；附檔只往下連一層，因為「Claude might use commands such as `head -100` to preview content rather than reading entire files」；超過 100 行的附檔要在開頭放目錄。
- 對照本站：L1 的 SKILL.md 72 行，7 份 references 都直接從 SKILL.md 連出去，深度只有一層，符合這兩條。works-catalog.md 有 149 行，開頭有分節標題，但沒有獨立的目錄。

**主張 2：description 決定 skill 會不會被叫起來，而且模型傾向少用 skill。**
- S2：「Claude uses it to choose the right Skill from potentially 100+ available Skills」；要用第三人稱，寫出「做什麼」和「什麼時候用」。
- S7（skill-creator）：「currently Claude has a tendency to "undertrigger" skills … please make the skill descriptions a little bit "pushy"」。
- S8（OpenAI）：name 和 description「are the primary signals Codex uses to decide _whether_ to invoke the skill at all … If these are vague or overloaded, the skill won't trigger reliably」。
- 限制：三家都是作者主張。觸發率的實際數字只有 Vercel（S11）提供，見 E2-5。

**主張 3：先做評測再寫 skill，用「兩個 Claude」反覆修。**
- S2 的「Evaluation-driven development」：先不用 skill 跑代表性任務 → 記下失敗 → 做 3 個情境 → 測基準線 → 寫最少的指令 → 迭代。原文：「Create evaluations BEFORE writing extensive documentation.」
- S2 也承認：「There is not currently a built-in way to run these evaluations.」
- S7 處理主觀任務的方式：「Subjective skills (writing style, design quality) are better evaluated qualitatively — don't force assertions onto things that need human judgment.」要嚴格比較兩版時，有一套 blind comparison：「give two outputs to an independent agent without telling it which is which」。
- S8 把評測拆成 outcome／process／style／efficiency 四類，並要求「Keep this list small and focused on must-pass checks」。

**主張 4：自由度要配合任務有多脆弱。** S2 的比喻：兩側是懸崖的窄橋要給精確指令；沒有危險的空地只要給方向。設計判斷屬於「Multiple approaches are valid / Decisions depend on context」，應該是**高自由度**的寫法。另外 S7 提醒：「If you find yourself writing ALWAYS or NEVER in all caps … that's a yellow flag」，要把理由講出來。

**其他 agent 的規則檔：**
- AGENTS.md（S9）：一個 markdown 檔，「a README for agents」；大型 monorepo 可以每個子專案各放一個，「the closest one takes precedence」。它是**每輪都載入**，不需要觸發。
- Cursor rules（S10）：四種載入方式，`alwaysApply`、依檔案路徑 `globs` 自動附加、agent 看 `description` 自己決定、手動 `@` 呼叫。第三種就是 skill 的觸發機制，前兩種不需要模型判斷。
- 小結：各家都在「一直載入（穩定但佔 context）」和「需要時才載入（省 context，但可能沒被叫起來）」之間取捨。本站同時用兩種：CLAUDE.md 一直載入，`.agents/skills` 需要觸發。

### E2-2 公開的設計類 skill 怎麼寫

| skill | 規則形式 | 範例 | 反模式 | 驗收 |
|---|---|---|---|---|
| frontend-design（S4，2026-09 版） | 角色設定（design studio 的設計主管）＋原則段落。不給固定配色，要求「specific to this brief」 | 沒有圖例；用文字描述合理的做法 | **列出 5 種 AI 常見預設**（奶油底＋襯線＋陶土色、黑底＋螢光綠、報紙風、SaaS 卡片、全大寫眉標等），說明「they are defaults rather than choices」 | 兩段式：先做 design plan（4–6 個色票、字型、ASCII 線框），再「review that plan against the brief」，判斷標準是「work through a similar prompt to see if you arrive somewhere similar」；動手時截圖自評：「a picture is worth 1000 tokens」 |
| canvas-design（S5） | 先寫一份「設計哲學」宣言（4–6 段），再照它畫 | 5 個濃縮的宣言範例（Concrete Poetry 等） | 「Never … cartoony or amateur」 | 最後一步假設使用者已經嫌過：「It isn't perfect enough」，要求再精修，**不准加新東西**：「If the instinct is to call a new function or draw a new shape, STOP」 |
| theme-factory（S6） | 10 組預設主題（色票＋字型配對） | `theme-showcase.pdf` 給使用者看 | 無 | **讓使用者選**：「Ask for their choice … Wait for selection」 |
| 官方部落格（S3） | 把美感拆成**可以寫成程式碼的維度**：字型、配色主題、動態、背景 | 每個維度一段提示詞，附前後截圖 | 「Never use: Inter, Roboto, Open Sans, Lato」 | 沒有量化指標，只有前後截圖 |

重點觀察：
1. **問題的名字叫 distributional convergence**（S3）：「Safe design choices … dominate web training data. Without direction, Claude samples from this high-probability center.」Artificial Hivemind（S31）在文字上量到同樣的現象：同一模型 50 次回答，79% 的題目平均相似度 >0.8；不同模型之間相似度 71–82%；「Write a metaphor about time」25 個模型只聚成兩群（時間是河、時間是織工）。資訊圖找隱喻時應該會遇到同樣的事（推論，沒有直接研究）。
2. **提示詞要寫在「對的高度」**（S3）：避免兩個極端，一端是寫死 hex 色碼的低高度，一端是「假設大家有共識」的空泛原則。
3. **反模式比正面規則更具體。** frontend-design 從 2025 版演進到 2026-09 版，主要增加的就是「AI 生成設計目前會聚集在哪些特徵」的清單（S4 commit 訊息：「avoid generic design defaults」）。
4. **讓人來挑**：theme-factory 讓使用者從展示頁選主題；frontend-design 要求先提出設計方向並「confirm with the client」。本站第四輪的「小稿給使用者挑」是同一種做法。
5. 這些官方設計 skill 都**沒有公開評測數字**，S3 只有前後截圖。

### E2-3 「品味」怎麼變成可執行的東西

可以分成四種形式，各自的證據：

**(a) 形式化約束（lint、constraint solver）：Draco。**
- 做法：把設計準則寫成 hard constraints（無效設計）和 soft constraints（加權偏好），用 Answer Set Programming 求出成本最低的設計（S15、S16）。權重可以手調，也可以從感知實驗的成對排序學出來。
- 證據：Draco 2 從 Kim & Heer 資料取 100 對圖，與 Draco 1 的排序一致 86%；不一致的案例中，Draco 2 的選擇都和受試者一致（S16）。樣本小，作者也說「even slight weight changes … can lead to very different results」。
- 限制：只涵蓋 Vega-Lite 類的數據圖規格（mark、encoding、scale）。**概念圖、隱喻、插畫的判斷都在它的表示範圍之外。**
- 本站對照：`check:diagram-geometry`、`check:diagram-text` 屬於這一類（L2 中的 2541931bf、40be35418），擋的是線的幾何和字疊字，不判斷「好不好懂」。

**(b) 結構化知識庫＋檢索（grounding）。**
- S17（2025-12，Moritz 團隊）：781 條設計準則，每條分成標題、描述、情境、建議、相關準則。3 個模型 × 35 個需求 × 2 種任務 × 3 種圖表語法 × 有無 grounding，共 1,260 次生成，配成 613 對。**有 grounding 的 VisJudge 分數平均 +0.125（95% CI +0.095～+0.155）**，70.8% 的配對勝出、19.9% 落敗。各維度中「design style」+0.441、「insight discovery」+0.352，但「data fidelity」−0.066。
- 原文：「the retrieved guidance fixes the chart family or analytical strategy while leaving finer design choices unresolved」。
- 限制：評分用的是 VisJudge 模型，不是真人；每次 grounding 要約 16 萬 token；只有數據圖。
- S20 DesignRepair（ICSE 2025）：把 Material Design 3 拆成元件層和系統層知識庫，再各自分成 soft（建議）和 hard（do/don't）約束。修復成功率：hard 約束 92.3%／88.0%，**soft 約束只有 70.4%／67.7%**。26 人盲評 20 組前後對照，吸引力平均從 3.04 升到 3.92（Wilcoxon p≈7e-9）。但 **20.1% 的評分者偏好修改前的版本**，理由是「certain soft constraint repairs were subjective」。
- S21（2025）：在提示詞加「視覺化原則＋常見錯誤＋檢查清單」，o1 的視覺分從 7.50 升到 7.80，但程式碼和資料分**略降**（8.97→8.91、7.37→7.03）。讓 Claude 3.7 看自己的圖修 25 輪，視覺分升到 8.90；兩者合併 9.05。只有 25 題，作者沒做顯著性檢定。
- S18（2026-02）：用 Draco 的 57 條原則當標準答案，問 LLM 圖有沒有違反原則。最好的 Gemini-2.5-Flash，F1 在合成資料只有 0.678、真實資料 0.743；小型開源模型 <0.22。**修正**比偵測容易：指定一條原則要求修，成功率 86–94%，但「neither model consistently makes selective edits」，修一條常常動到別條。

**(c) 少樣本範例／參考作品。**
- S19 UICrit（UIST 2024）：7 位設計師對 983 個 UI 寫了 3,059 則評論。**8-shot、依視覺與任務相似度挑範例**，加上座標式 visual prompting，評論品質從零樣本的 0.31 升到 0.48（+55%，p=5e-4），人類是 0.75。6 位專家盲評，67% 偏好少樣本版。設計師之間的一致性也只有 Fleiss κ=0.29。範例挑法有差：8-shot 視覺＋任務相似 0.58 ＞ 只看任務相似 0.42 ＞ 只看視覺相似 0.38（Table 4，6 個 UI）。
- 注意：UICrit 測的是**評論**，不是**生成**。「給生成者看參考圖，成品會不會變好」，我沒找到資訊圖或概念圖的對照實驗；最接近的是 Prompt4Vis（text-to-vis 的範例挑選，挑法比隨機好 50% 以上，但輸出是 DV 查詢，不是視覺品質）。**這是缺口**，見 §4。

**(d) LLM 當評審（rubric、冷讀）。**
- S22 VisJudge-Bench（ICLR 2026）：3,090 個專家標註樣本。**GPT-5 和人類評分的相關只有 0.428，MAE 0.553**；美感三個子維度的相關只有 0.177–0.408。多數模型會灌分（人類平均 3.13，Claude-3.5-Sonnet 3.87）。用領域資料微調可以把相關拉到 0.687。
- S23（2024）：在對齊、重疊、留白三個原則上，GPT-4o 和人類評分的相關高於啟發式指標，擾動越大越準。但測的是「刻意弄壞的版面」，不是「兩張都及格的圖誰比較好」。
- S25（2025，只讀摘要）：agent 能不能模擬人類評分，取決於專家事前對假設有多大信心；「simulation may only serve as complements and cannot replace user studies」。
- 小結：LLM 評審適合抓**明顯的錯**（重疊、對齊、違反特定原則），**分辨品味高低不可靠**。本站的「冷讀」問的是「你看出什麼重點」，屬於理解檢查，不是美感評分。這樣用比較符合 LLM 評審的能力範圍（推論）。

### E2-4 本站個案

#### 演進史（只寫 git 與檔案裡有的）

| 日期 | commit | 改了什麼 | 起因（commit message 原文摘要） |
|---|---|---|---|
| 2026-10-20 | 4b8ffe8d9 | diagram：46 種圖型 skill、逐步播放、自動檢查 | — |
| 10-24、11-19 | 2541931bf、40be35418 | `check:diagram-geometry`、`check:diagram-text` 接進 verify | 可檢查的規則先做成 lint |
| 12-07 | af5fbd537 | explainer-video skill，引擎移入版控 | 流程只存在 `.work/video-trial/` |
| 12-07 | e42b2bcbf | **新增 infographic-design**：核心五則、七步流程、6 份 references | 影片畫面「字裝在圓角框裡」，「被評為醜、不專業」；「用這套規則重畫 L01 的 4 張靜態稿，已確認方向可行」 |
| 12-07 | ed1dea411 | 新增 works-catalog：92 件作品、AI 主題速查 14 招 | 原本「只拆解了 RE:LAB 一家」 |
| 12-07 | ea13ecd3f | diagram 加「步驟 0 定問題」、非框線圖形式、冷讀；post-review 加三項 | 文章配圖「只管挑哪種框線圖」 |
| 12-08 | 8cf0f4d34 | 步驟 4 加「先用 Read 打開參考圖再畫」 | 「只照 works-catalog 速查表的形式名稱就動手，沒打開參考圖，成品退回灰框灰字」 |
| 12-08 | e44a1199b | **新增「重點圖：先發散再精修」**（插畫、3–4 件 studio 參考、各出一張小稿、對照圖給使用者挑、精修六關） | 「四輪盲選實測：只檢查欄位的舊關卡全過，成品仍輸給沒有關卡的版本」 |

#### 四輪實測

共同條件：題目都是 CS329Z L07 記憶文章的配圖；評審是使用者一人盲選（`blind.png`＋`blind_key.txt` 只記位置對應）；每組各產出一張。各組 notes.md 的 `TIMING elapsed` 是秒數。

| 輪 | 題目段落 | 兩組 | 差別 | 結果（來源：SKILL.md「實測依據」段） | 耗時 |
|---|---|---|---|---|---|
| 1 | p.14–22 記憶類型 × 位置 | A：無關卡／B：舊關卡（`plan.json`：question、references、encoding、moves、`approved` 欄位） | B 多了「填參考與做法」的表單關卡 | **B（有關卡）輸**：「關卡全過、成品仍輸給沒有關卡的版本」 | A 168s／B 134s |
| 2 | p.42–49 MemGPT 分層 | A：無 gate_v2／B：gate_v2（G1 物件對照表、G2 每個維度附原文行號、G3 冷讀最多 3 輪、G4 交件寫搬了什麼） | 關卡改成檢查**判斷**，不只檢查欄位有沒有填 | **B 贏** | A 240s／B 367s |
| 3 | p.50–66 偏好更新的維護 | X：gate_v2／Y：gate_v3（多了 G0「不讀字也看得出結論」、G2.5「主角不能是方框加箭頭」，要從 metaphor-catalog 挑實物） | 加兩關 | **Y 贏**；但「三輪成品都還是方框技術圖」 | X 191s／Y 309s |
| 4 | 同第 3 輪 | 4 件 studio 參考（S02 Yahoo キキクル、S03 Nigel Holmes、S10 Fragapane、S22 Grundy）各出一張小稿，**改用獨立 SVG 插畫**（可用任意顏色、曲線、CC0 素材），每張 5–8 分鐘、只交一版 | 畫法、參考來源、發散流程、讓使用者挑，四項一起換 | 使用者評「好多了」（沒有 A/B 對照組） | 沒記 |

檔案裡看得到的細節：
- 第 1 輪 B 組的 notes 寫「尚未做 G3 的 subagent 冷讀」，A 組做了冷讀。也就是說，**有關卡的那組反而少做了一個驗證步驟**。關卡把注意力放在填表，沒放在驗證。
- 第 2 輪起冷讀確實改了圖：第 3 輪 X「第 1 輪漏掉『兩條都貼是錯的』，加小標後第 2 輪三點全對」；Y 冷讀 3 輪，「主要物件都說是便條／時間軸」。
- 兩組在自評弱點都承認被**畫法**卡住：Y「仍須在 ```diagram 的限制內畫（dg-* 類別、無字面色）」；X「版面仍是三欄方框，視覺上偏框＋箭頭」。e44a1199b 的 commit 也寫：「```diagram 擋字面色、圖片與自由形狀，tech 參考本身也是方框圖，只能搬到版面骨架」。
- 第 4 輪四張小稿的 note.md 都有誠實的「最大弱點」：S02「黑與紅並非真的有嚴重度順序…借用危險度階梯有點勉強」；S03「水只是裝飾」；S10「早上葉的線數沒有資料依據」；S22「隱喻只當成容器，沒有發揮成機制」。換句話說，**「重點看得出來」「每個維度有資料」這兩關在小稿階段還沒通過**，所以 SKILL.md 把它們放在「精修」階段。
- 關卡越多越花時間：第 2、3 輪有較多關卡的組多花 53–61%（367 vs 240、309 vs 191 秒）。第 1 輪反過來，有關卡的組較快（134 vs 168）。

#### 還沒拆開測的變因（SKILL.md 自己也寫了「四項是一起改的，哪一項最關鍵尚未拆開測」）

1. **畫法**：```diagram 元件 vs 自由 SVG 插畫。可能是最大的變因，因為前三輪都被「無字面色、無曲線」擋住。
2. **參考來源**：tech 圖解（本身是方框圖）vs studio／編輯部作品。
3. **發散**：一次一張 vs 四件參考各出一張。
4. **人來挑**：agent 自評 vs 使用者從對照圖選。
5. 其他沒控制的變因：
   - 每輪題目段落不同（第 1、2、3 輪各換一段），難度沒有對齊。
   - 評審只有一人。
   - 每組只出一張，看不出變異：同一關卡再跑一次，結果可能翻盤。
   - 第 4 輪沒有對照組：「好多了」是和前三輪的成品比，不是和同題的無關卡版比。
   - 第 2、3 輪有關卡的組花了更多時間，「多花時間」本身就可能是原因。

### E2-5 反證

| 反證 | 證據 | 跟本站的關係 |
|---|---|---|
| **skill 常常沒被叫起來** | Vercel（S11）：56% 的案例 skill 從沒被呼叫；預設情況下有 skill 和沒文件一樣是 53%；在 AGENTS.md 明講要用之後升到 79%；改成 8KB 文件索引直接放 AGENTS.md 則是 100%。措辭改一點結果就大幅變動，例如「invoke first」漏改 `next.config.ts`，「explore first」改到了。**限制**：廠商評測，題數沒公開，作者自己的產品也是受益者。任務是「模型不知道的新 API」，不是設計判斷。 | infographic-design 的 description 列了很多觸發詞，也在 diagram、explainer-video、post 等 skill 裡被點名。被點名就是 Vercel 說的「explicit instruction」路徑 |
| **自己生成的 skill 沒用，甚至更差** | SkillsBench（S12）：curated skills 平均 +16.2pp（v3，7 組）／+16.6pp（v4，18 組）；模型自己寫的 skill 平均 −1.3pp（v3）。v4 先用 skill-creator 產生 skill 包再解題，三組都**低於**不用 skill：−8.1、−11.3、−11.5pp。原因：「packs the solver never discovers … confidently wrong pack content」 | 本站的 skill 是 agent 寫的，但每一版都根據使用者的實測回饋修改。這比較接近「人類策展」，不是 SkillsBench 的「自己生成」條件（推論） |
| **越長越多反而越差** | SkillsBench：同時給 4 個以上 skill 只 +5.9pp，2–3 個 +18.6pp；「comprehensive」級的 skill −2.9pp，但 N=140，且是分層觀察，不是隨機分派。IFScale（S14）：指令密度到 100 條時多數模型還在 80–98%，250 條後明顯下滑；小模型 50 條就掉到 54–78%；**漏做（omission）遠多於改錯** | infographic-design 本文 72 行＋references 655 行，checklist 21 項，加上精修六關。單次觸發要遵守的規則數十條，還沒到 IFScale 的危險區，但第 1 輪「填完表就以為做完」可能就是漏做型錯誤（推論） |
| **context 檔不一定有幫助** | Gloaguen（S13）：LLM 生成的 AGENTS.md 對成功率沒有顯著影響（p=0.87、0.37），成本 +20–23%；人寫的 +2.4%（p=0.21，不顯著）。「repository overviews … are not helpful」，但「instructions in the context files are well followed」 | 支持「寫具體指令，不寫概述」。本站核心五則屬於具體指令 |
| **規則加進提示詞有副作用** | S21：加入設計原則後視覺分 +0.3，但資料正確度 −0.34。S17：grounding 後 data fidelity −0.066。DesignRepair：soft 約束修復率最低，20% 的人偏好修改前的版本 | 本站的 G2「每個維度要有資料」就是用來防「美化後亂編」 |
| **自我修正會原地打轉** | Revision Matters（S28）：模型自我修改 3 輪，FID 幾乎不變，「echo chamber」；第 1 輪換成人類修改，FID 從 23.2 降到 17.1。Slide 自我驗證（S27）：**只看 JSON 文字自查，沒有改善，有些項目還變差**（visual appeal 2→1.8），渲染成圖再查才進步。Icon 設計（S29）：在 5 個候選的預算下，**隨機產生 5 個挑最好的**和自我修正打平或更好（Sadness 8.27 vs 3.93）。AutoPresent（S30）：自我精修有幫助，但第一輪貢獻最大 | 本站：第 1 輪「表單關卡」相當於「文字層自查」；第 4 輪「多件參考各出一張，讓人挑」相當於「generate-and-filter＋人類在早期介入」。和 S28、S29 的方向一致，但本站只有一次觀察 |
| **LLM 評審不可靠** | VisJudge（S22）相關 0.43；UICrit 人類之間 κ=0.29；S18 偵測違規 F1 ≤0.74 | 冷讀只能當「理解有沒有傳達」的檢查，不能拿來取代使用者的美感判斷 |
| **checklist 形式化，成品沒變好** | 沒找到專講「設計 checklist 形式化」的研究；最接近的是 S27（文字層規則自查無效）和 S12（自己寫的程序知識讓表現變差）。本站第 1 輪是直接的一次觀察 | 第 1 輪就是這個現象 |

---

## 4. 衝突與未解

1. **「一直載入」vs「需要時才載入」**：Vercel（S11）說放在 AGENTS.md 一直載入完勝 skill；Anthropic（S1、S3）主張 skill 按需載入，省 context。Gloaguen（S13）則說一直載入的 context 檔不一定有用，還會增加成本。三者的任務都不一樣（新 API 文件、設計美感、修 bug），不能直接比。
2. **「規則寫具體」vs「別寫死」**：S3 反對寫死 hex 色碼，S4 卻列了具體的色碼與字型當反模式；S7 說避免全大寫的 ALWAYS／NEVER，S2 的範例裡又建議用「MUST filter」加強語氣。
3. **加規則有沒有用**：S17 grounding 70.8% 勝出；S21 加原則的效果小，還有副作用；SkillsBench 說 comprehensive 版變差。差別可能在「檢索出少數相關規則」和「全部塞進去」（推論，沒有直接對照）。
4. **參考圖對「生成」有沒有幫助**：UICrit 只證明對「評論」有幫助。對資訊圖生成的效果，目前只有本站第 4 輪一個沒有對照組的觀察。**我沒找到 2024 年以後、給 LLM 參考作品生成概念圖或資訊圖的對照實驗**（關鍵字試過：few-shot reference infographic generation、example-guided diagram generation LLM、reference image design generation ablation）。
5. **本站第 4 輪的四個變因哪個關鍵**：尚未拆開測。
6. **LLM 評審**：S23 說 GPT-4o 比啟發式指標更接近人類；S22 說和人類只有 0.43 相關。兩者的任務難度不同：前者是刻意弄壞的版面，後者是真實作品的美感。

---

## 5. 五關自查

| 關 | 結果 |
|---|---|
| 1 一手來源 | 官方文件、skill 原始檔、主要論文都讀了正文的方法與結果章節。補查後 S8、S10 全文讀完，S15、S24、S25、S26、S30 都讀了全文（✅）。S25、S26 是旁證，不影響主要結論 |
| 2 證據類型 | 已分開標示：規範與作者主張（S1–S10）、廠商評測（S11）、實證（S12–S31）、本站個案（L1–L5）。實證都記了樣本、對照、量什麼、效果大小 |
| 3 時效 | 每個子題都有 2025–2026 的來源：E2-1 S1/S2/S7（2025–26）；E2-2 S4（2026-09）；E2-3 S17（2025-12）、S18（2026-02）、S22（2026）；E2-5 S11–S13（2026）、S29（2026） |
| 4 反證 | 已主動搜：skill not invoked、self-generated skills、instruction density、context files not helpful、self-refine fails、LLM judge disagreement。結果整理在 E2-5 |
| 5 飽和 | 英文換過「agent skills benchmark／AGENTS.md evaluation／instruction following density／design guidelines LLM visualization／self-refinement layout」等多組關鍵字。**中文關鍵字沒有另外搜**（中文的 skill 撰寫研究預期很少，這次沒驗證）。「參考圖輔助生成」那組搜不到東西，列在 §4 的缺口 |

---

## 6. 對系列文的建議

這一段適合拆成 3 篇，給 AI 工程師讀：

1. **〈設計品味為什麼會變成「AI 味」：distributional convergence 與 skill 的解法〉**
   - 聚焦問題：沒給指引時，模型為什麼總是做出同一種設計？skill 可以怎麼對付？
   - 材料：S3、S4 的反模式清單演進、S31 Hivemind、S5、S6 的「讓人挑」做法。
   - 讀者讀完能做到：寫出自己領域的「AI 預設特徵清單」，放進 skill 當反模式；知道為什麼要讓人挑，不要只讓 agent 自評。

2. **〈規則、知識庫、範例、評審：把設計判斷寫進 agent 的四種形式與證據〉**
   - 聚焦問題：哪些判斷能寫成 lint、哪些要用範例、哪些只能交給人？
   - 材料：Draco（S15、S16）、S17 grounding、DesignRepair 的 hard/soft 修復率差異、UICrit 少樣本、VisJudge 和 S18 的評審上限、S21 的副作用。
   - 讀者讀完能做到：把自己的設計規範分成「可以 lint」「檢索後給模型」「給範例」「交給人」四類，各自配上驗收方式。

3. **〈我們的 skill 實測：關卡全過，成品卻輸了〉（本站個案）**
   - 聚焦問題：為什麼「檢查表單有沒有填」的關卡沒用？什麼改動讓使用者說「好多了」？
   - 材料：L2 演進史、L3 四輪表、E2-5 的反證（S12 自己寫的 skill、S27 文字層自查無效、S28、S29 發散再挑、S11 觸發）。
   - 一定要寫出限制：每輪一人評、一張圖、題目不同、第 4 輪沒有對照組、四個變因一起改。
   - 讀者讀完能做到：照「先做基準線 → 一次改一個變因 → 盲選」設計自己的 skill 實驗；把「檢查有沒有填」換成「檢查判斷有沒有做到」。

可以併進第 3 篇的附錄：一份「設計類 skill 撰寫檢查表」，內容包括 description 寫觸發詞並在其他 skill 中點名；本文 <500 行、附檔一層；先做基準線；畫法限制先排除；冷讀只驗理解不驗美感；重點圖走發散再挑。

---

## 7. toolDegradation 紀錄

| 工具 | 用途 | 結果 |
|---|---|---|
| Groundlane `web_fetch` | S1、S2、S3、S8、S9、S10、S11 原文 | 成功。cursor.com/docs/context/rules 轉址到 docs.grok.com（照轉址後的內容讀） |
| Groundlane `web_search` | 找 S3、S11 | 成功；brave provider 一次回報 unavailable，exa 正常 |
| Groundlane `paper_search` | 找 SkillsBench、AGENTS.md 論文 | 失敗：`RATE_LIMITED`（Semantic Scholar rate limit exceeded）→ 改用 Exa |
| jina `search_arxiv` | arXiv 搜尋 | 失敗：需要 API key（「Please set your API key」）→ 改用 arXiv API |
| curl arXiv API（export.arxiv.org） | arXiv 搜尋 | 7 組查詢都回傳空結果（沒有錯誤訊息，推測是 http 被轉址或被限流）→ 改用 Exa |
| Exa `web_search_exa` | S12–S31 的論文正文段落 | 成功；回傳 arXiv html／ACM full HTML 的正文段落，用來確認方法與數字 |
| gh／curl raw.githubusercontent.com | S4–S7 skill 原始檔與 commit 歷史 | 成功 |
