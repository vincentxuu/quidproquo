---
title: "世界變好靠的是哪些指標：Rosling《Factfulness》的十個本能、四級收入與批評"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, statistics]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 86
tldr: "《Factfulness》把兒童死亡率改畫成存活率、把生育率軸反轉，世界移動的方向就成了往右上走的進步故事；書裡的數字多半站得住，批評集中在挑了哪些指標、從哪一年起算、用什麼尺度，沒畫的海洋塑膠、生物多樣性與民主品質下滑，和畫出來的貧窮、壽命、疫苗一樣真實。讀趨勢圖先問五件事：哪個指標、沒挑哪個、基線、尺度與方向、誰被平均掉。"
description: "導讀 Hans Rosling、Ola Rosling 與 Anna Rosling Rönnlund 的《Factfulness》（繁中版《真確》）：十個本能與十四國調查、四個所得等級與氣泡圖的軸向選擇，以及 Berggren、Cardini、Goerwitz 的書評與 Gapminder 勘誤頁的修正，最後給讀趨勢圖的五個提問。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-rosling-factfulness-en)

[Gapminder](https://www.gapminder.org/) 曾在十四個富裕國家問同樣幾道世界現況選擇題。受訪者平均只答對 2.2 題；三選一亂猜，期望值還有四題。這些題目成了《[Factfulness](https://www.gapminder.org/factfulness-book/)》開頭的自我測驗。作者 Hans Rosling、Ola Rosling 與 Anna Rosling Rönnlund 主張，大眾答錯成這樣，原因不只在資訊不足。幾個可預測的直覺把世界觀扭成「世界越來越糟」。

這篇沒有讀完整本《Factfulness》。它依據的是作者與基金會公開的材料：[Gapminder 書頁](https://www.gapminder.org/factfulness-book/)與「[十個本能](https://www.gapminder.org/factfulness/)」網頁、作者掛名公開的[詳細註記](https://www.gapminder.org/factfulness-book/notes/)與[勘誤頁](https://www.gapminder.org/factfulness-book/mistakes/)。另外也用了 Gapminder 的 [2017 年誤解調查](https://www.gapminder.org/ignorance/studies/gms/)。評論方面有比爾蓋茲的 [TIME 訪談](https://time.com/5224618/bill-gates-hans-rosling-factfulness/)、[Goerwitz 的書評](https://digitalcommons.usf.edu/numeracy/vol12/iss2/art19/)、[柏格倫](https://overpopulation-project.com/wp-content/uploads/2018/12/a-critical-review-of-rosling-and-factfulness-berggren-181012.pdf)與[卡爾迪尼](https://www.ecologicalcitizen.net/article.php?t=rosling-fallacy-conservation-biodiversity-anthropocentrism-hans-rosling-factfulness)的批評，以及聯合國 [2024 年的人口預測](https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2024_wpp-2024_press-release_final_09_07_24.pdf)。所以這篇只談書的核心主張、它怎麼選指標、後來的人怎麼反駁。它不按章節重述內容，也不引用沒在公開刊物裡出現的原書句子。

一本談世界觀的書，放進資訊圖表系列，理由是它把「選指標」做成整本書的骨架。同一份兒童健康資料，畫成死亡率是往下，畫成存活率是往上。同一批國家的所得，分成已開發與開發中國家是兩塊，分成四個等級就分布在中間。它教讀者別被直覺騙，自己卻也用一套畫法把答案講得很順。讀完這篇，你拿到的是讀趨勢圖時先問的五個問題，以及做圖時替自己的選法留下一份紀錄的做法。

## 作者要證明什麼

Hans Rosling 是瑞典卡羅林斯卡醫學院的國際衛生教授，也是系列前一篇〈[Rosling 的動畫氣泡圖，觀眾看懂了嗎](/posts/design/2026-12-10-infographic-rosling-bubbles)〉的主角。他 2016 年確診胰臟癌，隔年過世；最後一年多取消演講，把時間留給這本書。書在 2018 年春天出版，繁中版《[真確：扭轉十大直覺偏誤，發現事情比你想的美好](https://www.books.com.tw/products/0010790443)》同年七月由先覺出版，林力敏譯。共同作者 Ola 是他的兒子、Anna 是他的媳婦，三人也是 Gapminder 的共同創辦人（[Goerwitz 2019](https://digitalcommons.usf.edu/numeracy/vol12/iss2/art19/)；[TIME](https://time.com/5224618/bill-gates-hans-rosling-factfulness/)）。

書頁上放著他 2017 年寫的一段話：

> “This book is my last battle in my life-long mission to fight devastating ignorance… It wasn't enough. But I hope this book will be.”（這本書是我畢生對抗毀滅性無知的最後一役……還是不夠。希望這本書夠。）

「還是不夠」指他以前用的龐大資料、吸睛軟體、活潑教法和一把吞劍用的瑞典刺刀。現在他把希望放在這本書上。

[Gapminder 的書介](https://www.gapminder.org/factfulness-book/)把全書主張壓成一句：「這世界儘管不完美，狀態比我們想的要好得多。」它要拆掉的是腦中那幅「一切都更糟」的畫面，並不否認問題存在。Hans 自稱「可能性主義者」（possibilist）：事情有機會變好，沒有人保證它一定會變好。蓋茲在 [TIME 訪談](https://time.com/5224618/bill-gates-hans-rosling-factfulness/)裡引用這個詞，說這是最貼切的描述。

Gapminder 另一個網頁把 Factfulness 定義成一種減壓習慣：只帶著有強力事實支持的意見（[Gapminder 定義](https://www.gapminder.org/factfulness/)）。書要給的是一套思考工具。當一個故事挑起戲劇本能，讀者可以問幾個讓自己冷靜的問題。

## 世界變好靠的是哪幾個指標：十三道題、十個本能、四個等級

書開頭有十三道「真確問題」，每題三選一。2017 年，Gapminder 委託 Ipsos MORI 與 Novus 在十四個富裕國家線上訪問約 12,000 人。不計氣候變遷那一題，受訪者十二題平均答對 2.2 題。這比亂猜的四題還低，只有一成的人得分高於隨機（[調查頁](https://www.gapminder.org/ignorance/studies/gms/)）。氣候那題多數人答對，Gapminder 說當時沒有「明顯無知」，就沒算進平均。

十三題的答案多半是好消息。低所得國家有六成女孩讀完小學，世界多數人住在中所得國家。過去二十年赤貧比例幾乎減半，全球平均壽命約七十歲。多數一歲幼兒打過某種疫苗，八成五的人有某種用電管道（[詳細註記](https://www.gapminder.org/factfulness-book/notes/)）。作者在註記裡屢次把數字往下取整，比方疫苗涵蓋率寫八成、壽命寫七十歲，理由是不想誇大進步。他們也承認氣候變遷、疫情、戰爭是該擔心的危險；友善的書評者 Goerwitz 特別寫「作者沒有宣稱一切完美」（[Numeracy 2019](https://digitalcommons.usf.edu/numeracy/vol12/iss2/art19/)）。

那世界為什麼還是讓人覺得越來越糟？書給的答案是十個「戲劇本能」。每一章處理一個，並教讀者反過來控制它：

1. **二分化本能（gap）**：把世界分成「我們」和「他們」兩群，中間的大多數就不見了。書的對策是「去找多數」（[look for the majority](https://www.gapminder.org/factfulness/gap/)）。
2. **負面型本能（negativity）**：只記得壞消息，以為事情都在變糟。
3. **直線型本能（straight line）**：把趨勢畫成一直線，以為人口或資源會照樣衝下去。
4. **恐懼型本能（fear）**：害怕新聞裡最嚇人的事，忽略機率大、死得多的日常危險。
5. **失真型本能（size）**：被一個孤立的大數字嚇到，沒有拿來比較或除以人口。
6. **概括型本能（generalization）**：拿少數例子套到一整群國家或人。
7. **宿命型本能（destiny）**：以為有些地方「天生就是那樣」，不會改變。
8. **單一觀點本能（single perspective）**：只拿一把槌子找釘子，用一個指標解釋所有事。
9. **怪罪型本能（blame）**：急著找代罪羔羊或英雄，沒看見系統。
10. **急迫型本能（urgency）**：覺得非得馬上行動不可，跳過資料和選項。

十個本能的清單是怎麼來的？作者在[詳細註記](https://www.gapminder.org/factfulness-book/notes/)第 13 頁頁碼旁老實寫：這不是從實驗室認知偏誤研究整理出來的清單。他們說，這「只是我們對常見錯誤思考方式的一種假設」。讀者可以把這十條當成檢查表，不宜當成心理學定律。

書最著名的一張分類修改，是把「已開發／開發中國家」換成四個所得等級。二分化本能要你去找多數，世界銀行的所得分組也顯示多數人口住中間。Gapminder 用 2011 年購買力平價美元估算：

| 等級 | 每日所得（2011 年 PPP 美元） | 2017 年人口（約） |
|---|---|---|
| 第 1 級 | 不到 2 美元 | 7.5 億人 |
| 第 2 級 | 2 到 8 美元 | 33 億人 |
| 第 3 級 | 8 到 32 美元 | 25 億人 |
| 第 4 級 | 超過 32 美元 | 9 億人 |

資料來源：[Gapminder Detailed Notes](https://www.gapminder.org/factfulness-book/notes/)，2017 年估計；第 1 級門檻接近世界銀行每日 1.9 美元的赤貧線。這個換法換掉的是問題本身：不問「這個國家算哪一邊」，改問「這些人的一天怎麼過」。蓋茲在 TIME 訪談裡說，四級分類對他「是一種啟發」，因為它按照生活方式、而不是地理位置來分人。

## 書怎麼說：把答案畫成往右上走

Factfulness 的寫法很會說故事：開頭是測驗，後面每一章用作者在教室、演講台、非洲診所遇到的場景說明一個本能。Goerwitz 的[書評](https://digitalcommons.usf.edu/numeracy/vol12/iss2/art19/)說這本書讀起來像「一場有趣的遠足」（a fun romp），資料豐富，個人故事更是一則接一則。他也指出一個反諷。作者批評人類愛看戲劇化的故事，自己卻大量使用戲劇化的故事；作者在書裡也承認，為了抓住注意力，難免要用精采的故事。

更早的選擇發生在圖表上。書開頭的氣泡圖把國家放在「生育率 × 兒童存活率」的平面上。作者在[詳細註記](https://www.gapminder.org/factfulness-book/notes/)解釋兩個軸為什麼這樣畫：

> The scale is reversed, putting large families to the left and small to the right. This is to show progress as a movement from left to right, which is more intuitive. … we also show survival instead of mortality so that the positive direction is upward, which intuitively is more positive.
>
> （生育率軸反過來，大家庭在左、小家庭在右，讓進步看起來是從左往右移動，比較直覺。……我們也把死亡率改寫成存活率，讓好的方向朝上，直覺上更像好事。）

這兩句話把設計邏輯講得很清楚。反轉生育率軸、把死亡率換成存活率，都沒有改變資料，卻改變了讀者看到的第一眼印象。世界各國往右上方移動，像在爬一座好消息的斜坡。作者也提醒圖上那兩個框不是官方門檻，只是標出 1965 年世界的兩群印象；到了 2017 年，框裡剩下的國家與人口比例已和當年不同。設計本身沒有騙人，只是它替「什麼算進步」先選好方向。

## 批評：那些沒被畫出來的圖

最早也最有系統的批評，來自瑞典 Linköping 大學榮譽教授柏格倫（Christian Berggren）。他在 2018 年寫了一篇長文〈[好事正在上升：Hans Rosling 的片面世界觀](https://overpopulation-project.com/wp-content/uploads/2018/12/a-critical-review-of-rosling-and-factfulness-berggren-181012.pdf)〉。他先承認書把幾十年來嬰兒死亡率、教育、生活水準的進步講得很有說服力，也同意媒體對災難的偏重確實誇大恐懼。然後他轉向書的選樣。他寫道，《Factfulness》有很多「壞事下降」和「好事上升」的圖。問題是，它沒有一張圖畫正在上升的問題現象。

他列的缺席名單很具體。書畫了海上漏油減少，沒畫海洋塑膠垃圾增加；畫了飢餓減少，沒畫肥胖上升。書畫了二氧化硫下降，沒畫氮氧化物和懸浮微粒；畫了保護區增加，沒提全球生物多樣性崩壞。書畫了戰爭與天災死亡下降，沒提聯合國說比以往都多的難民人數。柏格倫的文章也批評書對人口成長與家庭計畫過於輕描淡寫，這部分留在下一節。

書的爭議也不只在柏格倫口中。批評者最常吵的一張圖，是美國和墨西哥的所得比較。柏格倫說，書把所得軸換成對數軸，然後宣布「差距幾乎消失了」；他認為這只是換尺度的把戲，兩國每天所得差距本身還在。Gapminder 的[勘誤頁](https://www.gapminder.org/factfulness-book/mistakes/)對這一頁的處理很值得看。作者承認第 40 頁那句「這讓我們更貼近數字背後的現實」放錯了位置。它原本要指的是後面第三組顯示所得分布重疊的圖，勘誤頁也註明謝謝柏格倫指出這個錯誤。但在[詳細註記](https://www.gapminder.org/factfulness-book/notes/)第 33 頁，作者仍替倍數軸辯護。他們說多一元在不同所得等級的意義不同，所以討論所得時看「相對倍數」比看「絕對差額」更符合生活感受。

這正是兩邊都對了一半的地方。對數軸不是造假，一把尺換成另一把尺，回答的是不同問題：線性軸看絕對差距，對數軸看相對倍數。問題在於書最初把「更接近現實」的評語放到了對數比較旁邊，讀者自然以為作者在說對數軸比較真實。勘誤頁上另一個例子更直接。第二章原本有一張「民主進步」的圖；勘誤頁寫，過去十年民主品質一直在下降，有讀者抗議不該叫「進步」。於是作者在後續印次把這張圖換成夏季奧運參賽隊伍數的圖。選哪個指標，決定了一張圖能不能叫「進步」。

## 生物多樣性與人口：基線和預測怎麼選

義大利 Modena and Reggio Emilia 大學的生物學家卡爾迪尼（Andrea Luigi Cardini）2022 年在《The Ecological Citizen》發表〈[Rosling 的謬誤](https://www.ecologicalcitizen.net/article.php?t=rosling-fallacy-conservation-biodiversity-anthropocentrism-hans-rosling-factfulness)〉。他直指書的進步判斷只從人類角度出發，稱為「人類中心主義」。他的主要例子是書開頭真確問題 11。1996 年，老虎、大貓熊與黑犀牛都列為瀕危，今天有幾種變得「更危急」？書的答案是零種。作者還寫，若看 IUCN 紅色名錄，這三種的野生族群數在過去這些年都增加了。

卡爾迪尼說，這個「增加了」要看從哪裡算起。黑犀牛現在約五千頭，1970 年代約有六萬五千頭，再往前是數十萬頭。從物種歷史來看，滅絕風險的基線早就一路往下移。他引用 Di Marco 等人 2014 年的研究：四十年間，兩成三的食肉目與有蹄類物種在紅色名錄上往滅絕方向移動。每有一種調降風險，就有八種調升。他指出的問題在選樣與基線，不在單一數字算錯。書用 1996 年的低基線和三個明星物種，回答了「整個生物界好不好」的大問題。

人口則是另一條火線。柏格倫說，書把人口成長寫成幾乎無法用政策影響、時間到了就會自動穩定的現象。書因此很少談家庭計畫，也忽略了非洲高生育率國家可能出現的數倍成長。他舉埃及和尼日為例：兒童死亡率大幅下降，生育率與人口卻沒有同步下降。在他看來，「存活的孩子多了，家庭就會自動變小」的說法不夠完整。書的作者則在[詳細註記](https://www.gapminder.org/factfulness-book/notes/)裡提醒，聯合國預測本來就只是中推估，沒有人能百分之百確定未來生育率會怎麼走。

2024 年，聯合國人口司公布新版[世界人口展望](https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2024_wpp-2024_press-release_final_09_07_24.pdf)：全球人口預估在 2080 年代中期達到約 103 億，接著回落，到本世紀末略低於峰值。這個修正的方向比較接近書所說的「人口不會一路直線衝上去」，但仍有九個國家預期在未來三十年人口翻倍。非洲多地的高生育率也是真的。柏格倫對政策重點的批評和書對長期趨勢的判斷，一場人口數據更新並沒有替任何一邊蓋章。

## 這本書為什麼紅，今天還值不值得讀

2018 年，蓋茲把《Factfulness》列為年度最喜歡的書之一，說它是讀過最重要、也最有教育意義的書之一。他在 [TIME 訪談](https://time.com/5224618/bill-gates-hans-rosling-factfulness/)裡最喜歡的四級收入架構，也果然成了這本書最常被轉述的概念。書紅的另一個原因是好讀：短的章節、老師在課堂考學生的鉤子、一個又一個旅行故事，把統計包成可以轉述的笑話。它在台灣也以《真確》的名字流通，譯本由先覺出版。

今天讀，最值得拿走的是作者示範的三種動作：「世界一直在變好」這句口號反而其次。第一，把二分法換成連續分級（四個所得等級）。第二，把指標換成更直覺的方向（存活率、生育率反轉）。第三，把來源與限制公開（詳細註記、勘誤頁、CC 授權）。第三點尤其少見：一本商業出版社的大眾書，把每一頁的資料來源、頁碼對照與錯誤清單放在網路上，連批評者指出的錯也照登。作者自己的註記也承認十個本能是假設，不是已被實驗驗證的分類。閱讀時把這一點記在心裡，就可以拿它當思考的清單，不必當成科學定律。

但讀之前最好同時翻開反方。柏格倫提醒你注意沒被畫出來的趨勢，卡爾迪尼提醒你檢查比較的基線。Goerwitz 則提醒你這本書是國際衛生專家的世界：對人類健康進步特別敏感，對其他物種和生態成本就容易輕看。三方放在一起讀，看到的才是完整的「選指標」問題。

## 這篇補充了系列什麼

資訊圖表設計系列一開始就主張，[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)。前一篇〈[Rosling 的動畫氣泡圖，觀眾看懂了嗎](/posts/design/2026-12-10-infographic-rosling-bubbles)〉問的是台上那場表演有沒有被看懂。這本《Factfulness》把同一批資料從演講搬進書與階級分類，多露出了一層更早的決定：形式之前還有選指標。〈[誰被畫進圖裡、誰被省略](/posts/design/2026-12-10-infographic-data-feminism)〉問的是資料裡少了誰。這本書問的則是另一個層次。即使資料都沒少，做圖的人挑了哪些欄位、從哪一年、把哪一端朝上？〈[Our World in Data](/posts/design/2026-12-10-infographic-our-world-in-data)〉則示範另一種回答方式：把每張圖的資料表、設定與來源放在旁邊，讓讀者順著指標追下去。

## 讀趨勢圖的五個提問與今晚的動作

1. **畫的是哪個指標？** 兒童死亡率還是存活率？失業率還是就業人口？指標本身會決定方向的感覺。
2. **沒畫的指標是什麼？** 漏油減少了，海洋塑膠呢？貧窮或疫苗有進步，生物多樣性、肥胖、難民呢？在紙上寫一句：「同一主題若畫一張相反的圖，會挑哪個指標？」
3. **從哪一年算起、基線在哪？** 瀕危物種從 1996 年算起，還是從 1970 年或更早算起？換基線，結論可以逆轉。
4. **尺度和方向怎麼選？** 線性還是對數？總量還是每人平均？比例還是絕對人數？軸往上是不是代表好？作者自己就承認，反轉軸與改成存活率是為了更直覺。
5. **誰被平均掉了？** 國家平均底下的所得分布怎麼說？「已開發／開發中國家」的兩群漏掉中間多少人？四個等級裡，誰落在第 1 級？

今晚就能做的動作：挑一張你最近看過、或自己做的趨勢圖，在旁邊開五欄，把上面五題各填一句。接著在基線和尺度那兩欄各改一次再畫：把起算年往前推、把線性軸換成對數軸，或把兒童死亡率換成存活率。如果結論跟著變，就在圖說加一行「本圖以＿＿為基線、以＿＿為尺度」；如果沒變，你就知道這張圖哪裡比較穩。

## 參考資料

- Rosling, H., Rosling, O., & Rosling Rönnlund, A. (2018). *Factfulness: Ten Reasons We're Wrong About the World—and Why Things Are Better Than You Think*. Flatiron Books. 繁中版：[《真確：扭轉十大直覺偏誤，發現事情比你想的美好》](https://www.books.com.tw/products/0010790443)，林力敏譯，先覺（2018-07）
- Gapminder，[Factfulness (the book)](https://www.gapminder.org/factfulness-book/)；[Factfulness 十個本能的公開頁](https://www.gapminder.org/factfulness/)；[The Gap Instinct](https://www.gapminder.org/factfulness/gap/)
- Gapminder，[Detailed Notes: Factfulness（v3，2018-10-04）](https://www.gapminder.org/factfulness-book/notes/)；[Mistakes found（勘誤頁）](https://www.gapminder.org/factfulness-book/mistakes/)
- Gapminder，[Gapminder Misconception Study 2017](https://www.gapminder.org/ignorance/studies/gms/)
- Begley, S. (2018, April 3). [Bill Gates Says This Book Is 'One of the Most Important' He's Ever Read](https://time.com/5224618/bill-gates-hans-rosling-factfulness/). *TIME*
- Goerwitz, R. L. III. (2019). [Review of Factfulness: Ten Reasons We're Wrong About the World—and Why Things Are Better Than You Think](https://digitalcommons.usf.edu/numeracy/vol12/iss2/art19/). *Numeracy*, 12(2), Article 19. [doi:10.5038/1936-4660.12.2.19](https://doi.org/10.5038/1936-4660.12.2.19)
- Berggren, C. (2018). [Good Things on the Rise: The One-Sided Worldview of Hans Rosling](https://overpopulation-project.com/wp-content/uploads/2018/12/a-critical-review-of-rosling-and-factfulness-berggren-181012.pdf)（原刊瑞典《Kvartal》2018-09，英譯 2018-10-12）
- Cardini, A. L. (2022). [Rosling's fallacy: Conservation, biodiversity and the anthropocentrism of Hans Rosling's Factfulness](https://www.ecologicalcitizen.net/article.php?t=rosling-fallacy-conservation-biodiversity-anthropocentrism-hans-rosling-factfulness). *The Ecological Citizen*, 5(2), 117–122
- United Nations Department of Economic and Social Affairs, Population Division. (2024, July 11). [UN projects world population to peak within this century](https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2024_wpp-2024_press-release_final_09_07_24.pdf)（World Population Prospects 2024 新聞稿）
- 本系列：〈[Rosling 的動畫氣泡圖，觀眾看懂了嗎](/posts/design/2026-12-10-infographic-rosling-bubbles)〉、〈[誰被畫進圖裡、誰被省略](/posts/design/2026-12-10-infographic-data-feminism)〉、〈[Our World in Data：每張圖是一份 JSON 設定加一張資料表，以及 2026 年程式碼為什麼不再開源](/posts/design/2026-12-10-infographic-our-world-in-data)〉、〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉
