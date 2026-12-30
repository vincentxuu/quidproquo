# evidence：infographic-data-sketches（Bremer & Wu《Data Sketches》）

日期：2026-12-14。取得方式全部成功，無工具降級（curl 直接抓官網與 PDF；Groundlane web_search／web_fetch 查書目、Dear Data、Polygraph）。原始下載與轉文字檔放 scratchpad（不進 repo）。

## 正文來源

1. datasketch.es 首頁：24 個專案清單、12 主題、About（「chose twelve different topics and each created a data visualization for a total of 24 projects」）。
2. 24 篇作者長文（/project/<slug>），全部 curl 下載轉文字（約 6.1 萬字）。每篇開頭固定句：「The write-up below isn't exactly the same as the one found in the Data Sketches book. For the book we've tightened up our wording, added more explanations, extra images, separated out lessons and more.」
   - 逐篇讀法：Royal Constellations、Four Years of Vacations、Hamilton、655 Frustrations 全文讀；其餘 20 篇以腳本抽出每篇開頭段落＋含 learn/lesson/hours/weeks/sketch/paper/gave up/wish 等關鍵詞的段落（約 1.9 萬字）通讀，引用處回原文核對上下文。
3. 官方試閱本 PDF（datasketch.es/book 連結，27 頁）：目錄、Cairo 序〈Orthodoxy & Eccentricity〉、前言〈Our journeys into data visualization〉〈Data Sketches, or "Shirley & Nadieh's Awesome Collaboration Marathon"〉、How to read、LotR／Film Flowers／DBZ 部分章節。
4. 書目：Routledge 書頁（2021、428 頁、132 color illustrations、A K Peters/CRC）；Taylor & Francis（eBook 2021-02-08）；圖書館目錄（A K Peters visualization series、foreword by Alberto Cairo；目錄含 Outro、Lessons、Interview with Tamara Munzner）。

## 逐條核對（正文主張 → 原文）

- 兩人背景：試閱本前言。Bremer 2011 天文系畢業、Deloitte 資料科學家、2015-12 Adyen；Wu 2012 畢業、Splunk 前端、D3.js。Wu 在舊金山、Bremer 在阿姆斯特丹（「Shirley in San Francisco and Nadieh in Amsterdam」）。
- 2016-04 OpenVis Conf Boston 認識；6 月 Wu 提議合作；規則原文「12 months, 12 topics, 12 projects each. We would gather our own data, create our own design, and code our visualizations from scratch, while also documenting the whole process.」
- 2016-09-21 上線（前四件）；讀者喜歡幕後（「people really liked getting a behind-the-scenes look at our process」）。
- 「just as much about the 24 individual data visualizations we created as it is a celebration of the technical and personal growth」逐字。
- 「our original one-year project has since turned into three years」逐字（出現在談寫書的段落）；出書理由「everything on the Internet eventually bit-rots … archival purposes」。
- 書版差異：「We've tightened up our tangents, filled in gaps in explanation, and packed the book full of lessons」；How to read：「Each write-up has an introduction, data, sketch, code, and reflections (textual) section」。
- Cairo 序：1970 年代以來的共識（bare clarity over playfulness, simplicity over adornments, objectivity over individual expression）；「wondrous eccentrics」；「might be one of the first exponents of an emerging visualization orthodoxy in which uniqueness is paramount and templates and conventions are seen with skepticism」；「prioritizing clarity and sticking to standard graphic forms, conventions, and practices is still good advice」。
- 12 主題順序：各篇 header（Movies 2016-07、Olympics 08、Travel 09、Presidents & Royals 10、Books 11、Music 12、Nostalgia 2017-01、Nature 02、Culture、Community、Myths & Legends、Fearless）。
- Royal Constellations（2016-10）：Wu 選 Obama、Bremer 非美國人改王室；1992 年族譜檔、gedcom；手動補 ±150 人、至少 5 小時；R 轉 nodes/links；沒在紙上畫、「sketched with code」；1000×1000 撐爆、hairball；約 40% 無出生年、推估腳本；「so depressed … didn't even take screenshots」「thinking of just giving up」；12 位現任君主放大、垂直排開；星座→深色、黃、glow；依距離調透明度；轉 90 度直向捲動；刪 1000 年以前；6 步內 hover、最短路徑點選；先寫簡單 while loop 再用 key-value map；藍白紅星溫配色、「I build these projects as experiments for myself foremost」；half the allotted time、三週假期；「if I had had 2 more weeks」：canvas、搜尋、壓扁。
- Four Years of Vacations（2016-09）：約 800 張、每張 5 主色（~4000 色）；冰淇淋圖示與燈串兩個草圖；「This is essentially what happens when I sketch before actually exploring the data … Important lesson learned: always explore the data first.」；改放射狀（Off the Staff 啟發）；程式一天、另外三天做 metadata／encoding／互動。
- Obama 篇：「I learned my lesson from the last month, and made sure to explore the basic shape of the data」。HPFF 篇：「since the disastrous lesson of September, and wrote down all the data I had gathered … jotted down my questions」。
- Hamilton：素描本標重複樂句再手動建資料（三天）；篩選器數週；寫稿三輪草稿；Polygraph 委託「published on their site」；書版段落：Matt Daniels from The Pudding、budgeted one month → three months；成品網址 pudding.cool/2017/03/hamilton。d3.unconf 給幾人看開場動畫。Polygraph＝2015 成立的工作室、The Pudding＝2017 成立（Matt Daniels 個人頁、Storybench 2018）→ 正文寫「Polygraph 的委託稿，後來刊在 The Pudding」，不寫成更名。
- DBZ：「It's really about getting the abstract shapes on paper. Any form of design was later done while I was already programming with the actual data.」；約 75 小時、下一件至少砍半；「first month where I truly tracked my hours」（2017-01）。Breathing Earth：「timing myself since January」、57 小時。
- Olympic Feathers：5146 位得獎者；「once you have it working for one object, that it works for all of them. More than 5000 medals … 'I wish that wasn't in the data...' issues. Something you could never achieve in a sketch or static mock」；同事 Jeroen de Lange 指羽毛尖端不行、註解掉程式。
- Marble Butterflies：20 小時目標；計時器 19:45；預估 21:30。
- 655 Frustrations：RJ 建議有挫折的往下 drip、沒挫折的往上；教訓之一 Vega-Lite 快速探索。
- dive fractals：「the important thing isn't perfection (or near-perfection), but to produce something. We'll have good months, and bad months」。
- Cardcaptor Sakura：86 小時；±5（CMYK 網點）＋±15（漩渦線）＋±6（版型）＋±2（Chrome 橫向捲動 bug）＝約 28 小時 ≈ 三分之一；「that's how (dataviz) design sometimes works, hours of work on something that never makes it to the end」。
- Figures in the Sky（2018-05～07）：「Doing the first 10 projects in ±10.5 months, and then needing a full year for the final 2」；先完成 Fearless 才完成本篇＝她最後完成的一件；約 110 小時；「creating things for a small group of people that are as enthusiastic about a niche topic as myself」。
- One Amongst Many（2019-11）：Taylor Swift 兩年、「couldn't figure out what I wanted to tell with the story」；NYU ITP Artist-in-Residency、兩位夥伴 Christina Dacanay、Tina Rungsawang。
- Beautiful in English：Cairo 來信、Google News Lab；Explore Adventure：「Alberto - who was responsible for our art direction」、勸她不用 bubble chart/pie chart hybrid「could potentially confuse readers」、感謝 Simon 與 Alberto。
- Send Me Love：SFMOMA、民眾傳給美術館的簡訊、「it's still sort of cheating」。
- 選題卡關：Legends「took me forever to figure out a dataset and angle」；Figures in the Sky 一整年找題；One Amongst Many 卡在故事。→ 正文「最常卡在選題」是作者歸納，依據這三篇與 Send Me Love（對 Planet Earth 主題不夠興奮）。
- 讀者測試：24 篇長文未見正式讀者測試；正文寫「長文裡沒有記錄任何讀者測試」，範圍限於長文。

## Dear Data

- dear-data.com/theproject：year-long、52 weeks、明信片、英國 postbox（Posavec）／美國 mailbox（Lupi）、背面圖例（keys）。MoMA audio 頁：Lupi 住紐約、Posavec 住倫敦、2014 年 9 月決定合作 → 正文「2014 到 2015 年間」。

## 後續研究

- Bigelow, Drucker, Fisher, Meyer (2014) AVI：PDF 全文（sci.utah.edu）。15 位設計師（觀察＋訪談）；觀察研究兩份資料（time travel、HBO）＋黑客松；P1 觀察中的設計師都先畫草圖、依想像中的資料行為畫點；P2 推論常錯（T3 誤解一筆 → complete redesign）；刻意放兩個 outlier，學生 T1、T2 沒探索資料、沒發現；P8 非資料元素一直改、資料編碼直到假設被推翻才變；I5 引文「most of your time spent creating a visualization is with data」逐字；結論面向工具設計。
- Walny, Huron, Carpendale (2015) CGF/EuroVis：PDF 全文。三場、22 人、色鉛筆手繪同一份小資料、35 張草圖；圖像式表現或連到資料外概念者觀察較深；Limitations 段明寫 non-generalizable、分不出因果方向。
- Dow et al. (2010) TOCHI：本文只引一句結論，實驗細節以站內已上線〈先發散，再收斂〉為準（該篇已讀全文：平行組點擊約 1.7 倍、專家評分較高）。

## Codex 冷讀後新增內容的來源（2026-12-14）

- Obama 篇：「made sure to explore the basic shape of the data, as well as all the different types of data I had on hand」；「there were 44 appearances … I only had screenshots for 29 videos」，並寫要在作品裡交代這個落差。
- Four Years：「grouped the colors by the trip, and then used the time the photo was taken as the angle of the colors around the center」（時鐘比喻是寫稿者的白話說明）。
- Figures in the Sky：Cinderella、Disney 都沒做成；OpenVis Conf 2018 Paris；回阿姆斯特丹火車「give myself the full 3 hours to keep looking for data」；Stellarium skycultures「±25 different cultures」。
- Legends：不知道怎麼定義 "top"（page views? page length?）；改用 51 位女性諾貝爾獎得主名單；試算表整理是向 Nadieh 學的；資料「only took a few hours」；Christmas Experiments「an annual WebGL advent calendar」「the deadline would give me the motivation」。
- Send Me Love：「stuck for weeks on how to best layout each text (and worked on other projects in the meanwhile), until cherry blossom season hit in Tokyo」；新宿御苑散步時想到「they grow on tree branches. And tree branches are just fractals」。
- Walny 2015：資料為 1974 年社會心理學研究的行為×場合恰當度平均分（0–9），例：dating、restroom；圖像式＝stick figures 的 storytelling；一位參與者把行為分成 more／less physically active 比較；E 類＝加入資料外的資訊（分類）。
