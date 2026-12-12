# evidence：infographic-snow-cholera-challenger（2026-12-12）

全文快照在 session scratchpad（不進 repo）：Brody 2000 PDF（pdftotext 全文）、Robison 2002 PDF（pdftotext 全文 10 頁）、Tufte VE 挑戰者號節（Columbia 掃描，Exa OCR 前 30k 字）、Tufte VE 第 2 章 Snow 節（St. Lawrence 掃描，Exa 摘錄含 p.27–37 主要段落）。

## 工具與降級
- Groundlane web_fetch：Gutenberg（Snow 原著）、NASA Rogers ch5/ch6、eagereyes、edwardtufte.com 可用；ph.ucla.edu Snow 頁 404；PMC 回 403；academia.edu browser-challenge 失敗。
- Groundlane web_search：2 次「upstream closed the stream」，1 次成功。失敗時改 Exa web_search_exa（toolDegradation：Groundlane → Exa）。
- PMC（Hawe 2025、Hill 1955）與 academia（Koch 2004）由 Exa web_fetch_exa 取得全文。
- Tufte 掃描 PDF 無文字層（pdftotext 空），以 Exa OCR 文字為準。

## Snow 原著（1855 第二版，Gutenberg 72894＋MSU 轉錄）— Broad Street 節讀完
- 8/31–9/1 夜間爆發；250 碼內十天 500 餘死；不到六天最嚴重街道逃走四分之三以上居民。
- 9/3 晚檢查水「so little impurity… hesitated」；向 GRO 取 89 死、詳查 83 死；10 名住較近他井者：5 家偏好 Broad Street、3 名學童。
- 9/7 晚向 Board of Guardians 報告；「the handle of the pump was removed on the following day」。
- Table I（p.49）：attacks 9/1 143、9/2 116、9/3 54…9/8 12、9/9 11、9/12 1；總 616。
- p.51–52：「the attacks had so far diminished before the use of the water was stopped, that it is impossible to decide…」；flight of the population 使死亡大減。

## Brody et al. 2000（Lancet 356:64–68）— 全文讀完
- 開頭引 Henig 1997 神話版（sat down one afternoon with a map… epidemic abated）。
- 「Snow developed and tested his hypothesis well before he drew his map」；理論 1848–49 形成；1849 初版無地圖。
- 9/3 檢查、9/5 取 83 死名單、9/7 報告、9/8 拆。報告時「neither said nor alluded to the idea that a map had been instrumental」。
- 「Snow did not draw a map until December, 1854」；12/4 於倫敦流行病學會首展，「nearly 3 months after his first investigation」；616 死、地圖 574 條。
- 兩版地圖，修訂版加步行距離虛線（Voronoi）；「illustrative rather than investigative」。
- Cooper（下水道委員會）9 月地圖 316 死，結論下水道無關、原因是房屋髒；沒注意幫浦聚集。
- 衛生總署地圖較精確、含 40 號五條；Committee on Scientific Inquiries 否定幫浦說。教區版加 210 碼圓；Parkes 評 Snow 地圖「nearly in a circle… atmospheric cause」。
- Whitehead 1855 年 4 月查出 40 號孩童、尿布水、排水道距井幾呎。
- 結論句「the mere act of seeing data arranged graphically in space yields no new understanding without the support of a pathological theory」。

## Koch 2004（Cartographica 39(4)）— Exa 取 academia 全文前 40k 字（到 Monmonier 段）
- Snow 稱地圖「diagram of the topography of the outbreak」。
- 釀酒廠 70 多名工人、自有井＋麥芽酒；濟貧院四分之三被包圍、535 名院民只死 5 人、自有井。
- Gilbert 1958：黑槓改點、幫浦改叉、刪釀酒廠/濟貧院/街道、只剩 11 座幫浦。
- Tufte 1983 把 Gilbert 版當 Snow 的圖刊出（p.24）；之後 Gilbert/Tufte 被當成 Snow 原圖。
- Koch 認為「Snow 發明 Voronoi」是迷思（與 Brody 用語不同；正文只寫「步行距離的虛線」，不用 Voronoi 一詞）。
## Koch & Denike 2010 — 🟡 只讀摘要（UTP 付費；已試 Exa fetch、Groundlane search）。正文標「只讀到摘要」。
## Monmonier 2005 反駁 Koch — 🟡 只讀摘要，正文未使用。

## Hawe 2025（BMJ Medicine）— 全文（短評）
- 「The famous map was used as a means of communication, rather than an analytical tool」；「the committee was not convinced」（指科學調查委員會，非教區）；下水道大改「more than a decade later」；Pelling：神話把公衛個人化、簡化。

## Tufte, Visual Explanations ch.2（1997）
- Snow 節：VDQI 1983 p.24 重複 Gilbert「ceased almost at once」（註 12）；「the epidemic was already in rapid decline by the time the handle was removed」；週加總 458→112 pseudo-effect；「a sign that we are seeing method not reality」；「If in doubt, graph the detailed underlying data」；「At a minimum, removing the pump-handle prevented a recurrence」；註 13 引 Bradford Hill 1955。
- 挑戰者號節：13 charts；「scandalous discrepancy…」；「had reached the right conclusion… had the correct theory and they were thinking causally, but they were not displaying causally」；「as if John Snow had ignored some areas with cholera and all the cholera-free areas」；damage index＝severity-weighted erosion, heating, blow-by；24 launches；橫軸延伸到 29°；「if only… skills of field X」段；「no one would have dared…」（p.52，經 Robison 引用；Columbia 掃描截在 p.23 前後）。
- 「Clear and precise seeing becomes as one with clear and precise thinking」（p.53，經 Robison 引用）。

## Rogers Commission Vol.1
- ch5：決策 flawed；決策者不知 Thiokol 原書面建議與工程師持續反對；「highly unlikely… launch」。Boisjoly 證詞：Mason 要 Lund「take off his engineering hat…」；Kilminster 唸手寫理由；未被徵詢。Lund 證詞「We had to prove to them that we weren't ready」。時間線：建議 O-ring ≥53°F；Hardy「appalled」；Kilminster 要求 five minutes off（正文寫「幾分鐘」）。
- ch6：管理層只比較出問題的飛行（Fig.6）；全部飛行（Fig.7）；63°F 以下 4 次全出問題、66°F 以上 20 次 3 次；Finding 6「A careful analysis…」。圖 p.146（nasa.gov 圖檔 200）。

## Robison, Boisjoly, Hoeker, Young 2002 — 全文讀完
- 三點批評（未確認工程師所知、效應錯、散佈圖軸錯）；「fatally flawed」。
- STS 51-C：O-ring 53°F／氣溫 64°F；61-A：75°F／78°F。
- Boisjoly 1985 年 9 月列資料需求含發射氣溫；「the engineers received none of the data they requested」。
- 工程師前提「beyond their database」；預報 26–29°F。

## Kosara 2011 eagereyes — 全文；「facts were not the basis for the decision. NASA exerted pressure…」。
## Dalal, Fowlkes, Hoadley 1989 JASA — 摘要＋sfu.ca 全文摘錄：23 次事故前飛行；31°F 至少 13%；60°F 約 2%；「based on the information available prior to the Challenger launch」。

## 未用／未找到
- Tufte 對 Robison 2002 的公開逐點回應：Exa 搜尋只找到 2005 年 PowerPoint 筆記（評論區，與本題無直接回應），未找到逐點回應；正文不宣稱有或沒有。
- Kwok 2026（研究筆記 K3）只有摘錄，正文未使用。
- Vaughan 1996 書未讀，正文只透過 Tufte 原章列舉的各領域解讀帶過，未引其論點。
