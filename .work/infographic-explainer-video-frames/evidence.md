# 查證紀錄：解說影片的畫面（order 81）

讀取日期 2026-12-12。全文快照：seg-C 留下的 scratchpad `segC/dl/`（PDF→txt），Noetel 2022 預印本另行下載 `https://osf.io/pynzr/download`（docx，749,573 位元組，與 .research/extractions 記錄的大小相同）→ `ev81/dl/noetel22.txt`。網頁抓取：Groundlane web_fetch 抓 OSF 頁面逾時（browser-challenge DEADLINE_EXCEEDED），改用 OSF 直接下載連結（curl）成功。

| 主張 | 來源 | 原文位置／原句 | 判定 |
|---|---|---|---|
| Mayer 實驗室：signaling 0.69（16）、redundancy 0.10（12，限 fast-paced）、segmenting 0.67（7，user-paced）、temporal contiguity 同時呈現 | Mayer 2024 Table 6 | m24t6.txt 全表 | Confirmed |
| Noetel 2022：signaling g=0.43 [0.35,0.50] k=209；learning-relevant fixations 0.39 | Noetel 2022 預印本 | 第 179 行 | Confirmed（Schneider 原文只摘要） |
| 分段 0.34 合併值；教師分段 0.41 vs 學生 0.20；學習時間 0.92 | Noetel 2022 | 第 185 行 | 正文改引 Rey 原文數字，未用 0.34 |
| 動畫：Berney 0.23；meaningful 0.40 vs decorative −0.05（Höffler） | Noetel 2022 | 第 191 行 | Confirmed（Höffler 原文只摘要；表 1 寫 0.05，取內文） |
| 旁白加文字 0.29、文字加旁白 −0.04、整體 0.15 | Noetel 2022 | 第 195 行 | Confirmed（Adesope 原文只摘要） |
| 「有圖用聲音，沒圖才加字」 | Noetel 2022 | 第 111 行 "…but only when there are accompanying images… when images are not available, adding text on screen facilitates…" | Confirmed |
| 回顧很少評估原始研究品質 | .research/extractions/articles-that-teach/noetel2022-multimedia-overview.md | 29 篇只 1 篇評估品質 | Confirmed（轉自本站抽取紀錄） |
| Rey 2019：56 研究 88 比較；system-paced 記憶 d=0.42、遷移 0.35、負荷 0.29、時間 −0.87，四項顯著；learner-paced 只有遷移 0.45 顯著；Wouters 例：每段停 3 s 自動繼續；高先備 7 組比較 | Rey 2019 全文 | rey19.txt 第 1–30、290–300、3625–3660、3434–3438、3870–3885 行 | Confirmed |
| Mayer & Johnson 2008 關鍵字、只限記憶測驗；Mayer 改寫定義 | Trypke 2023 | trypke23.txt 第 270–285 行 | Confirmed（轉引） |
| Trypke 2024：modal 正、codal 負，學習與負荷；菱形邏輯題、Prolific、N=158 | Trypke 2024 | 摘要、Hypothesis 2（第 171 行）、4.2 節、6.2 節 | Confirmed |
| Berney 2016：61 研究 N=7036 140 比較 g=0.226，I²=78% | Berney EARLI 稿 | berney16.txt 摘要與 Main Results | Confirmed；「沒配文字時動畫較有利」（seg-C 筆記）在會議稿找不到，未寫進正文 |
| Ploetzner 2021：88 人、三組、動作 vs 空間配置 | Ploetzner 2021 摘要 | ploetz21.txt | Confirmed |
| Tversky 2002：lack of equivalence；too complex or too fast；discrete steps | Tversky 2002 | tversky02.txt | Confirmed |
| Richter 2016 新手受益、Schneider 2018 先備不是調節 | 摘要 | seg-C 第 175–176 行引句 | 只讀摘要，正文已標 |
| 本站影片：約 11 分鐘（670 s）、36 段、段間 0.69–0.71 s；b16 讀檔例子；b18 前半講長迴圈錯誤傳遞；b10 答案 225→560→595；字幕燒進畫面 | .work/video-trial/cs329z-l01-long/scenes.json、timing.json、mp4 影格 | 抽格 287 s（b16）、325 s（b18） | Confirmed |

未用的 seg-C 項：Noetel 2021 影片統合分析（屬於經典篇範圍）、Alpizar 2020、Netflix 字幕規範與 clreq（屬手機與中文排版篇）。
