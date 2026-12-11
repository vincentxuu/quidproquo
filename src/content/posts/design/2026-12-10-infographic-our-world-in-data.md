---
title: "Our World in Data：每張圖是一份 JSON 設定加一張資料表，以及 2026 年程式碼為什麼不再開源"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, open-source, documentation, reading-guide]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 49
tldr: "Our World in Data 的每張互動圖都是一份 JSON 設定檔指向一組資料，分級、缺值怎麼補、預設顯示哪些國家都寫在設定裡；換新版資料時改的是設定裡的指標編號，改了什麼靠比對設定檔來審。2026 年 5 月，畫圖的 Grapher 程式碼從 MIT 改成只准閱讀的自訂授權，圖與資料仍是 CC BY。把自己的圖拆成「規格＋資料」兩個檔，就能讓 agent 產生、讓人逐行審。"
description: "拆解 Our World in Data 的 Grapher：一張圖的 config.json、資料表與 metadata 各管什麼，資料更新與審查怎麼靠比對設定檔完成，2026-05-13 合併的授權變更改了什麼、官方給的理由，以及怎麼把自己的圖改成規格加資料兩個檔。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-our-world-in-data-en)

[Our World in Data](https://ourworldindata.org/about)（簡稱 OWID）是一個免費的非營利網站，把貧窮、碳排放、人口、疾病這類全球資料整理成圖和文章。內容由牛津大學的研究者負責，網站和工具由英國慈善機構 Global Change Data Lab 擁有與維護。網站上有超過一萬四千張互動圖，全部以 [CC BY](https://creativecommons.org/licenses/by/4.0/) 授權，註明出處就能拿去用。

這些圖都由同一套自製工具 [Grapher](https://github.com/owid/owid-grapher) 畫出來。它的做法很適合今天想讓 AI agent 出圖的人參考：每張圖是一份 JSON 設定檔，加上一份另外存放的資料表。2026 年 5 月，Grapher 的程式碼從 MIT 開源授權（任何人都能自由使用、修改、商用）改成「只准看、不准用」的自訂授權。

## 為什麼要自己做一套工具

OWID 創辦人 Max Roser 在 2017 年 Reddit 的問答（後來被 [Grapher 的 README](https://github.com/owid/owid-grapher#why-did-we-start-this-project) 收錄）講過起點。以前每張互動圖都要先整理一份試算表，再手寫 HTML 和 JavaScript：

> That was pretty painful and it took me hours sometimes to built a chart.

改用 Grapher 之後，所有資料放進同一個資料庫，做圖變成「選圖型、選變數、調整、按發布」。他列了四個好處：

- 資料庫和圖連在一起，資料更新，圖就跟著更新。
- 可以用程式一次改掉幾百張圖的引用格式。
- 不依賴可能關站的外部服務。
- 新資料一到（例如聯合國機構發布新版），跑一支程式就能更新所有用到它的圖。

這四點都建立在同一個前提上：圖本身不存資料，只存「怎麼畫」。

## 一張圖拆開來看：設定、資料、說明

拿「[預期壽命](https://ourworldindata.org/grapher/life-expectancy)」這張圖當例子。OWID 的 [Chart API](https://docs.owid.io/projects/etl/api/chart-api/) 允許在網址後面加副檔名，直接拿到組成這張圖的幾個檔：

| 網址結尾 | 拿到什麼 | 誰會改它 |
|---|---|---|
| `.config.json` | 圖的設定：標題、圖型、預設選哪些國家、地圖怎麼分級、資料指向哪個指標 | 做圖的人 |
| `.csv` | 圖上用到的資料，一列一個國家一年 | 資料更新流程 |
| `.metadata.json` | 指標的名稱、單位、定義、資料來源與引用方式 | 研究者 |

下面是 2026 年 12 月抓到的[設定檔](https://ourworldindata.org/grapher/life-expectancy.config.json)，刪掉了幾個管理用欄位：

```json
{
  "$schema": "https://files.ourworldindata.org/schemas/grapher-schema.012.json",
  "title": "Life expectancy",
  "dimensions": [{ "property": "y", "variableId": 1118466 }],
  "selectedEntityNames": ["World", "Americas", "Europe", "Africa", "Asia", "Oceania"],
  "yAxis": { "min": 0 },
  "hasMapTab": true,
  "map": {
    "colorScale": {
      "baseColorScheme": "YlGnBu",
      "binningStrategy": "manual",
      "customNumericValues": [45, 50, 55, 60, 65, 70, 75, 80, -1]
    },
    "timeTolerance": 10
  }
}
```

這份檔案裡沒有任何一個壽命數字。`variableId` 指向資料庫裡的一個指標，畫圖時再去抓資料。設定檔裡留下的，是幾個平常藏在繪圖軟體點選紀錄裡的設計決定：

- **地圖分級是人定的**：`binningStrategy` 設成 `manual`，分界點從 45 歲起每 5 歲一級。依 schema 的說明，陣列裡每個數字是一級的上限，所以 45 是第一級的上限、50 是第二級的上限；剛好等於上限時歸哪一級、最後那個 `-1` 做什麼用，schema 都沒寫，這裡不猜。同一份資料換一種分級，地圖上的顏色分布就不同（本系列〈[分級決定結論：同一份空污資料為什麼一邊黃一邊紫](/posts/design/2026-12-10-infographic-map-classification-breaks)〉專門談這件事）。這條寫在設定裡，審稿的人看得到。
- **缺值怎麼補也寫在這裡**：`timeTolerance` 是 10。依 [Grapher 的 JSON schema](https://files.ourworldindata.org/schemas/grapher-schema.012.json) 的說明，某國在選定年份沒有資料時，地圖會拿前後 10 年內最接近的一筆來填色。讀者看地圖時不會知道某個國家的顏色其實來自另一年，做圖的人至少要知道。
- **y 軸從 0 開始**：`yAxis.min` 設成 0。
- **沒寫的就用預設值**：檔案裡沒有 `chartTypes`，schema 的預設是折線圖加長條圖兩種檢視。

這份 schema 列了六十幾個欄位，每個欄位有型別、可選值與說明，例如圖型只能從十種裡選。[Grapher 文件](https://docs.owid.io/projects/grapher/chart-config/)說，網站上每一張圖存的都是這個格式。

```diagram
title: 一張 OWID 圖由三個檔組成
desc: 左邊三個檔：config.json 存怎麼畫，由做圖的人改；資料表存數字，由資料更新流程改；metadata 存指標定義與來源，由研究者寫。三者在畫圖時合成右邊的互動圖。
caption: 設定檔只寫指標編號，不存數字；換新版資料時，要改的是這個編號。示意圖，依 OWID Chart API 與 Grapher 文件整理。
---
<svg viewBox="0 0 420 250">
  <path class="dg-line" d="M176 50H248" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M176 125H248" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M176 200H248" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box dg-box--accent" x="12" y="20" width="164" height="60" rx="6"/>
    <text class="dg-label" x="94" y="42" text-anchor="middle" dominant-baseline="central">config.json</text>
    <text class="dg-sub" x="94" y="62" text-anchor="middle" dominant-baseline="central">怎麼畫，做圖的人改</text>
  </g>
  <g>
    <rect class="dg-box" x="12" y="95" width="164" height="60" rx="6"/>
    <text class="dg-label" x="94" y="117" text-anchor="middle" dominant-baseline="central">資料表</text>
    <text class="dg-sub" x="94" y="137" text-anchor="middle" dominant-baseline="central">數字，更新流程改</text>
  </g>
  <g>
    <rect class="dg-box" x="12" y="170" width="164" height="60" rx="6"/>
    <text class="dg-label" x="94" y="192" text-anchor="middle" dominant-baseline="central">metadata</text>
    <text class="dg-sub" x="94" y="212" text-anchor="middle" dominant-baseline="central">定義與來源，研究者寫</text>
  </g>
  <g>
    <rect class="dg-box" x="252" y="20" width="156" height="210" rx="6"/>
    <text class="dg-label" x="330" y="115" text-anchor="middle" dominant-baseline="central">互動圖</text>
    <text class="dg-sub" x="330" y="137" text-anchor="middle" dominant-baseline="central">圖、地圖、表格</text>
  </g>
</svg>
```

## 資料更新時，審的是設定檔的差異

圖和資料分開，最大的好處出現在更新的時候。OWID 的[技術文件](https://docs.owid.io/projects/etl/guides/data-work/update-charts/)以聯合國發布新版人口估計為例，寫了他們的流程：

1. 新版資料進到資料庫，成為一組新的指標。
2. 用內部工具「Indicator Upgrader」把舊指標一一對到新指標。它改的是設定檔裡的 `variableId` 和版本號。
3. 受影響的圖先在測試站上產生，用「Chart diff」和正式站比對，審核後才上線。文件寫明，判斷哪些圖改了，靠的是比對兩邊的設定檔。

也就是說，「這張圖改了什麼」有一份可以逐行看的答案。審稿的人不用盯著兩張圖找差異，看設定檔差了哪幾行就好。前面 Roser 說的「資料更新，圖就跟著更新」，指的是同一個指標裡的數字變動；像這樣整批換成新版，新資料是另一組指標，就得改設定檔裡的 `variableId`，圖才會指過去。

OWID 也把 AI agent 放進這條流程。他們的[資料處理流程文件](https://docs.owid.io/projects/etl/guides/data-work/ai-workflow/)把「更新既有資料集」列為適合交給 Claude Code 的常見工作，同時要求不准跳過檢查指令。agent 動的是資料和設定，人審的仍是差異。

## 2026 年 5 月，程式碼改成只准看

2023 年 10 月，OWID 介紹 Grapher 改版的[文章](https://ourworldindata.org/redesigning-our-interactive-data-visualizations)還寫著「Reusability is at the core of our Grapher tool」，並說它以 MIT 授權開源。2026 年這句話不再成立。時間順序如下：

- **2026-04-24**：OWID 工程主管 Daniel Bachler 在 GitHub 開了 [PR #6403](https://github.com/owid/owid-grapher/pull/6403)〈Switch from MIT to custom transparent license〉。
- **2026-05-12**：授權變更的程式提交（commit）完成，訊息寫著「switch to proprietary licence and add contributor agreement」。
- **2026-05-13**：PR 合併進主線。[CONTRIBUTING.md](https://github.com/owid/owid-grapher/blob/master/CONTRIBUTING.md) 從此寫「As of May 2026, this repository is no longer licensed under the MIT licence」。

新的 [LICENSE.md](https://github.com/owid/owid-grapher/blob/master/LICENSE.md) 允許「view and study」，也就是閱讀和學習程式碼。複製、修改、散布，或把任何一部分用在自己的專案、產品或服務，都要先取得 Global Change Data Lab 的書面許可。改版前就取得的版本仍適用 MIT，因為 MIT 授權對那些版本不能撤回。

外部貢獻者也多了一道手續：PR 要先簽貢獻者協議才能合併，把貢獻的著作權轉讓給 Global Change Data Lab，再由對方授權回給貢獻者使用。截至 2026 年 12 月，[協議檔](https://github.com/owid/owid-grapher/blob/master/CONTRIBUTOR_AGREEMENT.md)開頭仍標著「draft pending review」。Grapher 的 JavaScript 套件改放在 OWID 自己的套件庫，[安裝需要權杖](https://docs.owid.io/projects/grapher/getting-started/)，文件說目前沒有普遍開放申請。

沒變的是圖和資料：網站上的圖、文章、OWID 自己產生的資料仍是 CC BY，Chart API 也照常開放。[常見問題](https://ourworldindata.org/faqs)頁把兩者分開講：圖可以免許可轉用，程式碼要先申請。

為什麼改？OWID 沒有另外發文章說明。PR 說明裡寫的理由是：

> We intend to grant rights to projects that are interested in re-using our code, but we want to have better visibility and reserve the right to reject re-use scenarios that are not in line with our mission.

意思是他們想知道誰在用這套程式碼，並保留拒絕「不符合使命」用途的權利。至於具體想擋什麼用途，官方沒有說，這裡也不替他們猜。

## 對做圖的人，改了什麼

如果你只是轉用 OWID 的圖或資料，什麼都沒變：嵌入、下載 CSV、在簡報裡放 PNG，照常註明出處就好。要寫台灣的報導或教材，在 CSV 網址後面加 `?csvType=filtered&country=~TWN`，例如[台灣的預期壽命資料](https://ourworldindata.org/grapher/life-expectancy.csv?csvType=filtered&country=~TWN)，拿到的就只有台灣那幾列，自己重畫也不用先清資料。

如果你打算拿 Grapher 的程式碼來做自己的圖表工具，現在要先寫信申請。想要同樣「設定檔加資料」做法、又能自由使用的工具，可以看 [Vega-Lite](https://github.com/vega/vega-lite)：一張圖同樣是一份 JSON 規格，授權是 BSD-3-Clause。

這件事也提醒一點：選圖表工具時，除了看它畫得好不好，也要看授權，而且授權會變。用 Grapher 的設定檔格式當參考沒有問題，把整個團隊的圖表流程綁在一個授權可能改變的程式庫上，就要先想好退路。Roser 2017 年列的理由之一正是「外部服務可能因為我們控制不了的原因關掉或改變」，這句話如今也適用在依賴 Grapher 的人身上。

## 把自己的圖改成規格加資料

OWID 的做法不必用到他們的程式碼。重點只有一個：把「怎麼畫」和「畫什麼」放進兩個檔。這對讓 agent 出圖特別有用。agent 直接畫出一張 PNG，人只能用眼睛找錯；agent 寫出一份規格，人可以逐行看、程式可以自動驗。

今晚可以這樣試，拿你最近做過的一張圖：

1. **拆出資料**：把圖上的數字存成 `data.csv`，一列一筆觀測值，欄名用英文短名。例如三個產品各有十二個月的營收，就存成 36 列，每列是「一個產品的一個月」，欄位是 `product`、`month`、`revenue`。
2. **寫規格**：開一個 `chart.json`，寫進標題、圖型、x 與 y 對應哪個欄位、預設顯示哪些項目、軸從哪裡開始。地圖或色階要寫分級方式和分界點，有缺值就寫怎麼補。規格裡不放任何資料數字。想直接畫出來，可以照前面提到的 Vega-Lite 格式寫規格，讓它讀這份 CSV；不想學新格式，也可以自己寫一小段程式讀兩個檔再畫。
3. **加一支檢查**：寫一小段程式，確認規格裡提到的欄位在 CSV 裡都有、分界點涵蓋資料的最小值和最大值、標題不是空的。
4. **讓 agent 只改規格**：下次請 agent 改圖時，要它輸出新版 `chart.json`。你看兩版的差異，不看兩張圖。

做完你會發現，原本藏在工具裡的幾個決定（分級從哪裡切、缺值拿哪一年補）變成了看得見的幾行字。這也是本系列[總覽](/posts/design/2026-12-10-infographic-design-series-intro)談 AI 出圖時的主張：資料和文字留在程式層，圖才查得了（評測證據見〈[AI 畫的資訊圖錯在哪](/posts/design/2026-12-10-infographic-ai-infographic-errors)〉）。OWID 用一萬四千張圖證明這條路走得通，也用 2026 年的授權變更提醒，路上用的工具不一定一直開放。

## 參考資料

- Our World in Data，〈[About us](https://ourworldindata.org/about)〉：組織、Global Change Data Lab、圖表數量
- Our World in Data，〈[FAQs and User Guidelines](https://ourworldindata.org/faqs)〉：圖表與資料的 CC BY 授權、Grapher 程式碼需申請許可
- owid/owid-grapher，[README](https://github.com/owid/owid-grapher)：授權說明與 Max Roser 2017 年 Reddit 問答節錄
- owid/owid-grapher，[LICENSE.md](https://github.com/owid/owid-grapher/blob/master/LICENSE.md)、[CONTRIBUTING.md](https://github.com/owid/owid-grapher/blob/master/CONTRIBUTING.md)、[CONTRIBUTOR_AGREEMENT.md](https://github.com/owid/owid-grapher/blob/master/CONTRIBUTOR_AGREEMENT.md)
- owid/owid-grapher，[PR #6403〈Switch from MIT to custom transparent license〉](https://github.com/owid/owid-grapher/pull/6403)（2026-05-13 合併）與 [commit d692b048](https://github.com/owid/owid-grapher/commit/d692b048c2)
- Boukarim、Swinehart、Mersmann（2023），〈[Redesigning our interactive data visualizations](https://ourworldindata.org/redesigning-our-interactive-data-visualizations)〉
- OWID 技術文件：[Grapher Chart API](https://docs.owid.io/projects/etl/api/chart-api/)、[The chart config](https://docs.owid.io/projects/grapher/chart-config/)、[Getting started](https://docs.owid.io/projects/grapher/getting-started/)、[Update charts](https://docs.owid.io/projects/etl/guides/data-work/update-charts/)、[AI-powered workflow](https://docs.owid.io/projects/etl/guides/data-work/ai-workflow/)
- [Grapher JSON schema 012](https://files.ourworldindata.org/schemas/grapher-schema.012.json)
- [Life expectancy 設定檔](https://ourworldindata.org/grapher/life-expectancy.config.json)（2026-12 抓取）
- [vega/vega-lite](https://github.com/vega/vega-lite)（BSD-3-Clause）
