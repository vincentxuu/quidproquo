# 審稿紀錄：infographic-nutrition-front-of-pack（2026-12-10）

檔案：src/content/posts/design/2026-12-10-infographic-nutrition-front-of-pack.md、-en.md
證據：.work/infographic-nutrition-front-of-pack/evidence.md（E1–E20）

## post-verify

逐條對回 evidence 的全文摘錄。結論與修正（中英同步）：

- Kim 2021：初稿寫「三組沒有顯著差異」→ **Contradicted，已修**。原文：不含 Q7 時舊版與雙欄相近、單欄顯著較低（84.1%）；含 Q7 時兩種新版都顯著低於舊版。Q7 答對率是 32.9%／30.5%，初稿「約三分之一」改「約三成」。題例改成 Table 1 原題（一份幾大卡、吃兩份多少脂肪）。
- Kim 2021：初稿「他們引用的眼動研究」無法對到原文用詞 → 改「先前的研究顯示新版吸引較多注意」（原句 consumers paid more attention to the updated label）。
- Dubois 2021：18.6 倍、平均 17 倍、+14%、2.5%、d=0.02、p=0.097、第 5–10 週、40+20 家、190 萬張、166 萬筆、17 萬人 Confirmed（Springer 全文＋paper_lookup 摘要）。四類食品的具體品名未逐一核對 → 刪掉括號內品名。落差原因四點對回 Discussion。刪掉無關的「Chandon 是作者之一」。
- Lemmon 2026：五組、+5.4 pp、−7.7 pp vs FDA 對照組勝幅 5.3 pp、最快／最慢、抽 20 人寄零食（Methods 原句）、健康光環與「40% of purchased packaged foods」、FDA 實驗的限制（孤立呈現、沒解釋 High-In、營養組成不同）、資助者 Confirmed（PMC 全文）。作者單位 UC Davis Confirmed。「40%」初稿寫成「包裝食品約四成」→ 改「美國人買的包裝食品約四成」。新增「Lemmon 試驗先向每組說明標示」（Methods 原句 brief explanation）。
- FDA 2025 提案：一種顏色＋中性底色（初稿「全部黑白」→ 已修）、上方三分之一、FDA.gov 橫幅、9,200 人、Nutrition Info performed best overall Confirmed（govinfo）。初稿「較常點開背面的完整表格」無來源 → 刪；改成 Lemmon 轉述的「High-In 最慢」。表格「只列數字」列原放 FDA 提案，但它有 Low/Med/High 判斷 → 移除，只留台灣 2017 指引。
- 截至 2026-12 未定案：reginfo Final Rule 12/2026；2026-12-07 新聞仍未定案。Confirmed（as of 2026-12-12）。
- 智利 Decreto 13：黑底白邊、ALTO EN＋四項（含 CALORÍAS，初稿漏 → 已補）、並排、不得遮住、14 歲以下廣告 Confirmed（bcn.cl 原文第 120 bis、110 bis）。
- Taillie 2020 −23.7%、2,383 戶、無法拆解政策成分 Confirmed。
- Kelly 2024：221 篇、三層結論、no clear best-performing、題目偏袒與地區偏差 Confirmed。
- Nutri-Score 2025：30–40%、代糖飲料 B→C–E（初稿「降到 C 以下」→ 改原文）、兩年過渡、「新算法」框選用 Confirmed（Santé publique France）。
- 台灣：總糖定義、兩種格式、2015-07-01 施行 Confirmed（衛福部公告）。2017 正面指引：初稿「熱量、飽和脂肪、糖、鈉的含量與百分比」→ 改原文的組合（可只標熱量；糖不標 %）。紅黃綠草案門檻、自願、可能被認定易生誤解、2026-09 國健署長表示未定案、添加糖爭議 Confirmed。
- 兩份台灣研究：北醫計畫摘要（675 人、四組、智利式警告理解最好、購買意願較低）、CyTA 2025 全文（631 人、does not provide effective health tips 原句、量表為健康評分）。「讓炸物看起來比較健康＝健康光環」是本文判讀，正文已標明不是原作者說法。
- 能源標示：2010-07-01、溫度計 1–5 級（能源局年報）；冰箱基準 2027 生效與「鑑別度」原文（經濟部公告，能源署頁面 200 且標題相符）；C3 1,068 份與引句逐字（document_parse 全文）；Faure 2021 結論（PDF 第 1 頁摘要原句）。
- Belser：35 種方案、no boldface 引句、拿掉標點的理由、約 70 萬項產品 Confirmed（WaPo 2014 轉載＋Marketplace）。初稿「打電話」「去掉逗號、句號和括號」超出原文 → 改「找上」「拿掉標點」。初稿「1994 年上架時被設計界稱為傑作」無來源 → 改「最常被拿來當範例」，並把 H2 改成「為什麼它一直被當成好設計」。
- Levy 1996：只讀摘要（evidence E9），正文只用摘要的偏好／表現不一致一句。初稿「FDA 研究人員」未查到單位 → 刪。
- toolDegradation：Groundlane web_fetch 被 Sage、T&F、TMU、Annual Reviews、NCBI、santepubliquefrance、marketplace、bcn.cl 擋 → firecrawl_scrape；federalregister.gov 擋 → govinfo；Lancet PDF Malformed → PMC；Faure PDF document_parse 超出位元組上限 → curl＋pdftotext。

## post-review

- 正文順序照 book-guide-contract：開頭三段（是什麼、為什麼現在讀、讀完能做什麼）→ 1994 表格本身與 Belser 的設計（事件先講完）→ 2016 改版與理解度實驗 → 正面標示類型與統合回顧 → 實驗室 vs 超市 → FDA 提案 vs Lemmon 試驗 → 台灣營養標示與能源標示 → 為什麼一直被當成好設計 → 回答系列問題 → 判斷方法＋今晚動作 → 自我檢查三情境。
- 範圍卡覆蓋：1994 Nutrition Facts ✓；2016 改版理解度未變 ✓；超市效果為實驗室 1/17 ✓；2026 年 1.4 萬人試驗 ✓；Nutri-Score ✓；台灣標示與能源標章 ✓；讀者能分清實驗室與真實效果 ✓、用真實任務評估 ✓。前置 62 已上線，文末連結並照抄標題。
- 系列開頭篇連結標題原本截短 → 改成完整標題（中英）。同批未上線篇不連結；初稿文末一句預告下一主題（報告型資訊）→ 刪（不寫「系列後面會談」）。開頭原本有「這篇從…講起，接著…最後…」的路線圖句 → 刪，改成第三個研究的結論。
- 統計詞首次出現都有白話：%DV、效果量、百分點、健康光環、統計顯著。
- frontmatter：order 71、type deep-dive、tags 含 reading-guide；check:post-quality 只剩 tag 對應詞 WARN（與同系列相同），tldr 的「真正」已改。
- check:references 0 error（本篇無 warning）、check:tw 0 blocking、check:process-leak 兩檔通過、check:no-emoji 通過。

## post-polish

register-scan 初跑：長句 24 句、數字密度 8 段（最高一段 12 個數字）、模板轉折 1 處（「不是…而是」）。
修了：
- 全篇拆句，長句降到 0。
- 法國超市試驗段拆成設計／結果／比較三段，數字分散；12 個數字的段落拆開。
- Lemmon 五組改成編號清單，結果另列。
- 「你做的可能不是營養標示，而是…」改成正面陳述。
剩下 4 個數字以上的段落是開頭兩段與 NLEA 段（年份＋樣本數），刪了會失去時間線，保留。英文版同步改寫，句構跟中文一致。

## 冷讀

使用者這批明確要求「不要派子 agent」，所以冷讀由本 session 自己做：只看正文（去掉 frontmatter、參考資料，連結當純文字），不回頭看 evidence。

1. 論點是什麼？美國營養標示 2016 改版讓人看得多但沒有更懂；正面標示會下判斷的比只列數字有效，但哪一種最好取決於題目；實驗室效果在超市只剩約 1/17；FDA 自己的實驗和 2026 年試驗結論相反，因為題目設計不同。——答得出。
2. 原本怎麼說、後來證據差在哪？Belser 的表格被當成好設計，靠的是外觀與設計故事；理解度實驗顯示改版沒有更懂；FDA 的實驗支持自家版本，Lemmon 換了題目與說明後翻盤。——答得出。
3. 讀完能做什麼？先寫任務再出題、分清量的是什麼、實驗室打折、一個畫面不放兩種百分比、刻度封頂一次換完；今晚找五個人做「先不解釋、再解釋」兩輪測試。——答得出。
4. 卡住的詞：「%DV」第一次出現有中文全名；「百分點」對一般讀者可能陌生，但上下文是比例差，不另解釋；「健康光環」當場有定義。「多標籤 High In」靠編號清單第 5 項說明。未發現規劃用語或中國用語（check:tw 0）。
5. 會想跳過的段落：台灣兩份研究的比較段稍長，但它是「量的是不是同一件事」的在地例子，保留。

未解決（已試：Groundlane web_search／web_fetch、firecrawl_scrape）：
- FDA 1993 年格式測試的原始報告未找到，只能用 IOM 2010 的轉述。
- 北醫「甜蜜的戰爭」只讀到計畫摘要，完整報告 PDF 未取得。
- Levy 1996 只讀摘要。

## Codex 獨立冷讀（2026-12-12）

冷讀者：Codex 扮沒有設計背景的台灣工程師，只讀正文作答（scratchpad/cold/ans/nutrition-front-of-pack.md）。主張與「今晚能做」兩題都答對。逐點判斷（中英同步；未改事實與數字，補說明只用正文與 evidence E1、E2、E4、E16）：

| # | 冷讀指出 | 判斷 | 處理 |
|---|---|---|---|
| 1 | 開頭「表現最好的那一種……約 1/17」與後文 Nutri-Score 18.6 倍、平均 17 倍對不上 | 改（事實表述錯位） | 開頭改「四種標示的效果平均只剩實驗室估計的約 1/17」（E1：17 times smaller on average；Nutri-Score 18.6 倍）。tldr 原本就寫「包裝正面標示」，不用改 |
| 2 | 舊版沒有添加糖那題，「兩種新版都顯著低於舊版」怎麼比 | 改 | 依 E2 寫明：舊版組不考這題，成績仍是六題；新版把這題算進總分後整體答對率顯著較低（原版 87.2 vs 76.8／80.0，數字未寫進正文） |
| 3 | 效果量括號太硬 | 改 | 改白話：差距只有一般個別差異的五十分之一；未達顯著＝不能排除只是隨機波動（E1：d 0.02、p=0.097） |
| 4 | 草案看「糖」，後面又說爭議在添加糖 | 改 | 寫明門檻寫的是「糖」，主管機關和業界對添加糖怎麼界定還有分歧（E16 健康醫療網） |
| 5 | 同一批人重答可能只是變熟 | 改 | 「今晚能做」第二輪改成換三題同類型、數字不同的題目，並寫明換題原因 |
| 6 | 「印在中性底色上」像直譯 | 改 | 依 E4 提案規格：字和線只用一種顏色（例如黑色），底色是白色或不搶眼的顏色 |
| 7 | 「問卷了 1,068 人」 | 改 | 「對 1,068 人做問卷調查」 |
| 8 | 「姊妹案例：」像大綱標記 | 改 | 小標改「同樣的問題也出現在家電：能源效率標示的刻度」 |
| 9 | 「讀完你應該能分清……」像學習目標 | 改 | 改成直述：兩件事不同，評估時要用讀者真正要做的任務來測 |
| 10 | 會跳過 2026 年試驗逐組結果 | 不改 | 這段是「題目怎麼出決定誰贏」的第二個實例（FDA 實驗 vs Lemmon），結論段與自我檢查情境二都引用它 |

共改 9 處（zh、en 各 9；en 的「surveyed 1,068 people」本來就自然，不動，en 實改 8）。
