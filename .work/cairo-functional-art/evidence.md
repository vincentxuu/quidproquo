# evidence：Cairo《The Functional Art》單章導讀

文章：`src/content/posts/design/2026-12-10-infographic-cairo-functional-art.md`（＋ `-en.md`）
查核日期：2026-12-15

## 讀到的正文（官方／作者公開）

| 來源 | 取得方式 | 內容 | 狀態 |
|---|---|---|---|
| Pearson 官方樣章 PDF（ptgmedia.pearsoncmg.com/images/9780321834737/samplepages/0321834739.pdf） | curl＋pdftotext，72 頁、約 21,000 字 | 推薦語、版權頁、作者簡介、致謝、完整目錄、Introduction（xiv–xxi）、第 1 章全文（pp. 5–23）、Profile 1 John Grimwade（pp. 212–230）、書目片段、索引 | 全讀 |
| Peachpit〈The Infographics Complexity Challenge: Presentation and Exploration〉（article.aspx?p=1945331，seqNum 1–3，2012-10-03） | curl 三頁＋HTML 轉文字 | 第 4 章：It's Not the Style / Seek Depth / Graphics Don't "Simplify" / Finding Balance / Functionality and Abstraction / Fun-tionality / The "Boom" Effect | 全讀 |
| 作者部落格 2012-09〈download three chapters〉 | curl | 原本連到 elartefuncional.com 的導論＋第 1 章、Grimwade、NYT 專訪 PDF；三個連結 2026-12-15 都回主機停權頁（HTML），內容與 Pearson 樣章的導論＋第 1 章＋Grimwade 重疊 | NYT 專訪讀不到 |
| 作者部落格 2012-10-26〈Read more pages〉 | Groundlane web_search 摘要＋頁面 | 作者說明 Peachpit 放出第 4 章大部分，並說「I don't know if that chapter makes a lot of sense without reading chapters 2 and 3 first」 | 讀 |

沒讀到（不在公開範圍）：第 2 章（Forms and Functions，含「Form Follows Function」的起源與 Functions Constrain Forms）、第 3 章（The Beauty Paradox，含視覺化輪本身、Tufte vs Holmes）、第 5–9 章、Profile 2–10。正文對第 2、3 章只引目錄與作者公開談話，不寫「書裡怎麼說」。

## 正文逐條原文

1. 作者簡介（樣章）：2000 年在 El Mundo 成立 Interactive Infographics Department；2001–2005 團隊得 Malofiej 與 SND 獎數最多；UNC-Chapel Hill 2005–2009 任教；寫書時在 University of Miami。導論：2010–2011 在 Época 工作。導論署名 Miami, June 2012。出版社 New Riders（Peachpit／Pearson）。版權頁寫 © 2013，作者部落格 2012-09 已公開樣章、Few 2012-09-27 已拿到書，正文寫 2012。
2. 寫書原因（Peachpit podcast transcript 2012-10-16）：2005 年到 UNC 教課，要從 Tufte、Holmes、Cleveland 的書各挑章節，且原書不是寫給沒有技術背景的傳播系學生。
3. 導論核心主張：「The first goal of an infographic is not to be beautiful just for the sake of eye appeal, but, above all, to be understandable first, and beautiful after that; or to be beautiful thanks to its exquisite functionality.」
4. 導論：infographics 與 visualization 在 presentation–exploration 的連續光譜上，「every infographic and every visualization has a presentation and an exploration component」。
5. 導論：Época 的 GDP–吉尼係數連線圖，四十多歲的文字記者同事 "understood the graphic with a minimum of effort"。
6. 導論：巴西新聞室把圖表叫 "arte"（"Vamos fazer uma arte!"），作者認為把圖當藝術會導致 bells and whistles over substance。第四主題：visualization 與 art 的關係類比 journalism 與 literature，「visualization, which is, above all, a functional art」。
7. 第 1 章 Ridley 例子：《The Rational Optimist》人口章只有一張全球人口增長率圖，「simple and clear, but also insufficient to support the claims」。作者下載 UN 生育率資料（150 多國、1950 起），西班牙 vs 瑞典折線，全部國家疊在一起成「colorful spaghetti dish」，「what you show can be as important as what you hide」，其他國家改淺灰當背景；兩張散佈圖（所得、女學生比例 vs 生育率）；「In just three or four hours of work」；「if you don't present your data to readers so they can see it, read it, explore it, and analyze it, why would they trust you?」
8. 第 1 章末：visualization as technology（W. Brian Arthur 三義）；「individual information graphics are also technologies, means to fulfill purposes, devices whose aim is to help an audience complete certain tasks」；「not just art, but functional art, something that achieves beauty not through the subjective, freely wandering self-expression of the painter or sculptor, but through the careful and restrained tinkering of the engineer.」
9. 目錄（樣章）：第 2 章小節 The Origins of "Form Follows Function"、More about Functions in Nature、Functions Constrain Forms、The Bubble Plague；第 3 章 The Visualization Wheel 下六軸：Abstraction-Figuration、Functionality-Decoration、Density-Lightness、Multidimensionality-Unidimensionality、Originality-Familiarity、Novelty-Redundancy；另有 Identifying your audience、Engineers vs. Designers: Edward Tufte and Nigel Holmes、Is All "Chartjunk" Junk?、Otto Neurath。第 5–7 章為 Cognition。Part IV 十篇人物專訪（Grimwade、NatGeo、NYT、WaPo、Schwochow、McGhee、Rosling、Stefaner、Aisch & Tulp、Posavec）。
10. Podcast transcript（作者公開談話）：「I don't usually say that function determines the form … but I usually say that function constrains the variety of forms that the data can adopt」；例：比各州失業率要用長條不用泡泡，因為大腦比較單一長度比比較面積準。
11. 第 4 章 p.1：Games&Toys 假公司營收圖（dense, one-dimensional, eye candy）vs《The Spirit Level》散佈圖（spartan, very abstract, encode a lot of data, "the other side of the visualization wheel spectrum"）；「Figure 4.1 is not a so-so graphic because of its style. The reason … it wastes too much real estate … on things that don't help readers understand the figures.」設計 4.1 時假設讀者不在乎沒包裝的資訊，設計 4.2 時假設讀者本來就關心不平等。
12. 第 4 章 p.2：Seek Depth：「always take advantage of the space you have available to seek depth within reasonable limits. After that, and only after that, worry about how to make the presentation prettier.」；四句編輯台常聽到的話（讀者只要片段……讀者不讀複雜圖）；「graphics should not simplify messages. They should clarify them」；圖 4.5 可縮成三分之一或四分之一；引 Few「Beauty is not the goal of visualization」。
13. 第 4 章 p.3：「generic personal rules of thumb … based on intuition and experience, so don't expect them to have any scientific validity」；「move the position of your graphic at least 10 percent toward the multidimensionality and density end」；三層（摘要入口→內層→邏輯順序）；Época 巴西 513 名議員電話費互動圖，標題「298 Years of Speaking」；GOOD 雜誌〈Driving Is Why You Are Fat〉全是 presentation；「Never, ever dumb down your data」；「The less common the graphic form I choose …, the more redundancy I should include」；Época 選舉雷達圖（「horoscope chart」）；Luiz Iria boom effect，Superinteressante 風格不該搬到 The Economist；引 Norman《Emotional Design》；「Beauty and functionality are intertwined, or should be … a lubricant for the mind's gears and a boost for memory.」
14. Profile 1 Grimwade：「many visualization designers try to transform the user into an editor … Not all readers are data analysts!」；Rosling 先講再讓人探索；NYT 的「annotation layer」；先用鉛筆草圖定結構，「don't just draw a box in Adobe Illustrator and start working inside it」。

## 作者後來的公開文字（不是《The Functional Art》本身）

- 部落格 2014-09〈A Truthful Art〉：書名從 The Insightful Art 改為 The Truthful Art；五特質 truthful、functional、beautiful、insightful、enlightening；第三本另寫其他特質。✅ curl 全讀。
- Visualoop 訪談（Infogram 2016-05-26 轉載，原刊 2016-02-25）：「striving to be truthful is paramount. It comes before anything else.」；寫完 The Functional Art 後開始想 thinking methods 的重要，「many mistakes we see in the media every day —and that, by the way, I've made myself」。✅ Exa fetch 全讀。
- 部落格 2022-11-28〈Idealism and pragmatism in visualization〉（The Art of Insight 早期草稿）：「What makes a graphic good isn't whether it tries to approximate an ideal of truth, beauty, goodness, or excellence; rather, it's whether actual people can make sense of it」；Murray Dick 的 functionalist-idealist vs pragmatist；「I've employed a functionalist-idealist discourse myself」；「not as a series of allegedly universal principles, but in terms of ad hoc reasoning」；「being boring —or clear, or efficient— isn't a property of things, but of the relationship between those things and the people」。✅ Exa fetch 全讀。
- Truthful Art 官方樣章（Pearson 46 頁）：只有目錄、前言、第 4 章部分；第 2 章五特質正文不在內。目錄確認五特質為第 2 章小節。正文不引第 2 章內文。

## 書評與第三方

- Kosara, eagereyes 2012-10-09：「function constrains form rather than form following function … if you take anything at all away from this book … this should be it」；第 2 章拉馬克演化的段落可刪三分之二；約三分之一篇幅是專訪；例子多是印刷圖。✅ Groundlane 全讀。
- Few, Perceptual Edge 2012-09-27：封底推薦語「If graphic designer Nigel Holmes and data visualizer Edward Tufte had a child, his name would be Alberto Cairo」。✅ Exa（Groundlane 被驗證頁擋，降級 toolDegradation）。
- 簡中版《不只是美：信息图表设计原理与经典案例》，罗辉、李丽华译，人民邮电 2014-12（豆瓣）。✅ Exa fetch。繁中版：facet-books.md 書目查核只列 Cairo《The Truthful Art》《How Charts Lie》有繁中；本次 Groundlane 搜尋「The Functional Art 中文版」也只得到簡中與韓文版。
- 站內已上線篇（後續研究一句結論＋連結，不重複實驗細節）：Cleveland & McGill、Bateman、Borkin、捲動點擊（Aisch 更正）、Isotype（Burns 等 2021，Cairo 是共同作者）。

## 工具紀錄（toolDegradation）

- Pearson／Peachpit／Cairo 部落格：curl 直接取得。
- Groundlane web_search／web_fetch：搜尋與 Kosara 書評成功；perceptualedge.com 回驗證頁 → 改 Exa web_fetch_exa 成功。
- elartefuncional.com 三個 PDF：主機停權，回 HTML；內容已由 Pearson 樣章涵蓋（NYT 專訪除外，正文未使用）。
