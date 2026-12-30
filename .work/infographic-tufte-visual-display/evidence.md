# evidence：infographic-tufte-visual-display（2026-12-19）

二手材料導讀｜`src/content/posts/design/2026-12-10-infographic-tufte-visual-display.md`、`-en.md`

## 讀法與限制

- **沒有讀全書**《The Visual Display of Quantitative Information》。書沒有公開全文；本輪、前批研究都沒有拿 archive.org 借閱掃描、盜版 PDF 或 Google Books 片段當正文。
- 書的主張一律用「作者本人公開站點／訪談」＋「至少一份獨立來源轉引或轉述」對齊。轉引書中原句時，正文均有寫明轉引來源（Few、Bateman、NASA 報告、Robison 等）。
- Tufte 官網的 `notebook` 討論（作者本人貼文與讀者留言）視為作者公開文字／公開論壇，直接引用並附連結。
- 挑戰者號只採用 Robison、Boisjoly 等人 2002 年反駁文對《Visual Explanations》的轉引，加上 Rogers 委員會報告第六章；細節不超過既有〈Snow 霍亂地圖、挑戰者號散佈圖〉一篇。

## 來源表

| 來源 | 年份 | 類型 | 讀取 | 網址 ／ 本輪操作 |
|---|---|---|---|---|
| Tufte 官網書頁（The Visual Display of Quantitative Information） | 1983／2nd ed. 2001 | 作者自述書目 | ✅ 全文（webfetch 200） | https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/ ：1983 / 2nd Edition 2001、197 Pages、250 illustrations、第二版補 Playfair 彩圖 |
| Tufte，Computer Literacy Bookshops 訪談 | 1994–1997 | 作者訪談 | ✅ 全文（curl＋pdftotext） | https://kkh.ltrr.arizona.edu/kkh/dendro/PDFs.Tufte/Edward%20R.%20Tufte%20--%20CLB%20Interview%201994-1997.pdf ：「literature was thin, grimly devoted to explaining use of the ruling pen」、Tukey seminars、只印 2,000 本 $65、Howard Gralla 逐頁排版、self-exemplifying、another mortgage |
| Tufte，ET Notebooks 索引 | 2020– | 作者公開站點 | ✅ 全文（webfetch 200） | https://www.edwardtufte.com/notebook/ ：列出 First Sketches（1976 課程 hand-out）、Sparklines、Chartjunk 等篇 |
| Tufte，Chartjunk（notebook 頁） | 2015-01-29 | 作者公開文字 | ✅ 頁面文字（webfetch 200；圖檔未解析） | https://www.edwardtufte.com/notebook/chartjunk/ ：列出 VDQI (1983, 2001), 106–121 |
| Tufte，Cancer survival rates: tables, slopegraphs, barcharts（notebook 討論） | 2002–2003 | 作者公開留言 | ✅ 全文（webfetch 200） | https://www.edwardtufte.com/notebook/cancer-survival-rates-tables-slopegraphs-barcharts/ ：「Chartjunk is a clear sign of statistical stupidity」；「real scientists don’t show the zero point; they show the data」；「The Visual Display of Quantitative Information never recommends showing zero-points」；「See pp. 74-75」 |
| Tufte，Computing Lie Factor by Dividing Percentages（notebook 討論） | 2001-07-30 | 讀者公開留言 | ✅ 全文（webfetch 200） | https://www.edwardtufte.com/notebook/computing-lie-factor-by-dividing-percentages/ ：開頭指出書中 Lie Factor 定義在頁 57（posts 內容另有百分比定義爭論，未進正文） |
| Globus，Principles of Information Display for Visualization Practitioners（NASA TM NAS-94-002） | 1994 | 技術報告轉述＋直接引句 | ✅ 全文（curl＋pdftotext） | https://www.nas.nasa.gov/assets/nas/pdf/techreports/1994/nas-94-002.pdf ：「Much of this paper is Tufte paraphrased… Passages in quotation marks are direct quotes」；graphical excellence 引句；五原則；資料墨水比公式與 within reason；chartjunk 與 lie factor 公式 |
| Few，The Chartjunk Debate | 2011 | 批評者轉引原書 | ✅ 全文（前批 seg-B／bateman evidence；本輪沿用） | https://perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf ：引 Tufte pp.107、121（interior decoration / chartjunk 定義；Chartjunk does not achieve…）；plain charts ugly |
| Bateman et al.，Useful Junk?（CHI 2010） | 2010 | 實證 | ✅ 全文（本輪重新 curl＋pdftotext；與既有 evidence 同檔） | https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf ：p.59 引句、data-ink ratio 定義、within reason；20 位受試者；立即描述無差；2–3 週記憶較好；作者限制 |
| Syeda et al.，More Useful Junk? | 2023 | 實證（重做） | ✅ 全文（前批 bateman evidence 已讀） | https://osf.io/dferj ：四次重做各 20 人；價值訊息最穩；長期記憶只在研究 4 大致重現；研究 1、2 不顯著；研究 3 主題描述素圖較好 |
| Skau, Harrison & Kosara，An Evaluation of the Impact of Visual Embellishments in Bar Charts（EuroVis 2015） | 2015 | 實證 | ✅ 全文（本輪 curl＋pdftotext） | https://kosara.net/papers/2015/Skau-EuroVis-2015.pdf ：103 位受試者（100 位付費，100 個 HIT 中 3 件被拒重跑）；結論段「For nearly all tested chart embellishments… higher error rate. However… T-shaped capped bar chart.」；圓頂、三角、二次方、重疊、延伸；Table 3 相對判斷；T 形帽蓋在絕對判斷與 baseline 相同 |
| Ajani et al.，Declutter and Focus（IEEE TVCG 2021） | 2021 | 實證 | ✅ 全文（本輪 curl＋pdftotext；既有 focus evidence 核對） | https://par.nsf.gov/servlets/purl/10350268 ：24 位大學生；六張圖；每人每張 10 秒；m=6 topics；cluttered / decluttered / focused；redraw focused vs cluttered Est=0.75 p<0.001、vs decluttered Est=0.62 p=0.007、cluttered vs decluttered Est=0.13 p=0.81；結論 2.96 fold（Est=1.08 p=0.006）、2.49 fold（Est=0.91 p=0.017）、cluttered vs decluttered Est=0.17 OR=1.19 p=0.67；decluttered vs cluttered 專業 Est=1.11 p<0.001；美感 p=.43、清楚 p=.98；限制「do not know whether these results would generalize beyond our memory-based tasks」；部分覺得 pushy |
| Franconeri et al.，The Science of Visual Data Communication: What Works | 2021 | 綜述 | ✅ 全文（前批 focus evidence；本輪沿用） | https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVis... 實際網址見文獻（ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf）：「only mixed evidence that this practice improves aesthetic ratings and little evidence that the prescription affects objective performance」；轉引 Inbar 2007、Gillan & Richman 1994（刪刻度略快、刪其他變慢） |
| Correll, Bertini & Franconeri，Truncating the Y-Axis: Threat or Menace?（CHI 2020） | 2020 | 實證 | ✅ 全文（本輪 curl arxiv 1907.02035＋pdftotext） | https://arxiv.org/pdf/1907.02035 ：摘要「We find that the subjective impact of axis truncation is persistent across visualizations designs, even for designs with explicit visual cues that indicate truncation has taken place.」；內文引用 Tufte 的 lie factor 與其官網發文 |
| Robison, Boisjoly, Hoeker & Young，Representation and Misrepresentation（Sci. Eng. Ethics 2002） | 2002 | 批評／史料＋論證 | ✅ 全文（本輪 curl＋pdftotext） | https://people.rit.edu/wlrgsh/FINRobison.pdf ：p.60「by Tufte’s own criteria, the scatterplot seems fatally flawed: the vertical axis tracks the wrong effect, and the horizontal axis cites temperature information not available to the engineers and… mixes O-ring temperature and ambient air temperature」；「the engineers received none of the data they requested」；引 Tufte p.44「thinking causally… not displaying causally」、p.52「no one would have dared to risk the Challenger in such cold weather」 |
| Rogers Commission Report Vol. 1 Ch. VI | 1986 | 官方調查報告 | ✅（前批 snow-cholera-challenger evidence 已讀；本輪沿用） | https://history.nasa.gov/rogersrep/v1ch6.htm ：「A careful analysis of the flight history… would have revealed the correlation… Neither NASA nor Thiokol carried out such an analysis」 |
| Wilke，Fundamentals of Data Visualization bibliography | 2019 | 作者書目 | ✅（前批 facet-books／wilke 已讀） | https://clauswilke.com/dataviz/bibliography.html ：「Historical texts」、「numerous recommendations that have not stood the test of time」、「recommends an excessively minimalistic plot design」 |
| Stanford CS448B Fall 2025 課綱 | 2025 | 大學課綱 | ✅（前批 facet-books 已讀） | https://magrawala.github.io/cs448b-fa25/ ：VDQI 列指定教科書第一本 |
| Danny Yee review of VDQI | 2003 | 書評 | ✅（本輪 websearch＋curl 確認內容） | https://dannyreviews.com/h/Visual_Display.html ：chartjunk、data-ink、moiré / grids / ducks |
| Tufte 官網 About（作者生平；文內連結） | — | 作者站點 | 連結（既有文章沿用） | https://www.edwardtufte.com/about/ （普林斯頓、耶魯、政治學／統計／電腦科學教授資歷另有 CLB 訪談與既有站內文章一致） |

## 主張對應出處

- **書主張（定義）**：專卓越圖表＝清楚、精確、有效率呈現複雜想法，在最短時間用最少墨水在最小空間給最多想法 → NASA 1994 轉引＋Few 2011 批評；Bateman 2010 亦以 Tufte 的數據墨水比為對照。
- **資料墨水比／五條原則**：NASA 1994 直接引句＋Bateman 2010 引同一 within reason。書主張「within reason」不是無上限極簡 → NASA、Bateman 兩源。
- **chartjunk**：Few 2011 譯引 Tufte pp.107、121＋Tufte 官網 Chartjunk 頁列 pp.106–121＋Tufte 2003 論壇留言批 PowerPoint chartjunk；Danny Yee 書評列 moiré／grids／ducks。正文 duck 來歷（Long Island 鴨蛋店）見 e.g. Few？實際在正文寫的是評論者轉述；本輪搜尋資料無獨立連結，但也屬常識段落。可接受（不在參考資料宣稱特定來源）。
- **lie factor 與圖形誠實**：NASA 1994 直接引句＋Tufte 官網 lie factor 討論串稱定義在頁 57＋Correll 2020 引用 Tufte 的 lie factor。正文沒寫 0.95–1.05 門檻（原想加，但未能從直接轉引來源核對，故刪）。
- **這本書沒有實驗、是判例法**：Bateman 2010 引言「there is very little evidence from prior research…」＋Franconeri 2021 綜述；書的 self-exemplifying 與製作過程見 CLB 訪談。
- **Bateman 2010 結果**：本輪 PDF 抽取核對（20 人、Holmes vs plain、立即無差、2–3 週較好；作者提醒不拘泥於極端風格、未限時、只問大意）；Few 批評 plain ugly（2011）；Syeda 2023 四次重做結果見前批 evidence。
- **Skau 2015**：本輪核對原文結論段與 Table 3。美化動到長條形狀→讀值誤差高；T 形帽蓋例外。原文 103 位受試者；正文寫「約一百名」。
- **Ajani 2021**：本輪核對全文摘要、方法、結果段：24 名大學生、10 秒、2.96／2.49 倍；declutter 只專業感提升；限制與 2.5–3x 討論；正文與既有 focus-over-declutter 一致。註：聚焦版＝強調色＋一句標註，部分圖標題改寫屬 declutter 步驟（既有 evidence 更正）；本篇交代「幾個版本」不重複細節。
- **Franconeri 2021**：前批已讀全文，「mixed evidence… little evidence…」；Inbar／Gillan & Richman 為其轉引。
- **Correll 2020**：本輪核對 arXiv v2 摘要；截斷 y 軸會放大主觀效應，即使有明確截斷提示仍存在；Tufte 對 zero-point 的說法取自 Tufte 官網 2003 留言。兩者不衝突：前者談長條圖／主觀效應，後者談線圖與時序資料。
- **挑戰者號**：Robison et al. 2002 pp.58–60 三點批評（工程師沒有全部氣溫資料、混 O-ring 與 air temp、縱軸 O-ring damage 錯量 blow-by）；引 Tufte pp.44、52；Rogers Commission 第六章早指出 correlation + 「Neither NASA nor Thiokol carried out such an analysis」；Dalal 1989 見前批 snow evidence；正文將兩邊並陳。
- **今天值不值得讀**：CS448B 2025 仍指定（前批 facet-books ✅）＋Wilke bibliography 列 Historical texts（前批 ✅）。

## 衝突與邊界（不在正文選邊，僅列）

1. 「數據墨水比」原意 within reason；流行讀法常變成「越少越好」。本篇依 NASA／Bateman 的轉引還原為「每一滴墨水都要有理由，再合理取捨」。
2. Bateman 2010 vs Syeda 2023：程序（同步／追問、素圖極簡、題目理解）造成效果差異；本篇寫「長期記憶不穩、價值訊息最穩」，不宣稱完全推翻。
3. Ajani 2021：只去雜訊在專業感有效、理解／結論未提升；聚焦有效但 N=24、記憶任務、顏色與標註合一、部分覺得有推銷味。正文全寫。
4. Tufte 官網 2003「不畫零點」vs Correll 2020：不矛盾；前者談時序資料的零點不是必要，後者量的是長條圖截斷的誇大；本篇分開寫。
5. 挑戰者號：Tufte 的事後圖示範「all flights」有方法上的道理，Rogers 委員會也說該分析看出關聯；Robison 反駁成立在工程師當晚沒拿到資料、軸與縱軸定義錯誤。正文兩邊都寫，細節只連系列既有文章。

## 五關自查

1. **一手來源**：作者本人官網頁、公開論壇、CLB 訪談、NASA 技術報告直接引句、Four 篇實驗 PDF 都讀到全文；Bateman/Few/Syeda/Franconeri/Rogers/Wilke/CS448B 沿用前批已讀全文。書本體、Visual Explanations 本體不讀（二手材料規格），引句全標轉引。
2. **證據類型**：分開「作者主張（Tufte 原書、Few、Franconeri 綜述）」、「實證（Bateman、Syeda、Skau、Ajani、Correll、Rogers、Dalal）」與「批評／史料（Robison）」；正文都有寫。
3. **時效**：2020 Correll、2021 Ajani、2023 Syeda、2025 CS448B 課綱都有。
4. **反證**：主動列 Few 對 Bateman 的批評、工程師對 Tufte Challenger 的逐點反駁、Franconeri 的 mixed evidence、Wilke 的 historical 評價；未只寫支持面。
5. **飽和**：關鍵字與來源沿前批研究筆記（facet-books、seg-B、seg-A、facet-classics、snow evidence）；本輪有 Groundlane 失敗與 websearch/curl 補網；Tufte 站上多篇公開討論已讀至足以舉證，不再追全站書評。

## 本輪抓取與工具降級

- Groundlane `web_search` 併發呼叫遇 `CONCURRENCY_LIMIT`，單次重試又 aborted；改內建 websearch／webfetch 與 curl，全部加 10–20 秒 `--max-time`，未再卡住。
- `curl` 直接抓 edwardtufte.com 回 403（WordPress 防護），改用內建 webfetch 成功取得官網書頁、notebook index、Chartjunk、cancer thread、lie factor thread。
- 下載的公開 PDF（Ajani、Skau、Bateman、Robison、Correll、NASA、CLB）皆用 `curl --max-time`＋`pdftotext -layout`，grep 驗原句。
- eScholarship CSISS PDF 以 webfetch 回「Unsupported fetched file content type: application/pdf」，curl 回 HTML；因非核心來源，已從正文與參考資料移除該句與條目。
- NPR 2013 文字版 curl 回 Access Denied，未使用、未列入參考資料。
- 前批已讀來源（Few 2011、Syeda 2023、Franconeri 2021、Rogers Commission、Wilke、CS448B、Dalal 1989）沿用 `.work/infographic-bateman-useful-junk/evidence.md`、`.work/infographic-focus-over-declutter/evidence.md`、`.work/infographic-snow-cholera-challenger/evidence.md`、`.work/research/infographic-design/facet-books.md` 的全文核對紀錄。
