# evidence：infographic-nyt-graphics（NYT Graphics 組織篇）

抓取日期 2026-12-11。工具：Groundlane web_fetch（前 3 次成功，之後兩次 300s 逾時）→ firecrawl_scrape（nytco 2019、Storybench）→ Exa（Times Insider 2026，付費牆只拿到開頭）→ jina（同頁空白）。PDF 用 curl＋pdftotext 讀全文。

## 一手來源與逐字摘錄

| # | 來源 | 讀取 | 用到的原文 |
|---|---|---|---|
| E1 | Hernandez 訪談第二部（newspaperdesign.org，2026-05-20） | 全文 ✅ | "I'm the "first filter." ... visual editors, the head of the Times Science, reporters from the Science desk, external researchers, NASA technicians, our internal standards team, and finally, the head of graphics, Archie Tse." / "update the piece and include a note at the bottom of the page describing exactly what was changed" / "planning for all the pieces took about two to three weeks ... storyboard ... assets I was building were designed to work for the short video as well" / "editing process was of about a day" / "reuse assets from the interactives ... can be completed in just two days ... custom props and graphics ... about a week" / "I believe we should be doing less text and much more video." / 工具清單 QGIS、Python、Blender、Three.js、After Effects、Illustrator、mapshaper、Photoshop |
| E2 | Hernandez 訪談第一部（2026-05-14） | 全文 ✅ | "six interactive pieces and two videos" / 2025-12 開始規劃，2026-02 第一次發射嘗試前已有計畫 / "basketball held at arm's length"（NASA 公關） / "A good story should answer only one or two questions ... above three things in the same story is too much." / 約 80 GB 地圖與參考資料 / 印刷版比網路版晚七天 |
| E3 | Archie Tse, Malofiej 2016 投影片 PDF | 全文 ✅ | 標題 "Why We Are Doing Fewer Interactives"；職稱 Deputy Graphics Director；Steppers/Tabs/Sliders "Often just a way for the reader to see more stuff." "readers weren't getting to all of the content." "Readers just want to scroll." 三條規則逐字；"Fewer small graphics embedded in articles. More stand-alone visual stories."；"Most visuals are static." "We are writing and editing a lot more text." "trigger it when user scrolls" "the bar is now VERY high"；ai2html.org。投影片沒有任何數字。 |
| E4 | Aisch, In Defense of Interactive Graphics（2017-03-31） | 全文 ✅ | 85% 來自 2015 年幾張圖 "a prominent button" 的點擊率；"the 85% of readers didn't ignore the graphic, they just didn't click the button." "All it means is that you should not hide important content behind interactions." "15% of readers aren't nobody." 讀者用 tooltip 查核導致更正數創紀錄 |
| E5 | Roth et al. 2026, Cartographic Perspectives 109（DOI 10.14714/CP109.2039） | 全文 PDF ✅ | NYT＋WaPo 含地圖新聞，沒有互動的比例 2014 72% → 2021 78%；"confirming Tse's (2016) argument for and intention to replace interactives with scrollytelling at the NYTimes" |
| E6 | Peçanha 2013, Parsons Journal for Information Mapping | 全文 PDF ✅ | 約 30 人；全員職稱 "graphics editor"；"The only part of the process that is done outside is the final copy-editing"；Misurata：四位同事檢查照片、C.J. Chivers 現場確認、"I only labeled places where I could get confirmation from at least three sources."、"It took me two days to be certain."；Zaatari：mockup "real descriptive copy ... not the dummy copy 'Lorem Ipsum.'"；Watching Syria's War 的 "What we know"／"What we don't know" |
| E7 | Storybench 2015-01-09 訪 Peçanha（Ebola） | 全文 ✅ | 約 40 人、7 人參與；"assess resources, time available, and the visual potential"；"read the drafts looking for opportunities. Points that mention statistical trends or locations"；"Some ideas materialize and some die along the way."；Duenes 決定部分、Corum 決定部分；"Once you get the assignment, the graphics editor determines what the graphic will really be."；Duenes 最後編輯、定美術方向與擺位；動畫一個長週＋手機直式一天；地圖約兩週；腳本約兩週；"Try to put yourself in the audience's shoes." |
| E8 | Nieman Lab 2016-03-07 訪 Duenes | 全文 ✅ | "Graphics was more of a service desk. It's not a service desk anymore."；"The desk itself is a little bit above 35 people."；六七位很強的記者；"stack" 故事形式；"Are we getting a little formulaic?"；Upshot 由 Cox、Quealy 帶起 |
| E9 | nytco 2019-10-28 Archie Tse Promoted to Graphics Director | 全文 ✅ | 1995 進報社；強調原創報導；2003 赴伊拉克；2000 大選紅藍郡地圖 "likely influenced"；ArchieML 與 ai2html "initiated or authored" |
| E10 | nytco 2021-08-09 Expanding the Graphics Leadership Team | 全文 ✅ | Landon、Park 升副主編；Griggs 任 director of visuals，做了 "Freebird" 互動故事模板；Wilson Andrews 是 "number two"；Landon 為十萬死者專題 "marshalled a team of 33 journalists"；每週 skill-share |
| E11 | nytco 2025-06-05 New Graphics Editor for Applied Technology | 全文 ✅（全文就這麼短） | Raj Saha 加入，"using a variety of technologies like machine learning and computer vision to report and produce visual journalism"；原為業務端 analytics research manager；物理博士。公告沒寫任何工作流程或成果。 |
| E12 | ai2html README（newsdev/ai2html） | ✅ | "open-source script for Adobe Illustrator that converts your Illustrator documents into html and css" |

## 沒用／降級
- Times Insider 2026-03-12（中東戰事地圖）：付費牆，Exa 只拿到開頭段與圖說來源 "verified satellite images and video"；jina 空白。正文不引用。
- Duenes 2008 Talk to the Newsroom（30 人）：只看搜尋摘要，不用。
- Simon Rogers 2022 podcast：沒聽音檔，不用。
- facet-orgs.md O4 標 🟡，這次重抓全文 ✅（E11）。

## 數字對照（正文每個數字的出處）
- 兩天／約一週：E1。兩到三週規劃、剪輯約一天：E1。六個互動＋兩支影片：E2。
- 約 30 人（2013）：E6；三十五人出頭（2016）：E8。
- 七人參與 Ebola：E7。三個來源才標：E6。四位同事驗照片：E6。
- 72% → 78%：E5。85%：E4。
- 2019-10、1995：E9。2021-08、Freebird：E10。2025-06：E11。
