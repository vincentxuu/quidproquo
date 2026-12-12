# 審稿紀錄：2026-12-10-infographic-rosling-bubbles（zh＋en）

範圍卡：Order 85（聚焦問題「最受歡迎的資料演講，觀眾真的看懂了嗎？」）。查證細節見 `.work/infographic-rosling-bubbles/evidence.md`。

## post-verify

逐條對三份論文全文、TED 逐字稿（官網 JSON）、Gapminder History 與 Tools guide、IEEE VIS ToT 頁。修正：
- 初稿寫 Rosling 比速度時「畫面已經不靠動畫，是一張畫出路徑的圖」；逐字稿是加 trails 再播一次，改成「邊移動邊留下路線，播完停在路徑」，中英同步。
- 初稿寫美國對越南時「其他泡泡變淡」，逐字稿沒有這句，刪。
- 初稿寫 Ola、Anna 與 Hans 的親屬關係，來源未載，改成只列三人名字。
- 初稿簡報組程序寫「再播一次，接著才出題」；原文是重設後先說題目再播第二次，已改。
- 小節標題「也錯最多」與自我檢查「錯最多」：原文準確度只有 SM > Animation 顯著，Traces 不可區分，改成「比較容易錯」「比小倍數圖容易錯」。
- 「最常被舉的例子」改為「常被當成代表作」（Rogers 原句是 widely cited in the canon）。
- 研究筆記對 Rogers exp1 參與感方向的記述與原文不符，正文依原文（作者讀為靜態組較同意 fun to explore）。
- Robertson 實驗螢幕：分析組 21 吋、簡報組投影，改寫成「桌機螢幕和投影」。
結論：數字、引語、條件均對到原文；無未查證主張。

## post-review

- 結構對照 book-guide-contract：開頭三段交代作品（2006 TED、Trendalyzer）、為何讀（觀眾是否看懂）、讀完能做什麼 ✓；1a 作者主張引 Rosling 原話（preconceived ideas、hypothesis-generating）✓；2 作品本身（圖的編碼、台上五個動作）✓；3–4 後來研究（Robertson、Brehmer、Rogers）與限制 ✓；5 為什麼演講仍有效 ✓；6 系列問題（被點開／記住／看懂分開）✓；7 判斷表＋今晚動作 ✓。查證段落合計遠低於一半。
- 範圍卡「講」三項皆有；「不講」Rosling 全球健康論點，開頭明講不在範圍 ✓；OWID 篇的內容（Grapher、JSON、授權）未重複 ✓。
- 同批並行篇未連結；連結的站內文（click-remember-understand、cleveland-mcgill、explainer-video-frames、scroll-click-static）皆在 written-posts.txt ✓，en 版連 -en ✓。
- 統計詞：未使用 p 值、效果量；「顯著」只出現在「明顯高於」語境，不需白話補充。
- 檢查：check:references（本篇無 error/warn）、check:tw 0/0、check:no-emoji 通過、check-process-leak 兩檔 exit 0、check-post-quality 只有 paper-reading tag 提示（同系列論文導讀慣例，保留）、lint 0。

## post-polish

- register-scan：長句由 8 句降到 4 句，剩下兩句是英文引語、兩句為人名列舉，保留；但書段落 10%；四個數字以上段落由 5 段降到 1–2 段（開頭段刪片長與年數、Robertson 資料段刪年份與國數、Brehmer 段刪題數與點數、喜好段只留動畫 4.8 一個數字、實驗一刪影片秒數）。
- 無「不是 X 而是 Y」堆疊、無模板化轉折；英文術語（traces、small multiples、stacking the deck）首次出現附中文說明。

## 冷讀

使用者這批要求不派子 agent，冷讀用 `codex exec`（read-only、只給去掉 frontmatter 與參考資料、連結轉純文字的中文正文，不給研究筆記與規劃表），2026-12-12。

1. 作品是什麼：答得出（2006 TED、Rosling、動畫氣泡圖、1962 兩群到多數國家移往長壽少生、打破「我們／他們」二分）。
2. 作者怎麼說與後來研究差在哪：答得出（hypothesis-generating、台上提問指點加軌跡；2008 小倍數圖較準、動畫簡報快分析慢；2019 看任務；2025 打平；都沒測 TED 現場）。
3. 讀完能做什麼、對系列問題多說什麼：答得出（寫「請看哪裡」與「看完要答哪題」；喜歡與答對分開）。指出「記得這場演講」沒有測記憶 → 已改成「讓演講傳得很廣」。
4. 看不懂／用語：
   - 「小倍數圖」像數學名詞 → 開頭第一次出現處加白話定義。
   - 「平行座標圖」缺說明 → 加括號說明。
   - 「失去共同的座標」與「同樣座標」矛盾 → 改成「每個點各在自己的格子裡，看不出誰跟大家走反方向」。
   - 「替影片作弊」易誤會造假 → 改成「故意把條件設計得對影片有利」。
   - 「最像 Rosling 演講的那一格」像指看不到的表 → 改成「國家多、又是簡報用的條件」。
   - 「這也回答了系列一開始的問題」像編輯備註 → 改成「資訊圖表設計系列一開始就主張……」。
   - 「資料乾不乾淨」易誤讀 → 判斷表列名改成「點多不多、會不會反轉？」。
   - 未發現中國用語。「泡泡」為口語，配合 Rosling 演講語氣保留，正式名稱「動畫氣泡圖」在標題與開頭都有。
以上修改中英同步。
