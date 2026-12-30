# evidence：表格排版（infographic-table-typesetting）

2026-12-10。全文下載到 scratchpad 後 pdftotext／腳本抽段落讀。

| 來源 | 取得方式 | 讀取 | 文中用到的原文 |
|---|---|---|---|
| Schwabish 2020 JBCA 11(2):151–178（**注意：是 Journal of Benefit-Cost Analysis，不是 JEP**；JEP 是他 2014 年另一篇 "An Economist's Guide to Visualizing Data"） | curl pme-campus.de 公開 PDF（Cambridge 下載浮水印），28 頁 | 全文 | 圖說 "Inspired by Few (2004) and Cherdarchuk (2014)"；"In general, there is no 'right' or 'wrong' approach, just different ways of making improvements"；Rule 3 "Always use fonts that have 'lining numbers'"、Georgia oldstyle；Rule 9 圖片表格 screen readers 讀不到。全文無任何表格實驗引用，唯一引用的實證是 Correll & Gleicher 2014、Hullman 2015（誤差線，非表格）。十條無斑馬紋 |
| Remshard & Queenborough 2023 | Europe PMC PMC10346464 fullTextXML | 全文 | 1068 tables／43 journals；"only 24% (n = 256) tables met the recommended right‐flush alignment"；472 未靠右中 316 靠左；"Only five tables right‐flush aligned their number headers"；"whether tables used long format or a tabular font was hard to evaluate objectively" |
| Li 等 2020 BDET | firecrawl scrape dl.acm.org PDF（parsers pdf） | 全文 | 16 名男性、平均 21 歲；16×6 表；六種值型×三對齊。編號 F(2,30)=1.780 p=.186（正確率）、0.332 p=.720（時間）；時間偏好 χ²=6.125 p=.047（偏好左／中）；航速時間 F(2,30)=3.758 p=.035、航向 5.271 p=.011 靠右較快；航速偏好靠右但 χ²=3.875 p=.144 不顯著；設備名稱（中文）皆不顯著。**筆記原寫「多數無差」，實際分界在位數是否固定**，正文依此寫 |
| Enders 2008a（ALA） | curl HTML | 全文 | 244 人、6 題（3 對）、不限時；正確率無顯著差；只有第 6 題時間顯著；46% 偏好斑馬、33% 無所謂；表格設計成多數情況不用捲動 |
| Enders 2008b（ALA） | curl HTML | 全文 | 研究二：8 題、每題 15 秒、素面／加線／斑馬隨機；3,674 sessions → 2,276 有效；3/8 題斑馬正確率顯著較高，1 題 p=0.0545。研究三：Newspoll 約 1,200 名 18–64 歲澳洲人，六種樣式排序；單色單列 31% 第一、4% 最後；兩色 23%／15%；加線 20%／4%；三列 28% 最後。建議 "the safest option is to shade the alternating, individual rows of your table with a single color" |
| Tensmeyer 等 2023 WWW | curl thereadabilityconsortium.org PDF | 全文 | 733→590 人、14,265 次；研究一（內距）261 人、研究二（分隔）174 人、研究三（凍結）155 人；"smaller cell padding and frozen headers lead to faster task completion… zebra striping and row borders do not speed up tasks, they are still subjectively preferred"；plain 的 ES/SS 最低；預覽偏好研究 near-0 spacing 從未進前三；"we would add to WCAG a recommendation to freeze headers"；28 張表 = 14 張真實表＋14 張配對表（部分自製） |
| Ji, Perin, Nacenta 2024 | OSF API 下載預印本 PDF | 全文 | 招 24 人、分析 21 人；四任務 TVertMax/THorMax/TDiff/TValue；Zebra 在 TValue 最快（9.5 s vs Plain 11 s）、TDiff 只有 Zebra 有效，"The benefits are, however, only around 10%"；Color/Bar 幫 TVertMax，Bar 對 THorMax 無效；Color 在 THorMax 的錯誤歸因於沒講清楚按欄套用；主觀排名 Zebra 第一只在 TDiff、TValue；"there were no cases of participants being more performant with Plain than with any visual aid"；文獻回顧 "We only identified three empirical studies of zebra"（Enders×2、Lee 2014） |
| Lee 等 2014 HFES | SAGE 付費；firecrawl search 只得書目 | 未讀全文 | 只用 Ji 2024 的轉述（找符號任務、素面稍快），正文寫明是 Ji 回顧提到 |
| Datawrapper Muth 2019 | curl HTML | 全文 | "If you can't avoid many columns, stripe every second row with a light grey"；"zebra shading is likely unnecessary or even confusing when your table shows data in only a few columns" |
| MDN font-variant-numeric | 未另開 | — | 只用作 CSS 屬性參考連結（tabular-nums／lining-nums 對應 OpenType tnum／lnum，屬通用規格） |

## 站內實測
- 本站 PostLayout.astro：`.content th { text-align: left; }` 會蓋掉 markdown `---:` 輸出的 `<th align="right">`（dist 內有 265 個 `<th align="right">`）；`.content td` 無 tabular-nums。依任務範圍未修改共用檔，回報主 session。

## toolDegradation
Groundlane MCP 在本 session 中途斷線重連；PDF 改走 curl（公開 PDF）、firecrawl scrape（ACM）、OSF API、Europe PMC REST。Lee 2014 付費未取得。
