# evidence：2026-12-10-infographic-spiegelhalter-uncertainty（order 45）

查核日期：2026-12-15。範圍：books-public-text.md 第 34、35 行列的兩份 Penguin 官方樣章；未用 archive.org 借閱本或盜版。

## 讀過的正文（全文讀完，pdftotext 轉文字）

| 來源 | 實際範圍 | 取得方式 |
|---|---|---|
| The Art of Uncertainty 樣章 https://cdn.penguin.co.uk/dam-assets/books/9780241658635/9780241658635-sample.pdf | 51 頁 PDF（2026 平裝版版權頁：First published 2024, paperback 2026）。書評摘錄、目錄、圖表目錄、Introduction（p.1–15）、Chapter 1 全章（p.17–30）、Chapter 2 開頭到 Table 2.2（p.31–36） | curl 下載，pdftotext |
| The Art of Statistics 樣章 https://cdn.penguin.co.uk/dam-assets/books/9780241258767/9780241258767-sample.pdf | 45 頁 PDF（First published 2019, paperback 2020）。封面作者簡介、目錄、Introduction（p.1–18）、Chapter 1 到 p.28「Comparing a Pair of Proportions」第一句中斷 | 同上 |

沒讀到：AoU 第 3–16 章（含第 14 章 Communicating Uncertainty and Risk）、AoS 第 1 章後半起。正文對這部分只寫「沒有公開」，沒有寫書裡怎麼說。

## 逐條核對（正文主張 → 原文位置）

AoU
- 主張句「uncertainty is a relationship between someone (perhaps 'you') and the outside world…」→ Intro p.5 逐字。
- 書來自判斷與解釋把握的工作 → Intro p.5「This book has arisen from my own experiences in trying to judge, and then explain to others, how much confidence…」
- 硬幣例子、your probability、aleatory/epistemic → Ch1 p.17–18。
- 部件：subject / object / context / source / expression / emotional response（affect）→ Ch1 p.19–21（六項）；硬幣套用 p.21；披頭四例 → Intro p.6。
- 「This vital idea will run through the whole book」→ Ch1 p.19。
- 豬玀灣：Joint Chiefs ~30%、Brigadier General David Gray「a fair chance」= not too good；Kennedy「apparently」讀成 reasonable；over a hundred killed, most captured；Taylor inquiry 對 Wyden「about one in ten」→ Ch2 p.31–32。正文已刪 1,500 人數。
- statin：120 位病人平均 34%，實際約 4%；EMA/MHRA 1–10% = common → Ch2 p.32–33。正文刪了 120。
- likely：5,000 人 25 國、中位數 60%、一成在 25–90% 外 → Ch2 p.34（書未在樣章給來源細節，正文寫「書中說」）。IPCC likely 66–100% → Table 2.1；NATO 60–90、Canada 70–80、US ICD203 55–80、UK DI 55–75 → Table 2.2。
- 誤差範圍通常太小（條件於模型假設）→ AoU Intro p.9。
- 「常有人用失去信任當理由不說不確定性，後面會看到相反證據」→ AoU Intro p.11–12「A frequent excuse… but we shall see evidence that suggests the opposite may be the case.」

AoS
- 作者簡介（Winton Centre 主持、RSS 會長 2017–18）→ 樣章封面文字。名譽教授 → 博客來中譯本頁。
- Nate Silver 引言 → Intro 開頭。
- 「the basic presentation of statistics is important」→ Ch1 p.22。
- Ch1 與 Ch2 都談 displaying data → Ch1 p.22「both in this chapter and the next」（正文改寫為「第 1 章是開始專講呈現的地方」）。
- 兒童心臟手術 2012–15：13 院、12,933 人、263 死、平均存活 98% → Ch1 p.22–23 Table 1.1。正文改寫為「近 1.3 萬」。
- 美國報死亡、英國報存活；5% mortality vs 95% survival → p.24。
- 倫敦地鐵 2011「99% of young Londoners…」、約 100 萬 15–25 歲、1 萬人；兩種框架都給 → p.24。
- 排序、Birmingham、腳註「no good evidence for any systematic differences」→ p.25。
- 起始軸：0% 看不出、95% 誇大；Cairo「logical and meaningful baseline」；86%「rather arbitrary」，對應 Bristol 二十年前；軸不從零時用點 → p.25–26 與 Fig 1.1 圖說。
- Bristol：HES 62/505（14%）vs CSR 71/563（13%）；期望 32、「30 excess deaths」；腳註後悔、約一半醫院單靠機率會多於期望 → p.20–21。
- 樹木 3.04 兆、誤差 0.1 兆、「rather too accurate」→ Intro p.8 腳註。

## 作者其他公開文字與後續研究（全文 PDF）

- van der Bles et al. 2019, RSOS 6:181870（PMC6549952，Groundlane web_fetch 讀 framework、direct/indirect、Table 1、§4.1、IPCC 案例、§6.1.3 動詞語句段）。直接／間接不確定性；IPCC 以 confidence 表示間接；文字旁補數字提高對齊（§6.1.3 引 ref 110）。
- van der Bles et al. 2020, PNAS 117:7672（U Groningen Pure 的出版社 PDF，全文）。5 實驗 n=5,780；實驗 1 失業 1,484,000、範圍 1,413,000–1,555,000、verbal 句；meta：numeric→trust in numbers d=−0.15、verbal −0.55；source numeric −0.03、verbal −0.21；「estimated」不被察覺；BBC 2019-10-15、n=1,531、3.9%（3.7–4.1%）對數字／統計人員／記者信任無差；範圍大小不改知覺；「never significantly increased」。
- Kerr et al. 2023, RSOS 10:230604（Pure 出版社 PDF，全文）。Study 1 N=10,519、12 國、2020 年 3–5 月；Study 2 N=2,309 英國；range 對數字信任小幅下降、對來源無影響；verbal 降；南韓偏離；「avoid translating quantified uncertainties into general statements」；開放問題：真值落在範圍外。作者無 Spiegelhalter，屬 Winton Centre。
- Gustafson & Rice 2020, PUS 29(6):614（作者 UCSB 個人頁 PDF，全文）。k=48；四類；technical 只有正面或無效果；consensus 從未正面；限制：小樣本、發表偏差。
- 中譯本：博客來 0010898591（經濟新潮社 2021-08-07，羅耀宗譯）、0011065294（堡壘 2026-10-21，徐立妍譯）；天瓏頁同。Groundlane web_search 結果頁內容。

## 工具紀錄
- Penguin PDF、Pure PDF、UCSB PDF：curl 直接下載成功。
- PMC 頁面 curl 被 reCAPTCHA 擋；改用 Groundlane web_fetch 讀 PMC6549952 成功。
- RSOS 出版社頁 Groundlane 回 browser-challenge；改讀 PMC 版。
- escholarship PDF 回空檔，改用作者 UCSB 頁。
- check:links：books.com.tw 與 doi.org 回 403（擋機器人），內容已用上述方式讀過。

## 沒用的候選
- Mason et al. 2024（研究筆記 U-15 ✅）引 Spiegelhalter 2017：正文未用，避免和誤差線篇重複。
- KDnuggets 提到的 JMP 授權章節：books-public-text 記 404，未用。
