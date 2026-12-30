# 課程影片來源重查（2026-12-06）

起因：814 篇的影片來源查核日期是 2026-11-09，30 天有效，2026-12-09 過期後 CI 完整 verify 會擋全站 deploy；CS2680 登錄表 12 筆（7 天有效）2026-12-10 過期。`check:course-videos` 列出 842 個檔案（中英各半）、40 門課，加 CS2680 共 41 門。

做法：以課為單位，即時讀官方課程頁（fetch 全文後以 video／recording／YouTube／Panopto／Canvas 定位），以 Keenable 搜尋同學期公開 YouTube 錄影（查詢紀錄：`course-videos-recheck-2026-12-06.queries.jsonl`），YouTube 標題、頻道、上架日以 oEmbed 或影片頁讀取；文中寫到支數的播放清單逐一重數。狀態不變的只更新檢查器讀的那個查核日期，並在更新紀錄加一行。

## 有變化的課

| 課 | 變化 | 處理 |
|---|---|---|
| Stanford CME295 | 官方 2026 課表第 1–8 講都有錄影（第 8 講 Diffusion LLMs `rkByitBwAQo`，2026-12-01 上架），第 9 講 Coming soon | diffusion-llms 狀態改「原講次錄影已上架，本文尚未依錄影更新」、正文「投影片與錄影都還沒釋出」改寫並附連結；course-overview 改「已上架第 1–8 講」。依錄影改寫正文待另做 |
| CMU 11-768 | 官方頻道 CS Learn at Carnegie Mellon（@CMULearn）2026-11-19 上架「CMU AI Agents (Fall 2026)」，影片說明寫 11-768 Fall 2026、Fried 與 Neubig | 兩篇作業導讀狀態不變，官方來源補播放清單 |
| MIT 6.5940 | Fall 2026 頁錄影由第 1–16 講增至第 1–19 講（第 19 講分兩支，共 20 支） | Lab 1 GPU Basics 改寫講次範圍 |
| MIT 6.S191 | 首頁改為 2027 版（2027-01-04～08）；2026 版移到 /2026/index.html，仍列九講公開錄影 | 4 篇的「錄影索引」與「2026 課程官網」連結改指 2026 封存頁 |
| Berkeley CS285 | 課站首頁新增「Recordings of lectures from Spring 2026 are here」直連 Spring 2026 播放清單（27 支）；首頁另一個舊連結是 CS294-112 Fa18；syllabus 仍寫 bCourses | 系列 6 篇「課站仍連到 Fall 2023 播放清單」全部更正（含 4 篇未過期的，同一事實一起改） |
| Harvard CS2680 | policy FAQ 仍寫 lectures will not be recorded；首頁兩支 YouTube 是課前閱讀（Karpathy），另有第三方 unofficial walkthrough 不採用 | 登錄表 12 筆 checkedAt 更新 |

## 狀態不變（抽要點）

- Stanford CS103／CS107／CS111／CS161／CS224N／CS224R／CS224V／CS224W：當期錄影在 Canvas／Panopto，需要登入（CS103 首頁「Panopto (Lecture Videos)」、CS107／CS111 calendar、CS161 lectures 頁、CS224N logistics、CS224R「Panopto tab of Canvas」、CS224V「video recordings … on Canvas」、CS224W「available on Canvas for all the enrolled」）。搜尋到的公開影片都是往年（例：CS109 2022、CS224W 2021、CS234 2024）。
- CS149：官方仍寫今年不公開，只提供 2023 播放清單。CS231N、CS234、CS181、CMU 07-280、07-380、11-868、CS146S：官方頁沒有當期錄影連結（07-280 只有延伸影片與 CMU-Qatar Recitation 0）。
- CMU 官方頻道 @CMULearn 現有 8 個課程清單，沒有 07-280、07-380、11-868（「Machine Learning Systems (Spring 2026)」是 15-442）。
- Stanford Online 頻道最新播放清單中，與本站系列相關的只有 CME295 Autumn 2026 與 CS329Z Autumn 2026（後者這次無過期文章）。
- 重數的支數皆不變：CS2881R 20、CS188 28、CS189 25、CS285 27、CS50 AI 8、CS224U 50、CS224V 19、CS230 9、CS221 20、CS109（2022）29、林軒田基石／技法各 65；CS288 清單需登入（公開看不到影片）。
- MIT 6.S184 2026：仍是第 1、2、3-A、3-B、4、5 講共 6 支。MIT 6.7960 OCW：Lecture 22 not available，其餘與 PyTorch Tutorial 不變。
- 蔡炎龍生成式 AI：官方頁仍列 YouTube 錄影清單；CS124：官方頁 8 處 not recorded、預錄在 Canvas Modules。

## 結構問題（已登 escalation）

查核日期寫在每篇文章裡，30 天後同一批 800 多篇一起過期，每月要改一次全部檔案。建議見 `docs/governance/escalation-queue.md` Q-056。
