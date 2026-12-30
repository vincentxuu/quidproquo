---
title: "「一張圖救了倫敦」是真的嗎：Snow 霍亂地圖、挑戰者號散佈圖，與圖在決策裡真正的位置"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, history, statistics]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 57
tldr: "Snow 在 1854 年 9 月 8 日說服教區拆掉 Broad Street 幫浦的把手，那張有名的霍亂地圖要到 12 月才第一次公開，而他自己的表格顯示，每日新發病例在拆把手前就從 143 降到 12。挑戰者號那張「畫了就能阻止發射」的散佈圖，是 Tufte 在 1997 年事後畫的，當年的工程師指出，它混用了氣溫與 O 形環溫度，用的溫度資料他們當晚也拿不到。引用「一張圖改變歷史」之前，先排出圖、決策、結果的時間順序。"
description: "導讀兩個最常被拿來證明「好圖能救命」的故事：John Snow 1854 年的 Broad Street 霍亂地圖，和 Edward Tufte 在《Visual Explanations》裡為挑戰者號重畫的 O 形環散佈圖。對照 Snow 原著、Brody 等人 2000 年的史料考證、Koch 的地圖研究、Rogers 委員會報告與 Boisjoly 等人 2002 年的反駁，拆開時間順序、拆把手前已在下降的病例數、同一份點資料畫出不同結論，以及圖在兩次決策裡實際扮演的角色。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-snow-cholera-challenger-en)

資料視覺化有兩個最常被講的故事。第一個：1854 年倫敦爆發霍亂，醫生 John Snow 把死亡地點畫在地圖上，看出死者圍著一座水井幫浦，叫人拆掉幫浦把手，疫情就停了。第二個：1986 年太空梭挑戰者號發射前一晚，工程師手上有溫度和 O 形環損傷的資料，卻沒畫成一張散佈圖。如果畫了，七名太空人就不會死。

兩個故事都被寫進教科書與設計課，也常被拿來說服主管「圖很重要」。這篇回到一手材料去對。霍亂這邊讀 Snow 的原著、Brody 等人在《Lancet》的史料考證，和地理學者 Tom Koch 的地圖研究。挑戰者號這邊讀總統調查委員會（Rogers 委員會）的報告、Tufte 的原章，以及當年工程師 Roger Boisjoly 共同署名的反駁。

讀完你應該能在引用任何「一張圖改變歷史」的故事前，先排出三個日期：圖什麼時候畫出來、決策什麼時候做、結果什麼時候開始變。這兩個故事的日期一排出來，故事就不一樣了。

## 1854 年 Broad Street：事情的順序

當時倫敦的主流理論是瘴氣說：霍亂由腐敗物散發的臭氣傳播。Snow 是倫敦的醫生，1849 年就出版《[On the Mode of Communication of Cholera](https://www.gutenberg.org/cache/epub/72894/pg72894-images.html)》初版。他主張霍亂是腸道疾病，病原從嘴巴進入，靠被污水污染的飲水傳到遠處。1854 年他正在南倫敦做另一項研究，比較兩家自來水公司供水的家戶死亡率：一家的取水口在污染河段，一家已經移到上游。

8 月 31 日夜裡，蘇活區 Broad Street 一帶突然爆發霍亂。Snow 在原著裡寫，以 Broad Street 和 Cambridge Street 的路口為中心，兩百五十碼內十天就死了五百多人。最嚴重的幾條街，居民逃走了大半。

接下來的順序，照 Snow 自己的記述與 [Brody 等人 2000 年的考證](https://johnsnow.matrix.msu.edu/documentUploads/15-78-160/15-78-160-22-2000-07-Snowflakes-Map-making.pdf)：

| 日期 | 發生什麼事 |
|---|---|
| 1854-09-03 | Snow 檢查 Broad Street 幫浦的水，看到的雜質很少，他還不敢下結論 |
| 09-05 | 他向登記總署要到這一區的霍亂死亡名單，挨家去問死者喝哪裡的水 |
| 09-07 晚上 | 他向聖詹姆斯教區的濟貧委員會報告：除了常喝這座幫浦的人，這一帶沒有特別的疫情 |
| 09-08 | 教區照他的建議拆掉幫浦把手 |
| 9 月下旬 | 下水道委員會的工程師 Edmund Cooper 畫出第一張死亡點地圖，結論是下水道與疫情無關 |
| 12-04 | Snow 在倫敦流行病學會第一次展示他的霍亂點地圖 |
| 1855 年 1 月 | 原著第二版出版，附上這張地圖 |
| 1855 年 4 月 | 牧師 Henry Whitehead 查出最早的病例：40 號一名嬰兒，母親把洗尿布的水倒進離井只有幾呎的排水道 |

說服教區拆把手的，是 Snow 挨家訪問的結果。他找到的反例也靠訪問解釋。有十名死者住得比較靠近別座幫浦，其中五家說他們偏好專程去 Broad Street 打水，另有三個是在附近上學的小孩。Brody 等人寫：Snow 向教區報告時「neither said nor alluded to the idea that a map had been instrumental」，完全沒提到地圖。

![John Snow 1854 年 Broad Street 霍亂死亡地圖：街道平面圖上，每一筆死亡用一條黑色短槓疊在死者住處，Broad Street 幫浦附近的黑槓最密](https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Snow-cholera-map-1.jpg/1280px-Snow-cholera-map-1.jpg)

*John Snow，Broad Street 一帶霍亂死亡地圖，收於《On the Mode of Communication of Cholera》第二版（1855）。每條黑槓代表一筆死亡。公有領域，[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Snow-cholera-map-1.jpg)。*

## 流傳版本怎麼說

Brody 等人在文章開頭引了一段典型講法，出自 1997 年一本公共衛生回憶錄。故事裡，Snow「sat down one afternoon with a map of London」，標出死者住處，看出死亡都集中在 Golden Square 一帶。於是他去拆了幫浦把手，「Once the pump was out of commission, the epidemic abated」。

拿這段跟上面的時間表一項一項對：

- **「看了地圖才有假說」**：Snow 的水源假說 1849 年就寫成書，比這次疫情早五年。他懷疑那座幫浦，是從理論推出來的，不是看地圖看出來的。
- **「看了地圖才拆把手」**：把手 9 月 8 日拆。Brody 等人查到，Snow 到 12 月才畫出地圖，12 月 4 日第一次展示，中間隔了將近三個月。
- **「拆了把手，疫情就停了」**：下一節細看。

這套講法還有更早的源頭。地理學者 E. W. Gilbert 在 1958 年寫，拆把手之後「the incidence of new cases ceased almost at once」。Tufte 在《The Visual Display of Quantitative Information》第一版照抄了這句。Tufte 後來在 1997 年的《[Visual Explanations](https://library.stlawu.edu/system/files/2021-02/tufte-visual-and-statistical.pdf)》第 2 章自己點出這件事，並修正了說法。

## 拆把手之前，病例就在下降

Snow 在原著第 49 頁列了一張逐日表，記每天的新發病例與死亡。新發病例在 9 月 1 日達到高峰 143 例，之後每天都在減少；拆把手那天剩 12 例。Snow 自己寫得很直白：

> the attacks had so far diminished before the use of the water was stopped, that it is impossible to decide whether the well still contained the cholera poison in an active state

（在停用這口井之前，發病數已經降得很低，無法判斷井水當時還有沒有毒性。）

他也提了下降的另一個原因：居民大量逃走，剩下能被感染的人變少了。

Tufte 在《Visual Explanations》裡用同一張表示範時間序列怎麼騙人。逐日畫，拆把手前後的曲線是同一條平滑的下坡。改成按週加總，從 9 月 8 日切開，週死亡數就從 458 掉到 112，看起來像拆把手立刻見效。他的結論是：週期怎麼切，圖就長什麼樣，「a sign that we are seeing method not reality」。有疑慮時，就畫最細的原始資料，看加總改變了什麼。

拆把手可能還是有用的。Tufte 寫，它至少防止了疫情再起；他引用的流行病學者 Bradford Hill 1955 年也說，把手留著大概還會多死一些人。但它不是讓疫情結束的那個轉折點。

## 同一份點資料，三種結論

如果「把死亡標在地圖上就看得出原因」，那麼 1854 年秋天畫過地圖的人應該都會得到同一個答案。Brody 等人對照了三組地圖，結果不是這樣：

- **Cooper 的下水道地圖（9 月）**：比 Snow 早畫，標了 316 筆死亡。Cooper 要回答的是「下水道的排氣孔會不會散播霍亂」，看完地圖，結論是不會，原因是房子髒、排水差。他沒注意到 Broad Street 幫浦附近的聚集。
- **衛生總署的地圖**：比 Snow 的更精確，連 Whitehead 查到的嬰兒病例都畫進去了。總署的科學調查委員會看完，仍然否定幫浦說，認為是某種集中的大氣毒素。
- **教區報告的版本**：同一張底圖，支持 Snow 的教區委員會加畫了一個以幫浦為圓心、半徑 210 碼的圓，當作「霍亂區」。這個圓正好送給瘴氣派一個論點：權威 Edmund Parkes 看 Snow 的地圖，就說死亡大致呈圓形、從中心向外變少，更像空氣擴散。

Snow 的修訂版沒有畫圓，而是畫一條不規則的虛線，圈出「走路到 Broad Street 幫浦比到其他幫浦近」的範圍。這條線對應的是他的假說：人會走去最近的幫浦打水。Brody 等人的結論是：

> the mere act of seeing data arranged graphically in space yields no new understanding without the support of a pathological theory

（光是把資料排在空間裡，如果沒有一套疾病怎麼傳播的理論撐著，不會帶來新的理解。）

邊界怎麼畫，取決於畫的人相信哪個假說。系列〈[框、線、箭頭不是裝飾](/posts/design/2026-12-10-infographic-boxes-lines-arrows)〉講的是同一件事。一個框、一條線，讀者會讀成「這些是同一組」，畫之前要先想清楚它代表什麼主張。

## 地圖是說明圖、論證，還是被後人改寫的圖示

史學界對「地圖在 Snow 的研究裡算什麼」並沒有完全一致的看法。

**Brody 一派**認為地圖是說明用的。Snow 的修訂版地圖加了步行距離的邊界，報告文字也跟著改。Brody 等人認為這表示他畫圖是為了把已經得出的推論講給別人聽，「illustrative rather than investigative」。Penelope Hawe 2025 年在《[BMJ Medicine](https://pmc.ncbi.nlm.nih.gov/articles/PMC12458779/)》的評論沿用這個判斷，並補上後半段。衛生總署的委員會沒有被說服；倫敦下水道大改是十多年後的事，靠的是整個衛生運動。

**Koch** 在 2004 年的〈[The Map as Intent](https://www.academia.edu/50344455/The_Map_as_Intent_Variations_on_the_Theme_of_John_Snow)〉從另一個角度切入。他指出 Snow 自己把地圖叫做「diagram of the topography of the outbreak」。地圖上留著釀酒廠、濟貧院這些「例外」地點，文字逐一解釋。釀酒廠就在 Broad Street 上，工人幾乎沒人得病，因為廠裡有自己的井，工人還配給麥芽酒。濟貧院被病例包圍，五百多名院民卻只死了五人，因為院內也有井。

Koch 接著比對後來被傳頌的那張圖，發現大家看到的多半不是 Snow 的原圖。Gilbert 1958 年重畫時，把黑槓改成圓點、幫浦改成叉叉，刪掉釀酒廠、濟貧院與許多街道。Tufte 在《The Visual Display of Quantitative Information》把這張重畫版當成「Dr. John Snow 的地圖」刊出，之後的教科書又一路沿用。圖越改越乾淨，最後只剩「很多死亡、一座幫浦」這一句話。

Koch 與 Denike 在 2010 年的論文又往回拉一些。他們認為說地圖「只是插圖」也不對，地圖本身是一份空間論證；Snow 說服不了同時代的人，問題出在資料處理，不在地圖。這篇我們只讀到摘要。說法有分歧，時間順序卻沒有爭議：Snow 先有假說、先拆把手，地圖是後來才畫的，「看地圖看出答案」這個情節不成立。

## 1986 年挑戰者號：發射前一晚

太空梭兩側各有一支固體燃料助推火箭，由 Morton Thiokol 公司製造。火箭分段組裝，每個接縫用兩圈橡膠 O 形環密封。點火瞬間接縫會被撐開，O 形環要靠彈性立刻把縫隙封住；如果沒封好，高溫燃氣會從旁邊竄過去，這叫 blow-by。

發射前一天，預報隔天早上只有華氏 26 到 29 度（攝氏零下兩三度），比之前任何一次發射都冷。Thiokol 的工程師在當晚的電話會議上，用 13 張手寫和打字的圖表反對發射。他們的依據是前一年 1 月那次發射：當時是最冷的一次，也是 blow-by 最嚴重的一次，O 形環溫度推算約華氏 53 度（約攝氏 12 度）。他們建議，O 形環溫度低於這個數字就不要飛。

依 [Rogers 委員會報告第五章](https://history.nasa.gov/rogersrep/v1ch5.htm)，接下來的事是這樣：

- NASA 馬歇爾中心的 George Hardy 說他對這個建議感到「appalled」（震驚），NASA 方面也質疑數據。
- Thiokol 管理層要求離線討論幾分鐘。
- 討論中，Thiokol 的 Mason 要負責工程的 Bob Lund「take off his engineering hat and put on his management hat」。
- 管理層改口支持發射，工程師沒有被徵詢。Thiokol 的 Kilminster 回到線上，唸出手寫的支持發射理由。

Lund 事後作證，那晚角色反過來了：「We had to prove to them that we weren't ready」。過去是廠商要證明火箭能飛，那晚變成他們要證明火箭不能飛，而他們證明不了。

1 月 28 日早上，挑戰者號升空 73 秒後解體。委員會的結論是發射決策有缺陷。做決定的人不知道 Thiokol 最初的書面反對，也不知道工程師在管理層改口後仍然反對。委員會寫，如果他們知道所有事實，「it is highly unlikely that they would have decided to launch」。

## 「畫成散佈圖就好了」最早是誰說的

把所有飛行畫在一起的論點，最早出自委員會，比 Tufte 早了十一年。[報告第六章](https://history.nasa.gov/rogersrep/v1ch6.htm)指出，那晚比較的只有「出過問題的飛行」，在這些飛行裡，溫度高低看不出規律。把沒出問題的飛行也放進來，差異就出現了：O 形環溫度在華氏 63 度以下的四次飛行全部出問題，66 度以上的二十次只有三次。委員會在同一頁並排了兩張圖，結論寫成：

> A careful analysis of the flight history of O-ring performance would have revealed the correlation of O-ring damage and low temperature. Neither NASA nor Thiokol carried out such an analysis

![Rogers 委員會報告第 146 頁的兩張圖：上圖只畫有 O 形環熱損傷的飛行，點散在 53 到 75 度之間看不出規律；下圖加上沒有損傷的飛行，沒有損傷的點全部集中在較暖的一側](https://www.nasa.gov/wp-content/uploads/static/history/rogersrep/v1p146.jpg)

*Rogers 委員會報告第一卷第 146 頁，圖 6（上，只有出問題的飛行）與圖 7（下，所有飛行）。美國政府出版品，[NASA History Office](https://history.nasa.gov/rogersrep/v1ch6.htm)。*

Tufte 1997 年在《Visual Explanations》第 2 章把這個論點推得更遠。這一章的主張是「Clear and precise seeing becomes as one with clear and precise thinking」：資料呈現得清楚，和因果想得清楚，是同一件事。他把 Snow 當成正面例子、挑戰者號當成反面例子並排。他說那晚的圖表「there is a scandalous discrepancy between the intellectual tasks at hand and the images created to serve those tasks」，又說工程師「had the correct theory and they were thinking causally, but they were not displaying causally」。他的比喻是：這就像 Snow 忽略了沒有霍亂的地區和那些地區的幫浦。

他自己編了一個 O 形環損傷指數，把之前所有發射依溫度畫成散佈圖。橫軸一路延伸到預報的低溫，讓讀者看見這次發射離過去的經驗有多遠。依 Robison 等人引用的原文，他最後寫：如果畫出正確的散佈圖或資料表，「no one would have dared to risk the Challenger in such cold weather」。

## 當年的工程師怎麼反駁

2002 年，倫理學者 Wade Robison 與 Roger Boisjoly 等人在《Science and Engineering Ethics》發表〈[Representation and Misrepresentation](https://people.rit.edu/wlrgsh/FINRobison.pdf)〉。Boisjoly 就是那晚在會議上反對發射的工程師之一。他們的批評有三點：

1. **用了當晚拿不到的資料**。工程師當時只知道兩次飛行的 O 形環溫度，就是華氏 53 度與 75 度那兩次，都是事後推算出來的。Boisjoly 在前一年 9 月列過需要的資料清單，其中就有各次發射的氣溫，但工程師要的資料一項都沒拿到。
2. **把兩種溫度混在一起**。氣溫不等於 O 形環溫度。53 度那次發射，當時氣溫是 64 度；75 度那次，氣溫是 78 度。Tufte 散佈圖的橫軸標的是「接縫溫度」，實際上混用了兩種數字。
3. **縱軸量錯了東西**。工程師擔心的是 O 形環在低溫下封不住、燃氣直接竄過去；Tufte 的指數比較在意 O 形環被高溫燒掉了多少（燒蝕）。前者代表密封失效，後者是封住之後被燒薄。Tufte 的損傷指數把燒蝕、受熱、blow-by 加在一起，模糊了真正的危險訊號。

他們的結論是：用 Tufte 自己的標準檢查，這張圖也「fatally flawed」。工程師當晚的論點是「這次發射遠遠超出我們的實地經驗」，不是一條迴歸線。資料視覺化研究者 Robert Kosara 在 2011 年整理這篇論文，標題直接寫〈[Tufte and the truth about the Challenger](https://eagereyes.org/blog/2011/tufte-and-the-truth-about-the-challenger)〉。他補了一句：那晚的決定本來就不是照事實做的，是 NASA 給 Thiokol 管理層壓力；脈絡沒搞懂，畫出來的圖再漂亮也沒有意義。

Tufte 這一邊的論點也站得住一部分。1989 年，統計學者 Dalal、Fowlkes 與 Hoadley 在《[Journal of the American Statistical Association](https://doi.org/10.1080/01621459.1989.10478858)》用事故前的飛行資料重算風險。他們估計，在發射當天的低溫下，至少一個接縫完全失效的機率至少 13%。他們說這份分析只用「information available prior to the Challenger launch」。兩邊合起來看：溫度和損傷的關係，從當時已有的飛行紀錄算得出來，委員會也是這樣認定的。但這些資料散在組織裡，當晚做圖的工程師手上沒有，他們要過卻沒拿到。「工程師畫錯圖害死太空人」這個說法，把組織的失誤算到了做圖的人頭上。

## 圖在兩次決策裡實際做了什麼

兩個故事並排，可以看出圖在決策裡的實際位置。

在 Broad Street，讓教區拆把手的是挨家訪問的證據，地圖三個月後才出現，當時也沒說服衛生總署。在挑戰者號，工程師的結論其實是對的，連 Tufte 都承認他們「had reached the right conclusion」。推翻他們的是舉證責任被倒過來：工程師得證明火箭會出事，否則就發射。

這不代表圖不重要。Snow 的地圖讓後人看見他的論證，Tufte 示範的「把沒出事的案例也畫進來」至今仍是好方法，委員會的圖 7 也證明了這一點。但圖改變決策，要有人在對的時間點拿到它、看懂它，而且願意照它做。看懂是設計的事；在對的時間拿到、願意照做，是組織的事。挑戰者號那晚，工程師拿不到資料，本身就是組織的問題。

Tufte 在同一章其實寫過一段很準的提醒。每個領域講挑戰者號，都會說「if only the engineers and managers had the skills of field X」，這件事就不會發生。管理學院講團體迷思，統計學講風險評估，社會學講組織常規。資料視覺化把它講成「圖畫錯了」，也是同一種講法。這兩個故事流傳得這麼廣，部分原因是它們讓做圖的人覺得自己的工作能救命。醫學史學者 Margaret Pelling 對 Snow 故事的評語也類似：它把公共衛生講成一個人、一個動作就能解決的事（Hawe 2025 轉述）。

看懂了，也不一定會被採納。系列開頭〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉分開了三種目標：被點開、被記住、被看懂。這兩個案例補上第四段路：就算圖被看懂了，決策還是由人和制度做出來的。

## 引用「一張圖改變歷史」之前，先排三個日期

下次你想在簡報或文章裡用這類故事，先回答三題：

1. **圖什麼時候出現？** 決策前、決策後，還是很多年後別人重畫的？Snow 的地圖晚了將近三個月，Tufte 的散佈圖晚了十一年。
2. **結果在介入前就已經在變了嗎？** 找最細的原始資料畫一次，別只看週報或年報。Broad Street 的病例在拆把手前就在下降。
3. **畫圖的人用的資料，當時的人拿得到嗎？** 事後重畫常偷用事後才有的資訊，也常把定義不同的數字放在同一軸上。

今晚就能做的事：找一個你常引用的「靠一張圖做成決定」的例子，產品會議、新聞、教科書都可以。寫一個三列的表，分別填「圖出現的日期」「決策的日期」「結果開始變化的日期」，每一格附上來源。三格填不滿，這個故事就先別用；三格的順序跟故事講的不一樣，就照實際順序重講。

如果你要重畫別人的名圖，在圖說裡多寫一句：「這張圖用了哪些當時做決定的人手上沒有的資料」。注意「資料當時已經存在」和「做決定的人拿得到」是兩回事，挑戰者號就卡在這裡。

## 參考資料

- [Snow, J. (1855). On the Mode of Communication of Cholera, 2nd ed.（Project Gutenberg 全文）](https://www.gutenberg.org/cache/epub/72894/pg72894-images.html)
- [Snow, J. (1855). On the Mode of Communication of Cholera（Michigan State University John Snow Archive 原書掃描）](https://johnsnow.matrix.msu.edu/work.php/id=15-78-52/)
- [Brody, H., Rip, M. R., Vinten-Johansen, P., Paneth, N., & Rachman, S. (2000). Map-making and myth-making in Broad Street: the London cholera epidemic, 1854. The Lancet, 356, 64–68](https://johnsnow.matrix.msu.edu/documentUploads/15-78-160/15-78-160-22-2000-07-Snowflakes-Map-making.pdf)
- [Koch, T. (2004). The Map as Intent: Variations on the Theme of John Snow. Cartographica, 39(4), 1–14](https://www.academia.edu/50344455/The_Map_as_Intent_Variations_on_the_Theme_of_John_Snow)
- [Koch, T., & Denike, K. (2010). Essential, Illustrative, or … Just Propaganda? Rethinking John Snow's Broad Street Map. Cartographica, 45(1), 19–31（只讀摘要）](https://doi.org/10.3138/carto.45.1.19)
- [Hawe, P. (2025). The critical importance of design decisions in case studies. BMJ Medicine, 4(1), e001986](https://pmc.ncbi.nlm.nih.gov/articles/PMC12458779/)
- [Tufte, E. R. (1997). Visual Explanations，第 2 章 Visual and Statistical Thinking（St. Lawrence University 圖書館課程掃描）](https://library.stlawu.edu/system/files/2021-02/tufte-visual-and-statistical.pdf)
- [Tufte, E. R. (1997). Visual Explanations，挑戰者號一節（Columbia University 課程讀物）](https://datavis.cs.columbia.edu/files/readings/Tufte_VisualExplanations-Shuttle-Excerpt.pdf)
- [Report of the Presidential Commission on the Space Shuttle Challenger Accident (1986), Vol. 1, Chapter V](https://history.nasa.gov/rogersrep/v1ch5.htm)
- [Report of the Presidential Commission on the Space Shuttle Challenger Accident (1986), Vol. 1, Chapter VI](https://history.nasa.gov/rogersrep/v1ch6.htm)
- [Robison, W., Boisjoly, R., Hoeker, D., & Young, S. (2002). Representation and Misrepresentation: Tufte and the Morton Thiokol Engineers on the Challenger. Science and Engineering Ethics, 8, 59–81](https://people.rit.edu/wlrgsh/FINRobison.pdf)
- [Dalal, S. R., Fowlkes, E. B., & Hoadley, B. (1989). Risk Analysis of the Space Shuttle: Pre-Challenger Prediction of Failure. JASA, 84(408), 945–957](https://doi.org/10.1080/01621459.1989.10478858)
- [Kosara, R. (2011). Tufte and the truth about the Challenger. eagereyes](https://eagereyes.org/blog/2011/tufte-and-the-truth-about-the-challenger)
- [Snow 霍亂地圖（Wikimedia Commons）](https://commons.wikimedia.org/wiki/File:Snow-cholera-map-1.jpg)
- [被點開、被記住、被看懂是三件事（本系列）](/posts/design/2026-12-10-infographic-click-remember-understand)
- [框、線、箭頭不是裝飾（本系列）](/posts/design/2026-12-10-infographic-boxes-lines-arrows)
