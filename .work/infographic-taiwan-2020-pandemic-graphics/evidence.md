# 查證紀錄：infographic-taiwan-2020-pandemic-graphics（2026-12-12）

## 工具鏈
- PMC 頁面：Groundlane web_fetch 回 403 → 改用 Europe PMC REST fullTextXML（curl）取得 PMC8127018、PMC9584957、PMC7199767 全文，轉純文字讀完（快照在 session scratchpad，未進 repo）。
- Medium（江明宗上線文）Groundlane 403 challenge → 同文的 k.olc.tw 部落格版經 Groundlane web_search（exa）取得全文；上線後記 Medium 版 Groundlane 直接讀到全文。
- 台北時報：Groundlane 403 → Exa web_fetch 全文。Breaking Asia（AFP 同稿）Groundlane challenge 失敗，未用。
- Leach 2022（TMU 典藏）：Groundlane 逾時、firecrawl_scrape 全引擎失敗、Exa web_fetch 取得中英摘要；典藏「Files」只有 0Kb index.html，全文未公開。已試：Groundlane web_fetch、curl、firecrawl_scrape、Exa web_fetch。樣本數與效果量無從取得，正文已寫「全文沒有公開」。
- 李例嬛 2022（政大）：Exa 取得摘要＋目次；系統顯示 Downloads: 0，全文未開放。
- 李佳蓉 2022 梗圖實驗（輔大）：hdl.handle.net 經 Exa 回 CRAWL_EMPTY_CONTENT；研究筆記只有摘要，量的是廣告效果量表，正文未使用。

## 逐條核對（原文對照）

### Lien & Wu 2021（全文）
- 期間 2019-12-01～2020-05-31，COVID 貼文 925 則；one-way ANOVA＋Bonferroni。✅
- 形式：pure text 408（44.11%）、animals 264（28.54%，其中 263 則柴犬）、photo 96、comic 93、video 64。✅（研究筆記寫「263 則是柴犬」，總數應為 264，正文寫「264 則裡 263 則是柴犬」）
- 讚：Animal 11,394.05 / Pure text 7,371.49，post hoc p = 0.007；Photograph 18,735.29 最高。✅
- 分享：multimedia p = 0.81；"Different multimedia formats received significantly different numbers of likes (p < 0.05), but not shares (p > 0.05)." ✅
- Animal 平均分享 631.27、Pure text 616.42 → 正文「約 630 次，和純文字卡差不多」✅
- 討論段原句 "COVID-19 posts containing text paired with images of cute dogs were more likely to be liked and shared." ✅
- 限制段：likes/shares 只估傳播；未分析留言。✅
- 結論段：截至 5/31 累計 442 例、7 死。✅
- 「照片多為第一線人員」：論文只寫 photographs of frontline workers ... mostly engaging，正文改「例如第一線醫護與官員」。

### Shibuya et al. 2022（全文）
- 1,658 stores、55 areas；資料 3/27–4/15（政策前 15 天、後 7 天，論文寫 21 days）；4/9 放寬（成人兩週 9 片）。正文「放寬前約兩週、放寬後一週」✅
- Table 1：Treated −2.079***（1%）、−2.151***（3%）；高教育 −0.744*、−0.861***；低教育 −0.475（SE 1.648）不顯著。✅
- 高教育定義：大學畢業率高於樣本區域第三四分位數。✅
- Table 2 kernel PSM：All stores 1% −0.522 不顯著、3% −0.758**；高教育 −1.184***、−0.720*；低教育 1.485 不顯著。✅ 正文「全部藥局一起算的效果在其中一個門檻下也消失」。
- 引言："a number of news articles describe the success ... yet no scientific research has been conducted on this point." ✅
- 討論：WFH 與 digital literacy 兩個解釋；"cannot test" 個人層級。✅
- 限制：非直接觀察購買、未涵蓋需求最高與地圖初上線期、非個人層級。✅
- 個案描述："the first and the primary one developed by Howard Wu and Audrey Tang (https://kiang.github.io/pharmacies/)"；另寫 Howard Wu 2/4 建群眾回報平台。→ 與一手來源衝突：kiang/pharmacies repo 2020-02-04T11:22:40Z 由 kiang first commit（gh api），江明宗部落格自述；天下專訪：吳展瑋 2/2 上線超商地圖。正文指出此處歸屬錯誤。Acknowledgements 感謝 Goodideas-Studio 提供資料。✅
- 論文寫地圖上線當天約 39 萬人；江明宗自述 2/6 超過 42 萬人造訪。正文用當事人數字並標明來源。

### Yuan et al. 2020（全文）
- 至 2020-03-15 PDIS 收錄 134 個，排除 24，有效 110；map-only 47（42.7%）、table-only 41（37.3%）、both 19；voice 2、AR 1；個人 70、公司 37、政府 2、NGO 1。✅
- 作者單位台北榮總。✅

### 政府一手
- 疾管署 2020-02-03：實名制 2/6 上路；超商 2/4 停售；6,505 家藥局；每卡 7 天 2 片 10 元；單雙號分日。✅
- 衛福部 2020-02-06（covid19.mohw.gov.tw）：防疫口罩管控系統 2/6 上線；庫存釋出至開放資料平台（每 30 秒更新）；與唐鳳領導的民間社群合作。✅（Yuan 寫 3 分鐘、江明宗地圖 10 分鐘更新；正文不寫更新頻率）
- 衛福部 2020-02-12 新聞稿：2/11 上線進銷存查詢；自 2/11 鼓勵藥局填販賣起迄時間，將以開放資料提供。✅
- 衛福部 2020-02-15：「目前無法顯示部分藥局採用號碼牌發放形式之數量，以致部分口罩數量會與實際情形不符」。✅

### 當事人
- 天下未來城市 2020-02-04：吳展瑋（Howard）；2/2 週日 11 點上線；6 小時超過 50 萬次點擊；帳單約 2 萬美元（Google 事後已免除）；「活了不到 60 個小時」；2/4 15:45 唐鳳在 g0v slack 宣布藥局端同意釋出即時存貨數據。✅
- 江明宗〈上線〉2020-02-06（發佈日期）、〈上線後記〉2020-02-07：42 萬人造訪；號碼牌落差；9:37 加醫院、10:38 醫院來訊息後移除；16:16 建表單；藥師說排隊多為年長者，「的確有些年輕人表示是網路上查到有庫存而前來購買」。✅
- g0v 共筆：介面加註建議兩句。✅
- kiang GitHub bio「身為台南人」→「台南的江明宗」✅

### 總柴
- 中央社 2020-02-05：洗手時機柴犬圖文；兩則貼文各 3,000–5,000 讚、5、600 分享。✅
- 三立 2020-04-14（725592）：衛福部員工飼養家犬；「總裁諧音『總柴』」。✅
- 風傳媒 2020-04-09：幕僚稱用自家寵物「比較沒有版權爭議」；2 月開始出現。✅
- 中央社 2020-06-07：最後每日記者會後播放與陳時中合拍影片；網友以為是布偶。✅（ETtoday 同日：日日記者會最終場）
- 台北時報轉載 AFP 2020-02-17：「spokesdog」、"posts shared hundreds of thousands of times"。✅

### 唐鳳
- SayIt #635015（2026-02-02 Invisible Nation…）："That humor over rumor pre-bunked the tension and polarization around mask use." ✅
- SayIt #636368（2026-02-25 Interview with Julien Devaureix）。✅
- 唐鳳描述的「柴犬摀嘴＋口罩保護你免於沒洗的手」梗圖，搜尋未找到原貼文（Groundlane web_search 兩輪）；正文只引唐鳳的「humor over rumor」主張，不描述該梗圖內容。

### Leach 2022、李例嬛 2022（摘要）
- Leach：疾管署把傳染病畫成動漫雜誌封面明星的 novel campaign；對照 normal CDC images 與 text；問卷前後測＋眼動；知識增加較少、擔憂增加；看圖時間較長但多在看文字；首次注視多在疾病角色臉上。✅
- 李例嬛：主題停留初期宣導；多以文字卡、缺乏圖表；紅字粗體引導至較不重要資訊。✅
