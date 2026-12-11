---
title: "Minard、Nightingale、Playfair 今天還讀得懂嗎：三張名圖的原始目的、2025 年重考與溫度線爭議"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, history, statistics]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 11
tldr: "2025 年一份 54 人的預印本實驗，把三張 19 世紀名圖交給今天的讀者作答：Nightingale 的極座標面積圖正確率約九成，Minard 的拿破崙行軍圖只有約三成，改成小倍數折線後接近六成，Playfair 的貿易圖被改成雙軸反而掉到約五成。看到名圖時，先分開問它當時要說服誰，以及今天的讀者能不能從它查到數字。"
description: "導讀三張被當成經典的統計圖：Playfair 1786 年的東印度貿易圖、Nightingale 1858–59 年的死因圖、Minard 1869 年的拿破崙行軍圖。各自當時要說服誰，2025 年 He 的重考實驗怎麼設計、量到什麼、能說到哪裡，Minard 溫度線讓讀者以為大軍是凍死的史料爭議，以及重畫名圖前要先確認的事。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-minard-nightingale-playfair-en)

1983 年，Edward Tufte 在《The Visual Display of Quantitative Information》裡說 Charles Minard 的拿破崙行軍圖「may well be the best statistical graphic ever drawn」（可能是史上最好的統計圖）。藝術史學者 Richard Taws 指出，這句話之後被[所有研究者「faithfully」照抄](https://discovery.ucl.ac.uk/id/eprint/10122749/)。這張圖常和 Florence Nightingale 的死因圖、William Playfair 的貿易圖並列，當成資料視覺化的開山之作。

2025 年 11 月，一份 arXiv 預印本[〈Do Nineteenth-Century Graphics Still Work for Today's Readers?〉](https://arxiv.org/abs/2511.12510)（arXiv:2511.12510）把這三張圖拿去考 54 位今天的讀者。結果三張圖走向三個方向：Nightingale 怎麼改都好讀，Minard 的原圖只答對約三成，Playfair 被「現代化」之後反而變差。

讀完你應該能在看到任何一張「名圖」時，分開問兩件事：它當時的目的是什麼，今天的讀者能不能從它讀到你要他讀的東西。這兩題的答案常常不一樣。

## 三張圖，各自要說服誰

三張圖都是說服用的圖，但說服的對象和要讀者帶走的東西不同。這決定了它們後來在實驗裡的表現。

### Playfair 1786：給沒空看表格的大人物

![Playfair 東印度進出口圖：兩條曲線分別是進口與出口，同一個縱軸，兩線之間塗色標著 BALANCE AGAINST ENGLAND](https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/1786_Playfair_-_3_Export_%26_Import_to_and_from_the_East_Indies_from_the_year_1700_to_1780.jpg/1280px-1786_Playfair_-_3_Export_%26_Import_to_and_from_the_East_Indies_from_the_year_1700_to_1780.jpg)

*William Playfair，〈Exports & Imports to and from the East Indies〉，《The Commercial and Political Atlas》第三版（1801）。公有領域，[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:1786_Playfair_-_3_Export_%26_Import_to_and_from_the_East_Indies_from_the_year_1700_to_1780.jpg)。*

Playfair 在 1786 年出版《商業與政治圖集》，用折線畫英國與各地的進出口。這張東印度圖只有兩條線：進口和出口，共用同一個以百萬英鎊為單位的縱軸。兩線之間塗了顏色，寫著「BALANCE AGAINST ENGLAND」（對英國不利的差額）。讀者不用查任何數字，就看得出哪一年開始逆差、逆差有多大。

Playfair 在[圖集序言](https://archive.org/details/PLAYFAIRWilliam1801TheCommercialandPoliticalAtlas)講得很直接。仔細看完一張數字表的人，只會留下「a very faint and partial idea」，像「a figure imprinted on sand」很快就被抹掉。而且「Men of high rank, or active business, can only pay attention to general outlines」。他要的是讓忙碌的決策者記住大致走勢，精確度只要「as near accuracy as is in any way useful」就好。

### Nightingale 1858–59：證明疫病死亡可以避免

![Nightingale 的 Diagram of the Causes of Mortality in the Army in the East：左右兩個由楔形組成的圓，右邊是第一年，左邊是第二年，藍色是可預防的疾病死亡](https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Nightingale-mortality.jpg/1280px-Nightingale-mortality.jpg)

*Florence Nightingale，〈Diagram of the Causes of Mortality in the Army in the East〉，1858。公有領域，[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nightingale-mortality.jpg)（原件藏 David Rumsey 地圖典藏）。*

這張圖畫的是克里米亞戰爭期間英軍每月的死亡率，分成三種死因：藍色是可預防的傳染病，紅色是戰傷，黑色是其他。右邊的圓是第一年（1854 年 4 月到 1855 年 3 月），左邊是第二年，每個月一塊楔形。圖左下的說明寫明「The Areas of the blue, red, & black wedges are each measured from the centre」：數值對應的是**面積**，不是半徑。

一般常叫它「coxcomb」（雞冠圖），這個名字其實是誤傳。Nightingale 的傳記作者 Hugh Small 查過她的書信：[「coxcomb」是她對自己那本彩色小冊子的稱呼](https://www.york.ac.uk/depts/maths/histstat/small.htm)。後來一本 1914 年的傳記，才第一次把這個詞套到這張圖上。她更早的一版「蝙蝠翼」圖確實會誤導：數值是半徑長度，看起來卻像面積，她自己加了勘誤條，後來才改成現在這版。

Small 在 [2010 年的演講稿](https://florence-nightingale-avenging-angel.co.uk/Nightingale_Hockey_Stick.pdf)說明了她為什麼不畫成長條圖。這張圖 1859 年 1 月第一次公開出版，要反駁英格蘭首席醫官 John Simon「傳染病死亡實際上無法避免」的說法。她要讀者比較的是衛生委員會抵達**前後兩年**，而長條圖會讓人逐月比較；第一年一月的死亡率高得嚇人，畫成長條會讓人以為是冬天害的。改用面積，等於把數值開根號，極端值被壓下來；分成兩個圓，前後兩年就並排了。Small 的結論是：「your graphic should support the message, the whole message, and nothing but the message」。

### Minard 1869：退休工程師的反戰圖

![Minard 的拿破崙 1812 年俄國戰役圖：一條由左往右變細的淺色帶代表進軍，一條黑色細帶代表撤退，下方是撤退期間的氣溫折線](https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Minard.png/1280px-Minard.png)

*Charles Joseph Minard，〈Carte figurative des pertes successives en hommes de l'Armée Française dans la campagne de Russie 1812–1813〉，1869。公有領域，[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Minard.png)（頁面有圖例全文與英譯）。*

Minard 是法國土木工程師，退休後才大量畫統計地圖。這張圖畫拿破崙 1812 年進攻俄國：帶子的寬度代表人數，一公釐一萬人；淺色是往莫斯科的進軍，黑色是撤退。依圖上的數字，大軍從 422,000 人出發，到莫斯科剩 100,000，回到出發的河邊只剩 10,000。下方一條折線畫撤退時的氣溫，用細線連到帶子上對應的地點。

統計史學者 Michael Friendly 的[〈Visions and Re-Visions of Charles Joseph Minard〉](https://friendly.github.io/papers/jebs.pdf)指出兩件事。第一，Minard 刻意犧牲地理精確度，讓地圖去配合資料，所以他把這類圖叫做「cartes figuratives et approximatives」（示意且近似的地圖）。第二，他轉引 Minard 的同事 Chevallier 寫的悼文。悼文說，這張圖和同一張紙上的漢尼拔遠征圖，讓人「bitter reflections on the human cost of the thirst for military glory」。Minard 畫完十個月後，就因普魯士軍隊逼近而逃離巴黎。這是一張反戰的論證圖，不是一張讓人查兵力數字的表。

## 2025 年的重考：54 人、三張圖、九個版本

這份實驗由 Yingke He 一個人完成，2025 年 11 月放上 arXiv，目前只有預印本，沒有期刊或會議版本。設計是這樣的：

- **材料**：三組資料各做三個版本。原圖的重繪版（受試者看的是重畫的，不是原始石版畫），加上兩個依知覺研究重新設計的現代版本。Nightingale 改成堆疊長條圖和熱圖；Playfair 改成雙軸折線和另一個現代版本；Minard 改成小倍數折線（拆成一排刻度相同、並列的小折線圖）和分組長條圖。
- **題目**：每組資料三題四選一，難度遞增：查一個數值、找出一個規律、做一個推論。
- **分派**：每人三組資料都做，但每組只看一個版本。兩組受試者合計，每個版本有 18 人作答。
- **量測**：正確率、作答時間，以及每組做完後的主觀工作負荷（用常見的 NASA-TLX 負荷問卷裡心智、時間、努力、挫折四項，各 1 到 10 分）。

結果整理如下，數字是論文用統計模型（混合效果模型）估出的正確率，已校正每位受試者程度不同，不是直接數答對人數：

| 圖 | 原圖重繪 | 現代版本 | 另一個現代版本 |
|---|---|---|---|
| Nightingale | 約 90% | 約 90%（堆疊長條，作答較快） | 約 90%，略低（熱圖） |
| Playfair | 超過 75% | 約 50%（雙軸） | 超過 75% |
| Minard | 約 30% | 接近 60%（小倍數折線） | 介於兩者之間（分組長條） |

三張圖的結局各不相同：

**Minard 讀不出數字。** 原圖只答對約三成，改成小倍數折線後接近六成。作者認為，原圖靠「width along curved paths」（沿彎曲路徑的寬度）傳達人數，人眼判讀這種通道很不準。改版則把數值放回共同刻度上的位置或長度。但改版沒有讓作答變快，而且不論哪個版本，Minard 這組資料的工作負荷都比另外兩組高出約 6 分（滿分 10）。

**Nightingale 怎麼改都好讀。** 面積和角度在知覺研究裡也是判讀較不準的通道，這張圖卻三個版本都在九成上下，工作負荷最低。作者歸因於「任務對齊」：題目問的是季節變化，而一年一圈的圓形剛好對應季節循環。

**Playfair 被改壞了。** 原版兩條線共用一個縱軸，比較進出口很直接。改成雙軸後，兩條線各用一個刻度，讀者要在左右兩個刻度之間來回對照，正確率掉到約一半。另一個現代版本則和原版差不多。

## 這個實驗能說到哪裡

直接拿這三張原圖和改版做對照的實驗很少，這是其中之一，方向也和知覺研究的老結論一致。但它撐不起「Minard 是一張爛圖」這種結論，原因有四個，作者自己在限制段也寫了大半：

- **樣本小而且同質**。54 人平均 25 歲，多是大學生或碩士生，圖表經驗多在中等以上。每個版本只有 18 人作答。
- **第二組是看過結果才加的**。原本 27 人都照 Nightingale→Playfair→Minard 的順序作答，作者看到 Minard 很低，才另找 27 人倒過來做，檢查是不是順序造成的。檢查結果是順序沒有改變改版的效果，但 Minard 原圖放第一個時確實更差。
- **只考查值和推論**。題目都有標準答案。Minard 想讓人記住的戰爭代價、Nightingale 想說服的政策方向，都不在題目裡。作者也承認沒測「exploratory, or narrative uses」（探索與敘事用途）。
- **改版只是眾多可能之一**。換一個設計師重畫，結果可能不同。

所以這份實驗能說的是：**今天的讀者想從 Minard 原圖查出某個數字，很難；把名圖改成雙軸，可能更糟**。它沒有量 Minard 當初要達成的事。

## Minard 的溫度線：讓讀者以為大軍是凍死的

Minard 這張圖另一個長期的爭議，跟讀者能不能查值無關，而是它引導讀者得出的因果。

溫度線只畫在撤退那一段。原圖的圖例列出的資料來源之一，是「Jacob 的未出版日記」，Jacob 自 10 月 28 日起任軍中藥劑師。溫度線從 10 月 18 日、大軍撤出莫斯科前後才開始，進軍途中一個氣溫都沒有。圖上撤退段氣溫一路掉到列氏零下 30 度（攝氏零下 37.5 度），配上越來越細的黑帶，讀者很自然會讀成「大軍凍死在俄國的冬天」。

但用圖上自己的數字算，大軍在抵達莫斯科前就少了七成多，損失大半發生在夏秋的進軍途中。Small 在 1998 年的會議論文寫得最直白：溫度圖「misleadingly suggests that Napoleon's army froze to death」。他還提到，Nightingale 本人研究過這場災難，結論是拿破崙的軍隊和多數軍隊一樣死於疾病。地圖學者 Menno-Jan Kraak 花了兩年研究這張圖，他的[〈The best map ever?〉](https://doi.org/10.1080/23729333.2021.1909404)也說，戰鬥死亡只占兵力減少的一小部分，飢餓、疾病和逃兵占得更多；Taws 補充，進軍途中熱衰竭、飢餓和疾病就讓大軍折損三分之二。

撤退段本身也不只是寒冷。2025 年 [Current Biology 的一篇古 DNA 研究](https://doi.org/10.1016/j.cub.2025.09.047)分析維爾紐斯 13 名死於撤退的士兵牙齒，找到副傷寒和回歸熱的病原體。作者自己強調只有 13 人，撤退中的死亡是疲勞、寒冷、飢餓和感染加在一起。

溫度資料本身也有疑點。Friendly 引用統計學者 Leland Wilkinson 重畫這張圖時發現的異常：溫度圖上 12 月 6 日和 7 日兩個點相隔太遠，等於大軍一天走了超過 50 英里，不太可能。

這不代表 Minard 有意誤導，他要表達的是戰爭的代價，不是死因分析。問題出在讀者身上：Robert Kosara 在 [2012 年的文章](https://eagereyes.org/blog/2012/storytelling-minard-vs-nightingale)說，地圖讓人很容易沿著路線自己補上故事，「We are incredibly creative at filling in the blanks」，這也會導致「misinterpretation and wrong conclusions」。圖上畫了溫度、沒畫疾病，讀者就補上了「凍死」。

## 目的不同，分數就不同

把這些材料放在一起，同一張圖會得到相反的評價：

- Kosara 認為 Minard 遠比 Nightingale 好講故事，因為有地圖可以讓讀者「走一遍」；2025 年的實驗卻量到 Nightingale 好讀、Minard 難讀。兩邊量的是不同的東西，一個是故事吸引力，一個是查值正確率。
- Kraak 用「在哪裡、是什麼、什麼時候」一系列問題考 Minard 的圖，波羅金諾會戰在哪、在莫斯科停了多久，圖都答不出來。他的結論仍是「one of the best maps ever made」，因為「It has probably never been designed with the purpose to answer these detailed questions」。
- Nightingale 的圖撐住，靠的是她選形式時就想清楚讀者要做哪個比較，圓形本身沒有特別的優勢。Playfair 的原版也是如此。

這正好接上系列開頭[〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉](/posts/design/2026-12-10-infographic-click-remember-understand)的區分。Minard 的圖要的是讓人感受戰爭的代價，這一點實驗沒有量；在「被看懂、查得到數字」上它表現很差，還會讓讀者帶走一個錯的因果。「史上最好」這種評語沒有說是對哪個目標而言，所以無法驗證。至於 Playfair，他當年想讓忙碌的人一眼看出走勢；現代改版加了第二個刻度，反而毀了他原本做對的事。

## 看到名圖時，先問兩個問題

下次在課本、簡報或社群貼文看到「經典範例」，或你打算重畫一張名圖時：

1. **它當時要讀者做什麼？** 去找原作者自己的說明：圖例、序言、出版脈絡。Nightingale 要的是比較前後兩年，Playfair 要的是讓忙人看出走勢，Minard 要的是讓人感受戰爭的代價。
2. **你的讀者要從它做什麼？** 如果你要讀者查數字或比大小，就照那個任務重新檢查編碼：數值有沒有放在共同刻度上，兩條要比較的線是不是用同一個軸。

今晚就能做的事：打開你最近做的一張圖，在旁邊寫一句「這張圖要讀者帶走的那一件事」，再寫一題有標準答案的問題，找一個沒看過的人作答。如果他答對了，卻帶走一個你沒畫、他自己補上的因果（像 Minard 的「凍死」），就在圖上把那個因果講清楚，或把引人誤會的元素拿掉。如果你打算把一張圖「現代化」，先確認原版的兩條線是不是本來就共用一個軸；是的話，別改成雙軸。

## 自我檢查

**情境一：** 同事在簡報裡放了 Minard 的原圖，標題寫「看，這就是好的資料視覺化」，接著要聽眾從圖上說出拿破崙在哪一段損失最多人。

<details>
<summary>參考答案</summary>

圖的目的和任務對不上。Minard 的原圖適合傳達戰爭的代價，但讀者要靠沿彎曲路徑的帶寬比大小，2025 年的實驗裡原圖查值只答對約三成。若任務是「哪一段損失最多」，改成依時間排的小倍數折線或長條圖，或至少在帶子上標出數字。還要提醒聽眾，溫度線只畫了撤退段，損失大半發生在進軍途中。

</details>

**情境二：** 你要畫公司兩條產品線的月營收，一條是幾百萬，一條是幾十萬。設計師建議用雙軸，讓兩條線看起來一樣高。

<details>
<summary>參考答案</summary>

先問讀者要比什麼。要比兩條線的大小，就放在同一個軸上，Playfair 的原版就是這樣做，而改成雙軸的版本正確率掉到約一半。要比各自的成長趨勢，改成兩張並排、刻度各自標清楚的小圖，或畫成相對基期的成長率，共用一個軸。雙軸圖上兩條線誰高誰低、在哪裡交叉，取決於你怎麼設定兩個刻度，不是資料本身。

</details>

**情境三：** 你看到一篇文章說「Nightingale 的玫瑰圖是誤導圖表的經典，圓形圖都不該用」。

<details>
<summary>參考答案</summary>

這句話把兩張圖混在一起了。真正有問題的是她更早的「蝙蝠翼」圖，用半徑代表數值卻看起來像面積，她自己加了勘誤條。後來的版本用面積編碼，而且是為了「比較前後兩年、壓低第一個冬天的極端值」刻意選的；2025 年的實驗裡它和堆疊長條圖一樣好讀。該問的是「讀者要比較什麼」，而不是「圓形圖好不好」。

</details>

系列裡談怎麼依讀者的判斷選形式、Bertin 的視覺變數那兩篇，可以和這篇搭配讀。

## 參考資料

- [He, Y. (2025). Do Nineteenth-Century Graphics Still Work for Today's Readers? arXiv:2511.12510](https://arxiv.org/abs/2511.12510)
- [Friendly, M. (2002). Visions and Re-Visions of Charles Joseph Minard. Journal of Educational and Behavioral Statistics, 27(1), 31–51](https://friendly.github.io/papers/jebs.pdf)
- [Kraak, M.-J. (2021). The best map ever? International Journal of Cartography, 7(2)](https://doi.org/10.1080/23729333.2021.1909404)
- [Kraak, M.-J. (2014). Mapping Time: Illustrated by Minard's Map of Napoleon's Russian Campaign of 1812，第 2 章試閱（Esri Press）](https://www.esri.com/content/dam/esrisites/en-us/esri-press/book-pages/sample-page/mapping-time-illustrated-minards-map-napoleons-russian-campaign-1812.pdf)
- [Taws, R. (2021). Death from Above in Minard's Napoleon Map. Grey Room 83（UCL 典藏預印本）](https://discovery.ucl.ac.uk/id/eprint/10122749/)
- [Small, H. (1998). Florence Nightingale's Statistical Diagrams. Stats & Lamps Research Conference](https://www.york.ac.uk/depts/maths/histstat/small.htm)
- [Small, H. (2010). Florence Nightingale's Hockey Stick: The Real Message of her Rose Diagram. Royal Statistical Society](https://florence-nightingale-avenging-angel.co.uk/Nightingale_Hockey_Stick.pdf)
- [Kosara, R. (2012). Storytelling: Minard vs. Nightingale. eagereyes](https://eagereyes.org/blog/2012/storytelling-minard-vs-nightingale)
- [Barbieri, R. et al. (2025). Paratyphoid fever and relapsing fever in 1812 Napoleon's devastated army. Current Biology](https://doi.org/10.1016/j.cub.2025.09.047)
- [Playfair, W. (1801). The Commercial and Political Atlas, 3rd ed.（Internet Archive）](https://archive.org/details/PLAYFAIRWilliam1801TheCommercialandPoliticalAtlas)
- [Minard 原圖與圖例轉錄（Wikimedia Commons）](https://commons.wikimedia.org/wiki/File:Minard.png)
- [Nightingale 死因圖（Wikimedia Commons）](https://commons.wikimedia.org/wiki/File:Nightingale-mortality.jpg)
- [Playfair 東印度進出口圖（Wikimedia Commons）](https://commons.wikimedia.org/wiki/File:1786_Playfair_-_3_Export_%26_Import_to_and_from_the_East_Indies_from_the_year_1700_to_1780.jpg)
- [被點開、被記住、被看懂是三件事（本系列）](/posts/design/2026-12-10-infographic-click-remember-understand)
