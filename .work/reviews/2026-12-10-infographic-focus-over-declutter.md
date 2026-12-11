# 審稿紀錄：讓重點跳出來：聚焦勝過去雜訊（order 19）

檔案：`src/content/posts/design/2026-12-10-infographic-focus-over-declutter.md`（＋ `-en.md`）；例圖 `public/images/posts/2026-12-10-infographic-focus-over-declutter/*.svg`（6 張，中英各 3，虛構資料）。
證據全文紀錄：`.work/infographic-focus-over-declutter/evidence.md`。三關問題已直接改進中英兩檔。

## post-verify

來源：Ajani 2021、Tufte 1983（archive.org OCR）、Franconeri 2021、Healey & Enns 2012、Mairena et al.、Lee 2026、Xiong Bearfield 2023、Bae & Watson 2014 皆下載全文（PDF→txt）逐句核對；Datawrapper 頁面 curl 取文。Groundlane MCP 回 needs authentication，降級為 curl 直接抓公開檔（toolDegradation 記於 evidence.md）。

🔵 Misframed（已修）
1. 範圍卡與研究筆記寫聚焦＝「結論標題＋單一強調色＋標註」。Ajani 原文聚焦版＝灰階圖上加一個強調色＋一句同色標註；「Changed title to reflect narrative」列在去雜訊步驟。→ 正文表格照原文寫，並在限制段寫明標題改寫屬去雜訊步驟、實驗分不出顏色與標註各自貢獻。
2. 研究筆記寫 Lee 2026「色相跳出率最高」；原文為 "Area and hue achieve the highest pop-out rates"。→ 改成「色相和面積」。
3. 初稿寫 Inbar 2007「偏好非極簡長條圖」：此句經 Franconeri 綜述轉引，綜述只說偏好相反方向 → 改成「偏好比較不極簡的版本」，並明寫轉引；Inbar、Gillan & Richman 不列參考資料。
4. 初稿「數據圖也不用框框住幾根長條」超出兩篇研究 → 刪除。

🟢 Confirmed（數字以 gap-closure 為準並回原文核對，全對）
- Ajani：24 人、六張圖各 10 秒、2.96 倍（vs 雜亂，Est 1.08, p=0.006）、2.49 倍（vs 去雜訊）、討論段 2.5–3x；去雜訊 vs 雜亂 重畫 Est 0.13 p=0.81、結論 OR 1.19 p=0.67；專業感提升；監獄圖（移民最長、非聚焦版零人畫出毒品趨勢、聚焦版一半）；花卉圖本就顯眼；"pushy"／"had an agenda"；結果圖不聚焦因趨勢太多；Knaflic 共同作者。
- Tufte："within reason"、「perhaps two-thirds of all statistical graphics」。
- Franconeri："mixed evidence ... little evidence ... objective performance"、Gillan & Richman 刪刻度略快。
- Healey & Enns：200–250 ms、conjunction 需逐一搜尋、最重要屬性配最顯眼特徵。
- Mairena：模糊最顯眼、顏色最不顯眼、各效果皆有強度梯度；材料含 MASSVIS。
- Xiong Bearfield：proximity 強於顏色、分好組後不再考慮其他分組。Bae & Watson：多線索互補最佳、共同區域有效、對齊弱。
- Datawrapper："graying out all your colorful categories first"。
- 外部連結：`pnpm check:links` 10 條無壞連結；Wayback 回 429（擋機器人，本機 curl 已下載成功）。

## post-review

- 機械檢查：check:references 本篇無錯（全站唯一 ERROR 屬另一篇同批文章的 -en 連結）；check:tw 0；check:no-emoji 過；check-post-quality 原警告 tag `user-research` 與內文不符 → 已移除，tags 改為 visualization、infographic、design。
- frontmatter：type guide、series 19、中英互連、lang 正確。tldr 寫出答案與動作順序，無自指與否定式對比。
- 結構（guide）：前置（接第 4 篇、第 1 篇連結）→ 證據三節 → 例子 → 不適用情況 → 六步動作 → 自我檢查三題（附答案）→ 參考資料。範圍卡五項都有：Tufte 是主張、Ajani 去雜訊 vs 聚焦、單一強調特徵且強度夠、位置與框的衝突、三張例圖＋自我檢查。
- 不講的範圍守住：配色細節導到〈配色的五個決定〉、標題導到〈標題要寫結論嗎〉，皆只寫篇名不放連結（同批未上線）。
- inline 連結：每個研究第一次出現都有連結；數字都在有連結的段落。
- 圖表：三張 SVG 以 qlmanage 轉 PNG 目視，修正聚焦版標註溢出右緣（改短標註、縮長條）。
- 改動：例子段補一句說明標題改結論句的利弊見他篇，避免讀者以為實驗驗證了結論標題。

## post-polish

- register-scan（zh）：初稿長句 10 句、單段 4 數字 1 段 → 拆開導言、Tufte、綜述、Healey、監獄段長句，導言刪年份；複掃剩 1 句 72 字（含英文原句，保留）。但書段落 5%、引述區塊 0、姓名當主詞 1、模板化轉折 0、英文術語 0。
- writing-phrase-ledger：0 命中。
- en 版 register-scan 以字元計長句，不適用英文，人工讀過句長。
- 保真回讀：改寫後數字、對照條件（vs 雜亂／vs 去雜訊）與原文一致。

## 冷讀

只讀正文（不看筆記）通讀中文版：
- 「讓讀者先看到對的地方的另一半，是讓他先比對的東西」語意卡 → 改「是決定他先拿哪些東西來比」。
- 「同一個實驗也說明聚焦有多少幫不上」不通 → 改「也看得出聚焦在哪裡幫助不大」。
- 例子段讀者會問「實驗有沒有測結論標題」→ 已在限制段與例子段各一句交代。
- 前三段能回答「讀者為何點進來、讀完能做什麼」：有；六步動作每步可今晚照做。
- 英文版同步修正上述三處。

### 獨立冷讀（codex）

2026-12-11。腳本去掉 frontmatter，只把中文正文交給 `codex exec`（read-only sandbox、空目錄、不給研究筆記），請它以「沒有設計背景的台灣工程師／PM」身分答五題。主張（1）與今晚能做的事（2）都答得出來，開頭與結尾不需重寫。

**codex 回答（原文）**

> 1. 做有明確結論的圖表時，先想讀者該看到什麼，用顏色和一句標註帶出重點，再整理版面，照原文說就是「最後才決定要不要刪東西」。
>
> 2. 拿週報裡的一張圖，先寫下「讀者看完要記得的一句話」，把資料全改成灰色，只替重點上色，在旁邊加一句標註，再「把圖縮到手機寬度」確認第一眼看到的是重點。
>
> 3. 我卡住的地方
>
>    - 「每一種都有強度曲線」：這是指顏色差越大越容易看見，還是有個差到一定程度才看得見的門檻？
>    - 「色相和面積的跳出率最高」：「跳出率」是第一眼看到的人數比例，還是用找到目標的速度算？
>    - 「讀者要讀出離軸很遠的數值時」：哪一條軸？我在橫向長條圖上該看哪裡？
>
> 4. 像陸用詞或系列編排筆記的原文
>
>    - 「數據圖裡，位置勝過顏色。」我平常會說「資料圖表」。
>    - 「這篇講三件事：去雜訊的主張從哪來、證據為什麼弱；聚焦怎麼做才有效；以及分組時『排在一起』和『框起來』各自的證據。」像文章大綱。
>    - 「顏色怎麼選、幾種顏色、色盲怎麼處理，留給〈配色的五個決定〉。」像系列分工。
>
> 5. 我會跳過「哪一種特徵最醒目，研究之間不一致」那段的研究比較。今晚改週報，我會直接用段尾的做法：「挑一個特徵，把差距拉開，然後自己縮小看一眼確認它真的跳出來」。

**修改（中英同步）**

- 刪「這篇講三件事…」規劃句
- 「強度曲線」刪去，直接說差距越大越醒目
- 「跳出率」補定義
- 「離軸很遠的數值」補例子
- 「數據圖」改「資料圖」（全篇）
- 「留給〈配色的五個決定〉」改「見」；en 引用篇名改成正確的 "Five Colour Decisions for a Chart"
