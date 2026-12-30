# 審稿紀錄：從資料到成品圖的工作流程：Yau《Visualize This》2 版的工具選擇、2024 年改版，與哪些步驟能交給 agent

檔案：`src/content/posts/design/2026-12-10-infographic-yau-visualize-this.md`（＋ `-en.md`）
日期：2026-12-18。三關依序跑完，問題直接改進中英兩檔。來源、讀取範圍與逐條原文見 `.work/infographic-yau-visualize-this/evidence.md`。

## post-verify

讀取範圍：沒有讀全書。公開正文讀到 Wiley 官方第 1 章試讀樣章（20 頁完整）與出版社試讀本（目錄、導論、第 1 章前段）；另讀官方網站、FlowingData 作者貼文（2010–2024）、PolicyViz 2024 逐字稿、Storybench 2020、Simply Statistics 2011、出版社書介，以及 2011–2024 年五篇書評（Visualising Data、eagereyes、storytelling with data、Graphic Sociology、Alexander Loth）、Cairo 電子報、豆瓣簡中版書目。二手材料規則逐項核對：開頭三段明講沒讀全書與材料類別；主張有兩份以上獨立來源才寫「書主張／官方網站這樣寫」，規則立場只寫 Yau 本人的公開文字與試讀章；沒有自編章節內容或書中原句；未用 archive.org、盜版 PDF、Google Books 片段。

🔴 已修
1. 初稿把「第 2 版加入 Adobe Illustrator、R、Python」寫成新工具，與證據不符：1 版書頁已列 R、Illustrator、JavaScript、Flash/ActionScript，2 版是換掉 Flash／Protovis 並更新套件與範例 → 改為「1 版 Flash／Protovis 退場；2 版換成 Datawrapper、RAWGraphs 兩個新工具；Illustrator、R、Python、HTML/CSS/JavaScript 保留但更新」。
2. 初稿寫「目錄把 Analyzing Data Visually 獨立成章」，但 1 版目錄沒有這章 → 改為「多了一章」。
3. 初稿寫「書名常被拿來跟圖表規則書放在一起」，無來源 → 刪掉，改成直接介紹 Yau 在 2 版裡對規則的態度。
4. 初稿「他補了一句…」以外，把 `If a chart didn't tick...` 整段英文直接貼在中文句裡過長；改成中文轉述＋保留 `Not very nice.`，引文來源仍在〈Visualize This: Publication Day〉與 evidence 逐字對照。

🟡 已修
5. 「十多年前的書評指出章節依資料類型排」→ 收緊為「章節照資料類型與想看的東西排，不照工具排」，對應 1 版目錄與 Graphic Sociology 書評描述。
6. 「作者沒有要讀者每一種都精通」→ 改成「作者沒有指定讀者非用哪一種工具不可」，對應 S2「not trying to push you towards a specific tool」與 S7「I try not to focus on any specific tool」。
7. 第 2 版出版月、頁數、簡中版資訊：Wiley 頁面為 2024-05、384 頁（HTML 直接核對）；豆瓣書目為人民郵電出版社、向怡寧譯、2012-10、ISBN 9787115293817；英文版人名保留拼音、中文版用「向怡寧」。2 版中文譯本載明「截至 2026 年底沒有查到」，不寫絕對沒有。
8. 1 版中文譯名在正文用簡體原書名《鲜活的数据：数据可视化指南》，並在參考資料標註簡中第 1 版。

🟢 Confirmed（細節見 evidence）
- Yau 身分（UCLA 統計博士、FlowingData 自 2007、NYT 圖表組暑期實習）；1 版 2011 年出版、2010 年寫於研究所；2 版 Wiley 2024-05、384 頁、9 章、技術編輯 Jan Willem Tulp。
- data-first 原文（書的官網、Wiley 書介、第 1 章試讀樣章 pp. 8–9、2011 Preview、2020 Storybench）；2 版導論與第 1 章的核心引文逐字對過 PDF（pdftotext）。
- 工具組：官網 Building a Toolset、Wiley 書介、2024 出版日貼文、PolicyViz 逐字稿（R 是 thinking language、Illustrator、互動在流程尾端）、Simply Statistics 2011、Loth 2024 書評。
- 2 版更新：Yau 出版日貼文（Flash/ActionScript、Protovis、新工具／新例子／新方法、兩版差異）、PolicyViz 逐字稿（幾乎重寫、結構相似、手機設計）、導論（all new examples、stricter design guidance、focus on making charts to communicate）、Cairo 電子報（a different beast、friendly voice）、Wiley（completely updated）。
- 規則立場：2024 出版日貼文（checklist 引句）、導論、第 1 章 Trade-offs（pp. 19–20）逐字、2010 七條規則（framework 不是硬規則、可破例）。
- 書評觀察與批評：Visualising Data 2011（practical、less about why、適合願學程式）、eagereyes 2012（廣度、Tableau）、storytelling with data 2011（第一人稱、公開資料、跟隨七條）、Graphic Sociology 2012（R→Illustrator、資料整理占時間、同資料多圖較少）、Loth 2024（Illustrator 成本與學習曲線、範例深度）、Cairo 2024（像坐在設計師旁邊）。
- 第 1 章例子與數字（1874 Statistical Atlas、25 種圖、HappyDB 十萬筆、ATUS 摘要圖與 1,000 人動畫、60 多種圖表類型、發布前至少兩個版本）逐項對樣章原文。
- 內部連結篇名與 written-posts.txt 對齊；同批 15 篇未提及、未連結。

範圍聲明：本次只檢查了文中已提出的宣告，未評估文章對主題的覆蓋是否完整。
下一步（未完成前不能 commit）：post-review、post-polish。

## post-review

- 機械檢查：`pnpm check:references` 本篇兩檔無 error／warning；`pnpm check:tw` 0 blocking、0 to review；`pnpm check:no-emoji` 全站通過；`node scripts/check-process-leak.mjs` 兩檔無輸出（0）；`check:post-quality` 兩檔 OK；`check:links` 本篇 24 條外部連結無壞連結（FlowingData 8 條回 403 是擋機器人，全部已用 Groundlane 讀到內容）；`check:lang-parity` 無本篇訊息；`register-scan` 見 post-polish；`scan-ledger` 無命中。
- frontmatter：category design、type deep-dive、series 中英各自名稱、order 105、lang 正確；tags `[visualization, infographic, reading-guide, book, workflow, agent-skills]` 全部既有 tag，含必要 `reading-guide`；title／tldr／description 中英對應。
- tldr：資訊型，兩句；第一句給流程與工具組合，第二句給 2024 改版與 agent 分工界線；無自指、無「不是…而是」、無意義抬高；description 寫明沒讀全書與材料類別，與 tldr 不重複。
- 結構（二手材料導讀照 book-guide-contract 正文先後）：開頭三段＝書與作者、沒讀全書與讀了哪些材料、讀完能做什麼 ✓；1a 核心主張（資料優先，先問資料問題再選工具）＋作者原文引句 ✓；2 論點與例子講完（第 1 章四段流程、九章骨架、混合工具組）才談寫法與批評 ✓；3 書怎麼寫與書評看到的（第一人稱、例子驅動、批評）✓；4 後來的研究與批評補什麼（設計研究對得上 data-first、規則證據強弱、工具退流行、AI 不在書內）✓；5 今天值不值得讀、買哪一版、語言限制 ✓；6 回答系列問題（規則之外還有流程，四種判斷落在哪步）✓；7 判斷方法（agent 分工表）與今晚可做的六步 ✓。
- 檢法：遮掉書評與研究段，讀者能說出書的主張（先問資料問題、依目的讀者裝置選圖、混合工具、取捨不是檢查表）與 2024 改版內容 ✓。二手材料範圍明講，沒有把第 2–9 章細節寫成讀過。
- 對象覆蓋：作者、書名、兩版時間與工具差異、第 1 章四段、九章目錄、第 1 章例子、書評與批評都有交代。
- 台灣讀者位置：開頭與版本段交代 2 版無中文譯本、1 版簡中譯本資訊；書中美國資料集寫明是公開試讀章節的例子，流程可直接套台灣資料；「今晚就能做」用讀者手上資料與可貼的 agent 指令。
- inline 連結：作者、書、官方網站、樣章、各 FlowingData 貼文、PolicyViz／Storybench／Simply Statistics 訪談、書評第一篇出現都有連結；所有數字落在有連結的段落。
- 圖表使用：流程與分工用一張 6 列表格，工具選擇用一張 5 列對照表；線性流程不需另畫圖，無 diagram 需驗。表格中英欄位與內容同步。
- 站內連結：只連已上線篇（newsroom-rules-evidence、focus-over-declutter、data-sketches、task-before-form、kirk-dataviz-handbook、four-kinds-of-judgment、ai-infographic-errors、diverge-then-converge），連結 text 取 title 冒號前原字串；en 版用對應英文短標題連 `-en`。同批八批其他篇未連結。
- 正文無規劃用語（order、範圍卡、弧線、回扣、order N）；H2 都寫內容，沒有「限制」「台灣回扣」這類固定標籤；未寫「這篇先講…後面會談…」。
- 英文版：不是逐句直譯；表格、指令、引文與連結對應中文版；內部連結用英文短標題；書評中文篇目標註（in Chinese）。
- 一本書的分類是實作指南而非研究：正文明白寫「沒有對照實驗、沒有宣稱照流程一定更好」，沒有替它加上實驗背書。

## post-polish

- register-scan（zh）第一輪：長句 8 句（19%）、但書 22%、引述區塊 3 塊（掃描按行計 6）、數字密度 7 段 ≥4、模板化轉折 2 處（「不是…而是」兩句）。第二輪拆句與搬段後：長句 0 句、但書 10/53 段（18%）、引述區塊 3 塊（≤3）、數字密度 0 段、姓名主詞 0、模板化轉折 0、一般英文術語 0；`scan-ledger` 無命中。
- 長句處理：把作者介紹、材料清單、資料四類、探索問題、設計引語、ATUS 對照、九章列表、工具列表、2024 改版各點、書評段、系列連結段逐句拆短；並把站內長篇名連結改成冒號前短標題（仍照 title 原字串），避免連結文字造成句長超標。保真：原意、引文、數字、連結未刪。
- 但書密度 18–22%：多數是版本對照（1 版 vs 2 版、探索 vs 溝通、規則 vs 取捨）與書評正反，屬內容本身；未再削。
- 數字密度：把版本改寫成「第一版／第二版」、出版商年份與頁數集中到版本段，避免一段堆疊 4 個以上數字；保留讀者決策需要的一個關鍵數字（384 頁、25 種圖、60 多種圖表類型等分屬不同段）。
- 模板化轉折：改掉「開會不是在逐條挑錯，而是討論」「圖表的形式不是從資料類型查表查出來，而是從…」兩處，改成正面陳述。
- 中文口氣：掃描與逐段讀過，無對岸用詞命中；「流程」「工作流程（workflow）」保留，一般英文術語只在專名、引文與原作者詞彙出現（data-first、thinking language 等有中文前後解釋）。
- 保真回讀：開頭不像英文摘要；表格像操作文件而非研究分類；H2 單獨讀像內容標題（「Yau 想證明什麼」「公開試讀的第 1 章怎麼走一遍」「規則派的反彈」「把流程拆給 agent」）。英文版同步修改段落層次與句子長度。

## 冷讀

自己先做的冷讀（只讀渲染後正文，不看研究筆記與規劃表）：

1. 這篇講的論點是什麼？——《Visualize This》第 2 版（Nathan Yau，Wiley，2024）教從資料到成品圖的實作流程：先問資料問題、驗資料、探索，再依目的、讀者、裝置選圖；工具是混合工具箱（Datawrapper、RAWGraphs、Illustrator、R、Python、網頁）；設計有取捨，規則清單是最後檢查不是選圖程式。2024 版是幾乎重寫：換掉 Flash／Protovis，加入點選式工具，換新例子，重點轉向溝通與手機版型。答得出。
2. 這本書的作者怎麼說，和後來的研究差在哪？——書是作者經驗指南，沒有實驗；設計研究（Bigelow 2014）支持先摸資料；有些規則有實驗支持、有些看情境；批評集中在廣度（每章換工具）、Illustrator 成本與學習曲線、同資料多圖示範較少。答得出。
3. 讀完我能做什麼？這篇對系列的問題多說了什麼？——可以照六步把一份資料走完，並用分工表決定哪些交給 agent；系列多懂了規則之外還有資料提問與取捨這段流程，規則落在輸出檢查、目的與讀者落在前期。答得出。
4. 哪些詞或句子看不懂？哪些像中國用語或翻譯腔？——「規則派的反彈」一詞有上下文說明；「data-first」「thinking language」有中文解釋；「取捨」「探索」「離群值」「替換文字」等為台灣常用；未發現規劃用語。自己讀到一處可再順：「他補了一句「Not very nice.」」改為與前句合併也可，但保留原文語氣更有力，留下。

獨立冷讀由主 session 另以 Codex 補做。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/yau-visualize-this.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。統一探索階段「先讓資料說話」與前文反駁的措辭：表格改成先看資料呈現什麼模式，再由人決定要追哪個發現。中英同步修改後已重跑本篇檢查。
