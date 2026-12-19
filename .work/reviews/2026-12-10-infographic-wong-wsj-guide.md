# 審稿紀錄：2026-12-10-infographic-wong-wsj-guide

稿件：`src/content/posts/design/2026-12-10-infographic-wong-wsj-guide.md`、`src/content/posts/design/2026-12-10-infographic-wong-wsj-guide-en.md`
查證檔：`.work/infographic-wong-wsj-guide/evidence.md`
日期：2026-12-19

## post-verify

二手材料查證報告（沒有讀全書；書無授權公開全文。所有事實限於作者公開訪談／文章、出版社書目與書評；書中句子只引來源轉引者）。

🟢 Confirmed（要動的都已修正）
1. 書目：W. W. Norton 2010 出版，副標 "The Dos and Don'ts of Presenting Data, Facts, and Figures"（多篇書評＋出版社頁）。✓
2. 作者經歷：Dona M. Wong，NYT 商業圖表編輯→2001 年 WSJ 圖表總監，耶魯隨 Edward Tufte 學習（Content Science Q&A、Communication Arts、個人網站）。✓
3. Print Q&A 引句（nose baseline 圓餅比喻、basic grammar、zero training、balance of visual impact and data richness）；CIO Review 轉引書中三要素與 "not a form of self expression"；Communication Arts 引 Wong 的目標與 road-tested 句。逐字核對英文原文。✓
4. Few 書評（2010-02-22）：graphical style guide for financial journalism、120 pages、rarely helps her readers understand why、When you tell people… superficially、Following a set of rules is not a substitute for understanding、多數建議符合最佳實務與金融圖表專屬指引少見、留言區補充。逐句核對原文。✓
5. Few 轉引的書中規則與頁碼：p.54、p.40、p.51、p.79、p.67、p.71 六條。初稿表第一條誤寫 "Don't plot…"，原文為 "Do not plot…"；p.67 引句開頭大小寫修正為原文 "The shading…"。中英同步修正。✓
6. Few 對書原本是 WSJ 內部 style guide 的說法：原文 "I suspect…"，文章明確標為推測，不是事實。✓
7. FlowingData（2010-02-18）：page after page of dos and don'ts、約 150 頁內容、範例像報紙、適合初學者／不適合 exploration、rules aren't set in stone。✓
8. UXPA Magazine：brief illustrated workshop、上／下箭頭、圓餅 12 點、軸數字不粗體、不斜字、色盲一節 NIH one-in-ten 與 color-deficient／十二分之一的書評異議。文章把異議保留為書評者意見。✓
9. Elsa Birch：incredibly concise、dos and don'ts、thin and portable、含表格公式陷阱、省去 references/history/cognitive science。✓
10. Dallas Marks：desktop reference not tutorial、無 RGB 色碼、對 Few 的「a bit self serving」評價與專業者建議。✓
11. 2025 三層統合分析：摘要記載 56 studies、204 effect sizes、g=0.46、概念／混合 > 程序。文章只引 g=0.46、公開白話定義，並明寫「只讀到摘要」與不能直接當成 Few 判決。✓
12. Anthropic 官方 skill authoring best practices 的 high/low freedom 段落；skill-creator 黃旗句（raw GitHub 第 302 行核對）。✓

🟡 Unverifiable（不影響正文）
- W. W. Norton 官方書頁動態載入，Groundlane 只讀到書名與首頁圖；只用於書目連結，未引用其文案當事實。
- Few 對成書過程的推測無獨立佐證；正文已標明為推測。
- Springer 2025 論文全文未公開取得（已試 Groundlane web_fetch／web_content(exa)／curl／Crossref／OpenAlex）；文章只使用摘要，並在正文明講。

範圍聲明：本次只檢查了文中已提出的 18 組宣告（含引文與頁碼），未評估文章對主題的覆蓋是否完整。二手材料只看得到書評轉引與作者摘句，已經在開頭三段明講。

下一步（未完成前不能 commit）：post-review、post-polish。

## post-review

機械檢查（2026-12-19）
- `node scripts/check-post-quality.mjs` 中英兩檔：OK, checked 2 post files, no quality issues found（初跑警告 tag `journalism` 未在標題／內文出現對應詞，已改成既有 tag `agent-skills`，複跑無警告）。
- `pnpm check:references`：全站既有 warnings 都不是這兩篇；這兩篇無 error、無 warning（同日最後一跑全站 1 個 error 是平行其他篇 `mccandless` 的站內連結，不在本篇，依指示不修別人的檔案）。
- `pnpm check:tw <zh>`：0 blocking, 0 to review。
- `pnpm check:no-emoji`：no emoji outside code。
- `node scripts/check-process-leak.mjs` 中英兩檔：通過（無輸出）。正文沒有規劃用語（order、範圍卡、弧線、斷崖等）；H2 沒有固定標籤。
- `bash .agents/skills/post-polish/scripts/register-scan.sh <zh>`：見 post-polish。

結構與內容覆蓋
- 格式：category design；type deep-dive；tags [visualization, infographic, reading-guide, book, learning-science, agent-skills]（前四沿用既有，後二為既有 tag；含 reading-guide）；series order 34；中英互連；參考資料中英各 14 條。
- 讀者問題與主脊：主脊是一條論證——Wong 的規則手冊目標是什麼→規則清單長什麼樣→Few 為何批「很少解釋 why」→其他書評與後續證據怎麼看→今天怎麼讀→怎麼替自己的清單補理由、例外、證據。開頭三步內交代書與作者、材料範圍（明講沒讀全書與根據的三類材料）、讀完可做的動作。
- 對象描述：書的來歷、作者、目標、規則例子、Few 的逐條引用與異議、其他書評的具體評價都在正文，不只是評語。
- 二手規則：所有「書中規則」都標明 Few 轉引與頁碼，或 UXPA／CommArts 的轉述；沒有自己宣稱章節內容或直引原書。新標本題（Self-Explanation meta-analysis）有標「只讀到摘要」與間接推論限制。
- 連結：五個系內內連結都是已上線前七批（配色五個決定、圓餅與 3D、讓重點跳出來、把設計判斷拆成四種、編輯部的規則）。第八批同批篇目完全沒放連結。英文版對應 `-en` slug 都存在。
- 文體：標題與 tldr 承諾的是「書籍的規則清單與 Few 的批評＋怎麼補理由」，各節比例以規則清單、Few 批評、後續證據與可執行動作占多數，不是只做查證流水帳。
- 對象與閱讀：中英內容同步；英文不是機翻（獨立改寫句子與標題）。沒有圖表段落需要 diagram（表格用來對照規則與填空，不是可步驟播放的流程）。

## post-polish

`register-scan.sh` 結果（初稿→完稿）
- 長句（>60 字）：初稿 8/35（列表在 8 條上限）→ 0 句。
- 但書密度：11/28（39%）→ 2/30（6%）。
- 引述區塊：1 → 3（Few 核心引句、Few 理由引句、Wong 圓餅比喻；≤3 綠燈）。
- 數字密度單段 ≥4：0 → 0；研究者姓名主詞：0 → 0；模板化轉折：6 處 → 0；一般英文術語：0 → 0。
- `scan-ledger.sh`：模板化轉折、台灣中文高風險用詞、標題壓縮分類語氣皆 0（初稿有「不靠譜」改成「不可靠」）。

實際改稿（中英同步）
1. 拆長句：第二步材料說明改四個短句；Wong 引句改 blockquote；FlowingData／Elsa Birch／UXPA／Dallas Marks 評價分句；meta-analysis 句子拆開並加「把多篇研究合併統計」白話說明「三層統合分析」。
2. 去模板句型：刪掉「不是…而是」「並非只是…」等 6 處，改成直接陳述（Few 的批評、Wong 的兩要素、CIO Review 自我表達、學習研究結論、skill 寫作）。
3. 繁體／台灣用語：`不靠譜`→`不可靠`；`hard rule`→`硬規則`；`skill 段落`→「把規則交給 AI 時」；副標題「回到系列的問題」改為「一條規則的證據，藏在理由裡」，避免像內部規劃標籤。
4. 事實修正：Few 轉引 p.54 引號內 "Don't plot"→"Do not plot"；p.67 引句首字大寫 is → 原文 "The shading…"；書的目標句式拿掉「而是」。
5. 英文版同步：blockquote 結構、標題、Few 引句修正、tag、硬規則措辭、AI 語境句子調整；未改變任何引用數字與頁碼。

保真回讀：開頭、建議與結論沒有英文文件摘要感；一般英文術語已用中文（AI agent、skill、skill-creator 為專有名詞／官方名稱）；段落語氣一致；小節標題單獨讀像內容句子而非研究分類標籤。事實與引用保護片段（引號、頁碼、g=0.46、日期、連結）回讀無誤。

## 冷讀

本篇冷讀由作者自己先做（只重讀正文，不看研究筆記），獨立冷讀由主 session 另以 Codex 補做。

1. 這篇講的論點是什麼？
   講 Dona Wong 2010 年《The Wall Street Journal Guide to Information Graphics》與 Stephen Few 對它的批評。書是 WSJ 圖表總監寫的做與不做的圖表手冊，主張圖表像文法、要從讀者出發，規則來自編輯部實測；Few 說它只講「做這個、不要做那個」，很少解釋為什麼，讓初學者只能表面學習，也分不出哪些是硬限制、哪些是有很多例外的經驗法則。其他書評推薦它當入門參考（FlowingData、UXPA、Communication Arts、Elsa Birch、Dallas Marks），少數也質疑它省略理論與由淺到深的規則過於絕對。後來的學習科學與 Anthropic skill 寫作指南間接支持「附理由」的重要。
2. 作者怎麼說，和後來的研究差在哪？
   Wong 說目標是給讀者信心、圖表語言是基本文法、規則經 WSJ 讀者實測；Few 說它其實是金融新聞樣式指南、很少解釋 why、部分規則「不是真的」或「要看情況」。2025 統合分析（只讀到摘要）說要求學習者自己解釋有中等效果，但沒有直接比較規則有無理由，只能當間接線索；Anthropic 官方 skill 文件要求依脆弱程度給自由度，並把全大寫 ALWAYS/NEVER 當黃旗，要說明推理；這些都是在 Few 的教學主張之外補上當代研究與 AI 規則寫法的依據。
3. 讀完我能做什麼？這篇對系列的問題多說了什麼？
   做一張四欄表：規則／為什麼／例外／證據強度；寫不出 why 的先標「未查」只當提醒；把規則交 AI 時改寫為「當 X，要 Y，因為 Z；如果 W，可以 V」。系列問「規則是實驗、共識、還是作者主張」，答案是理由會揭露這件事：知覺硬限制、必須有理由且幾乎無例外；經驗法則、有理由但例外很多；Few 的批評證明跳過理由是讀者與 agent 都判斷不了例外的原因。
4. 哪些詞或句子看不懂？哪些像中國用語或翻譯腔？
   初稿「skill 段落」像內部規劃語，已改掉；「hard rule」不自然，已改「硬規則」；「不靠譜」是對岸口語，已改「不可靠」；「三層統合分析」已加白話補充；「效果量 g」已加一句白話。完稿重讀未見保留的規劃用語（order、範圍卡等）或看不懂的句子。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/wong-wsj-guide.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。把「三層統合分析」改稱「統合分析」，改寫「一條規則的證據藏在理由裡」標題與硬規則等生硬用語，並在長條從零的段落補上截斷軸研究連結。中英同步修改後已重跑本篇檢查。
