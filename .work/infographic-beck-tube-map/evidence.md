# 查證紀錄：Beck 地鐵圖（order 100）

全文快照在 `src/`（PDF＋pdftotext）。抓取路徑記在每列。

## 全文讀過
| 來源 | 取得方式 | 讀到範圍 | 本文用到的事實（原文位置） |
|---|---|---|---|
| Guo 2011 預印本（Transp. Res. A 45(7):625–639，DOI 10.1016/j.tra.2011.04.001） | curl 403 → Groundlane document_parse「Malformed PDF」→ firecrawl_scrape formats=file ✅ | 25 頁全文含表後文字 | RODS 1998–2005、>250,000 筆；篩選後 2,240 OD、2,690 路徑、18,894 筆旅次（§5.2）；地圖距離彈性 −0.0416、實際時間 −0.0194、比值 2.14（§6.1）；常客比值 1.69、初次搭乘者幾乎不變（§6.1）；60+／16–25 歲比值 2.8；模型解釋力 0.579→0.604；Victoria 點狀轉乘可能多吸引 960 人次／平日，Baker St. 少 216（§6.2）；倫敦地圖只反映約 4% 實際空間關係變異（§3.1.1）；作者自述倫敦特殊、勿推廣（§7）；TfL 透過 MIT-TfL 資助（致謝）；**§3.1.2 寫 1972 紐約圖「因扭曲太多」九年後被放棄（引 Ovenden 2007）——與 Lloyd 2018 檔案研究相反**；1933 正式採用、2006 電視票選英國設計象徵第二（§4） |
| Roberts 2023 Cartographic J.（Essex 典藏 PDF） | curl ✅ 19 頁 pdftotext | 全文 | 649 人、274 專家／375 非專家；專家＝兩題自陳任一為是；541 男；從作者電子報招募；八方向評分 63% vs 65%；內部一致 28% vs 29%（χ²=0.077 n.s.）；被推翻理論 61% vs 73% n.s.；結論句 "at best, marginal"、"insufficient to give special credence en masse"；前作：Paris 曲線圖規劃快達 50%（Roberts 2013、2017），評分沒比較好、被選機率略低；DLR 評分最高者錯誤最多（Roberts & Rose 2016，測 240 人）；Hegarty 2009 氣象圖同樣落差；圖 4 圖說：Guo 觀察 Paddington→Bond Street 約 30% 經 Notting Hill Gate（**此數字在 Guo 預印本未出現，文中寫成 Roberts 轉述**） |
| Roberts, Ng, Baruela 2025（SMW 2025） | curl 403 → firecrawl file ✅ | 全文 | 60 人（24 人監督下計時）；選擇時間無差 F(1,23)=0.06；只有 13/60（22%）偏好同心圓；作者設計兩張柏林圖；圖 1：倫敦同心圓圖 2024-08 在 X 上 18,000 讚 |
| Roberts 2025 同心圓綜述（SMW 2025） | curl 一般 UA 403、Groundlane web_fetch 回二進位、firecrawl >50MB 拒收、jina 401 → curl 加瀏覽器 UA＋Referer ✅ 55MB | 相關段＋結論 | Paris 曲線圖 "consistently outperforms… Despite this, the popularity and ratings… do not reflect its advantage"；柏林同心圓圖 "comprehensively defeated on both objective and subjective measures"；"not valid criteria from the point of view of assessing usability"；2024 倫敦同心圓 2,800 轉推、18,000 讚 |
| Lloyd 2018（Diagrams 2018） | curl ✅ | 全文 | 1970-07-31 簽約、TA 付 Unimark $17,600、1972-08 發行；1974-04 Ronan 由 Macy's 行銷主管 Yunich 接任；1975 地圖委員會 "subway maps had become primarily a marketing tool"；1979-06-25 Tauranac 地理圖；2011 Waterhouse–Cifuentes 版為週末停駛改線；結論 "There is no grand narrative… The simplistic notion that diagrammatic maps somehow do not suit New York is not supported" |
| 大串・金 2012（日本デザイン学会） | curl ✅ | 全文（2 頁摘要論文） | **作者是大串智美（Ogushi），facet-classics 誤記為「奥士」**；大學生 20 人、23 區間；17 區間（73%）選圖上較短；銀座–三田 90% 選遠路 |
| Zheng & Liu 2021（ISPRS IJGI 10(8):569） | curl MDPI PDF ✅ | 全文 | 實驗一 32 人畫認知地圖；實驗二 30 人、每張圖 10 人（受試者間）；摘要說全曲線版表現最好，但討論段寫三張圖整體路線規劃表現「difference… was slight」；含正圓環線的混合版主觀評價最高；作者引用 Guo 寫成「多花兩倍時間」（誤引，正文不用） |
| TfL Corporate Archives Research Guide 24: Harry Beck（2024-10-16） | curl ✅ | 全文 | 1931 草圖；宣傳部以 45／90 度太激進退件；近一年後試印；Beck 收 10 guineas；1959 最後一張海報；地圖角落註記 "This design is an evolution of the original design conceived in 1931 by Harry Beck"；「Unlike his contemporaries, he emphasised the connections on the network rather than its geography」 |
| TfL FOI-2341-1617（2017） | Groundlane search 摘錄 | 摘錄 | 1931 提交、1933-01 首次以口袋地圖發行 |
| LTM 典藏 1999/321 | Groundlane search 摘錄 | 摘錄 | 1933 年 1 月第一版口袋圖、45 度角、菱形轉乘站 |

## 官方與報導（台灣、首爾、香港）
| 來源 | 狀態 | 用到 |
|---|---|---|
| 交通部 168 入口網轉北捷新聞（103-11-24） | ✅ 摘錄 | 松山線通車配合更新逾 1 萬 5 千面指標，整合路線名稱、編號、終站 |
| 交通部《交通年鑑》103 年 | ✅ 摘錄 | 2014-11-15 松山線通車，導入路線編號 1–5；1996-03-28 木柵線通車 |
| 臺北市觀傳局英文新聞 2014-11-12 | ✅ 摘錄 | 依通車順序編 1–5 |
| 臺北市政府英文新聞（tfam.gov.taipei 轉載，2016-04-12） | ✅ 全文 | 2015-11-29～2016-01-29 市政論壇 143 則意見，53.9% 贊成；字母＋數字；117 站估 3,000 萬元 |
| 自由時報 2016-04-14 | ✅（facet T35＋本次摘錄） | 兩年前約 1,900 萬標數字；「勞民傷財」批評 |
| 臺北捷運公司施政報告（資料至 106-08-31） | ✅ 全文段落 | 2017-05 完成 117 站約 2.5 萬面指標 |
| 捷運工程局《捷運工程叢書 2》p.109 | ✅ 摘錄 | 規劃階段已有顏色縮寫編號，初期因列車跨色行駛未公開；松山線後依市府指示建置 |
| 北捷官網路線頁 web.metro.taipei/pages2026/WebRouteStation/BR | ✅ | 現行 BR01 等站碼 |
| 首爾市 mediahub 2023-12 最終設計、news.seoul.go.kr（2026-10-12 修訂） | ✅ | 8 線形稱「국제표준」；20–30 歲本國人與外國人眼動實驗，找站最多約 55%、轉乘最多約 69%；外國人多約 21.5%；未公開樣本數與對照 |
| unwire.hk 2026-06-30、2026-09-11；HK 港生活 2026-07-02 | ✅ | 6 月底換單線顯示、乘客抱怨；9 月觀塘綫被拍到改回顯示分支與轉乘。資料來源是 Threads 網友；**搜尋未找到港鐵官方說明**（Groundlane web_search「港鐵 車廂 動態路綫圖 單綫顯示 回應 2026」） |

## 沒用的
- Roberts 2016 DRS：只讀到摘要，正文不引。
- Kobayashi 2013 東京：facet ✅，但與大串 2012 重複，正文不引以免數字堆疊。
- LTM 故事頁 web_fetch 逾時 300 秒；改用 TfL 檔案館研究指南（同內容的一手機構說明）。
- 「Beck 失業中畫出草圖」：TfL 指南寫 unemployed，LTM 搜尋摘錄寫 Underground 製圖員利用空閒時間；說法不一，正文只寫「工程製圖員」。
- 「1932 試印 500 份、1933 印 70 萬份」：只見於 LTM 商店舊頁（Wayback），正文不用。
