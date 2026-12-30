---
title: "「一百人裡八人」真的比百分比好懂嗎：Gigerenzer《Risk Savvy》的自然頻率、圖示陣列與重做爭議"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, probability, user-research]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 47
tldr: "Gigerenzer 在《Risk Savvy》提倡把條件機率改寫成自然頻率（每 1,000 人有幾人…），讓醫師和病患更容易算對檢驗結果；2016 年 Pighin 等人的重做說好處是計分假象，Gigerenzer 團隊反駁對方把「估得高於 50%」都算成答對。做風險圖可留下兩件事：數字附上參照群體，圖示陣列做完找人估一次數字，看會不會高估。"
description: "導讀 Gerd Gigerenzer《Risk Savvy》（機率陷阱）的核心主張：風險素養、參照群體、自然頻率與圖示陣列；對照 Pighin 等 2016 的重做、McDowell 等 2018 對「50% 切分」的反駁，以及 2024 年圖示陣列高估實驗，整理成做風險圖時可用的檢查與測試。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-gigerenzer-risk-savvy-en)

2014 年，德國心理學家 [Gerd Gigerenzer](https://en.wikipedia.org/wiki/Gerd_Gigerenzer) 出版《[Risk Savvy: How to Make Good Decisions](https://www.penguinrandomhouse.com/books/309675/risk-savvy-by-gerd-gigerenzer)》（Viking／Penguin）。中文版《機率陷阱：從購物、保險到用藥，如何作出最萬無一失的選擇？》2015 年由商周出版。這不是統計教科書，是一本替「風險素養」請命的書。作者認為一般人不是天生讀不懂風險，是學校只教確定性的數學、沒教不確定的統計；許多專家也從沒學好怎麼把風險講給別人懂。他的工具很簡單：數字要說清楚「百分之幾的什麼」，必要時把條件機率改寫成自然頻率。算得出機率的風險靠統計思考，算不出來的未知靠直覺與經驗法則。

這篇沒有讀《Risk Savvy》全書。出版社 [Penguin Random House 的官方頁面](https://www.penguinrandomhouse.com/books/309675/risk-savvy-by-gerd-gigerenzer)只公開開頭試閱（第一章與第二章一部分）。本文依據的是這份試閱與書介、兩篇公開書評（[Jason Collins](https://blog.jcx.au/posts/nudging-citizens-to-be-risk-savvy) 2014 與 [Gene Ng 在泛科學](https://pansci.asia/archives/82151) 2015），以及 Gigerenzer 本人公開的期刊文章（如 [2003 年 BMJ 的〈Simple tools for understanding risks〉](https://pmc.ncbi.nlm.nih.gov/articles/PMC200816/)）。另外納入質疑自然頻率的重做論文和 Gigerenzer 團隊的回應。所以只談書的核心主張與它引起的討論，不談章節細節。

對做圖的人，這本書值得讀的理由在別處：它把風險溝通的問題往前推了一步。讀者讀錯數字，常常問題不在腦子，而在格式把算術藏起來，或沒說清楚百分比是什麼的百分比。讀完你可以做兩件事。第一，把圖上的風險數字補上參照群體。第二，把條件機率改寫成「每 1,000 人裡幾人」，做完圖示陣列後找幾個人估一次「機會大概幾 %」，看他們會不會高估。這篇要回答的也是那個問題：自然頻率真的比百分比好懂嗎，被重做之後還剩下多少。

## Gigerenzer 想證明什麼：人不是笨，是風險素養沒被教

出版社公開的試閱裡，Gigerenzer 開場先把矛頭指向教育：

> People aren't stupid. The problem is that our educational system has an amazing blind spot concerning risk literacy.

意思是人們不是笨，問題在教育體系對「風險素養」有個大盲點：學校教孩子確定性的數學（幾何、三角函數），卻不教不確定的數學（統計思考）。他把這叫風險文盲社會，主張風險素養該像讀寫一樣，從國小教到法學院、醫學院。

他同時拒絕另一種流行說法：人是「可預測地不理性」的，需要少數清醒的專家在背後輕推（nudge）一把。試閱裡他直接寫「我的故事不一樣」，結論是「每個人都可以學會面對風險與不確定」。這個立場不是只出現在書裡。他在 2015 年的期刊文章〈[On the Supposed Evidence for Libertarian Paternalism](https://pmc.ncbi.nlm.nih.gov/articles/PMC4512281/)〉摘要寫：「我們幾乎教不會」這種說法缺乏證據，還把輕推之外真正的替代方案擋掉了——教人變成 risk savvy。兩篇獨立書評對書的主軸也講同一件事。Jason Collins 說 Gigerenzer 認為人們可以受教育、懂風險，並主張在學校推風險素養課程。泛科學的 Gene Ng 說，這本書要告訴我們許多專家包括醫師、律師、財務顧問都比想像中更容易誤解統計數字，作者認為徹底解決的辦法是教育，在中小學就加入統計相關課程。

書裡最實用的一句工具，試閱中短短幾個字：

> Always ask for the reference class: Percent of what?

永遠要問參照群體：是「什麼的」百分之幾。試閱舉例，明天降雨機率 30% 可能是三成的時間在下、三成的面積在下，或三成的日子會下雨。醫師說服用抗憂鬱藥有三到五成機會出現性功能問題，病人以為是每次性接觸的三到五成，醫師想的卻是病人之中的三到五成。藥廠說避孕藥讓血栓風險「增加一倍」，聽起來很嚇人，實際是同一群人裡從每七千人一人變成兩人。分母、族群、時間範圍沒講，數字就還沒講完。

## 自然頻率為什麼能讓醫師答對：同一道篩檢題的兩種寫法

Gigerenzer 更常被拿來談的是第二組工具：把條件機率改寫成自然頻率。條件機率是把資訊正規化到不同的分母上；自然頻率則保留原本的共同分母，讀者只要做加法和除法。看 Gigerenzer 與 Adrian Edwards 2003 年[在 BMJ 這篇文章](https://pmc.ncbi.nlm.nih.gov/articles/PMC200816/)給的例子：

| 寫法 | 題目 |
|---|---|
| 條件機率 | 女性有乳癌的機率是 0.8%。如果她有乳癌，乳房攝影陽性的機率是 90%；如果她沒有乳癌，陽性的機率是 7%。一位女性陽性了，她真的得病的機率是多少？ |
| 自然頻率 | 每 1,000 位女性有 8 位有乳癌。這 8 位裡有 7 位乳房攝影陽性；沒乳癌的 992 位裡有 70 位也陽性。陽性的女性裡，有多少真的得病？ |

兩段資訊幾乎一樣，第二段卻只要把兩組陽性人數加起來，就知道陽性的人裡大約 9%（7/77）真的有病。第一段得自己把盛行率重新塞回算式，用貝氏定理算條件機率。少了這一步，人就會拿敏感度，或「敏感度減假陽性率」當答案。自然頻率之所以叫「自然」，是因為它保留自然抽樣時各類人數在原族群裡的樣子，不必先正規化再還原。

這不是紙上談兵。同一篇 BMJ 文章回顧一項醫師實驗：讓平均執業十多年的醫師看同一道乳癌篩檢題，一半拿到條件機率版本，答案從 1% 到 90% 都有，很少人接近正確答案；另一半拿到自然頻率版本，多數答對或很接近。2009 年，Galesic、Gigerenzer 與 Straubinger [再把醫療篩檢題拿給高齡者和年輕成人](http://library.mpib-berlin.mpg.de/ft/mg/MG_Natural_2009.pdf)，沒先上課：條件機率版本只有少數人至少答對一題，自然頻率版本則超過一半，數學能力較低的人也不例外。

要注意這項研究的計分方式：研究者把[「低於 5%」都算準確](http://library.mpib-berlin.mpg.de/ft/mg/MG_Natural_2009.pdf)，理由是現實中只要能知道「大約很低、可以放心」就夠了。這個寬鬆的門檻，後來成了重做研究的箭靶。

## 重做怎麼失敗：Pighin 的兩個研究與「50% 切分」

2016 年，Pighin、Gonzalez、Savadori 與 Girotto 在《Medical Decision Making》發表〈[Natural Frequencies Do Not Foster Public Understanding of Medical Test Results](https://doi.org/10.1177/0272989X16640785)〉，結局是兩年後被同刊的論文反駁。先說重做團隊自己的主張。Pighin 的論文沒有公開全文，以下第一層來自摘要：他們認為過去的證據顯示自然頻率最多只幫到五分之一的人，只有一份研究報出大好處，於是重做那一份；研究一把先前的好處歸因於計分假象，研究二則說自然頻率可能引出與標準答案衝突的評估，反而在單次事件機率較少發生。

第二個研究用哪一題、怎麼計分，要看 Gigerenzer 團隊 2018 年[同刊回應〈Natural Frequencies Do Foster Public Understanding of Medical Tests〉](https://pure.mpg.de/rest/items/item_2587891_9/component/file_3565904/content)對它的描述。Pighin 等人用的是唐氏症絨毛膜取樣檢查這道題：每一萬個胎兒有十五個有唐氏症，有病的全部驗出陽性，沒病的近一萬人中有十個偽陽性。驗出陽性的人裡真有唐氏症的比例是六成。他們提出一套 McDowell 等人稱為「50% 切分」的評分：受試者估的數只要高於 50%，就歸成「支持唐氏症假設」，也就是站到正確答案那一邊。

McDowell、Galesic 與 Gigerenzer 的反駁分三層。

第一層，50% 切分把明顯的錯誤算成理解。在條件機率那組，最多人答的數字是把敏感度減掉假陽性率（99.9%），其次是只看了敏感度的 100%；超過一半的人把機率答成九成九以上，自然頻率組卻一個都沒有。用這套切分，Pighin 把條件機率組七成以上算成「理解正確假設」，其實他們大多數是把機率誇大成確定。McDowell 等人說，這項研究真正有趣的發現是條件機率會讓人產生「確定性錯覺」，而不是自然頻率沒用。

第二層，把同一套切分拿去跑其他題目，結論就反過來。回應重分析了另外二十一道貝氏推論題（十九道來自 Häfenbrädl 與 Hoffrage 的學生與經理資料，兩道來自 Galesic 等人的實驗），自然頻率在十九道上被歸類為理解的比例高於條件機率。再改用「平均絕對偏差」（每個人估的值離正確答案平均差幾個百分點）看二十二道題，自然頻率在二十道離答案較近。

第三層是團隊自己承認的例外與保留。在 Pighin 的絨毛膜取樣題上，改用平均絕對偏差看，自然頻率組反而離正確答案較遠（47.6 對 40.0 個百分點）；二十二道題裡唯二例外之一就是這題。McDowell 等人也同意「怎麼把一個估計歸類為貝氏或非貝氏」是真問題，建議直接問受試者的推論或選擇，或收放聲思考的口述紀錄來看過程，不要只看答案對不對；回應文章並列出二十多年跨醫師、醫學生、陪審員、孕婦與高中生的研究，多數顯示自然頻率組正確比例較高。

回到那個問題：重做後剩多少？在醫療檢驗的推論題上，主要效果還在：自然頻率的優勢跨年齡、跨數學能力，重做團隊沒能推翻它；但「好懂」不是一個開關，用低於 5% 都算對、用過 50% 就過關、用離正確值多遠，看到的差距不一樣。原本的寬鬆計分確實會放大效果，換成較嚴格的偏差來看，優勢縮小且不是每一題都贏。這也正是做圖的人會遇到的問題：你的驗收題目和計分方式，決定了你會看到多少「讀者看懂了」。

## 圖示陣列不是萬靈丹：排列和後果多嚴重會讓讀者高估

Gigerenzer 與同事也推圖示陣列。Galesic、Garcia-Retamero 與 Gigerenzer 2009 年的實驗顯示，把風險畫成 100 個小人的圖示陣列，能讓數學能力低和高的人都讀得更準；但他們同時看到副作用：圖示呈現的風險看起來比純數字輕微，換成 1,000 格又會看起來嚴重一些。那篇實驗的細節與格數怎麼影響感受，見〈[把機率畫成可以數的東西：圖示陣列、quantile dotplot、HOPs 與降雨機率](/posts/design/2026-12-10-infographic-countable-probability)〉。

圖示陣列還有一個容易被忽略的變數：怎麼排。2024 年 Nagaya 與 Shimizu 在《Acta Psychologica》[〈Probability overestimation induced by icon arrays〉](https://doi.org/10.1016/j.actpsy.2024.104352)做了兩個研究，合計一千多人（這篇未公開全文，以下為摘要所述）。他們同時操弄塗色圖示的排列方式與塗色代表的後果嚴重度，發現兩者會以相加的方式造成讀者的知覺偏誤：當塗色的圖示隨機分散、而它代表的後果又嚴重時，讀者會高估圖示陣列表示的機率。摘要說，這既確認了先前研究的穩定性，也進一步說明圖示陣列在什麼條件下會把風險放大。

所以在圖示陣列裡，把有事的圖示按固定順序集中排，不要隨機撒；後果嚴重的圖（死亡、中風、重症）更要在意這一點。圖示陣列不是「畫了就比百分比好」的免測金牌。Gigerenzer 自己在 2003 年的 BMJ 文章就提醒過，圖片式的風險表示同樣可以被操縱：換參照群體、換格式，同一組數字看起來可以差很多。

## 這本書今天還值不值得讀：輕推之爭與證據的邊界

值得，當成一本風險素養的宣言來讀，而不是當成設計手冊或證據總集。

它的價值有一部分在修辭與例子。Jason Collins 的書評雖然對這本書有不少批評，也說 Gigerenzer 拆解大型癌症組織怎麼呈現風險那一段很好看，自然頻率的主張有說服力。泛科學的書評則指出這本書對台灣讀者的實用面：書裡舉的醫師、律師、財務顧問、政府官員誤讀統計的例子，提醒我們專家並沒有比一般人免疫。

批評也集中在同一處。Collins 認為這本書最弱的部分有兩塊：一是 Gigerenzer 對輕推的長期論戰，他主張自己的建議——把資訊和選項用不同方式呈現——其實也落在輕推的範圍裡，說對方「以為人教不會」有點像打了稻草人；二是書中替直覺與經驗法則辯護的段落，不少靠故事與成功者自述，有倖存者偏差的風險。這兩點提醒讀者怎麼定位這本書：關於自然頻率的醫療檢驗研究，背後有二十多年的實驗與重做攻防，是真戰場；關於直覺、經驗法則與「要不要輕推」的討論，是作者公開表達的立場與學術論戰，Gigerenzer 2015 年的論文也顯示他對此有正式回應，不是一時抱怨。

對做資訊圖表的人，還有一個限制要知道：這本書教你的是選對資訊格式、把為什麼講清楚，沒有告訴你哪一張圖對哪一群讀者最安全。它甚至由作者自己示範了警訊：格式能幫人算對，也能因為排列、格數與族群設定把人的感覺帶往另一邊。2016 年的重做與 2024 年的圖示陣列研究，剛好補上書沒有處理的那塊——怎麼驗收讀者真的讀對，而且沒有被帶高或帶低。

## 對資訊圖表設計多懂了什麼：格式會改變算術，驗收要量偏差

這個系列一直在分一條規則是哪一種：有實驗支持、只是業界共識，還是作者主張。Gigerenzer 這本書剛好把前兩種揉在一起，值得分開拿。

第一，**「自然頻率比條件機率好懂」有實驗基礎，但好懂要看你怎麼量**。它在醫療檢驗題上跨年齡與數學能力成立，被重做後仍站得住；可是「理解」的門檻一改，效果大小就變。門檻設成低於 5% 都算對會放大好處，設成 50% 以上都算對會把答成 100% 的錯誤放進來。所以驗收圖表時，除了問「你看懂了嗎」，要設計一個有正確答案的估計題，記下離正確值多遠、偏哪個方向；要測決定就另外問決定。怎麼把回憶、理解與行為分開量，見〈[被點開、被記住、被看懂是三件事：互動數、回憶、理解題與行為各量什麼](/posts/design/2026-12-10-infographic-click-remember-understand)〉。

第二，**參照群體是風險數字的基本單位，不是註腳**。同一個陽性預測值，少了盛行率和檢驗的準確度就沒有意義；同一個降雨機率，少了「什麼的百分之幾」就只剩誤會。圖上把「每 1,000 人」和篩檢族群寫出來，比換哪一種圖表類型更優先。範圍圖與不確定性的說法，可以接〈[颶風錐與颱風潛勢圖：二十年被讀錯的官方圖](/posts/design/2026-12-10-infographic-hurricane-cone-typhoon)〉與〈[不確定性怎麼說，讀者才不會讀成確定：Spiegelhalter《The Art of Uncertainty》與《The Art of Statistics》的公開章節、「likely」到底幾成，與加上數字範圍會不會失去信任](/posts/design/2026-12-10-infographic-spiegelhalter-uncertainty)〉。

第三，**圖示陣列是設計變數，不是安全牌**。格數、排列、後果嚴重度都會推動讀者的估計；同一份報告裡比較不同風險要用同樣格數，嚴重後果的圖要避免把塗色圖示隨機撒開，然後真的找人測一次他們估的數字。做得對，它幫低數學能力的人也讀得準；做得隨便，它會讓嚴重的事被看得比實際更常發生。

## 今晚就能做：把一張風險圖改成自然頻率，再測一次讀者估多少

找一張你最近做的風險、機率或醫療檢驗圖，照順序改：

1. **先補上「百分之幾的什麼」**。把相對風險改寫成同一群人的絕對數字，例如「每 1,000 人裡，從 6 人降到 5 人」；寫不出分母與族群，先別畫。
2. **把條件機率改成自然頻率句**。不要只寫敏感度和假陽性率，寫「每一千人裡十人有病，其中八人驗出陽性；沒病的 990 人裡 99 人也驗出陽性」。讀者只要把兩組陽性加起來，就知道陽性者裡大約 7.5%（8/107）真的得病。
3. **圖示陣列照順序排，不要隨機撒**。塗色的圖示集中或按固定順序排；同一份報告用同樣格數；後果嚴重的圖再加一句明確的文字摘要。
4. **測數字，不只測「好不好懂」**。找三個人看五秒，請他們寫下「機會大約幾 %」或「1,000 人裡幾人」。分別記三件事：離正確值多遠、偏哪個方向、有沒有人答成百分之百。這比問「圖清楚嗎」有用，也比只問「你懂嗎」更能抓到你沒預期的高估。
5. **遇到未知風險，別硬套自然頻率**。書提醒可計算的風險和算不出機率的未知要用不同工具；沒有機率可寫時，就把不知道的是什麼、範圍大概多大講清楚，見〈[不確定性怎麼說，讀者才不會讀成確定：Spiegelhalter《The Art of Uncertainty》與《The Art of Statistics》的公開章節、「likely」到底幾成，與加上數字範圍會不會失去信任](/posts/design/2026-12-10-infographic-spiegelhalter-uncertainty)〉。

## 參考資料

- Gigerenzer, G. (2014). [Risk Savvy: How to Make Good Decisions](https://www.penguinrandomhouse.com/books/309675/risk-savvy-by-gerd-gigerenzer). Viking／Penguin；同頁官方試閱（第一章與第二章部分）與書介。
- 蓋格瑞澤（2015）。《機率陷阱：從購物、保險到用藥，如何作出最萬無一失的選擇？》。商周出版（廖育琳、陳雅莉、陳松筠譯；英文版 *Risk Savvy*）。
- Gigerenzer, G., & Edwards, A. (2003). [Simple tools for understanding risks: from innumeracy to insight](https://pmc.ncbi.nlm.nih.gov/articles/PMC200816/). *BMJ*, 327(7417), 741–744.
- Gigerenzer, G. (2015). [On the Supposed Evidence for Libertarian Paternalism](https://pmc.ncbi.nlm.nih.gov/articles/PMC4512281/). *Review of Philosophy and Psychology*, 6.
- Galesic, M., Gigerenzer, G., & Straubinger, N. (2009). [Natural Frequencies Help Older Adults and People with Low Numeracy to Evaluate Medical Screening Tests](http://library.mpib-berlin.mpg.de/ft/mg/MG_Natural_2009.pdf). *Medical Decision Making*, 29(3), 368–371.
- Galesic, M., Garcia-Retamero, R., & Gigerenzer, G. (2009). [Using Icon Arrays to Communicate Medical Risks: Overcoming Low Numeracy](https://pure.mpg.de/rest/items/item_2099767_4/component/file_2562291/content). *Health Psychology*, 28(2).
- Pighin, S., Gonzalez, M., Savadori, L., & Girotto, V. (2016). [Natural Frequencies Do Not Foster Public Understanding of Medical Test Results](https://doi.org/10.1177/0272989X16640785). *Medical Decision Making*, 36(6), 686–691（未公開全文；本文據摘要）。
- McDowell, M., Galesic, M., & Gigerenzer, G. (2018). [Natural Frequencies Do Foster Public Understanding of Medical Tests: Comment on Pighin, Gonzalez, Savadori, and Girotto (2016)](https://pure.mpg.de/rest/items/item_2587891_9/component/file_3565904/content). *Medical Decision Making*, 38(3), 390–399.
- Nagaya, K., & Shimizu, H. (2024). [Probability overestimation induced by icon arrays](https://doi.org/10.1016/j.actpsy.2024.104352). *Acta Psychologica*, 248, 104352（未公開全文；本文據摘要）。
- Collins, J. (2014-09-10). [Gerd Gigerenzer's Risk Savvy: How to Make Good Decisions](https://blog.jcx.au/posts/nudging-citizens-to-be-risk-savvy)（書評）.
- Gene Ng（2015-07-21）。[【Gene思書齋】機率陷阱的風險](https://pansci.asia/archives/82151)。泛科學（中文版書評）.
- 站內：[把機率畫成可以數的東西：圖示陣列、quantile dotplot、HOPs 與降雨機率](/posts/design/2026-12-10-infographic-countable-probability)；[被點開、被記住、被看懂是三件事：互動數、回憶、理解題與行為各量什麼](/posts/design/2026-12-10-infographic-click-remember-understand)；[颶風錐與颱風潛勢圖：二十年被讀錯的官方圖](/posts/design/2026-12-10-infographic-hurricane-cone-typhoon)；[不確定性怎麼說，讀者才不會讀成確定：Spiegelhalter《The Art of Uncertainty》與《The Art of Statistics》的公開章節、「likely」到底幾成，與加上數字範圍會不會失去信任](/posts/design/2026-12-10-infographic-spiegelhalter-uncertainty)
