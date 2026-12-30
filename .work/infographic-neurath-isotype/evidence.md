# evidence：Neurath 與 Isotype（2026-12-10-infographic-neurath-isotype）

查核日期：2026-12-14。全文快照放在 session scratchpad（不入 repo）：`/private/tmp/claude-501/s/118061649498/scratchpad/neurath/dl/`。

## 取得方式

| 來源 | 工具 | 讀取範圍 |
|---|---|---|
| Neurath 1936《International Picture Language》（Kegan Paul，Psyche Miniatures 83；Duke University Libraries 掃描，archive.org `internationalpic00neur`） | curl 下載 `_djvu.txt`（115,888 bytes）與 PDF | 全書正文逐頁讀完（Note、Question of an International Language、Helping Language、Education by the Eye、Chief Points、Signs、Putting Signs Together、Grouping Pictures、Special Rules for Number Fact Pictures、Language of Geometry、From Designs in Stone、Some Views、Writings） |
| Neurath 1930《Gesellschaft und Wirtschaft》（Wienbibliothek 數位化） | curl 下載單章 PDF＋pdftotext | 只讀文字頁「Zur Einführung」（2296050）與「Zur Darstellungsart」（2296051）；100 張圖版未逐張看 |
| Haroz, Kosara & Franconeri 2015 CHI | curl＋pdftotext | 全文 |
| Burke 2009〈Isotype: representing social facts pictorially〉IDJ 17(3)（CentAUR accepted version） | curl＋pdftotext | 全文 |
| Pedersen 2012 DRS〈Visualizing Transformation〉 | Groundlane web_fetch | 摘要頁（全文未取） |
| Pedersen 2017 Visible Language〈Behind Isotype Charts〉 | Groundlane web_search 摘要 | 摘要 |
| Pedersen 2014 InfoDesign | Groundlane web_fetch | doi.org 回 CAPTCHA，未取；正文不引用 |
| Isotype Revisited〈Picturing Soviet progress〉 | Groundlane web_fetch | 全頁 |
| Лаптев 2013〈Советская информационная графика 1930-х годов〉 | curl＋pdftotext | 全文（俄文） |
| Bréard, Christ & Tang 2025〈Turning Society into Graphs〉JEACS 6 | curl 下載 OJS PDF（29 頁）＋pdftotext | 全文 |
| Wikimedia Commons 圖片兩張 | Commons API＋縮圖下載目視 | 授權與內容核對 |

## 1936 書逐條（頁碼為原書頁碼）

- 書名頁：「THE FIRST RULES OF ISOTYPE」；作者頭銜 Director of the International Foundation for Visual Education；London: Kegan Paul, 1936；用 Basic English 寫（Note p.7、p.13「this book is in Basic English」）。
- ISOTYPE＝International System Of TYpographic Picture Education（p.7、p.12）。
- p.8：「Turning the statements of science into pictures is frequently a delicate business, and it is not the work of a man of science or of a designer.」「The first step from the statements of science to the pictures has a special name : 'transformation.'」
- p.9：維也納市政府 1925 年成立 Gesellschafts- und Wirtschaftsmuseum in Wien（存在到 1934）；製圖組織現在在海牙。p.10：Marie Reidemeister「putting material together and making the 'transformations'」；Gerd Arntz 與 Erwin Bernath 設計圖示與製圖。
- p.14–15：「To make a picture is a more responsible work than to make a statement, because pictures make a greater effect and have a longer existence.」
- p.16：「a picture language which is not able to give the story by itself, but only with the help of the words of a normal language.」
- p.18：「WORDS MAKE DIVISION, PICTURES MAKE CONNECTION.」（Basic English 版；Burke 引的常見版本是 'Words divide, pictures unite'）
- p.20：「It is not in competition with the normal languages ; it is a help inside its narrow limits.」
- p.27：「At the first look you see the most important points, at the second, the less important points, at the third, the details, at the fourth, nothing more — if you see more, the teaching-picture is bad.」
- p.29：picture-maker「it is not his purpose to give a full account of all the facts」；「a number of experts in science are not supporters of this system」。
- p.31–32：「men of science, the teacher (the 'transformator'), and men with a knowledge of designing, colouring, printing, pasting」。
- p.32–33：圖示要像字母一樣能排成一行；'man' 不代表某個特定的人。
- p.42–45：只用七種顏色（white, blue, green, yellow, red, brown, black）；「necessary to be able to see the sense of an ISOTYPE picture from its camera copy in black and white」。
- p.45–48：Picture 14／15「Men Living on the Earth」用 white/red/black/brown/yellow 五色表示人種。p.49：社會發展三階段 green／blue／red。→ 正文寫成「今天讀來有問題」。
- p.52：coal 放在工人胸前＝礦工；p.56–57：coffee 單獨／在船上／外框／火焰／外框線＝本地生產自用、出口、進口、銷毀、庫存。
- p.73–74：「A sign is representative of a certain amount of things ; a greater number of signs is representative of a greater amount of things.」大小不同的人形：不知道比高度、寬度還是重量；「The designer of the example was conscious of this fact : he put in the numbers in addition !」
- p.78：unit 要是整數；「Men living on the Earth」單位 1 億人、約 20 個圖示；「generally makes not more than 5 or 6 such divisions」。
- p.79：從左上讀到右下。
- p.82–85：國家固定照地圖順序排；「Very frequently, but quite against the rules of the ISOTYPE system, amount pictures put the amounts in order of size. All these pictures seem to be a statement of the same thing : a falling amount.」固定順序下每種商品有自己的「face」；棉、麻、人造絲、天然絲測驗題。
- p.91–92：「the eye is completely unable to make a comparison between planes in such a sharp way」→ 正方形、圓不用。
- p.99–103：年度資料連成折線，中間點沒有意義，改階梯。
- p.104：Burke 轉述「nobody ever accused them of distorting data」對應原文 p.103「It has never come to our knowledge that experts in mathematics or logic have come across such errors in the ISOTYPE system.」
- p.106：「Certainly the ISOTYPE signs are dependent on their time like all these old sign-languages.」
- p.112：von Bracken 用《Gesellschaft und Wirtschaft》做測試：「Two and a half times as much is kept in the memory with the help of ISOTYPE pictures as when other pictures are used.」書中沒有樣本、方法、題目。→ 正文寫「書裡只給結論，沒給做法」。

## 1930《Gesellschaft und Wirtschaft》文字頁

- Zur Einführung：「Eine größere Menge von Gegenständen wird durch eine größere Menge von Zeichen wiedergegeben. Ein Zeichen bedeutet immer eine bestimmte Menge.」「Um alles Wesentliche einprägsam zu machen, müssen viele Einzelheiten wegfallen. Vereinfachte Mengenbilder sich merken ist besser als genaue Zahlen vergessen.」自稱「im Sinne des Comenius der Anfang eines neuen „Orbis pictus"」；100 張彩色圖版。
- Zur Darstellungsart：Schätzungen（統計缺口要用估計補；蘇聯把家庭主婦算進就業人口，要調整才能比）；「Die Abrundungen können nicht automatisch gemacht werden.」總數、分項、差額不一定能同時畫對（糖的進出口例子）；小量合併；國家排序規則。例外：不同單位時用不同大小的圖示或透視灰人提示。

## Haroz 2015（全文）

- Exp1：22 名大學生、3 個值（1–5）、看 1.5 秒後回憶；疊圖示比拉長誤差小；圖示 vs 幾何形無差；軸標籤用圖示誤差較大；多餘背景圖誤差約大 45%。
- Exp2：MTurk 30 人；範圍 1–5、2–10、3–15；疊的好處在大範圍消失（交互作用 F[2,29]=4.5）。
- Exp3：20 人、1-back；圖示版誤差略小。
- Exp4：MTurk 50 人；只有多餘背景圖比較慢。
- Exp5：10 人；ISOTYPE 圖最先被點開，15 秒時占約三分之二的瀏覽。
- 限制：「the present work uses short and abstracted tasks」。結論四點逐字見 seg-B §3.3。

## Burke 2009（全文）

- Vienna Method of Pictorial Statistics；博物館 1925 開幕；Red Vienna；目的之一是說明市稅花在哪（住宅、結核病、福利）。
- 'Words divide, pictures unite'；Neurath 從沒說 Isotype 能取代文字語言（引 Neurath 1936 pp.18–22）。
- transformer：「analysed data and shaped it into draft graphic form」；主要 transformer 從頭到尾是 Marie Neurath；「a 'trustee of the public'」，在專家想放所有細節與讀者只需大致圖像之間平衡。
- Neurath 1931：「not a machine into which one throws sequences of figures in order to get quantitative pictures」。
- 'To remember simplified pictures is better than to forget accurate figures'。
- 名稱 Isotype 1935 年才出現（note 1）。Otto 1945 年過世，Marie 主持 Isotype Institute 到 1972 年退休。
- 奈及利亞西部 1950 年代：官員相信投票率上升是 Isotype 手冊的功勞（無資料）→ 正文不用。
- Neurath 晚年：「Experts can tell us of their results, but they cannot make decisions for us」（Neurath 2010 轉引）。

## Pedersen

- DRS 2012 摘要：transformation「defined as the step of extracting, arranging and simplifying data into visual form (M. Neurath, 1974)」；「The message in the chart is not preformed, but formed through the process of transformation; this means that the purpose of transformation is not the styling of charts with pictograms, but rather creating a meaningful message.」
- VL 2017 摘要：「far too often imitated and misunderstood as simply drawing 'rows of little men'」。
- 正文標明「抽取、排列、簡化」是 Pedersen 引 Marie Neurath 1974 的定義（轉引）。

## IZOSTAT

- Isotype Revisited：1931 年 Neurath 協助在莫斯科成立；主要任務「to communicate the claimed economic and social achievements of the Soviet Union to a mass audience」；1934 年合作破裂；研究所運作到 1940 年，「no longer adhered to Vienna Method principles」。Ivanitskii 的「電影膠捲」量尺；Marie Neurath 回憶他承認維也納法較好。
- Laptev 2013：1931-09-18 人民委員會決議要求各機關採用 Neurath 的圖像統計；1935 年 Neurath 與 Arntz 離開，維也納法被認定為「неудачным примером адаптации буржуазной статистики」；轉向裝飾、多話；象形圖變成斯達漢諾夫工人大幅人像旁的小配件；數字重新加回圖上；Laptev 評比較數量的視覺判讀「значительно ухудшилось」（設計史家評價，無讀者資料）。早期明信片：「негативные стороны затушевывались, акцент делался только лишь на успехах」；圖畫背景與資料打架（Laptev 評價）。
- 範圍卡寫「1935 後變成只報好消息的宣傳」：原始材料顯示「只報成就」從 1931 年任務就有，1935 年變的是連維也納法的規則也放棄。正文照原始材料寫。

## 民國統計圖（Bréard, Christ & Tang 2025，全文）

- 山西閻錫山治下，1919 年起每年出版人口統計；統計處也是圖形統計的先行者；1919–1931 的圖。
- 圖 3：1918 年第一次人口統計圖表，圓餅圖中以紅色標不識字人口（占多數）。
- 長條圖：絕對數字畫得不正確，但男多於女約三分之一看得出來。
- 結論：格式與版面一直在變，實驗性與不確定性高；「visual statistics all manifested a political primacy」；對稱排列是控制與統治的表現。
- 序言：統計是國家做、為國家做；希望出版能實現「用民政治」；「the statistics are not for the people to draw their own conclusions」。
- 文中沒有提到 Neurath；對照是本文作者的寫法。

## 圖片

- `File:Isotype-neurath.jpg`：Gastev，CC BY 2.0，Flickr 3460153558，2009-04-20 拍攝；目視：荷文／英文對照磁磚牆，人形＝100（working force）、平底船＝2、拖船＝2。來源與年代不明，正文只當「照 Isotype 規則做的圖」示例，不說是 Neurath 原作。
- `File:Basic_by_Isotype.jpg`：上傳者自拍 V&A 展出書頁，標為《Basic by Isotype》、公有領域；目視頁面為 Picture 10、11，頁碼 38、39，「Placing of the road signs」，與《International Picture Language》djvu 文字的 Picture 10–11（p.37–39 右行改左行路標提案）一致。圖說寫路標提案與圖號，標 Commons 公有領域。

## 未用／降級

- Nikolow 對口號的批評：只有摘要（研究筆記 🟡），正文不引；改用 1936 原書自己的限定句（helping language）。
- 唐麗娜講座、陳善林 1936：只有講座公告與書目，正文不引。
- Marie Neurath & Kinross《The Transformer》2009：無公開全文，正文只提書名與出版社頁。
