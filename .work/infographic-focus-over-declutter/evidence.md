# 證據紀錄：讓重點跳出來：聚焦勝過去雜訊（order 19）

全文下載到 scratchpad（PDF → pdftotext），以 grep 抽段落核對。Groundlane MCP 回「needs authentication」（斷線），改用 curl 直接下載公開 PDF／頁面（toolDegradation：Groundlane → curl）。

## Ajani et al. 2021, Declutter and Focus（par.nsf.gov/servlets/purl/10350268，全文讀過）
- 作者含 Cole Nussbaumer Knaflic；六張圖改編自 Storytelling with Data（"using examples adapted from Nussbaumer Knaflic [21]"）。
- 受試者：24 人，Northwestern 學生或社區成員（18 女，18–26 歲）；摘要寫 Undergraduate students。每人看 6 張（每種設計 2 張），各 10 秒，重畫＋寫結論；Part 2 三版並排評 4 量表。
- 雜亂版元素："a more diverse color palette, low-legibility fonts, gridlines, heavy borders, background shading, axis tick marks, data markers, redundant numeric labeling, diagonally rotated text, overuse of bolded text, and 3D shading cues"。
- 去雜訊："removed backgrounds, all colors, chart borders, gridlines, tick marks, and even axis lines in some cases"；文字橫排、標題靠左、留白、"Legends were converted into direct labels"。圖 2 圖例列出去雜訊步驟含 "Changed title to reflect narrative"、"Reordered bars largest to smallest"。
- 聚焦："added a single highlight color (e.g. red) to the grayscale graph"；"A one-sentence annotation described a ... conclusion ... with key words in the same font color as the highlighted data pattern"。
- **研究筆記更正**：筆記寫聚焦＝「結論標題＋單一強調色＋標註」；原文聚焦版＝強調色＋一句標註，標題改寫在部分圖的去雜訊步驟。正文已照原文寫。
- 重畫：focused vs cluttered Est=0.75 p<0.001；vs decluttered Est=0.62 p=0.007；cluttered vs decluttered Est=0.13 p=0.81。
- 寫結論：focused vs cluttered 2.96 fold（Est=1.08, p=0.006）；vs decluttered 2.49 fold（Est=0.91, p=0.017）；cluttered vs decluttered Est=0.17, OR=1.19, p=0.67。討論段 "2.5-3x more likely"。
- 評分：declutter vs clutter 專業感 Est=1.11 p<0.001，美感 p=0.43、清楚 p=0.98 無差，信任 trending p=0.06。
- Prison："half of participants who viewed the focused design drawing the focused trend, and none doing so ... in the non-focus designs"；"most participants instead focused on 'Immigration' as the largest bar, and around half of the conclusions focused on Immigration"。
- Plants："even in the cluttered design, a salient set of diverging lines showed the same trend"。
- 限制："we do not know whether these results would generalize beyond our memory-based tasks"；"Future work should tease apart the independent contributions of these two techniques"；"some of our participants reported lower trust in the focused design because they found them 'pushy'"；"The [focused] graph ... seem like it had an agenda"；"We do not use the technique for Figures 3 and 4 ... too many trends"。

## Tufte 1983（archive.org djvu.txt OCR）
- "Above all else show the data. Maximize the data-ink ratio. Erase non-data-ink."（約第 5673 行）
- "Maximize the data-ink ratio, within reason."；"generates reasonable graphical advice—for perhaps two-thirds of all statistical graphics. For the others, the ratio is ill-defined or is just not appropriate."

## Franconeri et al. 2021 PSPI
- "there is only mixed evidence that this practice improves aesthetic ratings and little evidence that the prescription affects objective performance"；轉引 Inbar 2007、Hill 2017 偏好相反；Gillan & Richman 1994 刪刻度略快、刪其他變慢。Inbar、Gillan 正文標為轉引，未列參考資料。

## Healey & Enns 2012（Wayback PDF）
- "less than 200-250 milliseconds (msec) are considered preattentive"；"conjunction targets cannot be detected preattentively"；"the most important data attributes should be displayed with the most salient visual features"。

## Mairena et al.（hci.usask.ca PDF；年份與出處未印在 PDF，參考資料不標年份）
- "blur/focus was most prominent, and colour least prominent, with size in between depending on magnitude"；"significant differences between the magnitude levels for all effects, providing a graduated way"；材料含人工散佈圖與 MASSVIS。

## Lee et al. 2026 TVCG
- "Area and hue achieve the highest pop-out rates"；"suggests prioritizing hue over luminance or saturation for highlighting when pop-out is the goal"。（研究筆記只寫色相，正文改成色相與面積）

## Xiong Bearfield et al. 2023（arXiv 2310.02076）
- "spatial proximity being a stronger grouping cue"；"once the viewer grouped together and compared a set of bars ... they no longer consider other possible groupings"；任務為寫下第一個結論。

## Bae & Watson 2014 TVCG
- "communicating complex structure is best done with multiple reinforcing grouping cues; 3) common region (use of containers such as boxes) is particularly effective ...; and 4) alignment is a weak structural communicator"；受試者以資料夾重建層級。

## Datawrapper（curl 頁面）
- "I actually recommend graying out all your colorful categories first"。

## 例圖
- public/images/posts/2026-12-10-infographic-focus-over-declutter/{cluttered,decluttered,focused}{,-en}.svg，虛構資料，產生腳本在 scratchpad（make_svgs.py），qlmanage 轉 PNG 目視確認無溢出。
