# 查證紀錄：解說影片好看就學得到嗎（order 83）

日期：2026-12-12。原始檔快照在 scratchpad（ev83/），下列為逐條原文句與出處。

## 取得方式與工具降級
- Muller 2008 博論：Groundlane web_search 找到；sydney.edu.au 直連回 HTML（已下架），改 curl are.na 鏡像與 Wayback（20210828155640）兩份，cmp 相同；pdftotext 全文 10,268 行，讀第 8–11 章與摘要、2.2.7 摘要節。
- Jones 2007：Groundlane web_fetch academia 94833640 只有摘要（challenge_response）；改 firecrawl_scrape academia 181283504 取得全文文字層。
- Turkay & Moulton 2016：VPAL 頁 403；LINC 2016 論文集 PDF（redi.anii.org.uy）curl 下載，pdftotext，頁 283–289 全文。
- Türkay 2016（C&E，物理，N=621）：OpenAlex 回報 closed、QUT ePrints 無 PDF → 只讀摘要，正文不使用，改用同作者用 RSA 影片的 LINC 全文。
- Schneider 2023：Groundlane web_fetch PMC（question 模式），讀方法、兩實驗結果、限制。
- Brosnan & Hasso 2025：Groundlane web_fetch Springer 全文（question 模式）。
- Guo 2014、Lagerstrom 2015、Clark 1983：curl 下載 PDF，pdftotext 全文。
- Veritasium 2011 影片：Rosetta 字幕全文（由 YouTube 字幕生成）＋ Groundlane web_search 的 YouTube 頁字幕片段。
- Khan TED 2011：Groundlane web_fetch 只拿到描述 → jina read_url 取全文逐字稿。
- Eames Office 作品頁、Ken Robinson 頁：Groundlane web_fetch／web_search。
- Marx & König 2025 PMC：Groundlane web_fetch 403；正文未使用（非本篇必要）。

## Powers of Ten
- Eames Office 作品頁：「Produced ten years after the Rough Sketch」；起點改芝加哥湖邊「to allow the journey to approach the disk of the galaxy at approximate right angles」；「selected for preservation in the United States National Film Registry」；「9 minutes」。
- YouTube 官方描述：「Every ten seconds we view the starting point from ten times farther out」；結束於「a proton of a carbon atom」。
- Jones et al. 2007：「its effectiveness is largely unknown」（摘要）；22 girls, 7th–9th grade, 11–14 歲, two-day summer program about cell biology；所有人都看片（無對照）；「t(22)= 3.79, p = 0.001. Students' mean pretest score for accurate card positioning was 60.09 and posttest the mean was 62.59」；「The mean increase in the percentage of cards with correct labels was 20%. The largest mean increase (54%)… proton」；ISS「32% to 27%」；6 位老師「all of these educators found the film to be a highly effective instructional tool」；「One key question remains unanswered, 'What makes this film a useful learning tool?'」；「additional instruction would be needed」；Limitations：「All of the participants were females」「interpreted with care until these exploratory results can be verified」。卡片 12 張（Appendix B）。
  - 註：t(22) 自由度與 n=22 不符（應為 21），原文如此，正文未引 t 值。

## RSA Animate
- RSA YouTube 描述（BYU 轉載頁）：「adapted from a talk given at the RSA by Sir Ken Robinson」「Animation by Cognitive Media. Andrew Park」。Ken Robinson 網站 2010-10-20：「The full talk was about an hour」。
- 系列起始年未找到一手，正文不寫「2010 年起」。

## Turkay & Moulton 2016（LINC，頁 283–289）
- 「Instructional videos were selected from the … (RSA) Animate series… Dan Ariely… Roman Krznaric… Steven Pinker」；五種格式；N=568 → 分析 532；每段約 10 分鐘、不可暫停；10 題選擇題。
- 享受度 Table 1：Animation 4.07、Slides 3.67、Audio 3.83、Lecture 3.57、Text 3.46。
- Table 2 選擇題：Whiteboard .62、Slides .54、Audio .57、Lecture .55、Text .60。planned contrast 白板 vs 其他 t(527)=2.2, p=.03。
- 時間：「text group spent significantly less time (M=7.13 minutes) compared to other groups (M=10.49 minutes)」→ 約少三分之一。
- 新奇：「Another explanation is novelty; the whiteboard animation group may have paid attention to lessons because this format is still fairly new. Further research is needed to distinguish… and a short-lived novelty effect.」

## Schneider et al. 2023（Heliyon）
- N=133，德國 Greiz 一所中學，11–13 年級；2×2（progressive drawing vs static；narrative vs not）；兩個主題（Pygmalion；Erikson）。
- Exp1 retention：presentation mode ηp²=.17；static 時 informative（無敘事）較好 η²=.21；transfer：progressive ηp²=.10、narrative ηp²=.12。Exp2 一致。
- 限制：兩主題差異、上色、Exp2 有人手。

## Brosnan & Hasso 2025
- n=521 MTurk，五組含 no-treatment control；379 完成一週追蹤。retention 白板 3.8、slideshow 3.3、text 3.4、audio 3.4、control 1.0（五選一約 20%）。
- 一週衰退：白板 1.4、其他 1.3、control 0；「once information is encoded into memory, the initial encoding mechanism appears irrelevant」。
- 「our study noted a drop in means (but not statistically significant) for both enjoyment and engagement in the third whiteboard lesson」。

## Khan
- TED 2011 逐字稿：「about five years ago, I was an analyst at a hedge fund… in Boston… tutoring my cousins in New Orleans, remotely… putting the first YouTube videos up」「They told me that they preferred me on YouTube than in person」「We now have on the order of 2,200 videos」「we're a not-for-profit」。
- 「2006 年左右」由「about five years ago」（2011 年 3 月）推得，正文寫「左右」。

## Guo, Kim, Rubin 2014
- 「6.9 million video watching sessions across four courses on the edX」；127,839 students（Table 2）；Fall 2012。
- 「students engaged for 1.5x to 2x as long with Khan-style tutorials… 40% … versus 31%」。
- 「median engagement time is at most 6 minutes, regardless of total video length」。
- LIMITATIONS：「a retrospective study, not a controlled experiment」；「a student could be playing a video in the background while browsing Facebook」；「it is important not to draw any conclusions about student learning solely from our findings about video engagement」；engagement「necessary (but not sufficient) prerequisite for learning」。
- Khan-style 定義：「full-screen video of an instructor drawing freehand on a digital tablet」。

## Lagerstrom, Johanes, Ponsukcharoen 2015
- 兩門 Stanford 課 CS100／CS200（SCPD），影片多為 50 或 75 分鐘；13,107＋17,034 sessions；median 12.1 與 13.0 分鐘；多數學生看 90–100%。
- 「We call this "the myth of the six-minute rule" not because it is false」。

## Muller 2008 博論
- 第 8 章（2005 量子穿隧）：Dialogue 13 min vs Exposition 7 min；n=38/35；post 9.1 vs 6.8（滿分 14）；t(71)=3.01, d=.71；兩個月 retest 6.7 vs 4.6（n=25/25）Mann-Whitney p=.04。
- 第 9 章（2006 牛頓）：678 人 → 過濾後 Table 9.2 合計 92+86+95+91=364；長度 7:02／11:22／9:33／11:22（Table 9.1）；Extended Exposition「Interesting information beyond the assessed learning outcomes was added… to make it equal in length with the Dialogue」；mean gain 4.77／4.41／2.41／1.77；d=.83（Dialogue）、.79（Refutation）；「gains [in confidence] did not differ significantly among the different treatment groups」。
- 2.2.7 摘要：「confidence scores improved by a similar amount regardless of which multimedia treatment was watched」。
- 第 10 章（2007）：mental effort d=.43、post-test d=.45（Dialogue vs Exposition）；訪談「students used the words 'simple' and 'clear' seven times each and 'concise' four times; all instances occurred in the no-misconception interviews… the word 'confused' was used five times, all by misconception viewers」；W1 引文（W 組為無錯誤想法的訪談組）。
- 第 11 章：「their gains in confidence resulted simply from the experience of seeing some instruction」；11.4 限制：naturalistic settings、modest number of participants、multiple-choice、可能低估效果。
- 影片數字 6.0→6.3、11/26：pdftotext 全文 grep「6.0」「6.3」「out of 26」無對應（只有章節編號）；正文據此寫「論文的表格裡找不到這組數字」。

## Veritasium 2011 影片
- 發佈 2011-03-17；8:04；五件事引文（06:57）；「On the pretest the average score was 6.0 out of 26 and after the video the average was 6.3」（03:37）；「nearly doubled to 11 out of 26」（05:56）。
- Veritasium 開台年：Wikipedia 同頁「Years active 2010–present」與「In 2011, Muller created」互相矛盾 → 正文不寫年份。

## Clark 1983
- 摘要：「no learning benefits to be gained from employing any specific medium」；「uncontrolled effects of instructional method and novelty」。
- 「media are mere vehicles that deliver instruction but do not influence student achievement any more than the truck that delivers our groceries causes changes in our nutrition」。
- 「In studies lasting 4 weeks or less, computer effects were .56… 5 to 8 weeks… .3… after 8 weeks… .2」（Kulik, Bangert, & Williams 1983，中學 CAI）；C. Kulik, Kulik, & Cohen 1980 大學「did not find any evidence for this novelty effect… Computers are less novel experiences for college subjects」。
