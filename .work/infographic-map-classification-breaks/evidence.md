# 查證紀錄：分級決定結論（order 42）

日期：2026-12-11。全文本地副本在 session scratchpad（o42/），未進 repo。

| 主張 | 來源 | 取得方式 | 原文 |
|---|---|---|---|
| 5/3 全台 PM2.5 日平均 20–29、AQI 普通 12.5–30.4 | MyGoPen 2025 | curl HTML 轉文字 | 「2025 年 5 月 3 日全臺灣 PM2.5 日平均值約在 20~29 微克／立方公尺…普通等級（PM2.5 日平均值為 12.5 ~ 30.4…）」 |
| 聯盟色階：小時值 6–15 橘、15–30 紅、≥30 紫 | 同上 | 同上 | 「6 ≤ PM2.5 小時值< 15…橘色…15 ≤ … < 30…紅色…≥ 30 為紫色」 |
| AQI 橘 30.5–50.4、紅 50.5–125.4 | 同上 | 同上 | 環境部說明段 |
| 環境部回覆、單一時段即時數據對比預報易誤解 | 同上 | 同上 | 「國際上沒有和該聯盟計算方式相同的指標」「以單一時段即時數據對比預報，也易致誤解」 |
| WHO 2021 PM2.5 24h 15、年平均 5 | WHO AQG Table 3.26（NCBI Bookshelf） | Groundlane web_search（exa 回傳表格全文） | 「PM2.5 … Annual 10 → 5；24-hour 25 → 15」 |
| Monmonier：預設五級等距或分位數；分組方法比級數更有問題；猶他 21.9、德州 17.8、亞利桑那 17.5；分位數最高級 15.8–21.9；數線 is a must；平均與零斷點；四分之三的州在最低級／大半塗黑；互動斷點建議 | Monmonier 2005 Statistical Science 20(3):215–222 | firecrawl_scrape（stealth）PDF；頁碼由 Dialnet、ResearchGate 目錄確認 | 第 3 節 "CUT-POINTS AND FRIVOLOUS FILLS" 全段 |
| Brewer & Pickle：56 人、九組死亡率地圖、七種方法；分位數觀測正確率 75.6%、Jenks 69.9%、改良等距 69.4%；最佳化無益；共用圖例比較題 43.3%→71.7%，單圖題無改善 | Brewer & Pickle 2002 Annals AAG 92(4):662–681 | curl PDF＋pdftotext 全文 | 摘要；Part 1 Results；Part 2 Results "71.7 percent … compared to only 43.3 percent" |
| 改良等距＝上鬚以上為一級，其餘等分 | 同上 Table 2 說明 | 同上 | "EI The hybrid equal interval classification … used the upper whisker of a box plot to define the highest category" |
| Schiewe 2019：260 人、與 dpa infografik、SPIEGEL ONLINE；無圖例、不同分級，3.8% 選 don't know、93.1% 選較深 | Schiewe 2019 KN 69:217–228 | Groundlane web_fetch（Jina 500、Springer PDF 被擋）；卷頁由 Springer 頁面搜尋結果與 d-nb.info PDF 首頁確認 | §3.5.2.3 "only 3.8% took this choice. The majority (93.1%) selected that map that showed an overall darker appearance" |
| 2016 台中：環保署 5 站移動平均；環保局 16 站＋232 空氣盒子即時值 | 三立 2016-11-18 | curl HTML 轉文字 | 正文第 1、4、5 段 |
| 地震報告各縣市只列縣市政府所在地與最大測站 | 氣象局 2020 媒體說明會簡報 | curl PDF＋pdftotext | 「各縣市僅列舉縣市政府所在地與區域內震度最大的一個測站震度」 |
| 震度新制：測站密、舊算法小地震易出高震度但局部短暫；5、6 級拆弱強；改 5 級以上演算；109/1/1 實施 | 氣象局新聞稿 108/12/18 | curl PDF＋pdftotext | 第 1–2 段 |
| Datawrapper 分段色階有 Linear、Quantile、Rounded、Natural Breaks、Custom | Datawrapper Docs | Groundlane web_fetch | "You have five options to display steps…" |

未使用：Schiewe 2024 多時期分級（研究筆記只讀摘要與結論段）、Snyman 2024（只有延伸摘要）、今周刊 2017（付費牆）。

toolDegradation：Groundlane web_fetch 對 MyGoPen 一次 upstream closed → 改 curl；Schiewe 2019 Jina 500、Springer PDF 回 HTML → Groundlane web_fetch 成功；Monmonier PDF curl 回 HTML → firecrawl stealth 成功。
