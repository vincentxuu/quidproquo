# evidence：本站個案：關卡全過，成品卻輸了（order 112）

查證日期：2026-12-12。正文每個數字、事件對應下表一列；找不到佐證的不寫。

## A. 本站紀錄（本機檔案與 git）

| # | 正文主張 | 佐證 | 備註 |
|---|---|---|---|
| A1 | 2026-12-07 新增 infographic-design skill，起因是導讀影片畫面「字裝在圓角框裡」被評為醜、不專業 | commit e42b2bcbf（2026-12-07 21:19 +0800）message：「導讀影片畫面是『字裝在圓角框裡』的投影片風格，被評為醜、不專業」 | 同日 af5fbd537 先把 explainer-video 流程收進版控 |
| A2 | 同晚加入作品庫 92 件 | commit ed1dea411 message：「從技術圖解、編輯部、解說影片、設計工作室四類共 92 件作品」 | |
| A3 | 12-08 重畫 L07 配圖只照速查表名稱動手，成品退回灰框灰字 → 加「先打開參考圖」 | commit 8cf0f4d34（2026-12-08 21:44）message 原文 | |
| A4 | 測試題目是 CS329Z L07 記憶文章的配圖；第 1 輪 p.14–22、第 2 輪 p.42–49、第 3/4 輪 p.50–66 | .work/gate-trial/A/notes.md 標題「L07 第 14–22 頁」；gate-trial2/A/notes.md「第 42–49 頁：分層記憶」；gate-trial3/X/notes.md「第 50–66 頁」；concept-l07-maint/brief.md「第 50–66 頁：反思整合與背景維護」 | |
| A5 | 盲選方式：兩張圖拼成 blind.png，位置對應只記在 blind_key.txt | gate-trial/blind_key.txt「左（1號）=A，右（2號）=B」；gate-trial2「1號=B，2號=A」；gate-trial3「1號=X，2號=Y」；三個資料夾各有 blind.png（mtime 22:18、22:30、22:42，2026-12-08） | 第 2 輪位置對調 |
| A6 | 每組只出一張 | 各組資料夾只有一份 snippet.md／一組 preview | |
| A7 | 第 1 輪 B 組關卡＝填 plan.json：問題、參考圖路徑、編碼、要搬的做法、approved 欄位 | .work/gate-trial/B/plan.json 欄位 question／references／encoding／moves／approved | 舊關卡文字定義沒進 git，也不在 .work；只用 plan.json 的欄位描述 |
| A8 | 第 1 輪結果：有關卡組輸 | SKILL.md「實測依據」：「只檢查『有沒有填參考與做法』的舊關卡，關卡全過、成品仍輸給沒有關卡的版本」；commit e44a1199b message 同義；session 紀錄 2026-12-08T14:19Z 使用者回「1」，blind_key 1 號＝A（無關卡） | |
| A9 | 第 1 輪 B 組 notes 寫「尚未做 G3 的 subagent 冷讀」；A 組做了冷讀並依冷讀改了註解 | gate-trial/B/notes.md 自評弱點最後一條；gate-trial/A/notes.md「冷讀（haiku subagent，只給圖）…已改為『選了向量資料庫，仍不知道該存哪類』」 | |
| A10 | 當時 skill 步驟 7 本來就要求冷讀 | `git show 8cf0f4d34:.agents/skills/infographic-design/SKILL.md` 第 33 行「另開 subagent，只給圖不給講稿」 | 所以無關卡組照 skill 也會冷讀 |
| A11 | 第 2 輪 gate_v2 四關內容（G1 物件對照表、一半對不到就換；G2 每個視覺通道附原句行號；G3 冷讀最多 3 輪；G4 寫出搬了什麼） | .work/gate-trial2/gate_v2.md 全文 | |
| A12 | 第 2 輪結果：有關卡組（B）贏 | SKILL.md「加上『參考對得上、維度有資料、冷讀』後贏過無關卡版本」；session 2026-12-08T14:31Z 使用者回「1」，blind_key 1 號＝B | |
| A13 | 第 2 輪無關卡組 A 也做了冷讀 | gate-trial2/A/notes.md「冷讀（haiku subagent 只看圖）說出的重點與預期一致」 | |
| A14 | 第 3 輪 gate_v3＝v2＋G0（不讀字也看得出結論）＋G2.5（主角不能是方框加箭頭，從 metaphor-catalog 挑實物），且「仍須在 ```diagram 的限制內畫（dg-* 類別、無字面色）」 | .work/gate-trial3/gate_v3.md | |
| A15 | 第 3 輪結果：Y（v3）贏；三輪成品都還是方框技術圖 | SKILL.md 實測依據；session 2026-12-08T14:43Z 使用者回「2」，blind_key 2 號＝Y | |
| A16 | 第 3 輪 X 冷讀：「第 1 輪漏掉『兩條都貼是錯的』，加…小標後第 2 輪三點全對」 | gate-trial3/X/notes.md 驗證段 | |
| A17 | X 自評「版面仍是三欄方框，視覺上偏『框＋箭頭』」；Y 的 gate 寫明仍須在 diagram 限制內 | gate-trial3/X/notes.md 自評弱點 1；gate_v3.md G2.5 | |
| A18 | commit 說法：「```diagram 擋字面色、圖片與自由形狀，tech 參考本身也是方框圖，只能搬到版面骨架」 | commit e44a1199b message | |
| A19 | 耗時：第 1 輪 A 168 秒／B 134 秒；第 2 輪 A 240／B 367；第 3 輪 X 191／Y 309 | 各組 notes.md 末行 `TIMING ... elapsed=` | 計算：367/240=1.529（+53%）；309/191=1.618（+62%）；134/168=0.798（−20%）。範圍卡寫「53–61%」，61 是捨去，正文用 53% 與 62% |
| A20 | 第 4 輪：4 件參考（S02 Yahoo キキクル、S03 Nigel Holmes、S10 Fragapane、S22 Grundy）各出一張小稿；獨立 SVG 插畫，可用任意顏色、自由曲線、CC0 素材；每張 5–8 分鐘、只交一版 | .work/concept-l07-maint/brief.md；四個 S*/note.md 標題 | 第 4 輪耗時沒有 TIMING 紀錄，正文不寫 |
| A21 | 四張小稿 note.md 的「最大弱點」：S02「黑與紅並非真的有嚴重度順序…有點勉強」；S03「水只是裝飾」；S10「早上葉的線數沒有資料依據」；S22「隱喻只當成容器，沒有發揮成機制」 | 各 note.md 最大弱點段 | |
| A22 | 第 4 輪結果：使用者評「好多了」，沒有同題對照組 | SKILL.md 實測依據；commit e44a1199b；session 2026-12-08T14:54Z | |
| A23 | e44a1199b（2026-12-08 23:00）把第 4 輪做法寫進 skill：「重點圖的做法：先發散，再精修」 | git show e44a1199b | |
| A24 | 之後 12-09：參考換成 RE:LAB 內頁，加 Codex 兩輪互評，使用者評「很優秀」，成品上線 | commit 1ccc2dda9（2026-12-09 21:30）message；SKILL.md 實測依據；commit b7bbcd9bc（2026-12-09 21:24）「CS329Z L07 維護一節加入『三種維護方式』插畫」；L07 文章第 116–117 行 memory-maintain.svg；.work/concept-l07-relab/codex_review.md、final/note.md | 使用者也說舊作品庫「都很醜」（1ccc2dda9 message）|
| A25 | SKILL.md 自己寫「各項是一起改的，哪一項最關鍵尚未拆開測」 | 現行 .agents/skills/infographic-design/SKILL.md 第 40 行 | |
| A26 | 實測的起因：使用者質疑關卡表「流程太重，而且擋不住這次真正出錯的地方」，決定「直接試作知道效果」 | session 紀錄 2026-12-08T14:03Z、14:13Z | 正文只寫「決定直接試」，不引使用者原話 |
| A27 | 可檢查的幾何規則早已做成檢查器：check:diagram-geometry（2541931bf，2026-10-24）、check:diagram-text（40be35418，2026-11-19） | git show -s | 正文一句帶過 |
| A28 | skill 目前 SKILL.md 73 行、7 份 references | wc -l；ls references | 正文沒用到行數 |

## B. 外部來源

| # | 主張 | 來源 | 讀取 |
|---|---|---|---|
| B1 | Vercel：56% 的評測案例 skill 從沒被叫起來；預設 skill 通過率 53%，和沒文件的基準線一樣；在 AGENTS.md 明講要用之後 79%；改放 8KB 文件索引到 AGENTS.md 100% | https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals（Jude Gao，2026-01-27） | Groundlane web_fetch 2026-12-12，讀到結果表與措辭脆弱段。題數未公開；任務是 Next.js 16 新 API |
| B2 | SkillsBench v4：87 題、18 組設定，策展 skill 平均通過率 33.9%→50.5%（+16.6 百分點） | https://arxiv.org/abs/2602.12670 摘要 | Groundlane 2026-12-12 |
| B3 | SkillsBench：用 skill-creator 自己生成的 skill，三組都低於不用 skill（−8.1、−11.3、−11.5 百分點）；原因：生成的包沒被找到、寫 skill 擠掉解題、用了之後把錯誤假設當真 | arXiv html §5、附錄 D.6、Table 6、D.6.1 | Groundlane 2026-12-12，讀了 §4 設定、D.6、D.6.1、6.1 限制 |
| B4 | SkillsBench 限制：任務是終端機容器任務，不一定能推到 GUI／視覺 | §6.1 | 同上 |
| B5 | Anthropic best practices：「Create evaluations BEFORE writing extensive documentation」；五步：找缺口→做三個情境→量基準線→寫最少指令→迭代 | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices | Groundlane 2026-12-12 |
| B6 | 同頁「plan-validate-execute」：先產出結構化計畫檔、用腳本驗證再執行，例子是 50 個 PDF 表單欄位 | 同上 | 同上。正文用它對照「填表關卡」：驗證計畫檔適合答案可以逐欄核對的任務（作者判斷，只說一次） |
| B7 | skill-creator：主觀類 skill（寫作風格、設計品質）「better evaluated qualitatively」；blind comparison「give two outputs to an independent agent without telling it which is which」 | https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md 第 203、327 行 | curl raw 2026-12-12 |

## C. 研究筆記對照
- seg-E2-skill-authoring.md E2-4、E2-5 所列一手資料全部回檔案或 commit 對過（上表 A、B）。
- seg-E2 寫「時間多 53–61%」：重算為 53% 與 62%。
- seg-E2 只到第 4 輪；SKILL.md 與 1ccc2dda9 另有 12-09 的 RE:LAB＋Codex 一步（A24），正文補入並標明也是多項一起改。

## D. 工具降級
- Groundlane web_fetch：Vercel、arXiv abs/html、Claude Docs 皆成功，沒有降級。
- skill-creator 原檔用 curl raw.githubusercontent.com（GitHub 原始檔，非網頁抓取）。
