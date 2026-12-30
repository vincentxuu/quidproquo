# 審稿紀錄：先寫讀者要做的判斷，再選形式（order 4）

檔案：`src/content/posts/design/2026-12-10-infographic-task-before-form.md`（＋ `-en.md`）
日期：2026-12-10。post-verify → post-review → post-polish → 冷讀依序做完，問題直接改進中英兩檔（依 BRIEF 授權）。查證過程與補讀全文見 `.work/infographic-task-before-form/evidence.md`。

## post-verify

來源取得：Saket 2019、Kim & Heer 2018、Quadri & Rosen 2022、Davis 2024、Few 2005 以 curl 下載 PDF＋pdftotext 讀原文；Datawrapper 2019 用 Groundlane `web_fetch` 全文；Katsarava & Gaschler 2025 Springer 擋 curl，改用 firecrawl_scrape（Groundlane 中途斷線）核對標題、作者與結論；Togetter／はてな／PRINT 用 curl 核對頁面標題。C&M 1984、Heer & Bostock 2010、Zacks & Tversky 1999、Lupi 2017、ポンチ絵引句沿用研究筆記 ✅ 紀錄（seg-A、facet-papers、facet-essays-videos、facet-world-asia）。

🔵 Misframed（已修）
1. 「位置最準，其次是長度，角度、面積更差」：C&M 原排序把 length、direction、angle 並列第 3，而且 Heer & Bostock 指出「角度比長度差」沒被重現。→ 改成「位置最準，長度與角度其次，面積更差，顏色排在最後」（英文同步）。
2. Zacks & Tversky「畫成折線讀者會說『在上升』」：原文是折線被描述成趨勢，例句其實是 "As X increases, Y decreases"。→ 改成「會描述成趨勢（隨著 X 增加，Y 下降）；畫成長條會描述成比較（A 比 B 大）」。
3. ポンチ絵「被設計師重畫」：2021 年那次是顧問，2023 年那次才是設計師。→ 改成「被顧問、設計師重畫」。

🟡 書目（已修）
4. Katsarava 作者縮寫寫成 K.，實為 Mariam → M.；標題補完整副標 "numerous advantages of line graphs over numbers"。
5. Togetter、はてな兩條參考資料原本用自擬標題 → 換成頁面實際標題，拆成兩條。

🟢 Confirmed（全文核對）
- Saket 2019：203 人招募、180 人完成；Retrieve Value 表格／圓餅／長條比散佈與折線快；Find Extremum 正確率無顯著差、長條比表格與圓餅快；G3 散佈圖找異常；G4 讀單點精確值避免折線；偏好≠表現與 "I deal with bars a lot. I know how to read them."；5–34 個標記的限制。
- Kim & Heer 2018：分析 1,920 人、12 種編碼、4 任務；摘要原句（顏色散佈圖比單點好、類別多時彙總差）；4.2.2 size 在 summary 任務勝過位置。
- Quadri & Rosen 2022 §4.1："there is no single visualization that is suitable for all situations."
- Davis 2024：109 人、130,800 筆判斷；"credibly deviate from the canonical rankings"；"can dwarf the mean effects of chart type"。
- Few 2005：tables for looking up individual values／precise；graphs when the message is in the shape of the data。
- Datawrapper 2019：查自己那列、要精確數字做決定、雙向比較、排名（"1 doesn't mean half as good as 2"）。
- Katsarava & Gaschler 2025：趨勢判斷圖與表正確率無顯著差，圖較快、信心較高。
- Lupi 2017："a couple of pictograms and a few big numbers"。
- 例子資料：正文明標「示範用的虛構資料」；benchmark 七問不適用（無真實分數）。差值欄位逐一重算：A 71.4−70.6=+0.8、C +0.3、B −0.8、E −12.5，正確。

歸因標籤：0 處（check-process-leak 通過）。
範圍聲明：本次只檢查了文中已提出的約 20 條宣告，未評估覆蓋與可讀性。
下一步（未完成前不能 commit）：post-review、post-polish（本次已一併完成，見下）。

## post-review

機械檢查：`pnpm check:references` 本篇中英 0 error 0 warning（全站 4 個 error 是同批其他篇的 `-en` 尚未寫好，與本篇無關）；`pnpm check:tw` 0 blocking 0 to review；`pnpm check:no-emoji` 通過；`check-process-leak` 通過。未跑完整 `pnpm verify`／`astro check`（不 commit）。

🔴 必修：無。

🟡 建議（已修）
1. 範圍卡「講：讀值、比大小、看趨勢、找異常四種判斷」：正文擴成六種（加「差多少」「看整體」），因為使用者指定的例子「差多少」是獨立判斷、Kim & Heer 的證據落在「看整體」。四種都在，未刪。
2. 「前置：1」：開頭連回第 1 篇；結尾連系列總覽與站內〈教學文章什麼時候該畫圖〉。

🟢 通過
- 範圍卡逐項：Cleveland & McGill 排序只對讀精確比例成立（只一句結論＋指向後面的論文導讀，未展開實驗細節）；任務換了排序會變（Saket、Kim & Heer、Quadri）；個人差異（Davis）；大數字、一句話、表格（Few、Datawrapper、Katsarava、Lupi）；不講圓餅細節與顏色（圓餅只在「差多少」不選欄出現一次，理由一句）。
- 例子：同一組模型分數，「哪個最好」「差多少」「趨勢」三種形式，用文字與 markdown 表格描述，無圖檔。
- 對照表「判斷 → 形式 → 不選什麼」八列，每列附理由與出處。
- 自我檢查：五個判斷句，折疊答案含「不選什麼」。
- 結構（guide）：判斷定義 → 證據 → 不畫的選項 → 例子 → 對照表 → 今晚動作 → 自我檢查 → 參考資料。
- tags：visualization、infographic、tables、benchmark 皆為站內既有 tag。
- inline 連結：每個研究與數字所在句都有連結；參考資料 13 條與正文一一對應。
- 正文無規劃用語（order、範圍卡、弧線）。
- tldr：資訊型，給出六種判斷的答案與排序的條件；無自指、無否定式對比。

## post-polish

register-scan（修前→修後）：長句 6 → 1（剩 Few 那句 68 字，內含書名與括號，拆開會斷掉分工的對照，保留）；但書段落 8%；引述區塊 0；單段 4 個以上數字 1 → 0（「截斷數值軸」那段拿掉 0.8、1、2、3 改成文字）；姓名當主詞 1；模板化轉折 0；phrase ledger 0 命中。

已改：
1. 開頭長句：把三個問題從冒號清單斷成獨立問句。
2. Saket 偏好段：斷成兩句，引語放在分號後。
3. Datawrapper 段：四種情況先列完，「雙向比較」的例子拆成下一句。
4. Lupi 段：批評與本站建議拆成兩句，主張不混在同一句。
5. 「不選的形式」那段：數字密度降到 1，拆成「一是…二是…」。

英文術語：benchmark 出現 5 次，是讀者會搜尋的詞，保留；其餘一般敘述已是中文。
台灣讀者位置：開頭用技術文章作者放 benchmark 分數的情境；ポンチ絵是日本例子，台灣讀者的判斷題寫在段末（先寫誰在讀，再決定刪字）。
字數：中文版約 9,400 字元，修稿前後未縮水。

## 冷讀

只讀正文（不看研究筆記、範圍卡），回答三題：
1. 這篇要我做什麼？→ 動手前寫一句讀者要回答的問題，照對照表選形式，再找三個人驗收。能答出。
2. 「位置比角度準」為什麼不能直接用？→ 它只量讀精確比例；換成找異常、看平均、看趨勢，結果不同；個人差異也大。能答出。
3. 同一組分數三個問題各用什麼？→ 排序長條（軸從 0、標數值）／直接畫差值或一句話／折線線尾標名。能答出。

卡住的地方（已修）：「角度、面積更差」與後面 Heer & Bostock「大致的排序還在」讀起來像角度確定比長度差，已隨 post-verify 第 1 條修正。
沒卡住但留意：「看整體」那列的形式「先算好平均再畫」是作者建議，Kim & Heer 只支持「不選」那半邊；表格理由欄只寫不選的理由，未把建議歸給論文。

### 獨立冷讀（codex）

2026-12-11。腳本去掉 frontmatter，只把中文正文交給 `codex exec`（read-only sandbox、空目錄、不給研究筆記），請它以「沒有設計背景的台灣工程師／PM」身分答五題。主張（1）與今晚能做的事（2）都答得出來，開頭與結尾不需重寫。

**codex 回答（原文）**

> 1. 這篇主張「動手前先寫下讀者要做的判斷，再依判斷選形式」，所以同一份資料可以用長條圖、折線圖，也可以只寫一句話。
>
> 2. 「打開你最近做的一張圖，在旁邊寫一句『讀者看完要能回答：＿＿？』。」我今晚就能挑一張簡報裡的圖，寫下希望同事看完能回答的問題。
>
> 3. 我卡在這幾處：
>
>    - 「視覺編碼的準確度排序」：我不懂長條圖的「位置」和「長度」怎麼分，因為我看長條時兩個都看得到。
>    - 「找異常｜點圖或散佈圖」：我不知道點圖和散佈圖差在哪，也不知道手上只有一欄分數時該選哪個。
>    - 「每類一小張圖」：每張圖的座標軸要用同一個刻度嗎？如果各自縮放，我不知道還能不能直接比較。
>
> 4. 用語和編排感比較重的地方：
>
>    - 「這次發布最重要的消息」：「發布」讀起來像陸用語，我習慣寫「發佈」。
>    - 「這篇處理目標是『被看懂』時，該用什麼形式讓讀者讀對。」像在交代本篇範圍，前一句已經講完做法。
>    - 「接下來系列會讀 Cleveland 與 McGill、Heer 與 Bostock 兩篇論文怎麼量出編碼排序，再談什麼時候該用表格、圓餅到底能不能用。」像系列排程。
>
> 5. 我會跳過「日本中央部會常用的一頁式簡報（俗稱霞が関ポンチ絵）」那段。文中沒給改版前後的對照，我看不出哪些字被刪掉、官員因此少了什麼資訊。

**修改（中英同步）**

- 「這篇處理目標是…」改寫成承接句
- 編碼排序的「位置」「長度」補白話例子
- 點圖補定義；「每類一小張圖」補刻度一致
- 「發布」改「更新」
- 刪「接下來系列會讀…」預告
- 未改：霞が関ポンチ絵段（讀者不同、判斷不同的實例，保留）
