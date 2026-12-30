# 審稿紀錄：infographic-minard-nightingale-playfair（2026-12-10）

檔案：src/content/posts/design/2026-12-10-infographic-minard-nightingale-playfair.md、-en.md
證據：.work/infographic-minard-nightingale-playfair/evidence.md

## post-verify

逐條對原文（全文快照見 evidence.md）。結論與修正：

- He 2025 數字：n=54、原圖約 30%、小倍數折線接近 60%、Playfair 雙軸約 50% vs 原版與另一版 >75%、Nightingale 三版約 90%、Minard 工作負荷高約 6 分（1–10）——全部對回 §4.1.1、§4.2 原句。Confirmed。
- **Contradicted → 已修**：初稿照研究筆記寫「每個版本 9 人」。原文是「每組 27 人內」每版本 9 人，兩組合計 18 人。中英正文兩處改 18，evidence 註記。
- **已修**：初稿說 He 2025「沒有經過審查」——arXiv 頁只顯示 v1、無期刊註記，改成「目前只有預印本，沒有期刊或會議版本」。
- **已修**：「這是目前唯一的對照實驗」超出可證範圍（論文只說 scarce，firecrawl 搜尋只找不到其他），改成「很少，這是其中之一」。
- **已修**：「Jacob 自 10/28 任藥劑師，所以氣溫紀錄只涵蓋撤退」是推論，且溫度線從 10/18 開始早於 10/28。改成並列兩個事實（來源之一是 Jacob 日記；溫度線從 10/18 開始，進軍途中沒有氣溫），刪掉「他沒有進軍途中的氣溫資料」這個無法證實的句子。
- **已修**：Playfair「蘇格蘭工程師兼政論作家」沒有已讀來源支撐，且範圍卡不講生平，刪除。Small 的身分由「史家」改「傳記作者」（Small 1998 頁首：《Avenging Angel》作者）。
- **已修**：Kraak「研究多年」改「花了兩年」（Kraak 2021 原文「at least two years」）。
- **已修**：開頭「幾乎每一門資料視覺化課的第一週」無來源（facet 筆記只有 CSE 512 第一週放 Tufte Challenger），改成「常並列，當成開山之作」。
- **已修**：「Minard 在被記住上很成功」沒有實驗量過，改成「要的是讓人感受戰爭代價，這一點實驗沒有量」。
- **已修**：自我檢查情境二「雙軸會讓讀者以為交叉點有意義」無來源，改成可由定義推得的「高低與交叉取決於兩個刻度怎麼設」。
- Tufte 原句只經 Friendly 2002、Kraak 2021 轉引（書本身未讀），正文只引句子與頁碼外的出處書名，不宣稱讀過原書上下文。Chevallier 悼文正文已標「轉引」。
- 溫度線爭議一手來源：原圖圖例（Commons 轉錄，對照 visualizing.jp 2025 法文轉錄一致）、Small 1998、Kraak 2014 第 2 章、Kraak 2021、Taws 2021、Friendly 2002（Wilkinson 異常）、Barbieri 2025 accepted manuscript。Confirmed。
- Nightingale 面積編碼：原圖圖例文字「The Areas of the blue, red, & black wedges are each measured from the centre」＋ Small 2010 對過原表。Confirmed。
- Playfair 序言三段引文：Internet Archive 1801 版 OCR p. xiii–xiv。Confirmed。
- 圖片：三張都是 Commons 公有領域檔（API extmetadata LicenseShortName = Public domain），以 upload.wikimedia.org 1280px 縮圖外連，未下載進 repo；三個 URL 回 200。
- 論文內部不一致（Playfair 另一版 Methods 寫 stacked area、Results 寫 slopegraph）：正文只寫「另一個現代版本」，不選邊。
- 重做／反駁：firecrawl_search 精確書名只回論文本身（已試：Groundlane web_search 前段可用、後段 session 掉線被拒 → firecrawl_search）。沒有找到重做，正文不宣稱有。

## post-review

- 正文先後照 book-guide-contract：開頭三段交代 Tufte 主張、2025 實驗、讀完能做什麼 → 三張圖本身與當時目的（事件／論點先講完）→ 實驗設計與結果 → 實驗限制 → 溫度線史料爭議 → 目的不同分數不同（回答系列問題、接系列開頭篇的四種目標）→ 判斷方法與今晚動作 → 自我檢查三情境。
- 遮掉第三節以後，三張圖是什麼、各畫什麼、誰畫給誰看都已講完。史料與查證段落約佔正文三分之一，未過半。
- 範圍卡要求全部覆蓋：三張圖當時做了什麼 ✓；n=54 樣本小 ✓；Minard 約 30% → 改折線約 60% ✓；Playfair 改雙軸反掉 ✓；Minard 溫度線史料爭議 ✓（一手來源）；不講生平 ✓（只留與圖的目的直接有關的逃離巴黎一句）。
- 前置篇（先寫讀者判斷、Bertin）同批未上線，文末只用篇名描述不放連結；已上線的系列開頭篇有連結。
- frontmatter：series order 11、type deep-dive、tags 含 reading-guide；check:post-quality 只有 tag 對應詞 WARN（visualization／history），與同系列其他篇相同，保留。
- check:references（本篇無錯；全站 5 個 ERROR 都在同批別篇缺 -en）、check:tw 0 blocking、check:process-leak 兩檔通過、check:no-emoji 通過、phrase ledger 無命中。
- 修了：tldr 已是資訊型（三張圖結果＋讀者動作），不改。

## post-polish

register-scan 初跑：長句 15 句、模板轉折 1 處（「不是因為…而是」）、數字密度 5 段 ≥4 個數字。
修了：
- 拆長句：Playfair 序言段、Small 查書信段、Chevallier 悼文句、作者解釋句、Small 1998 句、Wilkinson 異常句。
- 「不是因為圓形圖比較好，而是…」改成正面陳述（中英同步）。
- 溫度線段把「422,000 少了 322,000」改成「少了七成多」（英文 more than three-quarters），降低數字密度。
- Minard 結果段刪掉「勝算約為三倍」，改用讀者看得懂的「接近六成」（中英同步）。
剩下的高數字段落是年代與日期（1859 年 1 月、12 月 6／7 日），刪了會失去時間順序，保留。但書密度 10%，在門檻內。

## 冷讀

使用者這批明確要求「不要派子 agent」，所以冷讀由本 session 自己做：只看渲染後正文（去掉 frontmatter、參考資料，連結轉純文字），不回頭看研究筆記。

1. 這篇講的論點是什麼？三張 19 世紀名圖（Playfair 1786 貿易圖、Nightingale 1858–59 死因圖、Minard 1869 拿破崙行軍圖）各自當時要說服誰；2025 年 54 人的預印本實驗發現 Nightingale 三版都約九成、Minard 原圖約三成改版近六成、Playfair 改雙軸掉到約五成；Minard 溫度線只畫撤退段，讓讀者以為大軍凍死，但損失大半在進軍途中。——答得出。
2. 作者（Tufte 的「史上最佳」與原作者自述）怎麼說，和後來研究差在哪？Tufte 的評價沒說對哪個目標；Kraak 問細節答不出但仍說 one of the best；實驗只量查值與推論，沒量 Minard 要的戰爭代價。——答得出。
3. 讀完能做什麼？看到名圖先問「當時要讀者做什麼」「我的讀者要做什麼」；今晚替自己的圖寫一句要帶走的事＋一題有標準答案的題目；重畫前確認兩線是否本來共用一軸。對系列的問題：同一張圖在「被記住／被看懂」上的分數可以相反。——答得出。
4. 看不懂的詞或中國用語：初讀卡在「勝算約為三倍」（已改）；「任務對齊」第一次出現就有解釋；「NASA-TLX」有括號說明；「小倍數折線」在系列裡會再出現，這裡沒有解釋——在材料清單補一句太長，維持，因表格與結果段都直接說了它是折線圖的一種。未發現規劃用語（order、範圍卡、弧線）或中國用語。

### 獨立冷讀（codex）

2026-12-11。腳本去掉 frontmatter，只把中文正文交給 `codex exec`（read-only sandbox、空目錄、不給研究筆記），請它以「沒有設計背景的台灣工程師／PM」身分答五題。主張（1）與今晚能做的事（2）都答得出來，開頭與結尾不需重寫。

**codex 回答（原文）**

> 1. 「它當時的目的是什麼，今天的讀者能不能從它讀到你要他讀的東西。」評價一張圖，要分開看它當年想達成什麼，以及今天的讀者能不能用它完成手上的任務。
>
> 2. 拿最近做的一張圖，寫下「這張圖要讀者帶走的那一件事」，再照原文「寫一題有標準答案的問題，找一個沒看過的人作答」。
>
> 3. 我卡在這幾處：
>
>    - 「小倍數折線」：是把資料拆成幾張小圖嗎？每張圖各畫什麼？
>    - 「NASA-TLX 的四個分量表」：是哪四項？後面說「高出約 6 分」，是平均還是其中一項？
>    - 「數字是論文混合效果模型的預測正確率」：表裡的三成是實際答對的人數比例，還是模型估出來的？
>
> 4. 這幾句像寫作提綱或排程：
>
>    - 「這篇先把三張圖各自做了什麼、當時要說服誰講完，再讀這份實驗怎麼設計、能說到哪裡，最後處理 Minard 那條溫度線的史料爭議。」
>    - 「系列之後會談 Snow 的霍亂地圖與挑戰者號那張散佈圖。」
>    - 「找一個型態」有翻譯腔，我會說「找出資料裡的規律」。沒有其他讓我明顯覺得像中國大陸用語的句子。
>
> 5. 我會跳過從「一般常叫它『coxcomb』（雞冠圖），這個名字其實是誤傳」開始的段落。小冊子和傳記的命名沿革讓我讀到一半忘了這張圖要我比較哪兩年。

**修改（中英同步）**

- 刪開頭規劃句
- 小倍數折線補定義
- 「找一個型態」改「找出一個規律」
- NASA-TLX 補四項名稱
- 「混合效果模型的預測正確率」補白話
- 刪「系列之後會談 Snow 的霍亂地圖與挑戰者號」預告
- 未改：coxcomb 名稱沿革段（史料更正是本篇重點之一）
