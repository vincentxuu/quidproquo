# 查證紀錄：Rosling《Factfulness》（order 86，2026-12-19）

範圍卡：Order 86／聚焦問題「同一份資料寫成『世界變好』，靠的是哪幾個指標？」／講「十個本能、指標選擇；書的批評」／讀完能「讀趨勢圖先問挑了哪個指標、沒挑哪個」。
本篇為二手材料導讀，沒有讀全書。公開全文盤點見 `.work/research/infographic-design/books-public-text.md` 第 53 行（官方 excerpt 約 7–8%、Macmillan 導論開頭）。

## 來源表

| 來源 | 年份 | 類型 | 讀取程度 | 網址 |
|---|---|---|---|---|
| Gapminder〈Factfulness (the book)〉 | 2018 | 作者／基金會官方書介與公開引語 | ✅ 全文 | https://www.gapminder.org/factfulness-book/ |
| Gapminder〈Factfulness〉與〈The Gap Instinct〉 | 2018 | 作者公開網頁 | ✅ 全文 | https://www.gapminder.org/factfulness/；https://www.gapminder.org/factfulness/gap/ |
| Gapminder〈Detailed Notes: Factfulness〉v3 | 2018-10-04 | 作者 Ola Rosling、Anna Rosling Rönnlund 掛名公開的逐頁註記（CC BY 4.0） | ✅ 全文（1,810 行全部抓取；逐段核對用到的註記） | https://www.gapminder.org/factfulness-book/notes/ |
| Gapminder〈Mistakes found〉 | 2018 起 | 作者勘誤頁 | ✅ 全文 | https://www.gapminder.org/factfulness-book/mistakes/ |
| Gapminder〈Gapminder Misconception Study 2017〉 | 2017–2018 | 調查方法與結果頁 | ✅ 全文 | https://www.gapminder.org/ignorance/studies/gms/ |
| Begley, TIME 訪談 Bill Gates | 2018-04-03 | 一手訪談 | ✅ 全文 | https://time.com/5224618/bill-gates-hans-rosling-factfulness/ |
| Goerwitz, *Numeracy* 12(2) 書評 | 2019 | 同儕編輯期刊書評（CC BY-NC 4.0） | ✅ 全文（Wayback 快照 PDF，3 頁） | https://digitalcommons.usf.edu/numeracy/vol12/iss2/art19/；PDF：https://web.archive.org/web/2023id_/https://digitalcommons.usf.edu/cgi/viewcontent.cgi?article=1341&context=numeracy |
| Berggren〈Good Things on the Rise: The One-Sided Worldview of Hans Rosling〉 | 2018（原刊 Kvartal 2018-09；英譯 2018-10-12） | 學術評論／批評 | ✅ 全文（PDF，約 51 KB 文字） | https://overpopulation-project.com/wp-content/uploads/2018/12/a-critical-review-of-rosling-and-factfulness-berggren-181012.pdf |
| Cardini〈Rosling's fallacy〉*The Ecological Citizen* 5(2): 117–22 | 2022 | 期刊 Reflection 評論 | ✅ 全文（期刊整期 PDF 第 675–810 行） | https://www.ecologicalcitizen.net/article.php?t=rosling-fallacy-conservation-biodiversity-anthropocentrism-hans-rosling-factfulness |
| UN DESA〈UN projects world population to peak within this century〉 | 2024-07-11 | 官方新聞稿（WPP 2024） | ✅ 全文 | https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2024_wpp-2024_press-release_final_09_07_24.pdf |
| 博客來《真確》商品頁 | 2018 | 出版書目 | ✅ 書目資料（先覺 2018-07-01、林力敏譯、352 頁、ISBN 9789861343242）；頁面雖有通路試閱，只取書目，不當書正文 | https://www.books.com.tw/products/0010790443 |

工具與檔案：Gapminder 各頁用內建 webfetch；Gapminder Detailed Notes 以 webfetch 輸出另存 `sources/gapminder-notes.md`（本檔 1,810 行，工具輸出原檔存於 opencode tool-output）；Berggren、期刊 PDF、Goerwitz Wayback PDF 用 curl + pdftotext，存 `.work/infographic-rosling-factfulness/sources/`。Gates Notes 的書評頁與官方 excerpt PDF（`gatesnotes.com/media/features/books/Factfulness_Excerpt.pdf`）被 Akamai 403 擋下；改由 TIME 一手訪談與 Gapminder 書頁引語取代，未將 Gates Notes 列為讀過來源。Goerwitz 的 USF 原站 viewcontent 被 Cloudflare 擋，改讀 Wayback 2023 快照。

## 逐條主張與出處

### 書與作者
- 書名、副標、出版：*Factfulness: Ten Reasons We're Wrong About the World—and Why Things Are Better Than You Think*，Flatiron Books，2018；352 頁，ISBN 9781250107817：Goerwitz 書評摘要與書目 ✓。
- Hans Rosling 2016-02-05 確診胰臟癌、醫師說最多再一年；他取消 67 場預定演講，把最後時間用在書；書源起於 2015-09：Goerwitz 書評第 3 頁（引書 outro pp.257–259）✓。TIME 2018-04-03 記 Rosling 2017-02 過世、Ola 是兒子、Anna 是媳婦 ✓。
- Gapminder 成立 2005、由三位作者創辦、是有政治宗教無關的獨立基金會（fact tank）：Detailed Notes「Author's Note」p.ix ✓。
- 中文版書名《真確：扭轉十大直覺偏誤，發現事情比你想的美好》，先覺 2018-07-01，林力敏譯，352 頁：博客來書目 ✓。博客來頁面出現的「台灣暢銷破十萬冊」等行銷文案未採用。
- 作者 2017-02 引語「This book is my last battle in my life-long mission to fight devastating ignorance… Previously I armed myself with huge data sets, eye-opening software, an energetic learning style and a Swedish bayonet for sword-swallowing. It wasn't enough. But I hope this book will be.」：Gapminder 書頁原文 ✓；正文用節錄（第一句＋末兩句，省略號標示），中譯照原文意。
- 書介句「It turns out that the world, for all its imperfections, is in a much better state than we might think.」：Gapminder 書頁 ✓。
- Factfulness 的定義「The stress-reducing habit of only carrying opinions for which you have strong supporting facts.」：Gapminder /factfulness/ 頁 ✓。
- 「possibilist」：Goerwitz 書評轉引書 p.69「I am not an optimist. I'm a very serious possibilist」✓；TIME 訪談 Gates 用此詞 ✓。

### 13 題與 2017 調查
- 書開頭 13 道真確問題、每題三選一：Detailed Notes「Pages 3-5: The 13 Fact Questions」逐一列答案與來源 ✓；Goerwitz 書評亦記 13 題（pp.2–5）✓。
- 2017 調查由 Ipsos MORI（12 國、10,024 人）與 Novus（挪威 1,221、芬蘭 1,000）執行，共 14 國、約 12,000 人；12 題（不含氣候第 13 題）平均答對 2.2 題，亂猜期望值 4 題；只有 10% 得分高於隨機；15% 全錯。氣候題 87% 答對，Gapminder 說沒有「substantial ignorance」而排除：Gapminder Misconception Study 2017 頁 ✓；Detailed Notes「Pages 7–8 and Appendix」✓。
- 答案資料：Q1 低所得國家 60% 女孩讀完小學（World Bank 63.2% 2015，取整 60）；Q2 76% 住中所得國家（World Bank 分類）；Q3 赤貧 1993 年 34% → 2013 年 10.7%；Q4 全球平均壽命 72.48（IHME；UN 71.9，取整 70）；Q5 2017 兒童 19.75 億、2100 預估 19.57 億（2017 UN WPP 中推估，2057 峰值 20.94 億）；Q6 人口增加 69% 成人、30% 老年、1% 兒童；Q7 天災死亡百年下降 75%；Q9 一歲幼兒 88% 打過某疫苗（WHO，取整 80）；Q11 三種瀕危動物維護/不更危急；Q12 85.3% 有某種用電（取整 80）；Q13 IPCC：Detailed Notes ✓。
- 正文寫「低所得國家六成女孩讀完小學、多數人住中所得、赤貧比例二十年幾乎減半、平均壽命約七十、多數一歲幼兒打過疫苗、八成五有某種用電」皆對應上列 ✓。
- 「作者屢次把數字往下取整（疫苗 80、壽命 70）」：Detailed Notes Q4、Q9 明寫「rounded to avoid overstating progress」✓。

### 十個本能與四級收入
- 十個本能名稱：Gapminder /factfulness/instincts/ 與 /factfulness/ 列表；Detailed Notes 各章；中文版目錄（博客來書目頁）譯名：二分化、負面型、直線型、恐懼型、失真型（size）、概括型、宿命型、單一觀點、怪罪型、急迫型 ✓。
- 「Look for the majority」與二分化本能的說明、平均比較陷阱：Gapminder〈The Gap Instinct〉頁 ✓。
- 十個本能是作者的假設：Detailed Notes「Page 13. The Ten Instincts in Cognitive Science」原文：「Psychologists struggle to capture these quirks in the mental machine in lab experiments so that they can be replicated or falsified. That's not how we developed our list of misconceptions and instincts—they only describe our hypothesis on how the common ways of wrong thinking may work.」✓。
- 四級收入與門檻（2017，PPP 2011 美元）：Level 1 0.75B（<$2/day）、Level 2 3.3B（$2–8）、Level 3 2.5B（$8–32）、Level 4 0.9B（>$32）；$2 門檻接近 World Bank $1.9 赤貧線：Detailed Notes「Page 32. Graph: Four income levels」✓。
- Times 訪談 Gates：「a revelation」、按生活方式而非地理位置分類：TIME ✓。

### 圖表選擇與作者寫法
- 氣泡圖兩軸：x 軸總生育率反轉（大家庭在左、小家庭在右）、y 軸以兒童存活率取代死亡率讓正向朝上；兩框非官方門檻：Detailed Notes「Page 25」「Page 26」✓；P25 原文「The scale is reversed, putting large families to the left and small to the right. This is to show progress as a movement from left to right, which is more intuitive... we also show survival instead of mortality so that the positive direction is upward, which intuitively is more positive.」✓ 正文引用此段（以刪節號節錄）。
- 內封 World Health Chart 2017 x 軸人均 GDP 對數尺度並分四級、泡泡面積為人口、顏色為四區：Detailed Notes「Inside front cover」✓。
- 作者寫作風格、故事多、作者自己承認需要 exciting stories 搶注意力（p252）：Goerwitz 書評✓。Goerwitz 原文「One can nitpick over its anthropocentrism. But in fact, the authors do not claim that everything is perfect.」✓；書 p237ff 記作者擔心的五大危機含世界大戰、全球疫情、氣候變遷：Goerwitz 書評✓。
- Detailed Notes v3 2018-10-04、CC BY 4.0、逐頁頁碼與來源、歡迎回饋：Detailed Notes 開頭✓。

### 批評與爭議
- Berggren 是瑞典 Linköping University 產業管理榮譽教授：Berggren PDF 標題與作者欄✓。四點批評（只呈現正向趨勢、不談物質與生態前提、人口成長輕描淡寫且忽略家庭計畫、移民缺席）：Berggren PDF 全文✓。缺席例子（漏油 vs 海洋塑膠、飢餓 vs 肥胖、二氧化硫 vs 氮氧化物/懸浮微粒、保護區 vs 生物多樣性、戰爭/天災死亡 vs 難民、民主）：PDF✓。引句「Factfulness includes many graphs of "bad things in decline" and "good things on the rise" but not a single graph of problematic phenomena that are on the rise.」：PDF✓。難民國數原句「according to the UN, the number of refugees is higher than ever before」✓（正文照此寫，不寫「二戰後新高」）。
- 墨西哥與美國所得比較：Berggren 指控書換對數軸後說「Now the gap has almost disappeared」；Gapminder 勘誤頁認 p.40 那句「Let's get a better sense of the reality behind the numbers. First, let's change the scale on the vertical axis. Using the same numbers, we now get a very different impression.」應改為「If we change the scale on the vertical axis, the same numbers can be used to give a very different impression.」；註明原本要指第三組分布重疊圖，感謝 Christian Berggren 指出錯誤；門檻頁 p.37 也修正「more than $64」→「more than $32」：Gapminder Mistakes found✓。作者替對數／倍增尺度辯護：Detailed Notes「Page 33. Doubling scales」✓。
- 勘誤頁民主圖：第二章 p.62「The improvement graph showing democracy is replaced with this graph showing improvement of number of teams in the Summer Olympics.」並註「Democracy in the world has definitely been improving in the long time perspective, but the quality of democracy has been falling during the past 10 years, and therefor some readers have complained that we shouldn't call it an 'improvement'」✓；另有各國譯本把 primary education 譯成更長學制致題意錯誤的勘誤✓（正文未用，未採）。
- Cardini：義大利 Modena and Reggio Emilia 大學生物學家；*The Ecological Citizen* 5(2):117–22（2022），Reflection 類評論✓。Q11 題目與答案 C、書 p.190 引文說三種野生族群增加（Cardini 轉引書）✓；黑犀牛現在約 5,000、1970 年代約 65,000、1800 年代前數十萬（Cardini 引 IUCN 與 Western 1987）✓；Di Marco et al. 2014：23% 食肉目與有蹄類物種 40 年間往紅色名錄更瀕危移動一級以上、每 1 種改善有 8 種惡化✓；Ceballos 2017 脊椎動物 32% 下降（正文未用）✓；「Rosling's fallacy」＝人類中心主義：從人類角度定義進步、忽略其他物種✓。
- 人口：Berggren 指書把人口成長當成不可政策影響、2100 自動穩定；引用 2017 UN WPP（10–13 billion by 2100）；2010→2017 非洲預測從 3.6B 上修到 4.5B；埃及兒童死亡率 30%→2.3%、人口 70M(2000)→97M(2017)；尼日兒童死亡率降三分之二但生育率升；家庭計畫僅獲 1% 發展援助；作者寫「The only proven method for curbing population growth is to eradicate extreme poverty and give people better lives, including education and contraceptives.」：全部在 Berggren PDF✓。正文只寫「埃及與尼日為例、兒童死亡率降但生育率人口未同步降」，並以「柏格倫說／在他看來」標明為其論點。
- 作者對預測的保留：Detailed Notes Q5「Nobody can know for sure, but the question is only asking which forecast is the most likely.」✓。
- UN WPP 2024（2024-07-11 新聞稿）：全球人口從 2024 年 8.2B 預估 mid-2080s 約 10.3B，2100 約 10.2B（比十年前預估低 6%／約 700M）；63 國已達峰；48 國 2025–2054 達峰；9 國（含安哥拉、中非共和國、剛果民主共和國、尼日、索馬利亞）2024–2054 人口翻倍✓。正文寫「2080 年代中期約 103 億、本世紀末略低於峰值；九國未來三十年翻倍」✓。

## 衝突與未解
- 柏格倫與書的選樣爭議：雙方對「兒童存活率上升→生育率下降」的因果解讀不同；柏格倫稱兩者無因果連結、舉埃及／尼日為例；書與主流人口學認為關聯存在但非自動。正文標明是柏格倫的批評，沒有替他下總結論。UN 2024 上修／下修方向部分符合書的「人口會趨平」大方向，但非洲高生育率與 9 國快速增長也給柏格倫的政策關切留了空間；正文並列兩邊。
- 對數軸：柏格倫稱「trick」；作者說「not a mistake, not cheating」、是相對邊際效用的呈現；勘誤頁承認句子放錯位置並改正。正文寫成「兩邊各對一半：尺度回答不同問題，問題是當初評語放錯地方」。
- Berggren 的意識形態語氣（提到難民政策、諾貝爾基金會等）不進正文，只取可查的指標選樣與人口論點。
- 台灣暢銷十萬冊等出版社行銷數字沒有查證來源，不寫。

## 五關自查
1. 一手來源：作者與基金會公開的書頁、Detailed Notes、勘誤頁、調查頁、官方中文版書目、TIME 一手訪談讀過；書評與批評 PDF 全文讀過。未讀全書，正文開頭三段內明示，符合二手材料導讀規則。
2. 證據類型：區分「書主張」（Gapminder 頁面／註記）、「作者自己的假設自承」（Detailed Notes p13）、「調查數據」（2017 study）、「書評批評」（Berggren/Cardini/Goerwitz）、「最新官方預測」（UN WPP 2024）。
3. 時效：2024 UN WPP 新聞稿、2022 Cardini、2019 Goerwitz 皆為 2019 年後；2018 書與 2017 調查作為歷史對象。
4. 反證：Berggren 2018、Cardini 2022、Goerwitz 2019 的保留、Gapminder 勘誤頁（民主圖、p40 句子、門檻 $64→$32）；作者自己的 p13 假設聲明。沒有把批評當成數字造假，也不替作者遮。
5. 飽和：英文關鍵字搜過 Gapminder pages、Factfulness criticism/review、Novus survey、UN WPP 2024、Goerwitz、Cardini、Berggren；中文以博客來書目確認譯名與譯者。找到的批評以 Berggren、Cardini、Goerwitz 為主，未把只有摘要的 Götmark 當主要來源。

## 對系列文的建議
- 本篇已按範圍卡：聚焦「指標選擇」而非重講 2006 TED 演講（留給 order 85 動畫氣泡圖篇）；十個本能用清單一段帶過；批評集中在「沒畫的圖」與「基線與預測」；讀者帶走五問與今晚改一張圖的動作。
- 可延伸主題：時間軸基線的視覺偏差（與 Minard／Nightingale 重考篇、圖表標題篇互連）；Our World in Data 的指標選擇介面。

## toolDegradation
- Gates Notes：webfetch `/books/factfulness` 403；Groundlane web_fetch `/factfulness` 回 js_empty_document；curl 官方 excerpt PDF 被 Akamai 403（Access Denied）。改用 TIME 訪談＋Gapminder 書頁公開引語，不列 Gates Notes 為已讀來源。
- Goerwitz 書評：USF Digital Commons viewcontent PDF 被 Cloudflare challenge（HTML 回傳）；改讀 Wayback 2023 快照 PDF（3 頁全文）。
- Groundlane web_search 首次多次 HTTP 500 / queue full；後續呼叫成功；部分查詢改用內建 websearch 取得搜尋候選。
- Ecological Citizen 文章頁重新導向期刊 archive（Vol 5 No 2 整期 PDF）；直接下載整期 PDF 後抽出第 675–810 行全文。
- 博客來 book 頁面可由 websearch 快取取得書目；直接 curl 為 403，check:links 標需人工確認。
