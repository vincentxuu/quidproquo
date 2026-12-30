---
title: "把因果畫出來是一回事，拿對資料是另一回事：Tufte《Visual Explanations》的動詞圖、Snow 與挑戰者號兩章，和當年工程師的反駁"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, history]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 58
tldr: "Tufte 在《Visual Explanations》把「畫出因果」寫成設計的核心工作：Snow 靠霍亂地圖發現源頭，挑戰者號工程師沒把溫度與 O 形環損傷畫在一起才出事。後來的史料指出 Snow 先有假說才畫地圖，當年工程師也反駁，Tufte 那張事後散佈圖混用了兩種溫度，工程師當晚拿不到那些資料。引用「一張圖能救命」前，先查做決定的人當時手上有什麼。"
description: "導讀 Edward Tufte 1997 年的《Visual Explanations: Images and Quantities, Evidence and Narrative》：從官網書介、1997 年訪談與兩篇當年書評整理他「動詞的圖」與因果呈現的主張；再看 Snow 霍亂地圖與挑戰者號圖表兩章，對照 Brody 等人 2000 年的 Snow 史料、2002 年 Roger Boisjoly 等人對 Tufte 散佈圖的三點反駁、Rogers 委員會報告、Dalal 1989 年的風險重算，以及 2024 年因果模式圖實驗。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-tufte-visual-explanations-en)

做簡報、寫文章或教圖表課，「好圖能救命」最常被拿來當例子的是兩個故事。第一個：倫敦醫生 John Snow 把霍亂死亡畫在地圖上，看出源頭是 Broad Street 的幫浦。第二個：挑戰者號發射前一晚，工程師沒把溫度與 O 形環損傷畫成一張散佈圖，否則七名太空人不會死。把這兩個說法講得最有系統的，是 [Edward Tufte](https://www.edwardtufte.com/about/) 1997 年的《[Visual Explanations](https://www.edwardtufte.com/book/visual-explanations-images-and-quantities-evidence-and-narrative/)》。

Tufte 是統計學家，也是耶魯大學教授。他的書由自己的 Graphics Press 出版。《Visual Explanations》是他談資料呈現的第三本。前兩本是談數字的圖《The Visual Display of Quantitative Information》，以及談名詞的圖《Envisioning Information》，這本談動詞的圖。這篇沒有讀完全書。根據的是 Tufte 的官網書介與 1997 年年初的[訪談](http://www.clbooks.com/nbb/tufte.html)，以及兩篇同年的書評：Paul Stiff 寫在《[Eye](https://www.eyemagazine.com/review/article/strategies-for-telling-truths)》，Ann S. Jennings 寫在 [H-Net](https://www.h-net.org/reviews/showrev.php?id=1545)。另外也對照 Snow 與挑戰者號兩案後來的史料，和當年工程師 Roger Boisjoly 共同署名的反駁。所以只談書的核心主張與它引起的討論，不談每個章節的細節。

讀完你會多一個習慣。看到「一張圖能救命」或「畫對圖就會阻止災難」的說法，先查做決定的人當時手上到底有什麼資料，以及圖上每個欄位代表什麼。今晚就能用它檢查自己簡報裡最常引用的那張圖。

## Tufte 的主張：這本書談的是動詞的圖

Tufte 在 1997 年那場訪談裡，把三本書的分工講得很清楚。第一本談數字的圖，第二本談名詞的圖，這本談動詞的圖，處理的是怎麼畫運動、動力、機制、解釋與因果。官網書介幾乎用同一組字描述：這本書談機制與運動、過程與變化、原因與結果、解釋與敘事。書名副標是「Images and Quantities, Evidence and Narrative」。

官網書介與訪談都把「決策用的圖表」列為重點，也特別點出挑戰者號發射決策的視覺證據在書中有仔細討論。Tufte 說這本花了七年才寫完。書裡除了自己的作品，還有別人的圖，一章講魔術，一章講決策圖表，挑戰者號那場會議是書中仔細拆解的個案。

為什麼是動詞？《Eye》書評 Paul Stiff 轉引書開頭這一段：

> Assessments of change, dynamics, and cause and effect are at the heart of thinking and explanation. To understand is to know what cause provokes what effect, by what means, at what rate. How then is such knowledge to be represented?

意思是：判斷變化、動力與因果，是思考與解釋的核心。要理解一件事，就是知道哪個原因引起哪個結果、透過什麼方法、以什麼速率。接著 Tufte 問：這種知識要怎麼被呈現？

書的另一個核心說法，是把設計與思考綁在一起。《Eye》書評轉引他下的判斷：

> There are right and wrong ways to show data; there are displays that reveal the truth and displays that do not.

書評也提到他批評圖像的「去量化」（dequantification），問證據的完整性要怎麼評估。Stiff 形容這本書分析許多跨領域的圖例，常把同一組作品的「之前版」與「之後版」並排，讓讀者看見差別。

要注意的是，這本書是作者主張配案例，沒有讀者實驗。Stiff 的書評直接點出：Tufte 說他的「之後版」資訊更完整、更清楚、更美。可是它對誰更好、為了什麼目的、在什麼使用情境下更好？Tufte 沒怎麼問這些問題。他也沒諮詢讀者、觀察讀者怎麼使用，或測試這些材料。

## 兩個案例：Snow 的點地圖與挑戰者號的圖表

先交代事件本身。1854 年 8 月底，倫敦蘇活區 Broad Street 爆發霍亂。Snow 早在 1849 年就出版小冊主張霍亂由飲水傳播。

Brody 等人在《Lancet》的[史料考證](https://johnsnow.matrix.msu.edu/documentUploads/15-78-160/15-78-160-22-2000-07-Snowflakes-Map-making.pdf)指出，Snow 在 9 月 7 日向教區報告，隔天教區拆掉幫浦把手。他的點地圖直到那年 12 月才在倫敦流行病學會第一次展示。Snow 自己的逐日表也顯示，新發病例在拆把手前就從高點往下降。完整時間表見系列另一篇〈[「一張圖救了倫敦」是真的嗎：Snow 霍亂地圖、挑戰者號散佈圖，與圖在決策裡真正的位置](/posts/design/2026-12-10-infographic-snow-cholera-challenger)〉。

第二個案例是挑戰者號。發射前一晚，預報隔天清晨華氏 26 到 29 度，比之前任何一次太空梭發射都冷。製造固體燃料助推火箭的 Morton Thiokol 工程師用 13 張手寫與打字的圖表反對發射。NASA 官員說對這個建議「appalled」，管理層離線討論後改口支持發射，工程師沒有再被徵詢。

1986 年 1 月，挑戰者號升空 73 秒後解體，機上七人罹難。調查報告第五章寫決策有缺陷，決策者不知道工程師最初的反對。第六章並排兩張圖，說明只看出問題的飛行看不到溫度規律；把所有飛行都畫進來，才看得出關聯。

## 書怎麼說：Snow 是正例，挑戰者號是反例

Tufte 把這兩件事放在同一章（第二章〈Visual and Statistical Thinking〉）裡對照。Eye 書評轉引書中對這一章的介紹。這一章檢驗兩個生死決定各自的統計與圖形推理：一個是 Snow 怎麼阻止倫敦霍亂，一個是該不該發射挑戰者號。書中說 Snow 靠統計圖發現了霍亂的原因，書評轉引原文說他「was able to discover the cause of the epidemic」。相反的，發射挑戰者號的人用遮蔽資料的呈現方式，把事情弄到「terribly wrong」。

兩篇書評都注意到這一章是書裡最有說服力的部分。Stiff 稱它是「most compelling chapter」。H-Net 的 Ann Jennings 說 Tufte 用 Snow 的街頭地圖證明好的圖像呈現有說服力。Jennings 整理出 Tufte 檢驗 Snow 地圖的四個標準。第一，把資料放在「適合評估因果的脈絡」裡。第二，做量化的比較。第三，考慮替代解釋與反面案例。第四，評估圖上數字可能有什麼錯誤。Jennings 也寫，Tufte 接著提出挑戰者號的重新設計圖表。她說 Tufte 認為正確呈現資料的圖表本來能釐清低溫與 O 形環失效的關係，也許能說服 NASA 官員不要發射。

Tufte 對挑戰者號最強的一句結論，由 [Robison 等人 2002 年的反駁文](https://people.rit.edu/wlrgsh/FINRobison.pdf)轉引：

> no one would have dared to risk the Challenger in such cold weather

意思是，如果畫出正確的散佈圖或資料表，當時沒有人敢在這種低溫下冒險發射。他也幫前一年所有發射做了一個綜合的 O 形環損傷指數，依溫度排開，橫軸一路畫到預測的低溫。Eye 書評形容他指控那晚的圖表與該做的分析之間有「scandalous discrepancy」，並說他另外造了更好讀的表格與散佈圖。

書的其餘章節沿著同一條動詞主線展開。H-Net 書評介紹 Tufte 用魔術示範「視覺造假設計」。他也用「視覺拼盤」（visual confections）、視覺平行、多重圖像的時間與空間排列，以及「最小有效差異」。這些手法都在談怎麼讓圖像呈現變化、過程與因果。Jennings 也直說書的版面偶爾違反 Tufte 自己訂的規則，像是插圖沒標清楚、插圖與說明分開，並認為全書少了一個結論。Stiff 則批評其中一章把醫療紀錄改造成一頁高解析度總覽，卻在圖上放了「下一頁」按鈕，分不清那是紙本還是螢幕。

## 後來的人怎麼修正：地圖晚於假說，散佈圖用了拿不到的資料

先看 Snow。Tufte 書中說 Snow 用圖「發現了霍亂的原因」，但 Brody 等人的史料考證直接反駁這個因果順序。Snow 的假說在 1849 年就寫成書。教區拆把手之前靠的是挨家訪問的名單，地圖要到那年 12 月才畫，比他的調查晚將近三個月。讓教區拆把手的是 Snow 的理論與訪問，地圖後來的角色是把推論講給別人聽。2025 年 Hawe 在《[BMJ Medicine](https://pmc.ncbi.nlm.nih.gov/articles/PMC12458779/)》的評論延續這個判斷：這張名圖是溝通的工具，不是分析的工具。當時衛生總署的科學調查委員會也沒有被說服。

值得留意的是，Tufte 在 1997 年這本書裡其實已修正他自己在 1983 年書中照抄過的說法。他在第一本書裡寫「拆把手之後疫情幾乎立刻停止」，到了這本書改用逐日病例指出下降早在拆把手前就開始。但他仍把 Snow 的地圖寫成發現原因的圖。史料的修正比作者自己更徹底。細節見系列〈[「一張圖救了倫敦」是真的嗎：Snow 霍亂地圖、挑戰者號散佈圖，與圖在決策裡真正的位置](/posts/design/2026-12-10-infographic-snow-cholera-challenger)〉。

再看挑戰者號。2002 年，倫理學者 Wade Robison 與當年反對發射的工程師 Roger Boisjoly 等人在《Science and Engineering Ethics》發表論文。他們用三點反駁 Tufte 那張「如果當時畫了」的散佈圖：

1. **用了當晚拿不到的資料。** 那晚工程師手邊只有兩次飛行的 O 形環溫度，就是華氏五十三度與七十五度，兩個都靠事後推算。Boisjoly 在發射前幾個月列過需要的資料清單，其中包含各次發射的氣溫，但他們要的資料一項都沒拿到。預報的低溫量的是氣溫，不是 O 形環溫度。
2. **把兩種溫度混在同一軸。** 華氏五十三度那次發射當時的氣溫是六十四度；華氏七十五度那次的氣溫是七十八度。Tufte 散佈圖的橫軸標的是接縫溫度，實際上把 O 形環溫度與環境氣溫混在一起。
3. **縱軸量錯了效果。** 工程師擔心的是低溫讓 O 形環失去彈性、封不住接縫而讓燃氣竄過去（blow-by）。Tufte 的損傷指數把 O 形環封住後被燒蝕、受熱與 blow-by 加在一起，模糊了真正的危險訊號。

Robison 等人的結論是：用 Tufte 自己的標準看，這張散佈圖「fatally flawed」。他們也指出，工程師那晚的論點是「這次發射遠遠超出我們累積的經驗範圍」，不是一條迴歸線。爭論的核心是資料不足時該不該冒險，而 NASA 與管理層把舉證責任反了過來。資料視覺化研究者 Robert Kosara [2011 年整理了這篇論文](https://eagereyes.org/blog/2011/tufte-and-the-truth-about-the-challenger)，也補上一句。那晚的決定本來就不是照事實做的，是 NASA 給 Thiokol 管理層壓力。脈絡沒搞懂，圖畫得再漂亮也沒有意義。

Tufte 這一邊也有站得住的部分。Rogers 委員會在 1986 年就自己做了「把所有飛行都畫進來」的比較，比書早十一年。結論是仔細分析飛行紀錄就會看出低溫與損傷的關聯，只是 NASA 與 Thiokol 都沒做。統計學者 Dalal、Fowlkes 與 Hoadley 在 [1989 年的統計分析](https://doi.org/10.1080/01621459.1989.10478858)用事故前的飛行紀錄重算風險。他們估計發射當天低溫下至少一個接縫完全失效的機率至少 13%，並強調分析只用發射前已得的資料。換句話說，「把沒出問題的飛行也放進來」這個方法是對的，資料當時也存在於組織裡。組織沒把資料交到工程師手上，不能算成做圖工程師個人的失誤。

## 今天還值不值得讀：當成檢查因果的題目，不當成事故調查

值得，而且大學課堂也還這樣教。Stanford 的 CS448B 視覺化課 [2025 年秋季第一週的選讀](https://magrawala.github.io/cs448b-fa25/)，把 Tufte 的挑戰者號章節和 Boisjoly 等人的反駁論文並列。這正是今天最合適的讀法：兩篇一起讀。看一位大師怎麼用兩個生死案例示範因果呈現，再看當年當事人怎麼指出他的圖表用了不對的資料與錯的軸。

如果你想知道「畫出因果」真的有沒有幫到讀者理解，2024 年 ICLS 有一篇[短論文](https://doi.org/10.22318/icls2024.106268)提供了實驗證據。Subramonyam 等人讓 127 人讀科學短文，部分人拿到附因果模式圖的版本。附圖的人寫出的解釋涵蓋較多正確的節點與連結，尤其是中間環節；但兩組在選擇題測驗上沒有差別。因果圖可以幫人把機制講得更完整，效果要看量的是什麼：寫出來的解釋，還是辨認答案的測驗。

這本書的價值不在提供正確的 Snow 與挑戰者號史實，也不在提供經過實驗驗證的規則。它的價值是把一個問題問得很準。讀者要判斷某件事為什麼發生、會怎麼變化。你的圖上有沒有把原因、結果、對照案例與中間機制放到能被比較的位置？這個問題今天仍然有用。Eye 書評三十年前就問過「對誰更好、為了什麼目的」，這句話今天拿來檢查 Tufte 自己的挑戰者號散佈圖同樣成立。

## 回答系列的問題：規則從哪裡來、證據到哪裡

系列反覆問三件事：一張圖的目標是記住、喜歡還是看懂；一條規則有實驗、只是共識、還是作者主張；讀者要做什麼判斷。把《Visual Explanations》放回這三個問題，位置很清楚。

它給的是最後一個問題的強工具：先問讀者要判斷什麼因果關係，再決定圖上要放哪些案例與比較。它對目標問題的提醒是，圖被覺得清楚不等於讀者真的讀對。Stiff 說 Tufte 沒測試讀者，這不是偶然；它其實是這套書方法的邊界。證據強度的問題最值得記住：這本書裡大部分是作者主張與作者選的案例，只有他自己做的之前與之後對照，沒有實驗。挑戰者號那章甚至連「當時拿得到什麼資料」都弄錯了。系列把有實驗、只是共識、還是作者主張拆開，正是為了避免把一本好書的影響力當成證據強度。

它對系列的問題也多說了一點：一張圖要被點開、被記住、被看懂，最後還要在對的時間點被需要做決定的人拿到，而且他願意照它做。Snow 的圖被後世看懂，靠的是他的理論與資料；挑戰者號那晚工程師的結論沒錯，輸的是組織與舉證責任。看懂是設計的事，拿到與照做是組織的事。

## 引用「一張圖能救命」之前，先問三題

1. **圖上比較了哪些案例？** 有沒有把「沒出事」或「沒有病例」的案例放進來。Snow 的類比是：只看出現霍亂的地區，不看沒有霍亂的地區與那些地區的幫浦，就看不出水源的關聯。挑戰者號那晚工程師手上只有少數幾次帶問題的飛行資料；Tufte 事後畫的圖也延續了只看這些案例的框架，沒把沒問題的飛行放進來。
2. **圖上每個欄位，做決定的人當時拿得到嗎？** 區分「資料當時已經存在」與「當晚在會議室裡的人拿得到」。如果重畫的圖用了事後才補到的溫度或推算值，就要在圖說寫明，不能說當年畫了就會救回來。
3. **縱軸與每個欄位量的是你擔心的那件事嗎？** 工程師擔心的是 O 形環封不住、燃氣竄過去；Tufte 的指數加總的是燒蝕、受熱與 blow-by。封住後被燒薄和封不住是兩件事，把代理指標（間接代表風險的數字）畫得像危險本身，會讓讀者以為看到了風險。

今晚就能做的動作：打開你最近一份簡報或文章裡最常引用的那張「靠一張圖做成決定」的圖。在旁邊貼三張便條紙，分別寫「圖上全部案例（含沒出事的）」「每個欄位當時決策者拿得到嗎（Y/N）」。第三張寫「縱軸量的是擔心的事還是代理指標」。三張都寫得出來，再放心引用。有一張答不出來，先把那句話改成「這張圖讓我們看見了什麼假設」，或補上一張把對照與當時資料清單寫清楚的圖。

## 參考資料

- [Tufte, E. R. Visual Explanations: Images and Quantities, Evidence and Narrative（官網書介）. Graphics Press](https://www.edwardtufte.com/book/visual-explanations-images-and-quantities-evidence-and-narrative/)
- [Doernberg, D. (1997). Professor Edward Tufte: Computer Literacy Interview](http://www.clbooks.com/nbb/tufte.html)
- [Stiff, P. (1997). Strategies for telling truths. Eye, 7(25)](https://www.eyemagazine.com/review/article/strategies-for-telling-truths)
- [Jennings, A. S. (1997). Review of Tufte, E. R., Visual Explanations. H-Net Reviews](https://www.h-net.org/reviews/showrev.php?id=1545)
- [Stanford CS448B Visualization, Fall 2025：Course Schedule](https://magrawala.github.io/cs448b-fa25/)
- [Brody, H., Rip, M. R., Vinten-Johansen, P., Paneth, N., & Rachman, S. (2000). Map-making and myth-making in Broad Street: the London cholera epidemic, 1854. The Lancet, 356, 64–68](https://johnsnow.matrix.msu.edu/documentUploads/15-78-160/15-78-160-22-2000-07-Snowflakes-Map-making.pdf)
- [Hawe, P. (2025). The critical importance of design decisions in case studies. BMJ Medicine, 4(1), e001986](https://pmc.ncbi.nlm.nih.gov/articles/PMC12458779/)
- [Report of the Presidential Commission on the Space Shuttle Challenger Accident (1986), Vol. 1, Chapter V](https://history.nasa.gov/rogersrep/v1ch5.htm)
- [Report of the Presidential Commission on the Space Shuttle Challenger Accident (1986), Vol. 1, Chapter VI](https://history.nasa.gov/rogersrep/v1ch6.htm)
- [Robison, W., Boisjoly, R., Hoeker, D., & Young, S. (2002). Representation and Misrepresentation: Tufte and the Morton Thiokol Engineers on the Challenger. Science and Engineering Ethics, 8, 59–81](https://people.rit.edu/wlrgsh/FINRobison.pdf)
- [Dalal, S. R., Fowlkes, E. B., & Hoadley, B. (1989). Risk Analysis of the Space Shuttle: Pre-Challenger Prediction of Failure. Journal of the American Statistical Association, 84(408), 945–957](https://doi.org/10.1080/01621459.1989.10478858)
- [Kosara, R. (2011). Tufte and the truth about the Challenger. eagereyes](https://eagereyes.org/blog/2011/tufte-and-the-truth-about-the-challenger)
- [Subramonyam, H., et al. (2024). Causal Pattern Diagrams in Science Texts. ICLS 2024](https://doi.org/10.22318/icls2024.106268)
- [「一張圖救了倫敦」是真的嗎：Snow 霍亂地圖、挑戰者號散佈圖，與圖在決策裡真正的位置（本系列）](/posts/design/2026-12-10-infographic-snow-cholera-challenger)
