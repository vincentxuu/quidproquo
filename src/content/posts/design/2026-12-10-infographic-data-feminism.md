---
title: "誰被畫進圖裡、誰被省略：《Data Feminism》的七個原則、「上帝把戲」、被計數的兩難與三版標題"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, ethics, privacy, data-science]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 70
tldr: "D'Ignazio 與 Klein 2020 年的《Data Feminism》主張資料從來不中立：表單只給男女兩格，非二元的人就不會出現在圖上；把人計入又可能讓他們被權力看見而受害，作者稱為「曝光的兩難」。書中「情緒化的圖讓人學得更多」那句，後來的擬人化圖表實驗大多沒測到效果，但它教的三個問題站得住：資料是誰的、誰會被看見、誰會受害。做圖前把沒被計入的群組寫進圖說，並寫三版標題，挑出沒把問題推給弱勢群體的那版。"
description: "導讀 Catherine D'Ignazio 與 Lauren Klein 的開放取用書《Data Feminism》（MIT Press，2020）：七個原則、Haraway 的「上帝把戲」、紐約時報同一份失業數據的兩張圖、性別欄位與「曝光的兩難」、Guardian 的全灰地圖、監獄心理健康圖的三版標題；再對照 Boy 2017、Morais 2021 的擬人化圖表實驗、Dhawka 2022 的批評、Tacheva 2022 的跨國女性主義批評與作者 2024 年的〈Data Feminism for AI〉。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-data-feminism-en)

一張圖上的每個點、每條長條，都來自某個表單上的某一格。表單只給「男」「女」兩個選項，非二元的人就不會出現在任何一張性別統計圖上。美國到 2018 年都還沒有全國性的孕產婦併發症追蹤系統，「各州生產併發症」這種地圖就[畫不出來](https://data-feminism.mitpress.mit.edu/pub/vi8obxh7)。做圖的人通常拿到資料就開始選圖型，很少回頭問：這份資料先排除了誰？你做過的會員註冊表、使用者問卷，或從政府開放資料平台下載的表，性別欄有幾格、有沒有「不想回答」，決定了後面每一張圖能畫出誰。

[《Data Feminism》](https://data-feminism.mitpress.mit.edu/)是 Catherine D'Ignazio 與 Lauren F. Klein 2020 年在 MIT Press 出版的書。全文以 CC BY 4.0 授權，在官網免費公開。兩位作者都做過軟體開發，後來進大學教書。D'Ignazio 當過十五年的自由接案工程師與實驗藝術家；Klein 研究 18 世紀美國文學，寫這本書時也在寫一本資料視覺化史。官網首頁的介紹把寫書的理由說得很直接：資料科學是一種權力，能揭發不公，也能拿來歧視與監控。所以要問：資料科學由誰做、為誰做、照顧誰的利益？

這本書講的是整個資料科學，不只視覺化。和做圖最直接相關的是其中三章：第 3 章談情緒，以及看似中立的圖怎麼說服人；第 4 章談計數與分類；第 6 章談脈絡與標題。後來的實驗和評論也修正了書裡幾個說法。讀完你會多一個做圖前的習慣：先問資料是誰的、誰會被看見、誰會受害。

## 作者要證明什麼

書的[導論](https://data-feminism.mitpress.mit.edu/pub/frfa9szd)把 data feminism 定義成「一種思考資料的方式」，同時看資料能做什麼、做不到什麼。它的根據有三個：親身經驗、想改變現況的行動，以及交織性女性主義的思想。交織性（intersectionality）是法學者 Kimberlé Crenshaw 1980 年代末提出的詞。意思是：一位黑人女性受到的歧視，不能拆成「種族歧視」加「性別歧視」兩份來看。

作者的核心主張在導論快結束的地方：

> Data feminism can help to remind us that before there are data, there are people... There are also, always, people who go uncounted—for better or for worse.
>
> （資料之前先有人……而且永遠有人沒被計入，可能是好事，也可能是壞事。）

「可能是好事」這幾個字很重要。作者不是要你把每個人都數進去；第 4 章整章在處理「數進去反而害了人」的情況。她們也一再強調，這本書不只談女性、也不只談性別，談的是權力：誰有權力決定要收什麼資料、怎麼分類、怎麼呈現。

導論開頭的例子本身就是一張圖。1967 年，Christine Darden 進 NASA Langley 研究中心當資料分析員。她注意到，同樣數學學歷的男性被放進工程職、可以升遷，女性卻被送進計算組待到退休。她去問處長，處長說「沒人抱怨過，女人似乎做得很開心」。後來平等機會辦公室的 Gloria Champine 把性別與職級的統計畫成一張長條圖拿給處長，處長「被差距嚇到」，Darden 才升職。作者的讀法是：Darden 每天都活在這個差距裡，但機構不信她的經驗，只信長條圖。圖有力量，也說明了誰的話需要變成資料才會被相信。

## 七個原則

全書七章各講一個原則，原則名稱照書上的英文，點進去是該章全文：

| 原則 | 意思 | 書中的代表例子 |
|---|---|---|
| [1 Examine power](https://data-feminism.mitpress.mit.edu/pub/vi8obxh7) | 先看權力怎麼運作：誰做資料科學、誰受益、誰被忽略 | Mimi Onuoha〈The Library of Missing Datasets〉：一個檔案櫃，資料夾標著「因前科被拒於公共住宅的人」，打開都是空的 |
| [2 Challenge power](https://data-feminism.mitpress.mit.edu/pub/ei7cogfn) | 用資料挑戰不平等 | 1971 年底特律居民自己蒐集資料畫的「通勤者在哪裡撞死黑人孩童」地圖，對照 1939 年銀行用來拒貸的紅線地圖 |
| [3 Elevate emotion and embodiment](https://data-feminism.mitpress.mit.edu/pub/5evfe9yd) | 承認情緒與身體經驗也是知識 | Periscopic 的美國槍擊死亡動畫 |
| [4 Rethink binaries and hierarchies](https://data-feminism.mitpress.mit.edu/pub/h1w0nbqp) | 檢查二分法與分類系統 | 註冊表單的性別欄、機場安檢掃描機 |
| [5 Embrace pluralism](https://data-feminism.mitpress.mit.edu/pub/2wu7aft8) | 綜合多種觀點，優先在地與親身經驗 | 舊金山 Anti-Eviction Mapping Project，讓居民一起畫驅逐地圖 |
| [6 Consider context](https://data-feminism.mitpress.mit.edu/pub/czq9dfs5) | 數字不會自己說話 | 大學性侵通報數字與匿名調查的落差 |
| [7 Make labor visible](https://data-feminism.mitpress.mit.edu/pub/0vgzaln4) | 讓資料背後的勞動被看見 | 照顧家人的時間紀錄〈Atlas of Caregiving〉 |

第 1 章用兩個概念解釋資料為什麼會漏掉人。一個是社會學家 Patricia Hill Collins 的「支配矩陣」（matrix of domination）。它說壓迫同時發生在四個層次：法律、行政執行、文化媒體、人際互動。另一個是作者自創的 privilege hazard，可以翻成「特權盲點」：資料團隊多半來自優勢群體，他們沒經歷過的傷害，就想不到要防。作者的說法是：「這通常不是故意的，它來自身在頂端的無知。」白話說，站在上面的人看不到下面的人每天遇到的事。

第 2 章的兩張底特律地圖最適合當入口。兩張都用俯視、圖例、色塊，製圖技法幾乎一樣。1939 年那張由商會和聯邦住宅貸款銀行理事會做，把黑人社區塗成紅色，代表「貸款高風險」。1971 年那張由社區組織者 Gwendolyn Warren 帶著當地黑人青年做，用黑點標出孩童被撞死的地點。有個街角六個月內死了六個孩子，黑點把整個街區蓋住。技法相同，差在誰畫、為誰畫、資料從哪來：警方不公開這些資料，是 Warren 透過政治人脈向警方要來的。

## 第 3 章：看似中立的圖也在說服

### 上帝把戲

女性主義哲學家 Donna Haraway 把資料視覺化形容成「從無處看見一切的上帝把戲」（the god trick of seeing everything from nowhere）。想像一張從正上方看下去的城市地圖，沒有署名、線條乾淨。讀者會覺得自己看到的是客觀全貌，忘了是誰決定要畫什麼、漏掉什麼。這就是把戲所在。作者認為這個位置其實是「部分視角」，而且多半是優勢群體的視角，只是被包裝成中立。

她們舉的例子是[紐約時報](https://data-feminism.mitpress.mit.edu/pub/5evfe9yd)用 2012 年 9 月同一份就業報告做的兩張圖。一張站在執政的民主黨角度，標題強調失業率已從近期高點明顯下降，還加了一支往下的粗箭頭。另一張站在共和黨角度，改用面積圖加一條參考線，標題寫失業率「連續 43 個月高於 8%」。兩張都是標準圖型、沒有裝飾，數字也都對，結論卻相反。用 Tufte 的話說，它們的「資料墨水比」很高：圖上的墨水幾乎都拿來畫資料，見系列〈[讓重點跳出來](/posts/design/2026-12-10-infographic-focus-over-declutter)〉。記者 Jonathan Stray 的評語是：「事實的限制，留給詮釋的空間非常大。」意思是，只要數字沒錯，能講的故事還是很多。

書裡還轉述了 Helen Kennedy 等人的研究：有四個慣例會讓讀者覺得一張圖客觀。它們是二維視角、乾淨的版面、幾何形狀與線條，以及底部標出資料來源。這四樣正好是多數做圖指南推薦的東西。作者的意思是，照著做的圖照樣在說服，只是讀者看不出來。

### 情緒不是雜訊

第 3 章拿兩張槍擊死亡的圖對照。華盛頓郵報那張是逐年的「活躍槍手」事件數長條圖，作者說，不看標題的話，你分不出它數的是槍擊、乾草堆還是馬來西亞的出口量。Periscopic 那張動畫則替 2013 年每位死者畫一條弧線：一條橘線從出生往上走，在死亡的年紀變白落下，旁邊寫著死者的名字和被殺時的年紀。灰線接著延伸，停在「原本可以活到」的歲數。弧線越來越多、越來越快，最後停在 11,419 條。

作者用這張圖反駁 Tufte 的資料墨水比傳統。把不畫資料的墨水都當成該刪的雜質，等於把情緒當成理性的敵人。而「女人比較情緒化」，正是最頑固的性別刻板印象之一。她們的結論是，Periscopic 的畫面其實很極簡，情緒和極簡可以同時存在。

### 俯視也可以保護人

這章最後一節的標題是〈Don't Never Do a God Trick〉，作者自己把話收回一半：設計沒有「永遠不要」，脈絡才是重點。她們舉製圖師 Margaret Pearce 的〈Coming Home to Indigenous Place Names in Canada〉。她花十五個月向原住民社群蒐集地名，刻意做成和加拿大官方地圖同樣的紙張大小、摺法、比例與投影。同一種權威感，呈現的是另一套地名。比例尺定在 1:5,000,000，讓讀者知道大致位置，卻找不到確切地點，因為那些地方是社群不想讓外人找到的。每次有人要轉載局部，Pearce 都回頭向社群徵求同意。這裡的俯視是在保護人。

## 第 4 章：被計入是好事，也可能是危險

### 表單上的兩格

第 4 章的標題借自地理學者 Joni Seager 的一句話：「被計入的才算數」（What gets counted counts）。開頭是英國大學生 Maria Munir，每次註冊網站都得在男女之間選一個。Munir 的話很直接：「你拒絕登記像我這樣的非二元者，從出生證明到開銀行帳戶都把我們排除，就沒有資格回頭說我們人數太少、不值得改。」

Facebook 2014 年把性別選項擴充到五十多種，2015 年乾脆改成自由填寫。資訊學者 Rena Bivens 的研究卻發現，系統底層仍把每個人歸成男或女，因為付錢的廣告主要這樣投放。使用者能改朋友看到的性別，改不了平台賣給廣告主的那一個。作者用這個例子說明，決定分類的是平台，不是被分類的人。

### 曝光的兩難

那多收幾格就好了嗎？作者的回答是「不一定」。她們舉了英格蘭公衛單位設計的兩題式性別問卷：先問「你怎麼認同自己的性別」，選項有女、男、非二元、其他、不想回答。再問「這和出生時被指定的性別相同嗎」，同樣可以不回答。作者稱它是當時的最佳做法，接著提醒：被計入也代表被看見，被一個會懲罰你的體制看見，可能比不被看見更危險。人數少的群體即使混在大資料集裡，也可能被認出來。

她們把這叫 paradox of exposure，這裡翻成「曝光的兩難」：最能從被計數中受益的人，也最可能因為被計數而受害。書裡的例子是美國 2020 年人口普查一度要加的公民身分題：無證移民怕被遣返而不填，結果人口被少算，選區和聯邦經費也跟著少分。系列〈[公開資訊什麼時候會變成指認](/posts/design/2026-12-10-infographic-korea-routes-health-code)〉講的韓國確診者動線，是同一個兩難發生在疫情公告上。

所以作者列出的選項很寬：可能是不收跨性別身分、把性別改成選填、整個不收，甚至保留男女兩格。她們引一個例子：FollowBias 從名字推測性別，刻意只輸出男女兩類。這看起來和前面對二分法的批評矛盾，其實是在保護人。工具要是替某人標上「跨性別」或「非二元」，等於在本人沒同意的情況下公開了他的身分。重點是先想清楚誰會因為這一格受益、誰會因此受害。

### 做圖的人能做的事

作者也承認，做圖的人通常管不到資料怎麼收，拿到的多半已經是男女兩類。她們舉兩個在既有資料裡「動手腳」的做法。

英國《每日電訊報》2018 年國際婦女節的專題〈Born Equal. Treated Unequally〉不用粉紅與藍色，改用 20 世紀初婦女參政運動的紫與綠。女性用紫色，因為紫色在白底上對比較強，在男性占多數的圖裡能把女性拉回讀者的視線。作者覺得還可以再進一步：在內文或圖說寫明性別不只兩種，這份資料裡沒有非二元者。

《衛報》2018 年的互動專題〈Does the New Congress Reflect You?〉做到了這一步。讀者勾選自己的性別、族裔、年齡，地圖就亮出國會裡和你一樣的議員。選「跨性別或非二元」時，整張地圖全灰，寫著「國會裡有 0 個人和你一樣」。作者的評語是：資料的缺席本身就是重點。

## 第 6 章：數字不會自己說話

這一章有兩個例子對做圖最有用。

第一個是大學校園性侵通報。美國的 Clery 法要求大學公布校內犯罪數字，D'Ignazio 在 Emerson College 教資料新聞時，三名學生發現了怪事：波士頓大學這種大型都會學校，通報數低得出奇。他們拿學校自己的匿名調查來比：[波士頓大學調查](https://data-feminism.mitpress.mit.edu/pub/czq9dfs5)是 2015 年做的，近五分之一受訪者說在學期間經歷過性騷擾或性侵。學校 2014 年的正式通報，則約兩千五百名學生一件。

這兩個數字不能直接相除。調查包含性騷擾，算的是整段在學期間，而且只有約兩成學生回覆；通報只算一年內正式報案的性侵。書的圖說也承認兩份資料都有品質問題。學生的論點不在精確倍數：學校越認真支援受害者，兩個數字的差距應該越小。他們也發現，通報數高的學校往往投入比較多資源支援受害者。直接把通報數畫成排名，等於獎勵壓低通報的學校。

第二個例子是作者自己示範的三版標題。資料是紐約市監獄的研究：白人比較容易得到心理健康診斷，黑人與拉丁裔比較容易被單獨監禁。

1. **〈Mental Health in Jail〉**：看起來中立，卻把研究的結論藏起來了，那個結論正是「診斷數字因種族歧視而不可信」。圖裡稱呼受刑人用 inmates，作者認為這個詞把人去人性化。
2. **〈Racism in Jail: People of Color Less Likely to Get Mental Health Diagnosis〉**：點出了種族歧視，但副標寫的是有色人種「缺少」什麼。作者稱這種寫法為「匱乏敘事」（deficit narrative）。它還暗示種族只是有色人種的事。
3. **〈Racism in Jail: White People Get More Mental Health Services〉**：同一組四個數字，主詞換成拿到不公平優勢的那一方。

這三版的長條一模一樣，只改標題和副標。系列的〈[圖表標題要寫結論嗎](/posts/design/2026-12-10-infographic-conclusion-titles)〉整理過，讀者會跟著標題記；第 6 章補上的是，主詞放在誰身上，也是一個選擇。

## 作者怎麼照自己的原則寫書

這本書有一點少見：作者把自己的原則用在自己身上。導論直接寫明自己的位置：「兩位異性戀、白人、住在美國的女性，有四個高等學位、五個孩子」，承認有些壓迫她們沒親身經歷過，例如種族歧視，只能靠學習來談。附錄〈Our Values and Our Metrics for Holding Ourselves Accountable〉列出她們希望引用的人與案例在族裔、性別、地區上達到的比例。研究助理 Isabel Carter 在兩個階段稽核了全書引用。她們只公布彙總數字，細項不公開，理由和第 4 章一樣：數錯了會傷人。書稿也先公開在網路上讓人留言審閱。

這一段回應了第 3 章的主張：與其假裝站在無處，不如講清楚自己站在哪裡。

## 後來的研究修正了什麼

### 「情緒讓人學得更多」：實驗結果比書寫的弱

第 3 章有一句很強的話：科學研究者「正在用實驗證明」設計師早就知道的事。喚起情緒、運用身體、採用新穎的呈現方式，能幫助人理解資料，也記得更完整。正文沒有展開是哪些實驗。

最常被引用的是兩個記憶研究。〈[裝飾圖表比較好記嗎](/posts/design/2026-12-10-infographic-bateman-useful-junk)〉那篇的 Bateman 2010 發現插畫版兩三週後記得比較多，2023 年四次重做裡，長期記憶的優勢在線上表單版消失了。〈[好記的圖長什麼樣](/posts/design/2026-12-10-infographic-borkin-memorability)〉講的 Borkin 研究則提醒，記得住不等於看得懂。

最接近 Periscopic 那種「每個資料點畫成一個人」的做法，研究者叫它 anthropographics（擬人化資料圖；站內的整理見〈[插畫、隱喻與主視覺](/posts/design/2026-12-10-infographic-illustration-metaphor)〉）。Boy 等人 2017 年在 CHI 發表的[七個實驗](http://visualizingrights.org/pdf/showing-people-behind-data.pdf)，用敘利亞人道危機的故事比較擬人化圖和一般圖表（例如圓餅圖），量讀者的同理心和捐款分配。作者原本預期擬人化會贏，結果寫的是「出乎我們預期，擬人化圖與標準圖表對同理心與利他行為的效果非常接近」。Morais 等人 2021 年用大樣本、資訊更豐富的擬人化圖再測一次，結論是[效果「至多很小」](https://anthropographics.github.io/)，小到要很大的樣本才量得出來。

所以「把資料畫得有情緒，讀者會更在乎」這件事，目前的實驗只能說效果很小或測不到。Periscopic 那張圖可能打動了很多人，但書裡沒有提到任何拿它和長條圖比較的讀者測試。

### 把人畫成人形，也可能畫錯

Dhawka、He 與 Willett 2022 年的[論文](https://arxiv.org/abs/2210.02660)從另一個方向延伸了這本書的批評。她們檢視以弱勢群體為主題的擬人化圖，找出三個問題：第一，人形圖示把弱勢群體畫成一模一樣的小人。第二，把「被邊緣化」當成選題條件，讓這些群體只以受苦者的身分出現。第三，對資料的背景交代不足。她們也指出，做這些圖的設計師與記者很少來自被畫的群體。這正是第 1 章的特權盲點，發生在一種本來想喚起同理的圖上。

### 不確定性的動畫指針

第 3 章也讚揚紐約時報 2016 年大選夜那支會抖動的勝率指針，說它示範了當時表達不確定性的最佳做法。讀者罵它不負責任，作者認為這「大概和選舉結果比較有關，和視覺化倫理比較無關」。後半句是作者的判斷，書裡沒有讀者資料支撐。有實驗支持的是另一種動畫：系列〈[把機率畫成可以數的東西](/posts/design/2026-12-10-infographic-countable-probability)〉提到的 HOPs，一次只播一種可能結果，在比較兩個數值的題目上讀者答得比較準。動畫能幫讀者感受到不確定，但「讓人焦慮」和「讓人讀對」要分開驗證。

### 三種批評，各自改一個做報表的習慣

- **視角以美國為中心**：Zhasmina Tacheva 2022 年的[評論](https://journals.sagepub.com/doi/full/10.1177/20539517221112901)認為，七個原則是西方視角，壓迫的形式一直在變，固定守則跟不上。做報表時，別把書裡的種族、性別分類直接套上；先問在你這份資料裡，誰決定分類、誰最容易被漏掉。
- **書說服不了不信的人**：Elizabeth Garbee 的[書評](https://issues.org/doing-the-work-data-feminism-review/)問，這本書到底寫給誰。要說服主管或客戶，靠的是像 Darden 那張長條圖一樣攤開具體差距，不是引用原則。
- **把情緒寫成「女性」的方式**：有[讀者覺得](https://www.memria.org/blog/book-review-data-feminism-by-catherine-d-ignazio-and-lauren-f-klein)第 3 章像是換了包裝的刻板印象。用人名、個人故事讓圖打動人是一個選項，要不要用，看讀者需要做什麼判斷。

### 作者自己的更新

Klein 與 D'Ignazio 2024 年在 FAccT 發表〈[Data Feminism for AI](https://arxiv.org/abs/2405.01286)〉，把七個原則套到 AI 研究，並提出兩個可能的新原則：環境影響與同意。後者直接延續第 4 章「拒絕被計數」的討論：訓練資料裡的社群貼文、家庭照片、原創作品，作者有沒有同意被收進去。她們也提到，美國墮胎權被推翻之後，個人資料被拿來對付尋求墮胎的人。「誰會受害」這一問，比 2020 年寫書時更具體。

## 這本書今天還值得讀嗎

值得，但要知道它是哪一種書。它是論證與案例集，不是實驗報告。拿它來找「情緒化的圖比較有效」的證據會落空；拿它來找做圖前該問的問題，很少有書做得比它好。全文免費，官網除了英文還有西班牙文與波斯文譯本。只想讀和圖有關的部分，讀第 3、4、6 章，加上導論的七原則清單就夠了。

書裡的例子也會過期。做槍擊死亡動畫的 Periscopic 在 2025 年結束營業，見〈[消失的圖表團隊（2021–2026）](/posts/design/2026-12-10-infographic-disappearing-graphics-teams)〉。引用書中作品給同事看之前，先確認連結和作品還在。

## 問題要往前推到資料進來之前

多數做圖建議從讀者出發：要讓人記住還是看懂、哪條規則有實驗支持。這些都預設資料已經在那裡。這本書問的是更早的事：資料進來之前排除了誰。它的原則多半是作者主張，做過實驗的少數幾項效果比書寫的弱；但下面三個問題只是做圖前的檢查清單，不需要實驗背書。

## 做圖前的三個問題

把書濃縮成三個問題，放在選圖型之前：

1. **資料是誰的？** 寫下這份資料由誰蒐集、為了什麼目的，分類欄位有哪些選項。看表單原本長什麼樣子：哪些人沒有一格可以勾？哪些人可以勾，但有理由不勾？
2. **誰會被看見？** 沒有資料的群組，在圖上畫成灰色或在圖說寫一句「這份資料只有男女兩類」，不要讓它悄悄消失。反過來，某個分組只有幾個人時，先想想公開之後他們的隱私保不保得住、會不會被認出來，韓國動線那篇的「自己反推一次」可以直接套用。
3. **誰會受害？** 寫三版標題：一版中性、一版點出問題、一版把主詞放在占優勢的一方。看哪一版沒有把問題寫成弱勢群體自己的缺陷，最後遮住標題只看圖：長條、座標軸和圖說能不能支持標題那句話？三版的圖一樣時，先淘汰講得比資料多的標題，例如資料只有相關，標題卻寫成因果。剩下的版本裡，選主詞放在拿到優勢那一方、又沒有超出資料的那一版。

今晚就能做的事：打開你最近做的一張和「人」有關的圖，例如使用者分布、員工組成、客訴分類。回到原始表單或資料庫欄位，數一下性別、年齡、地區這些欄位各有幾個選項，有沒有「不想回答」。在圖說下面加一行「這份資料沒有計入：＿＿」，填得出來就填；填不出來，代表你還不知道這份資料排除了誰，明天先去問蒐集資料的人。

## 參考資料

- D'Ignazio, C., & Klein, L. F. (2020). [*Data Feminism*](https://data-feminism.mitpress.mit.edu/). MIT Press（開放取用版，CC BY 4.0）
  - [Introduction: Why Data Science Needs Feminism](https://data-feminism.mitpress.mit.edu/pub/frfa9szd)
  - [1. The Power Chapter](https://data-feminism.mitpress.mit.edu/pub/vi8obxh7)
  - [2. Collect, Analyze, Imagine, Teach](https://data-feminism.mitpress.mit.edu/pub/ei7cogfn)
  - [3. On Rational, Scientific, Objective Viewpoints from Mythical, Imaginary, Impossible Standpoints](https://data-feminism.mitpress.mit.edu/pub/5evfe9yd)
  - [4. "What Gets Counted Counts"](https://data-feminism.mitpress.mit.edu/pub/h1w0nbqp)
  - [5. Unicorns, Janitors, Ninjas, Wizards, and Rock Stars](https://data-feminism.mitpress.mit.edu/pub/2wu7aft8)
  - [6. The Numbers Don't Speak for Themselves](https://data-feminism.mitpress.mit.edu/pub/czq9dfs5)
  - [7. Show Your Work](https://data-feminism.mitpress.mit.edu/pub/0vgzaln4)
  - [Conclusion: Now Let's Multiply](https://data-feminism.mitpress.mit.edu/pub/a1ao95xs)
- Boy, J., Pandey, A. V., Emerson, J., Satterthwaite, M., Nov, O., & Bertini, E. (2017). [Showing People Behind Data: Does Anthropomorphizing Visualizations Elicit More Empathy for Human Rights Data?](http://visualizingrights.org/pdf/showing-people-behind-data.pdf) CHI 2017
- Morais, L., Jansen, Y., Andrade, N., & Dragicevic, P. (2021). [Can Anthropographics Promote Prosociality? A Review and Large-Sample Study](https://anthropographics.github.io/)（作者配套網站，含摘要、預註冊與分析）. CHI 2021
- Dhawka, P., He, H. A., & Willett, W. (2022). [Representing Marginalized Populations: Challenges in Anthropographics](https://arxiv.org/abs/2210.02660)（arXiv:2210.02660）. IEEE VIS 2022 Workshop on Visualization for Social Good
- Tacheva, Z. (2022). [Taking a critical look at the critical turn in data science: From "data feminism" to transnational feminist data science](https://journals.sagepub.com/doi/full/10.1177/20539517221112901). *Big Data & Society*
- Garbee, E. (2020). [Doing the Work](https://issues.org/doing-the-work-data-feminism-review/)（書評）. *Issues in Science and Technology*
- Memria. (2024). [Book Review: Data Feminism by Catherine D'Ignazio and Lauren F. Klein](https://www.memria.org/blog/book-review-data-feminism-by-catherine-d-ignazio-and-lauren-f-klein)
- Klein, L. F., & D'Ignazio, C. (2024). [Data Feminism for AI](https://arxiv.org/abs/2405.01286)（arXiv:2405.01286）. FAccT 2024
- 本系列：〈[公開資訊什麼時候會變成指認](/posts/design/2026-12-10-infographic-korea-routes-health-code)〉、〈[圖表標題要寫結論嗎](/posts/design/2026-12-10-infographic-conclusion-titles)〉、〈[裝飾圖表比較好記嗎](/posts/design/2026-12-10-infographic-bateman-useful-junk)〉、〈[好記的圖長什麼樣](/posts/design/2026-12-10-infographic-borkin-memorability)〉、〈[把機率畫成可以數的東西](/posts/design/2026-12-10-infographic-countable-probability)〉、〈[消失的圖表團隊（2021–2026）](/posts/design/2026-12-10-infographic-disappearing-graphics-teams)〉、〈[讓重點跳出來](/posts/design/2026-12-10-infographic-focus-over-declutter)〉
