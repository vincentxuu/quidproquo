---
title: "資料視覺化宣言怎麼讀：Meeks 三波說、Lupi〈Data Humanism〉、Victor〈Explorable Explanations〉，與兩個互動解說實驗"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, learning-science, user-research]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 101
tldr: "Meeks 的三波說、Lupi 的 Data Humanism、Victor 的 Explorable Explanations 都是主張，文中的支撐是作者自己的作品與經驗，沒有讀者實驗。後來真的被測的只有「互動解說比較會教」：Lo 等人 2023 與 Zhao 等人 2025 都發現讀者讀完有進步，但互動版沒有贏過文字或靜態版。讀宣言時把每句話標成主張、例子或證據，要寫進規則的那幾句，先找三到五位讀者用理解題測過。"
description: "三篇常被引用的資料視覺化宣言導讀：Meeks 2018 的清晰、系統、匯流三波與 2025 年第四波、Lupi 2017〈Data Humanism〉、Victor 2011〈Explorable Explanations〉與 2024 年附記、Bostock〈Visualizing Algorithms〉，以及 Lo 等人 2023、Zhao 等人 2025 兩個互動解說實驗量到什麼，和一套把宣言拆成主張、例子、證據的讀法。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-dataviz-manifestos-en)

做資料視覺化的人，常會在課綱、部落格和研討會演講裡碰到同一批文章。最常見的三篇是 Elijah Meeks 2018 年的〈[Third Wave Data Visualization](https://www.experfy.com/blog/bigdata-cloud/third-wave-data-visualization/)〉、Giorgia Lupi 2017 年的〈[Data Humanism](https://www.printmag.com/article/data-humanism-future-of-data-visualization/)〉、Bret Victor 2011 年的〈[Explorable Explanations](https://worrydream.com/ExplorableExplanations/)〉。三位作者都是做出名作品的實作者。Meeks 寫過 D3 教科書，當時在 Netflix 做內部資料產品；Lupi 是設計公司 Accurat 的共同創辦人；Victor 做互動介面原型。三篇都在說「這個領域該往哪裡走」，也都被當成設計理由引用：「互動讓讀者更懂」「圖表要有人味」「去雜訊已經過時」。

這篇把三篇照原文讀一遍，另外加上一篇受 Victor 影響的文章：Mike Bostock 2014 年的〈[Visualizing Algorithms](https://bost.ocks.org/mike/algorithms/)〉。每篇先講作者主張什麼、舉了什麼例子，再看他們拿什麼支撐，最後看後來有沒有人用實驗檢驗過。三篇裡真的被拿去測的，只有 Victor 這條路線的「互動解說讓讀者學得更好」。而且測的是教學用途，Victor 自己說那不完全是他原本的意思。

讀完之後，你拿到任何一篇宣言，都能把句子分成主張、例子、證據三層，知道哪幾句能直接照做，哪幾句要先測。同事寫的設計原則文件、AI 工具的「最佳實務」清單，也適用同一套讀法。

## 三層讀法：主張、例子、證據

- **主張**：作者希望這個領域變成什麼樣子，通常有「應該」「需要」「我們要」這類字。主張可以很有道理，但它本身不是事實。
- **例子**：作者用來說明主張的作品或案例，多半是自己做的，或是自己挑的成功案例。例子證明「做得到」，不證明「比較好」。
- **證據**：在控制條件下量過讀者，而且結果有可能跟作者想的相反。這種量法才能回答「比較好」。

這套分法對應系列總覽〈[資訊圖表設計：系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)〉裡的證據標示：只有主張和例子的，是「作者主張」；有讀者實驗的，才標「有實驗」。

## Meeks 的三波說：一段歷史分期

Meeks 這篇是 2018 年在 Tapestry 研討會的主題演講，後來改寫成文章。他把電腦時代的資料視覺化分成三波：

| 波 | 核心 | 代表 | Meeks 怎麼評 |
|---|---|---|---|
| 第一波：清晰 | 簡潔、資料一對一對到圖形，中性色加一個強調色，標題用一句話 | Edward Tufte | 留下了好規則，但理想是「一眼讀懂的單張圖」 |
| 第二波：系統 | 把「資料對到位置、長度、顏色」的規則寫成規格，再做成工具 | Leland Wilkinson《The Grammar of Graphics》、D3、ggplot | 工具大量出現，「同時冒出大量假裝成圖表的醜圖」 |
| 第三波：匯流 | 筆記本、儀表板、長篇故事的界線消失，工具也趨同 | Netflix 內部的解說型筆記本 | 他認為正在發生、該主動面對 |

他對業界的批評集中在兩點。第一，業界評選、表揚的，都是為「只看一次」設計的圖。他主張也要研究「設計給人反覆回來看」的圖，例如每天打開的儀表板。第二，評圖的語言只剩知覺精確度，也就是讀者從圖上讀出數值能讀得多準。大家都會說圓餅圖的角度難比，卻說不出為什麼讀者喜歡泡泡。他直接承認「我們也不知道怎麼評估吸引力」。

他拿什麼支撐？主要是自己的經驗。他剛到 Netflix 時以為同事一定會用他做的圖，結果他的儀表板要跟十幾份報表搶注意力。所以團隊改用圖片、動畫和俏皮的配色把人拉進來。他的結論是：「不要圖表垃圾」是好規則，但套得太死也會壞事。他另外引了自己辦的從業人員年度調查，用來說明大家覺得「設計」很重要，卻說不清設計指什麼。

這些都是例子和觀察，不是證據。三波本身也是作者對歷史的分期，沒有資料可以證明它對或錯。它的用處是給人一組詞，方便討論「我們現在獎勵的是哪一種好」。

### 2025 年的第四波，和一句被合併的研究

2025 年，Meeks 和資料視覺化學會（Data Visualization Society）執行長 Amanda Makulec 合寫〈[The 4th Wave](https://nightingaledvs.com/fourth-wave-a-changing-world/)〉，刊在學會的刊物 Nightingale。他們把第四波定為「民主化」：圖表成了大家理解選舉、健康、氣候的方式，生成式 AI 又讓做圖的門檻再降一次。他們說，讀者看到一張圖要先問是誰做的，包括 AI 在其中是幫手還是主力。

這篇也引用了一個實驗，說研究已經證實第一波的部分原則，例如「去雜訊加聚焦」讓圖的重點更好記。連結指向 [Ajani 等人 2021 年的實驗](https://par.nsf.gov/servlets/purl/10350268)。但那個實驗把兩件事拆開量了。只去雜訊，讀者寫出的結論和雜亂版沒有顯著差別（統計上的「顯著」，指差距大到不太像是碰巧）。在去雜訊的圖上再用強調色和一句標註指出重點，讀者才比較會寫出作者要講的結論。實驗細節見〈[讓重點跳出來：聚焦勝過去雜訊，一個重點、一個強調色、其餘灰](/posts/design/2026-12-10-infographic-focus-over-declutter)〉。

宣言引用研究時，常把幾條規則包成一條，再整條掛上「研究已證實」。讀到這種句子，點進去看研究拆開量了哪幾件事，哪一件才有效。

## Lupi〈Data Humanism〉：反對兩個圖示加一個大數字

Lupi 這篇刊在設計雜誌 PRINT，副標是「我們已經過了資訊圖表的高峰」。她批評 2010 年代那波資訊圖表熱，說它把複雜的事情化妝成簡單的樣子：

> the false claim that a couple of pictograms and a few big numbers have the innate power to "simplify complexity."

她也替那一波說了句公道話：它讓一般讀者熟悉了新的圖表語言，第二波才有機會做得更深。她提出四個方向：

- **擁抱複雜**：要讓人看見新東西，就躲不掉一定的視覺複雜度。她主張「密集、不常見的資料視覺化會讓人慢下來」，慢下來的讀者會更重視資料。
- **超越標準圖型**：反對「把資料丟進工具、從建議的圖型裡挑一個、點幾下就完成」。她做新專案時先離開螢幕手繪，「腦中有資料，筆下沒有資料」，先搞懂資料的結構再決定畫法。
- **一定要放進脈絡**：資料是人蒐集的，收了什麼、漏了什麼，決定它能講什麼故事。
- **資料有缺陷，就像人**：「資料驅動」從來不等於「一定正確」，圖上應該畫出不確定性和可能的錯誤。

例子有兩個。一個是 Accurat 和義大利《晚郵報》（Corriere della Sera）週日文化副刊兩年多的合作。每週一個主題，把多個來源疊成一張大圖，讀者先看主結構，再照興趣去看旁邊的細節。另一個是她和 Stefanie Posavec 的 [Dear Data](http://www.dear-data.com/)（書的導讀見〈[《Dear Data》想反對什麼](/posts/design/2026-12-10-infographic-dear-data)〉）。兩人花一年，每週各自記錄一項生活資料，手繪在明信片上寄給對方；第一週的主題是「一週看幾次時間」。

這些例子證明這種做法做得出好作品，也做得出讀者喜歡的作品。但文章裡沒有任何讀者資料，「慢讀讓人更重視資料」是作者的推論，沒有被量過。

後來有些相關研究，量的都不是 Lupi 這句話本身，只是方向接近。有人把資料畫成一個個人形，想讓讀者更有同理心。一系列實驗發現人形圖和一般長條圖的效果非常相似，大樣本重測也只找到很小的效果，見〈[插畫、隱喻與主視覺：值不值得畫，要看畫的是什麼](/posts/design/2026-12-10-infographic-illustration-metaphor)〉。少見的圖型比較好記，但好記不等於看懂，見〈[好記的圖長什麼樣](/posts/design/2026-12-10-infographic-borkin-memorability)〉。Lupi 的四個方向裡，「畫出不確定性」已經有另一批研究在測怎麼畫讀者才讀得對，見〈[把機率畫成可以數的東西](/posts/design/2026-12-10-infographic-countable-probability)〉。「密集的圖讓人慢讀、更重視資料」到現在還是主張。

## Victor〈Explorable Explanations〉：讓讀者改作者的模型

Victor 的文章本身就是互動的。他問：主動的讀者會提問、想其他可能、懷疑作者的假設，甚至懷疑作者可不可信。可是書和網頁只顯示作者的論證，讀者的疑問無處可去。他要把文字從「拿來消化的資訊」變成「拿來思考的環境」。

他示範了三種做法：

- **反應式文件**：一段加州公投提案的分析，提案要對每輛車加收 18 美元換取州立公園免費入園。數字底下有底線，讀者拖動就能改稅額、改適用比例，後面的段落會跟著改寫結論。
- **可探索的例子**：教科書上的數位濾波器，讀者拖動參數就看到六種表示法一起變。拖著拖著會發現，作者寫的頻率公式其實是近似值。
- **脈絡資訊**：一段倡議文說「加州的風力發電裝置容量全美第一」。滑鼠移到「加州」上按一個鍵查維基百科，會看到德州和愛荷華早就超前。

他強調互動本身不是重點。多數互動元件把使用者丟進沙盒，叫他自己想辦法，他說那不叫解說。作者要負起帶路的責任，讀者不想動手時，也要能像一般文章一樣讀完。

他對效果的說法都是推測。例如作者被要求公開模型之後，「也許讀者會學著懷疑沒辦法探索的論證」。又例如讀者總在好奇和懶之間權衡，把查證的成本降低，就會問更多問題。文中沒有任何讀者測試。

### 2024 年的附記：這個詞被用歪了

2024 年 Victor 在原文末尾加了一段附記。他說這個詞流行之後，被用得太廣，好像變成「任何有互動圖的文章」，而且幾乎都是教學用途，這不是他當初的意思。他原本想的是：

> a written argument whose assertions are backed by explorable computational models, whose facts, assumptions, and calculations are all visible and editable

也就是一篇論證，每個斷言背後都有讀者能改的計算模型，事實、假設、計算全部攤開。作者的角色是說服，讀者的角色是批判、反駁，反駁的方式是改模型。他還說自己早就放棄把螢幕當成這種討論的媒介，轉去做 [Dynamicland](https://dynamicland.org/) 的實體空間運算。

### Bostock：把反應式文件做進新聞

Bostock 是 D3 的作者。他 2014 年的〈Visualizing Algorithms〉把排序、取樣、迷宮生成這些演算法畫出來。他主張視覺化「不只是在資料裡找規律的工具」，因為演算法沒有主資料集，只有規則。他在文末說自己受 Victor 啟發，文中也有一個最接近 Victor 原意的例子。那是他和 Shan Carter、Archie Tse 替紐約時報做的[租屋還是買房計算機](https://www.nytimes.com/interactive/2014/upshot/buy-rent-calculator.html)。房價漲幅、投資報酬這些輸入沒人能準確預測，計算機如果只吐一個答案，讀者看不出答案對哪個假設最敏感。所以每個變數都畫成一張圖加一根滑桿，斜率越陡，代表結論越依賴這個變數。

Bostock 也沒有說互動一定比較好。他把同一個排序演算法畫成動畫和兩種靜態圖，結論是動畫好看，靜態圖可以慢慢看、不被時間追著跑，各有用處。

這條路線的代價很清楚。以互動文章聞名的機器學習期刊 Distill，2021 年[宣布暫停一年](https://distill.pub/2021/distill-hiatus/)，並說可能無限期延長。編輯群說阻礙不在缺少發表管道，在於做一篇這種文章要花的力氣，以及同時需要科學和設計兩種專長。早期有些文章，志工編輯各花了超過 50 小時協助改圖和改寫。

## 被測過的那一句：互動解說比較會教嗎

三篇宣言裡，只有「互動解說讓讀者學得更好」被拿去做了對照實驗。下面兩個研究都把互動版和非互動版放在一起比。

### Lo 等人 2023：教讀者看穿誤導圖

香港科技大學的 [Lo、Cao、Yang 與 Qu](https://arxiv.org/abs/2309.01445) 在 IEEE TVCG 發表這篇。他們先從 Huff、Tufte、Cairo 等人的書、網路文章和一場設計工作坊，整理出解說「這張圖哪裡誤導」的常見方式。實驗用到的有：一段短文字、把問題處畫上強調、加標註、並排一張修正版。再加上 Victor 式的可探索版，例如讓讀者自己拖 y 軸起點，看長條的差距怎麼被放大。測的五種問題是長條圖截斷 y 軸、折線圖 y 軸範圍太大、把類別資料畫成折線、連續數值用彩虹色、3D 圓餅圖，圖都用真實資料。

**實驗一：讀完解說會不會進步。** 125 位線上受試者分成五組，每組看一種解說方式。先判斷 30 張圖是誤導還是正確，讀完五則解說，再判斷另一組同樣多的圖。整體來看，答對題數的中位數從 63% 升到 90%。可探索版只比「文字加標註」那組好，跟其他三組沒有顯著差別。這個實驗沒有「不看任何解說」的對照組，所以進步裡有多少來自解說、多少來自做過一次測驗，分不出來。

**實驗二：讀完解說肯不肯改用修正版。** 另外 125 人先在 15 對圖裡挑比較好的那張，挑錯的再看解說，決定要不要換成修正版。整體接受了六成以上的修正，各種解說方式之間沒有顯著差別，加了互動也沒有更能說服人。

最有用的是拒絕的理由。不肯放棄截斷 y 軸的人，多半說不截斷的話長條「長得太像，很難比」。不肯放棄彩虹色的人說單色漸層分不出來。不肯放棄 3D 圓餅的人說比較好看，或說反正有標數字。作者自己的結論很坦白：

> It remains an open question: Is text explanation alone enough to explain misleading visualizations? We must admit that we did not find evidence to reject this idea.

意思是：只用文字解說夠不夠，仍是未解的問題；他們沒有找到證據推翻「文字就夠」。

### Zhao 等人 2025：用 Google 的 AI Explorables 教 AI 素養

史丹佛為主的團隊 [Zhao、Michal、Thain 與 Subramonyam](https://arxiv.org/abs/2507.21090) 拿 Google PAIR 團隊做的 [AI Explorables](https://pair.withgoogle.com/explorables/) 當教材。他們選了四篇，主題是資料集怎麼帶著收集者的觀點（Datasets Have Worldviews）、多樣性、公平性、大型語言模型。這篇實驗事先登記了計畫與分析方法（預註冊），是 arXiv 預印本。約 600 位美國成人隨機分三組：讀互動網頁、讀同樣內容但拿掉互動的 PDF、什麼都不讀直接後測。題目是從真實 AI 事故改寫的情境題，要讀者找出問題、選出改善方法。

各組拿自己的前後測比，互動組在多數主題有進步。但靜態 PDF 在某些題目上進步得更多。「資料集的觀點」那篇，靜態組在「找出問題」的分數從 0.37 升到 0.70，幅度比互動組大。大型語言模型那篇，三組都有部分題目退步。把前測分數納入後比較三組，互動、靜態、不讀三組的後測沒有顯著差別。互動組勝過不讀組的地方，在於把學到的東西用到其他主題的題目上；這一點互動組和靜態組也沒有顯著差別。

論文摘要寫的是互動模擬「有效提升 AI 素養」，也讓讀者更能把學到的用到別的主題上。正文的統計支持的是比較窄的說法：互動版和靜態版這次分不出高下，兩者在遷移上（把學到的用到別的主題）都比什麼都不讀好。作者也發現，讀者捲動和點擊的次數，大致預測不了進步多少。

### 兩個實驗合起來說了什麼

- 讀完解說，讀者確實會進步；但在這兩個實驗裡，互動版沒有贏過文字或靜態版。
- 讀者會拿自己的理由拒絕規則（長條太像、顏色分不出來），解說方式換來換去都改不了。這呼應 Meeks 那句「我們不知道怎麼評估吸引力」。
- 兩個實驗測的都是「教學」，也就是 Victor 在 2024 年說不是他本意的那種用法。他真正主張的「讀者改作者的模型來反駁論證」，目前還沒有找到對照實驗。

另外，讀者多半不會去點互動元件，這件事在〈[捲動、點擊，還是一張靜態圖](/posts/design/2026-12-10-infographic-scroll-click-static)〉有整理。

## 三篇宣言一張表

| | Meeks 三波說（2018／2025） | Lupi〈Data Humanism〉（2017） | Victor〈Explorable Explanations〉（2011／2024） |
|---|---|---|---|
| 主張 | 別只獎勵看一次的單張圖；要評吸引力；第四波要標出 AI 參與 | 擁抱複雜、超越標準圖型、放進脈絡、畫出不確定 | 讓讀者能改作者的模型來檢驗論證 |
| 例子 | Netflix 內部儀表板與筆記本 | 《晚郵報》副刊、Dear Data | 加州公投計算、濾波器、風電查證；Bostock 的租屋計算機 |
| 文中的證據 | 自辦從業人員調查；第四波引 Ajani 2021（引用時把兩條規則合併） | 無讀者資料 | 無讀者資料 |
| 後來的實驗 | 去雜訊單獨無效，聚焦有效 | 人形圖對同理心效果很小；「慢讀」沒有直接測過 | 互動解說的教學效果沒有贏過文字或靜態版；原意未測 |

## 宣言還值得讀嗎

值得，但要用對地方。宣言決定的是「什麼值得做、什麼值得量」。Meeks 指出大家只評單次閱讀；Lupi 指出標準圖型會把資料的缺陷藏起來；Victor 指出讀者沒辦法檢查作者的假設。這些都是實驗做不出來的判斷，研究者也常從這類文章找題目，Lo 等人的研究就是從 Victor 的概念出發的。

宣言不能做的，是當成「這樣做讀者會比較懂」的依據。三篇都沒有量讀者，作者也沒有說他們量過。問題出在引用的人把「作者希望」讀成「研究顯示」。

這個系列一直在問：怎麼做出讀者看得懂的圖，哪些判斷能交給規則或 agent。三篇宣言讀下來，可以得到一個分法：規則可以從宣言來，但宣言給的是方向，不是驗收標準。從宣言來的規則，在測過之前都只能當預設值，遇到讀者實驗的結果就讓路。Kosara 與 Haroz 問的「有人重做過嗎」，對宣言要再往前退一步，先問「有人量過嗎」，見〈[「研究顯示」能信幾分](/posts/design/2026-12-10-infographic-kosara-haroz-replication)〉。各家編輯部把類似的主張寫進流程後怎麼驗收，見〈[工作室與編輯部怎麼做一張圖](/posts/design/2026-12-10-infographic-studio-newsroom-workflow)〉。

## 今晚就能做的事

1. 打開你團隊的設計原則文件，或你寫給 AI 的出圖規則，挑出最常被引用的三句。
2. 每句後面標一個字：「主」（作者希望）、「例」（有人做過好作品）、「證」（有讀者實驗，附連結）。
3. 標「證」的，點進連結看研究拆開量了哪幾件事，確認你引用的那一件真的有效。
4. 標「主」或「例」的，挑一句最影響成品的，照它做和不照它做各出一版。給三到五位讀者看，每人問一題有標準答案的理解題（例如「哪一項最高、高多少」），看哪一版答對的人多。

## 參考資料

- Meeks, E. (2018/2019). [Third Wave Data Visualization](https://www.experfy.com/blog/bigdata-cloud/third-wave-data-visualization/)（2018 Tapestry 主題演講文字版，作者轉載）。
- Makulec, A., & Meeks, E. (2025). [The 4th Wave: A Changing World](https://nightingaledvs.com/fourth-wave-a-changing-world/). *Nightingale*.
- Lupi, G. (2017). [Data Humanism: The Revolutionary Future of Data Visualization](https://www.printmag.com/article/data-humanism-future-of-data-visualization/). *PRINT*.
- Lupi, G., & Posavec, S. [Dear Data](http://www.dear-data.com/).
- Victor, B. (2011, postscript 2024). [Explorable Explanations](https://worrydream.com/ExplorableExplanations/).
- Bostock, M. (2014). [Visualizing Algorithms](https://bost.ocks.org/mike/algorithms/).
- Bostock, M., Carter, S., & Tse, A. (2014). [Is It Better to Rent or Buy?](https://www.nytimes.com/interactive/2014/upshot/buy-rent-calculator.html) *The New York Times*.
- Distill Editorial Team (2021). [Distill Hiatus](https://distill.pub/2021/distill-hiatus/).
- Lo, L. Y.-H., Cao, Y., Yang, L., & Qu, H. (2023). [Why Change My Design: Explaining Poorly Constructed Visualization Designs with Explorable Explanations](https://arxiv.org/abs/2309.01445). *IEEE TVCG*. [doi:10.1109/TVCG.2023.3327155](https://doi.org/10.1109/TVCG.2023.3327155)
- Zhao, Y., Michal, A., Thain, N., & Subramonyam, H. (2025). [Thinking Like a Scientist: Can Interactive Simulations Foster Critical AI Literacy?](https://arxiv.org/abs/2507.21090) arXiv 預印本；預註冊 [OSF F86GA](https://doi.org/10.17605/OSF.IO/F86GA)。
- Google PAIR. [AI Explorables](https://pair.withgoogle.com/explorables/).
- Ajani, K., et al. (2021). [Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268). *IEEE TVCG*.
