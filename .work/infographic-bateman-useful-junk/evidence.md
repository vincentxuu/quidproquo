# evidence：infographic-bateman-useful-junk（2026-12-12）

全文：scratchpad segB/txt/bateman.txt、few2011.txt、replic2023.txt、skau2015.txt（2026-12-09 pdftotext）。2026-12-12 重新 curl 下載 Bateman 與 Few PDF，md5 與舊檔相同（0f91bf…、6bc7a4…），所以舊全文就是同一份。Groundlane `document_parse` 對 MIT 的 Bateman PDF 回 INVALID_INPUT（Active PDF content），改 curl＋pdftotext（toolDegradation）。

## Bateman et al. 2010〈Useful Junk?〉CHI 2010, pp. 2573–2582 ✅ 全文
PDF: https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf ；DOI 10.1145/1753326.1753716
- 作者：Bateman, Mandryk, Gutwin, Genest, McDine, Brooks；University of Saskatchewan。
- 得獎：CHI 2010 advance program 頁（chi2010.org/attending/advance-program/130.html，Groundlane web_fetch 200）論文前有 best.png 圖示；Kosara 2010 eagereyes："the paper deserves the Best Paper Award it received"；Fung 2010-05-25 轉述 Nick Cox："won the best paper award"。
- 摘要："people's accuracy in describing the embellished charts was no worse than for plain charts, and that their recall after a two-to-three-week gap was significantly better. Although we are cautious about recommending that all charts be produced in this style, our results question some of the premises of the minimalist approach"
- 引言："we do not advocate this strategy as a general principle, because the use of strong images in charts is contentious – for example, images convey messages that may intentionally or unintentionally bias the viewer's interpretation of the data."
- Tufte 引文（p.59）："…it's wrong to distort the data measures—the ink locating values of numbers—in order to make an editorial comment or fit a decorative scheme"；data-ink ratio = data-ink / total ink。
- Holmes 引文：data graphic "must engage the reader's interest"（[7] p.60）。討論段 Holmes（[8] p.76）："TIME magazine charts were aimed at lay readers, not unintelligent ones, but busy ones. I knew they'd get the point quicker if they were somehow attracted to the graphic."
- 材料：Holmes《Designer's Guide to Creating Charts and Diagrams》(1984) 選 14 張；plain 版同資料、同圖型、同標題軸標；去掉 X/Y 軸線、長條與折線加黑框、全灰階；照 Inbar 的「sweet spot」不刻意極大化 data-ink。
- 受試：20 人（9 男 11 女，18–40 歲，7 研究生 13 大學生）；17 人至少偶爾做圖、19 人至少偶爾讀圖。
- 呈現：24 吋螢幕、Tobii 眼動；14 張 Holmes／plain 交替，每人每張只看一版；版本順序平衡，圖的順序沒平衡；前 2 張練習不計。
- 程序：不告知有回憶測驗（說兩部分無關）；看圖時間不限；四題口頭：Q1 主題、Q2 類別與數值、Q3 趨勢（圓餅不問）、Q4 價值訊息（作者是否想傳達某個觀點）；答不完整就依序三層提示。
- 回憶：10 人立即（玩 5 分鐘遊戲後）、10 人長期（2–3 週後；問卷在 12–22 天後）。先提醒四題 → 自由回想 → 逐張描述 → 對沒想起的圖念出標題再問。
- 計分：0–3 分（全錯／我不知道 0；大致錯 1；大致對 2；全對 3）＋是否需要提示；單一實驗者計分；一位參與者影片由第二研究者獨立重評，差異「only a few times and then never more than by one point」。範例文字寫「A complete answer scoring four points」與 0–3 量表不一致（Fung 也引了這段）。
- 統計：配對 t 檢定；回憶用單尾 α=.05（假設插畫幫回憶）。Syeda 寫原研究描述為雙尾、回憶為單尾。
- 描述結果：主題、類別、趨勢無差異（p=.412/.185/.818）；價值訊息 Holmes 較好（t19=3.37, p=.003）。完成時間 Holmes 2.60 min vs plain 2.43 min，無差異（p=.082）。
- 立即回憶：主題、類別、趨勢無差異；價值訊息有差（t9=2.24, p=.026）。
- 長期回憶：主題 p=.015、類別 p≈.000、趨勢 p=.042、價值訊息 p=.020，Holmes 都較好。長期組 plain 需要較多提示（主題、類別、趨勢）；立即組無差。
- 眼動：Holmes 圖 67% 看資料或資料＋裝飾區，plain 78%；Holmes 27% 看雙重編碼區、13% 看純裝飾；「40% of users' time was spent looking at embellishments」沒讓描述變慢。
- 偏好（χ²）：最喜歡、最吸引人、最容易記、最容易記細節、最快描述、最快記住都選 Holmes；其他題無差異。
- 討論解釋：(1) 看資料區的時間相近；(2) 圖像跟主題、細節緊扣，怪獸嘴與牙齒畫出上升趨勢、呼應標題 "Monstrous"；(3) Holmes 圖彼此差異大，素長條都長一樣；(4) 情緒反應。
- 價值訊息：怪獸帶負面意涵；"It is difficult to imagine using monster imagery with other more positive stories"；Figure 10 給不帶價值判斷的例子。
- 限制：沒限時（"If viewing time was limited, it is possible that people could spend less time on the data elements"）；高階描述任務，細部分析可能受害；飛航管制等安全關鍵系統宜只呈現必要資訊；需要有技巧的設計師；"some charts and some topics may not be amenable to Holmes-style visual presentations"；刻意選最極端的裝飾。
- 偏誤段：素圖也能偏頗（圖型、選資料、排序、軸、標題），兩張 Monstrous Costs 都說支出以高於線性的速度上升且都稱「monstrous」；"a Holmes chart is not necessarily more biased than its plain counterpart – but it may be more effective at conveying the value message"。
- Monstrous Costs 例：眾議院競選支出 1972–1982 每兩年約增加 5,000 萬美元（計分範例的完整答案）。

## Few 2011〈The Chartjunk Debate〉✅ 全文
PDF: https://perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf
- 重述："When a simple message—one that could be expressed verbally in a single sentence—is presented in a chart that includes embellishments relevant to that message, along with quantitative values that are related to but incidental to the message, then a reader will comprehend the message as well … and will also better recall the basic subject of the chart and pattern in the data two or three weeks later, but no better soon afterwards."
- "the embellishments do in fact support the message and therefore serve as a useful mnemonic device. The application of this, however, is quite limited in scope."
- 五個不當假設：用途典型、Holmes 是極端 chartjunk、素圖照極簡派做、20 名大學生可信、因素控制得當。
- "The plain charts used in this study were in fact plain ugly."（長條只有外框、整張加同等顯眼的框）；OPEC 折線正負值沒有零線；圓餅改長條。
- 鋼鐵工人時薪例：兩版都傳達美國最高；要比數值時插畫版只能讀數字。
- Holmes 不是極端 chartjunk；Few 自己做 Excel 版極端例。
- 小樣本：引 Kaiser Fung 的 Junk Charts。
- "nothing that supports the chart's message in a meaningful way is junk"；裝飾的三種用處：吸引閱讀、引導注意、讓訊息好記，前提是不分散、不扭曲。
- 致謝：Bateman 提供原始資料並回答問題。
- Few 也引 Tufte《Envisioning Information》(1990) p.34–35 批 Holmes 鑽石價格圖。

## Kaiser Fung 2010 Junk Charts ✅
- 〈More questions than participants〉https://www.junkcharts.com/more-questions-than-participants/（Groundlane web_fetch 200；2010-05-13/14）：列 31 個研究問題 vs 20 人；"the probability of one or more false positive results in this experiment is 50%"（他的估算：每題 2%、31 題 → 47%）。
- 〈8 Red Flags about the "Useful chartjunk" paper〉2010-05-14：junkcharts.com 新址 404；用 Wayback（web.archive.org/web/20250911180717/https://junkcharts.typepad.com/junk_charts/2010/05/）讀到月份彙整全文（curl；Groundlane web_fetch 對 archive.org 逾時）。紅旗：20 人、招募未說明、圖太簡單（五張範例都是 5 個數）、單一實驗者口試＋計分、可以一直提示、checklist 未公開、Q2 問數值、不限時與記憶力混在一起。正文只用 31 vs 20 與單一實驗者、提示兩點，連結用 more-questions 那篇（可直接開）。

## Kosara 2010 eagereyes ✅
https://eagereyes.org/blog/2010/chart-junk-considered-useful-after-all ："This study was not about reading and remembering exact numbers"；"Certainly not for analysis tasks"；認為眼動 dual coding 有點武斷。

## Li & Moacdieh 2014 HFES ⚪ 只有摘要
DOI 10.1177/1541931214581316（Groundlane web_fetch 403 CAPTCHA；seg-B 曾試 OpenAlex／S2／Unpaywall／Europe PMC 無 OA）。摘要："we limited our selection to those that consisted of larger data sets (10 or more data points)"；"the presence of a time limit affected comprehension and short-term recall performance, while the type of chart significantly affected short-term recall"；"Participants found Holmes charts more attractive and memorable." 摘要沒說哪種圖短期回憶較好、受試人數。Syeda 轉述："no significant difference between the plain and embellished charts for comprehension"。正文標「只讀到摘要」。

## Syeda et al. 2023〈More Useful Junk?〉OSF preprint ✅ 全文
https://osf.io/dferj （OpenAlex：OSF Preprints 2023，未找到期刊版；Groundlane paper_search＋web_search）
- 摘要："Some of these replications validate the findings of the original study."；"We purposefully executed studies that we hypothesized would not work well"
- 起源：Northeastern 進階視覺化研討課（7 名學生）三組先做 pilot，後半學期 2 人再做；之後擴成四個正式研究。COVID 期間無法面對面 → 無眼動。
- 每研究 20 人、彼此不重複、大學生；Study 1 剔除 1 人 → 19。
- 原研究只公開 14 張中的 5 張，聯絡不到原作者，從同一本 Holmes 書另選圖並自製素圖。
- Study 1：非同步 Google 表單、打字作答、14 張、無提示、三階段都做；描述、短期、長期四題全不顯著，平均插畫版較高。
- Study 2：Zoom 同步、照原程序、有提示；價值訊息在描述（M=3.40, p=.005）、短期（M=3.2, p=.032）、長期（M=3.6, p=.026）顯著；其他三題長期平均較高但不顯著；提示次數與看圖時間無差異。
- Study 3：非同步表單、5 組圖、每人兩版都看、題目改寫、只做立即回憶（質性）；主題描述插畫版顯著較差（M=7.05, p<.001）；質性看到插畫版記得多。
- Study 4：Zoom 同步、8 張、無提示、只做長期；Q4 改寫；描述價值訊息顯著（M=3.15, p=.002）；長期主題 p<.001、趨勢 p=.003、價值訊息 p=.001 顯著，類別 p=.007 未過 α=.006；比較分析說 Q1–3 效果量小。
- 98% 信賴區間比較：短期與長期價值訊息，Study 1、2 雖不顯著但效果量大；"Upon averaging the mean response scores of all 5 studies, we conclude that embellishments in charts aid in recall for all four questions"；"the subject of the chart is better understood in plain"。
- 作者判斷同步研究品質較高；非同步：打字費力、疲勞、無法發問、Q4 被誤解成重寫主題。Study 2 的提示可能帶確認偏誤。
- 限制：素圖是灰階、極簡（"very extreme"）；受試者都是西方大學生；Q4 計分主觀。
- 統計：各研究 α 不同（Bonferroni），比較困難。

## Skau, Harrison & Kosara 2015 EuroVis ✅（seg-B 已讀，本篇只引一句結論）
https://kosara.net/papers/2015/Skau-EuroVis-2015.pdf："For nearly all tested chart embellishments, even small changes like rounding the top of a bar, led to higher error rate. However, there was one notable exception, the T-shaped capped bar chart." MTurk。

## 搜尋紀錄
- Groundlane paper_search "More Useful Junk…"（OpenAlex）→ 只有 OSF preprint；另找到 Liang, Marriott, Purchase 2026〈Replication Studies: Not Just a Copy〉（REPVIS2，86 個重做研究），與本篇無直接關係，不放。
- Groundlane web_search ×4（Kaiser Fung、CHI 2010 best paper、More Useful Junk published）。
- 未用：Gelman 部落格（seg-B 紀錄 Cloudflare 擋）。

## Syeda & Raynor 2022〈Evaluating the Effects of Visual Embellishments and Context…〉OSF ✅ 全文（不放正文）
https://osf.io/j56xd （curl 下載 PDF，pdftotext）
- 8 名 Northeastern 研究生，study 1（無文章）與 study 2（圖嵌回原文章摘錄）各 4 人；8 張 Holmes 圖；7 天後回憶；無追問（只念標題）；Bonferroni α=0.002。
- 描述四題、回憶四題都不顯著（價值訊息描述 p=0.86）；文章脈絡無顯著效果，平均有脈絡較高。
- 訪談："I remembered all of these just because of the pictures"。
- 不放正文：8 人前導研究，是 2023 四次重做的前身；放進去要另外解釋「嵌回文章」設計，屬旁支。
