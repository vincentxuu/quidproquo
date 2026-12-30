---
title: "表格排版：對齊、數字字型、斑馬紋的證據"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, tables, css, mobile]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 13
tldr: "數字欄靠右、用等寬數字（CSS font-variant-numeric: tabular-nums），在位數不一時最有用；長而多欄的表加單色斑馬紋，讀者要來回對照時較快，也不會變慢；手機上縮小格距、凍結表頭。Schwabish 的表格十原則是作者整理的慣例，十條都沒有附實驗。"
description: "Schwabish 表格十原則哪些有實驗：數字靠右對齊唯一的 16 人實驗、等寬數字的位值理由、斑馬紋五份研究的條件差異、手機格距與凍結表頭、表內色階找極值，附可直接用的 CSS 與 markdown 表格前後對照。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-table-typesetting-en)

做表格的建議，網路上最常被轉貼的是經濟學家 Jonathan Schwabish 2020 年的〈[Ten Guidelines for Better Tables](https://doi.org/10.1017/bca.2020.11)〉。內容包括表頭和表身分開、數字靠右、文字靠左、拿掉多餘格線。這十條讀起來都很合理，很多設計規範也照抄。

但這篇論文裡沒有任何實驗。Schwabish 在圖說寫明，這些準則受 Stephen Few 的《Show Me the Numbers》與一篇部落格文章啟發。示範段落也說得很直白：表格改版「沒有對錯，只有不同的改法」。十條規則是一位資深實務者整理的慣例，不是測出來的結果。

這篇把十原則逐條對上現有的實驗，再加上十原則沒提、卻最常被爭論的斑馬紋。結論先講。靠右對齊和等寬數字有清楚的機械理由，實驗只有一個小樣本。斑馬紋有五份研究，結果取決於讀者要做什麼。手機上的證據，和「多留白」的直覺相反。最後附上可以直接貼的 CSS 和一張 markdown 表格的前後對照。

同一份數字該畫圖還是做表，見系列〈[什麼時候該用表格，不要畫圖](/posts/design/2026-12-10-infographic-when-to-use-tables)〉；以下假設你已經決定用表格。

## 十原則逐條對照證據

下表左欄是 Schwabish 的十條，右欄是目前找得到的實驗。「無」表示沒有找到直接測這條規則的研究，不代表規則錯，只代表它的依據是經驗。

| # | Schwabish 的原則 | 有沒有實驗 |
|---:|---|---|
| 1 | 表頭和表身分開（粗體或一條線） | 無 |
| 2 | 用淡的分隔，不用粗格線 | 間接：手機實驗裡加不加列框線，速度都一樣 |
| 3 | 數字和它的欄名靠右；同一欄小數位數固定，小數點和千分位逗號就會上下對齊 | 一個 16 人實驗，位數不一時靠右較快 |
| 4 | 文字和它的欄名靠左 | 同一個實驗：中文名稱欄三種對齊沒有差別 |
| 5 | 精度適當，不要小數點後五位 | 無 |
| 6 | 用行列間距引導閱讀方向 | 間接：手機上格距越小越快，和這條的方向相反 |
| 7 | 單位不要每格重複 | 無 |
| 8 | 標出離群值 | 間接：表內色階讓找最大值變快 |
| 9 | 分組，加大組間留白 | 無 |
| 10 | 適當時加小圖（長條、色階、[走勢小圖](/posts/design/2026-12-10-infographic-tufte-beautiful-evidence)） | 有：色階和長條幫找極值，對複雜比較沒幫助 |

另一份規範盤點也呼應這個狀況。Remshard 與 Queenborough 2023 年把各家準則整理成檢查表，再去數生態與演化期刊實際刊出的表格。[1,068 張表裡只有約四分之一把數字欄靠右](https://doi.org/10.1002/ece3.10062)；沒靠右的表，多數是靠左。他們也承認，表格有沒有用等寬數字，光看成品很難客觀判斷。規範寫得很一致，實際做到的人不多，驗證過的更少。

## 數字靠右：理由是位值，實驗只有一個

靠右對齊的理由很機械：數字的位數從右邊往左長，個位對個位、千位對千位，眼睛往下掃就能看出誰大誰小。文字是從左往右讀，所以靠左。

找得到的直接實驗只有一個：[Li 等人 2020 年](https://doi.org/10.1145/3378904.3378924)在中國國防科技大學做的介面研究，受試者是 16 名男性。任務是在監控系統的表格裡找出落在指定範圍的數值，比較靠左、置中、靠右三種排法。結果分成兩種情況：

- **每格位數一樣**（7 位數編號、`09:10:20` 這種時間）：三種對齊的正確率和速度都沒有差別。受試者反而比較喜歡靠左或置中。
- **整數位數不一、同一欄小數位數固定**（航速一律兩位小數如 `12.20`、航向一律一位如 `142.0`，整數部分 1 到 3 位）：正確率沒差，但靠右明顯較快，受試者也較常選靠右。

這個結果剛好說明了理由在哪裡。數字一樣寬時，怎麼對齊位值都對得上；只有位數不一時，靠右才把個位排成一直線。中文設備名稱欄三種對齊也沒有差別，和 Schwabish 的第 4 條不衝突，但也沒有替它加分。

樣本小、受試者全是年輕男性、情境是軍用監控介面，這個實驗不能當成定論。實務上的讀法是：位數會變的數字欄（金額、人數、百分比）一定靠右。位數固定的欄（編號、日期）對齊方式影響不大，跟著整張表的格線走就好。欄名跟著數字靠右，否則欄名和數字之間會空出一塊，Schwabish 和 Remshard 都特別點出這一點。

## 等寬數字：沒有它，靠右也對不齊

靠右的前提是每個數字一樣寬。很多字型的數字預設是比例寬度（proportional）：`1` 比 `0` 窄，於是 `111.1` 和 `888.8` 即使都靠右，小數點也對不上。等寬數字（tabular figures）讓每個數字佔同樣的寬度。

Schwabish 另外提醒舊式數字（oldstyle figures）：有些字型的 `3`、`4`、`9` 會往基線下掉，像小寫的 p、g。他舉 Georgia 為例，建議資料表一律用齊線數字（lining figures）。

這兩件事在網頁上都是一行 CSS：

```css
td.num {
  font-variant-numeric: tabular-nums lining-nums;
}
```

[`font-variant-numeric`](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric) 只是請字型切換到它內建的等寬、齊線數字，字型本身沒有這組字形時不會有效果。改完拿一欄 `111.1` 與 `888.8` 上下排，看小數點有沒有對齊，就知道字型支不支援。

等寬數字沒有自己的實驗，它是靠右對齊的機械前提：不用它，第 3 條規則在網頁上常常只做到一半。

## 斑馬紋：五份研究，條件不同，結果不同

斑馬紋（zebra striping）是隔列淡淡上色。Schwabish 的十條沒有提它，但它是表格設計裡爭論最多、也是實驗最多的一項。下表是五份研究，差別主要在任務：

| 研究 | 讀者做什麼 | 結果 |
|---|---|---|
| [Enders 2008 研究一](https://alistapart.com/article/zebrastripingdoesithelp/) | 線上查表回答 6 題，不限時 | 正確率沒差；只有 1 題斑馬紋明顯較快；最多人偏好斑馬紋 |
| [Enders 2008 研究二](https://alistapart.com/article/zebrastripingmoredataforthecase/) | 每題限 15 秒、表格較長可能要捲動，比較素面、加線、斑馬紋 | 8 題裡 3 題斑馬紋正確率較高，其餘沒差 |
| Enders 2008 研究三（同上文） | 約 1,200 名澳洲成人看六種樣式，排出最好讀的 | 單色隔列斑馬紋最多人選第一，也最少人選最差；兩色交替意見分歧 |
| [Tensmeyer 等 2023](https://doi.org/10.1145/3543507.3583506) | 在自己的手機上查表，比較素面、斑馬紋、列框線、欄框線 | 速度和正確率都沒差；受試者對素面表的滿意度最低 |
| [Ji、Perin、Nacenta 2024](https://doi.org/10.31219/osf.io/2t3sc) | 實驗室眼動追蹤，四種任務 | 查單一格的值、比較兩列的比例差，斑馬紋都較快，幅度約一成；找最大值沒幫助 |

Ji 等人的文獻回顧還提到另一項研究：任務是在一堆干擾符號裡找目標，素面表稍快。他們認為這不是讀數字表的一般任務。

五份放在一起，讀法是這樣：

- **斑馬紋幫的是「來回」。** Ji 等人的眼動紀錄顯示，查值和比較比例差都要在儲存格和表頭之間跳來跳去。作者的解釋是斑馬紋讓眼睛記得「我剛才在深色那列」，跳回來比較容易。單純往下找最大值不需要來回，所以沒有幫助。
- **時間壓力和表格大小會放大效果。** Enders 第一次實驗不限時、表格不用捲動，幾乎沒差；改成限時加長表，三題出現差別。
- **讀數字表的任務裡，沒有一份研究顯示斑馬紋讓人變慢或答錯。** 讀者普遍偏好，代價是一行 CSS。
- **單色隔列最穩。** Enders 測的六種樣式裡，兩色交替有人很愛、有人很討厭；隔兩列、隔三列都不受歡迎。

所以 Enders 自己的建議是：隔列用單一顏色上底色，做不到就每列畫一條細線。[Datawrapper 的表格指南](https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables)補了另一半：欄位少的表，斑馬紋多半不必要，甚至會造成混淆。

## 手機：格距小一點，表頭凍結

Schwabish 第 6、9 條要用留白引導閱讀。Tensmeyer 等人在 Adobe 做的手機實驗得到相反的方向：受試者用自己的手機查 28 張表，[儲存格內距越小，完成越快](https://thereadabilityconsortium.org/wp-content/uploads/2023/10/Tensmeyer_etal_2023_Web-Table-Formatting-Affects-Readability-on-Mobile-Devices.pdf)，最緊的那組也最受滿意。作者的解釋是少捲動的好處，蓋過了字擠在一起的壞處。

有意思的是，正式實驗前他們請另一批人只「看」不「用」、替設計師做的版本排名，內距接近零的版本從來沒進前三名。看起來舒服和用起來快，是兩件事。

同一份研究的另一個結果比較沒有爭議：表格大到要捲動時，**凍結表頭**（捲動時欄名和列名固定在畫面上）明顯較快。作者甚至建議把它寫進 WCAG（W3C 的網頁無障礙準則）。

兩邊並不完全矛盾。Schwabish 寫的是印在期刊上、一眼看得完的表；Tensmeyer 測的是要捲動的手機表。桌機上的短表可以多留白，手機上的長表先縮內距、再凍結表頭。

## 表內加色階，找極值最快

Schwabish 第 10 條建議在表裡加小圖。Ji 等人比較了兩種：儲存格背景色階（值越大越深）和儲存格內的長條。找某一欄的最大值時，兩種都比素面表快；找某一列的最大值時，長條就沒有幫助。整體而言色階比長條好，作者推測是因為顏色在眼角餘光也看得到。

兩個限制：

- **色階只幫「找極值」這種簡單任務。** 比較兩列的比例差時，色階和長條都沒幫上忙，只有斑馬紋有效。表的主要用途是查值或對照時，加色階沒有好處。
- **要說清楚色階是照欄算還是照列算。** 用色階找「某一列」的最大值時錯誤較多，作者認為問題出在沒讓受試者知道色階是按欄計算的。在表格標題或表格下方的註解寫一句「顏色依各欄數值由淺到深」就能避免。

## 前後對照：一張 markdown 表

下面是一張示範用的虛構資料。改版前是常見寫法：

| 城市 | 2024 年 | 2025 年 | 成長 |
|:---:|:---|:---|:---|
| 台北 | 1,234.5 萬次 | 1,302 萬次 | 5.47% |
| 新竹 | 98.2 萬次 | 121.75 萬次 | 23.98% |
| 高雄 | 876 萬次 | 901.3 萬次 | 2.9% |
| 花蓮 | 45.1 萬次 | 52 萬次 | 15.3% |

原始碼：

```markdown
| 城市 | 2024 年 | 2025 年 | 成長 |
|:---:|:---|:---|:---|
| 台北 | 1,234.5 萬次 | 1,302 萬次 | 5.47% |
| 新竹 | 98.2 萬次 | 121.75 萬次 | 23.98% |
| 高雄 | 876 萬次 | 901.3 萬次 | 2.9% |
| 花蓮 | 45.1 萬次 | 52 萬次 | 15.3% |
```

問題依序是：城市名置中、數字靠左、每格重複「萬次」、精度忽多忽少、照地理排序而不是照讀者想看的成長排序。

改版後：

**新竹借閱量成長最快**（單位：萬次；示範資料）

| 城市 | 2024 | 2025 | 成長（%） |
|:---|---:|---:|---:|
| 新竹 | 98.2 | 121.8 | 24.0 |
| 花蓮 | 45.1 | 52.0 | 15.3 |
| 台北 | 1,234.5 | 1,302.0 | 5.5 |
| 高雄 | 876.0 | 901.3 | 2.9 |

原始碼：

```markdown
**新竹借閱量成長最快**（單位：萬次；示範資料）

| 城市 | 2024 | 2025 | 成長（%） |
|:---|---:|---:|---:|
| 新竹 | 98.2 | 121.8 | 24.0 |
| 花蓮 | 45.1 | 52.0 | 15.3 |
| 台北 | 1,234.5 | 1,302.0 | 5.5 |
| 高雄 | 876.0 | 901.3 | 2.9 |
```

改了五件事：表題寫結論、單位移到表題和欄名、文字靠左數字靠右（`---:`）、同一欄同樣的小數位數、依成長排序。

markdown 只能指定對齊，等寬數字和斑馬紋要靠網站的 CSS。另外留意：markdown 的 `---:` 會輸出 `align="right"` 屬性，如果網站樣式表把 `th` 寫成 `text-align: left`，欄名會被蓋回靠左，數字卻靠右。下一節的 CSS 有補這一條。

## 可以直接貼的 CSS

```css
/* 0. 外框：手機上限制高度，讓表頭可以凍結 */
.table-wrap {
  max-height: 70vh;
  overflow: auto;
}
.data-table {
  border-collapse: separate; /* collapse 會讓凍結的格子框線消失 */
  border-spacing: 0;
}

/* 1. 文字靠左；數字欄靠右，用等寬、齊線數字 */
.data-table th,
.data-table td {
  text-align: left;
}
.data-table .num,
.data-table th[align="right"],
.data-table td[align="right"] {
  text-align: right;
  font-variant-numeric: tabular-nums lining-nums;
}

/* 2. 長而多欄的表：單色隔列斑馬紋 */
.data-table tbody tr {
  --row-bg: #ffffff;
}
.data-table tbody tr:nth-child(even) {
  --row-bg: #f3f4f6;
}
.data-table td,
.data-table tbody th {
  background: var(--row-bg);
}

/* 3. 凍結表頭與第一欄 */
.data-table thead th {
  position: sticky;
  top: 0;
  z-index: 2;
  background: #ffffff;
  border-bottom: 1px solid #d1d5db;
}
.data-table tbody th[scope="row"] {
  position: sticky;
  left: 0;
  z-index: 1;
}

/* 4. 手機縮小內距 */
@media (max-width: 600px) {
  .data-table th,
  .data-table td {
    padding: 0.25rem 0.5rem;
  }
}

/* 5. 色階：值先算成 0–1，寫在 --v */
.data-table td.heat {
  background: color-mix(in srgb, #2563eb calc(var(--v) * 55%), var(--row-bg));
}
```

色階欄的 HTML 長這樣，`--v` 由產生表格的程式算好（該欄最小值為 0、最大值為 1）：

```html
<td class="num heat" style="--v: 0.82">121.8</td>
```

幾個使用時的判斷：

- 斑馬紋只給「長而多欄」的表。四五列、兩三欄的表，一條表頭線就夠。
- 色階上限抓 55% 左右，深色格的字才讀得清楚；深色模式要另外換底色和色階顏色。
- 第一欄用 `<th scope="row">` 而不是 `<td>`，凍結才套得上，螢幕閱讀器也會把它念成列名。表格請用真的 `<table>`，不要截圖。Schwabish 也提醒，圖片表格讀者複製不了，螢幕閱讀器也讀不出數字。站上〈[教學文章誰讀不到](/posts/learning/2026-10-14-accessibility-in-teaching-articles)〉一文有更完整的檢查。

## 自我檢查

拿你最近做的一張表，回答下面四題：

1. 有沒有哪一欄的數字位數不一（金額、人數、百分比），卻沒有靠右？
2. 把兩個整數位數不同的數字上下排，小數點有對齊嗎？沒對齊就是字型沒用等寬數字。
3. 這張表讀者主要是查單一格、比較兩列，還是找最大值？前兩種加斑馬紋，最後一種加色階。
4. 在手機上打開，往下捲到第十列時還看得到欄名嗎？

<details>
<summary>四題的判讀</summary>

第 1、2 題是靠右對齊和等寬數字，改起來最便宜，證據也最一致：位數不一時靠右較快，等寬數字是靠右對得齊的前提。第 3 題決定加斑馬紋還是色階，兩者幫的任務不同，不要兩個都加了就當作做完。第 4 題看不到欄名，就把表頭凍結；手機實驗裡這是效果最明顯的一項。

</details>

這篇是[資訊圖表設計系列](/posts/design/2026-12-10-infographic-design-series-intro)的一篇。表格和圖之間怎麼選，請看系列前一篇〈[什麼時候該用表格，不要畫圖](/posts/design/2026-12-10-infographic-when-to-use-tables)〉。

## 參考資料

- Schwabish, J. A. (2020). [Ten Guidelines for Better Tables](https://doi.org/10.1017/bca.2020.11). *Journal of Benefit-Cost Analysis*, 11(2), 151–178.
- Remshard, M., & Queenborough, S. A. (2023). [Design of tables for the presentation and communication of data in ecological and evolutionary biology](https://doi.org/10.1002/ece3.10062). *Ecology and Evolution*, 13(7), e10062.
- Li, N., Huang, J., Cheng, G., & Du, Z. (2020). [Research on the Influence of Information Alignment on the Performance of Human-Computer Interaction](https://doi.org/10.1145/3378904.3378924). BDET 2020, ACM.
- Enders, J. (2008). [Zebra Striping: Does it Really Help?](https://alistapart.com/article/zebrastripingdoesithelp/) *A List Apart*.（同一研究的論文版發表於 OZCHI 2007）
- Enders, J. (2008). [Zebra Striping: More Data for the Case](https://alistapart.com/article/zebrastripingmoredataforthecase/). *A List Apart*.
- Tensmeyer, C., Bylinskii, Z., Cai, T., Miller, D., Nenkova, A., Niklaus, A. G., & Wallace, S. (2023). [Web Table Formatting Affects Readability on Mobile Devices](https://doi.org/10.1145/3543507.3583506). The Web Conference (WWW '23).（[全文 PDF](https://thereadabilityconsortium.org/wp-content/uploads/2023/10/Tensmeyer_etal_2023_Web-Table-Formatting-Affects-Readability-on-Mobile-Devices.pdf)）
- Ji, Y., Perin, C., & Nacenta, M. A. (2024). [The Effect of Visual Aids on Reading Numeric Data Tables](https://doi.org/10.31219/osf.io/2t3sc). IEEE VIS 2024（OSF 預印本）.
- Muth, L. C. (2019). [What to consider when creating tables](https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables). Datawrapper Blog.
- MDN Web Docs. [font-variant-numeric](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric).
