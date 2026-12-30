# 資訊圖表設計系列：母群定義與覆蓋矩陣（草稿，待使用者確認）

## 母群定義
資訊圖表設計＝把數據或概念做成「靜態或分步的單張畫面」，讓讀者看一眼就懂的設計判斷：要回答什麼問題、選什麼形式、找什麼隱喻、怎麼構圖、怎麼標註、怎麼配色字級、怎麼驗收。
- 算：數據圖（編輯部圖表）、概念圖解、懶人包、文章主視覺、解說影片的單一畫面、把這些判斷寫成 agent skill 的方法。
- 不算：互動儀表板工程、繪圖軟體教學（Figma/Illustrator 操作）、品牌識別、純插畫技法、前端圖表函式庫 API。

## 掃描方法
1. 學術：IEEE VIS / CHI / EuroVis 的 survey 與 related work（感知排序、記憶度、chartjunk、標題與標註、pictograph、評估方法），限定 2024+ 補搜。
2. 業界規範：既有 skill references 已收 FT/BBC/Reuters/Economist/NYT/Datawrapper/Tufte/Cairo/RE:LAB（沿用，補讀原文）。
3. 專書：Tufte、Cairo、Kosslyn、Knaflic、Wong、Neurath(ISOTYPE)、Munzner、Wilke（作者主張，非實證）。
4. AI 生成與評估：LLM 生成圖表／資訊圖的論文與 benchmark（2024–2026）、以約束編碼設計知識（Draco 等）、視覺化 linter。
5. Agent skill：Anthropic Agent Skills 官方文件、其他 agent 的 design 規則檔、本站四輪盲測紀錄（.work/gate-trial*）。

## 覆蓋矩陣（維度 → 讀者行動會不同）
| 維度 | 值 | 預定來源 | 缺口 |
|---|---|---|---|
| 證據類型 | 實驗研究 | Cleveland&McGill、Heer&Bostock、Borkin 記憶度、Bateman chartjunk | 待讀 |
| 證據類型 | 實務規範 | FT/BBC/RE:LAB 等（已收） | |
| 證據類型 | 作者主張（專書） | Tufte、Cairo、Knaflic | |
| 內容類型 | 數據圖 | 編輯部規範 | |
| 內容類型 | 概念圖解（無數字） | works-catalog 技術圖解 | 實證少，待補搜 |
| 媒材 | 文章靜態圖 / 影片畫面 / 手機 | 已有部分 | 手機閱讀研究待補 |
| 語言 | 英文 / 中文（RE:LAB、中文排版） | RE:LAB 已收 | 中文排版研究待補 |
| 時間 | 經典(<2010) / 近年(2024+) | | 2024+ 待補 |
| 製作者 | 人類設計師 / LLM 與 agent | | LLM 生成評估待讀 |
| 結果 | 成功 / 失敗與反證 | chartjunk 爭議、記憶度≠理解 | 待補反證 |
