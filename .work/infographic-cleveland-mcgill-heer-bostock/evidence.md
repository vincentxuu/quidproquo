# evidence：Cleveland & McGill 1984 與 Heer & Bostock 2010 導讀（order 5）

2026-12-10 寫稿。PDF 用 curl 下載、pdftotext 抽全文逐段讀（不是摘要）。搜尋與 metadata 走 Groundlane（web_search、paper_search、web_fetch Crossref API）。

## 全文讀過的來源

### Cleveland & McGill 1984（JASA 79(387):531–554，Applications Section）
- 取得：JSTOR 外公開副本 https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf （JSTOR 下載版掃描，25 頁含封面，531–554 全文）。
- 作者：AT&T Bell Laboratories 統計學家。Received May 1983, revised Oct 1983。
- 動機：引 Cox 1978 "There is a major need for a theory of graphical methods"、Kruskal 1975 "little to go on but intuition, rule of thumb, and a kind of master-to-apprentice passing along"；ANSI 時間序列圖規範自承 "by general agreement rather than by scientific test"。1920 年代 JASA 上的長條 vs 圓餅論戰（Eells 1926 等）。
- 理論：10 個 elementary perceptual tasks（Fig.1）；排序是 "hypothesize"：1 共同刻度位置 2 非對齊刻度位置 3 長度、方向、角度 4 面積 5 體積、曲率 6 明暗、色彩飽和度。色相、紋理不列（沒有單一大小順序，較適合類別）。排序來源：作者推理與試作、心理物理實驗、理論（Stevens 冪律：長度指數接近 1，面積小於 1，體積更小）。
- 準確度只是一個面向："We are not saying that the primary purpose of a graph is to convey numbers with as many decimal places as possible. We agree with Ehrenberg (1975) that if this were the only goal, tables would be better."
- 實驗一（position-length）：55 人，5 種判斷（Type 1–3 共同刻度位置；4–5 長度；分組長條與堆疊長條，Fig.4），每張圖兩個標點，問「小的是大的幾 %」；10 組比值 .18–.83（值為 10 到 56.2，對數等距），每組 5 種判斷 → 50 張圖。8×11 紙本、每張一頁；指示 "a quick visual judgment and not try to make precise measurements"。
- 實驗二（position-angle）：54 人；10 組 5 個數字（總和 100，最小 >3、最大 <39），各畫成圓餅與長條 → 20 張；答題卷標出最大者，估其餘四個是最大者的幾 % → 80 次判斷。比值 10.0–99.7%。
- 剔除：實驗一 4 人、實驗二 3 人沒照指示 → 各 51 人分析。受試者：多為家庭主婦、無技術背景的女性一組；有技術訓練的男女一組；兩組準確度沒差。多數實驗一受試者也做實驗二，先做圓餅那份。
- 誤差：log2(|判斷% − 真實%| + 1/8)；每個實驗單位取 51 人的 midmean（中間兩個四分位的平均，抗離群值），再對判斷類型取平均；bootstrap 1,000 次求 95% 區間。
- 結果：長度比位置誤差大 40%–250%（最小差 .51 log units = 1.4 倍；最大 1.32 = 2.5 倍）；Type 2、3 之外兩兩顯著。角度 − 位置 = .97 log units → 2^.97 = 1.96，95% CI (.79, 1.15)。摘要句 "position judgments were 1.96 times as accurate as angle judgments"。
- 注意：1.96 是「log2(誤差+1/8) 平均差 .97 換回倍數」，不是答錯率，也跟圖 16 的 95% 區間乘數 1.96（bootstrap SD × 1.96）無關，只是巧合。兩個實驗的平均不能互比（作者明講 "inappropriate to compare the means of the first experiment with those of the second"）。
- 大誤差（log error > 4）：實驗一 2,550 次判斷 136 次，78% 在長度，長度發生率是位置 5.3 倍；實驗二 4,080 次 219 次，88% 在角度，角度是位置 7.3 倍。
- 40 組比值中只有 3 組圓餅平均比長條準。
- 偏誤：長度與角度在真實值 25–50% 時系統性低估。
- 修正自己的理論：Type 1→2→3 兩個比較元素水平距離 0、2.8、5.6 cm，誤差隨之上升 → 「位置」應擴成隨距離遞減的連續體。"Not surprisingly, after just two experiments a revision in the theory appears necessary."
- 自述限制："Strictly speaking we cannot do more than assert that the results hold for the particular types of graphs in the experiment"；"We have no proof that our laboratory results are realistic and work in the field, but it appears plausible"；故意拿掉刻度（只留兩端），避免受試者讀刻度做除法。"We cannot realistically claim to have isolated 10 basic, independent perceptual tasks."
- 應用：圓餅改長條或點圖（dot chart）；堆疊長條改分組點圖；兩條曲線差距（Playfair 東印度進出口）直接畫差值；面量圖（patch map）改 framed-rectangle chart。結語 "We do not lightly recommend the dismissal of some of the most popular graph forms, but it appears to be the inescapable conclusion"。長條 vs 圓餅論戰："neither graphical form should be used because other methods are demonstrably better."

### Heer & Bostock 2010（CHI 2010，Atlanta）
- 取得：https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf （6 頁全文）。作者當時在 Stanford CS。
- 目的：驗證 MTurk 能不能做圖形感知實驗；重做 C&M（1A）與 Stone & Bartram 格線透明度（2）；新實驗：矩形面積（1B）、圖高與格線間距（3）；成本分析。
- 1A：7 種判斷：T1–T5 照 C&M 位置－長度；T6 角度（圓餅）、T7 圓面積（泡泡圖），改成同一種任務格式以便比較。10 張圖 × 7 = 70 HIT，380×380 px；每張 N=50；先選哪個小、再估「小的是大的幾 %」；選錯只有 14/3,481（0.4%）。每次判斷 $0.05。資格測驗（兩張範例、三張多選題，錯的選項明顯錯）確保看懂指示，不篩準確度；試跑沒資格測驗時超過 10% 回答不能用。
- 結果："the rough shape and ranking of judgment types by accuracy (T1-5) are preserved"；T1、T2 較接近（推測螢幕小、距離效果變小）；T4、T5 比原研究準，但位置仍顯著勝過長度。"psychophysical theory … predicts area to perform worse than angle, and both to be significantly worse than position. Theory also suggests that angle should perform worse than length, but the results do not support this."
- 1B：矩形（中心對齊兩矩形 T8；600×400 treemap 24 值 T9），長寬比 {2/3,1,3/2}²；2×9×6=108 HIT，N=24，$0.02；長寬比 1:1 的比較誤差最大；矩形與 treemap 無差異；平均與圓面積相當。
- 2：格線透明度；作業系統（Mac OS X <10.6 gamma 1.8）有影響；支持 alpha 0.2 為安全預設。
- 3：長條／折線 × 高 40/80/160（3B 加 320）× 格線 10/20/50/100；40 px 誤差顯著較大；"little benefit for increasing chart height beyond 80 pixels when using a 0-100 scale"；格線 "separated by at least 8 pixels"。
- 成本：共 186 名 Turker；總花費 $367.77，若實驗室每人 $15 約 $2,190（6 倍；全用 $0.02 可到 9 倍）；中位反應時間 42 秒，不能用來測時間；作者承認時薪低於基本工資。
- 限制："crowdsourcing is far from a panacea"；依賴實體環境的研究不適合；可能對色盲、視力受限不敏感；變異較大。

### 後續修正（全文或相關章節讀過）
- Kim & Heer 2018, EuroVis（CGF 37(3)）https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf ：MTurk 1,920 人（招 1,943，剔 23），12 種三變數編碼 × 4 任務（讀值、比兩值、找最大、比平均）× 24 種資料分布；每人 $0.75。"colored scatterplots … perform well for comparing individual points, but perform poorly for summary tasks as the number of categories increases"；summary 任務 size 編碼表現好（ensemble coding）；次要量用 size 會干擾主要量的位置讀取；faceted 圖準但慢。平均起來與 APT（以 C&M 排序為基礎）大致一致。
- Saket, Endert, Demiralp 2019 TVCG（arXiv 1709.08546v3）：MTurk 招 203、完成 180；表格、折線、長條、散佈、圓餅 × 10 種任務；5–34 個資料點；"the effectiveness of these visualization types significantly varies across task"；圓餅在 Cluster、Extremum、Filter、Retrieve、Range 跟其他圖一樣有效，Correlation、Distribution 差；長條整體最快最準；結果只限靜態、5–34 點。
- Quadri & Rosen 2022 TVCG 綜述（arXiv 2107.07477，DOI 10.1109/TVCG.2021.3098240）：1980 年以來感知研究依低階任務整理；"low-level task effectiveness varies with the dataset at hand, the visualization used, and specific design variations"；"there is no single visualization that is suitable for all situations"；重做很少（"With a few exceptions … there has not been significant consideration of replication"）；受試者多為大學生或群眾外包。
- Davis et al., The Risks of Ranking, TVCG 30(3):1756–1771（2024-03 刊出；Crossref 核對）：PDF https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf 。MTurk 招 200，排除後 109 人、130,800 次判斷；重做 C&M 比較任務（長條、堆疊長條、圓餅、泡泡）。"around 20-25% of people consistently perform better with another chart type. Less than 40% of people are expected to share the 'canonical' ranking of Bar best and Pie as second-best"；"for most, Bar will be about 2 percentage points better than the other three"；"use Bar if an extra 2pp of precision is needed; otherwise, the chart type is unlikely to make much difference"。
- Lee, Park, Chang, Seo 2026 TVCG（作者版 PDF https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf ，seg-A S6 ✅；本次重讀摘要、實驗招募段、限制段）：MTurk 119 人招募，105 人完成四任務；七通道 × 準確度、可分辨度、可分離度、跳出度；"length shows only moderate detection effectiveness despite top-tier accuracy, while area achieves the highest detection rates despite poor quantitative accuracy, though the latter advantage may partly reflect stimulus-level cues"。

## 沒用的
- Kay & Heer 2016、McColeman 2021、Albers 2014：seg-A ✅，但與系列「研究顯示能信幾分」那篇重疊，本篇不展開。
- 1.96 與 95% 區間乘數同值：正文一句帶過，避免讀者誤會。
