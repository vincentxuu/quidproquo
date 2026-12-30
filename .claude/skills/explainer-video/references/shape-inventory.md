# CS329Z 影片畫面形狀盤點（2026-12-06）

來源：20 篇 zh-TW 導讀（第 1–19 堂 + Demo Day=L99），每篇拆 25–40 個畫面拍點，共 651 個。
逐堂明細：同資料夾 `L<堂號>.json`（section / shape / content / data / source）。做法見 `BRIEF.md`。

## 既有＋候選 20 種：603 個（93%）

| 形狀 | 次數 | 出現堂數 |
|---|---|---|
| compare 左右對照 | 94 | 20 |
| cards 卡片組 | 88 | 20 |
| table 比較表 | 65 | 20 |
| flow 橫向流程 | 49 | 20 |
| quote 引言卡 | 36 | 13 |
| timeline 時間軸 | 35 | 19 |
| beforeafter 前後對照 | 34 | 18 |
| pipeline 關卡管線 | 27 | 19 |
| stat 大數字 | 24 | 17 |
| bar 長條 | 23 | 15 |
| loop 迴圈 | 22 | 13 |
| layers 分層 | 22 | 14 |
| branch 分支／回饋 | 21 | 14 |
| hub 中心輻射 | 14 | 11 |
| numberline 數線 | 11 | 8 |
| sequence 訊息往返 | 9 | 6 |
| tree 樹狀 | 9 | 8 |
| slideref 投影片頁碼 | 8 | 8 |
| code 程式碼 | 7 | 6 |
| matrix 2×2 | 5 | 4 |

## 新形狀：48 個拍點、約 37 種，多數只出現一次

歸併後值得做成模板的 4 種：
- **quiz 理解檢查卡**（題目→答案判準）：9 次／3 堂
- **chart 折線／散點**（line-chart、dualline、growthcurve、pareto）：7 次
- **strip 分段長條＋標記**（segment-strip、needlepos、timesplit、data-split、trace-marker、testgrid、eventstream、interventionpoints）：8 次
- **graph 節點網路**（dag、topology、dynamic-network）：3 次

改成既有模板的選項即可：
- flow 加「連線上的閘門／標記」→ twogates
- layers／cards 加「狀態徽章」→ annotated-arch
- cards 加「翻牌／遮蔽」→ visiblehidden
- cards／table 加「槽位逐一填入」→ quadruple、fivetuple、checklistmatch、propositioncards
- tree 加「檔案樹＋右側內容」→ file-tree
- table 加「狀態逐列更新」→ ledger
- pipeline 加「接力物件」→ sessionrelay
- numberline／cards → rounds

剩下約 10 個單次出現的形狀，在該堂手繪、不做模板：gauge、funnel、utilityscale（天平）、tradeoffslider、levelladder、maxsim-grid（熱度矩陣）、sandbox-box、shrink、parallellanes。邊界檢查照樣適用。

## 注意

compare、cards、table 三種合計 247 個，佔 38%，都偏文字。全照這樣做，影片會像投影片翻頁。寫講稿時要把其中一部分改成有動態的圖，例如流程、數線、長條。
