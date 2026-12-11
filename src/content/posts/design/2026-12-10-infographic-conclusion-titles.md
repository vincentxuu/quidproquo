---
title: "圖表標題要寫結論嗎：省力好記，也會把讀者帶偏"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, misinformation, journalism, user-research]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 24
tldr: "結論式標題讓讀者覺得省力、比較好看，也最容易被記住，但答題正確率和可信度沒有因此提高；標題只挑一邊或講圖上沒有的事時，讀者會跟著標題記，還覺得圖是中立的。圖只有一個明顯重點就寫結論，只寫圖上看得到、兩邊都交代的那句；有爭議或要讀者自己權衡時，改寫主題或問題，並用「遮住標題，圖自己說得出這句話嗎」檢查。"
description: "圖表標題寫主題名詞、結論句還是問題句：結論標題的實驗證據（省力、好記、不更準確）、標題帶偏解讀的實驗（Kong 2018、2019）、說明文字與圖不一致時讀者信哪個（Kim 2021），以及一張什麼時候寫結論、什麼時候寫問題的判斷表。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-conclusion-titles-en)

做完一張圖，標題可以寫「A、B 方案每月新註冊數」，也可以寫「B 方案八個月成長三倍」。資料視覺化和評鑑報告的圈子多半教後者（[Wanzer 等人 2021](https://doi.org/10.1016/j.evalprogplan.2020.101896) 的開頭就整理了這類建議）：把結論寫進標題，讀者一眼就知道重點。

這個建議有一半是對的。讀者最常看、最常記的就是標題，結論寫在那裡確實會被帶走。另一半很少被提起：同一張圖配上立場相反的兩個標題，讀者會帶走相反的訊息。而且大多數人仍然覺得那張圖是中立的（[Kong、Liu 與 Karahalios 2018](https://www.hidykong.com/papers/Kong-CHI18.pdf)）。

所以答案是有條件的。圖只有一個明顯重點、你要讀者帶走它，就寫結論，但只寫圖上看得到的那句，兩邊都交代。題目有爭議、或讀者要自己權衡時，寫主題或問題。在台灣，圖卡常被截圖轉貼到 LINE 群組和 Threads，轉貼的人還會再配一句自己的話。研究者的推論是，改圖旁的一句文字，改變訊息的效果可能不輸改圖本身（[Kong 等人 2019](https://hidykong.com/papers/Kong-CHI19-titles.pdf)）。標題能帶多大的風向，對每個會把圖丟上網的人都是實際問題。

## 同一張圖，四種標題

先看一個例子。下面是示意資料：兩個方案從 1 月到 8 月的每月新註冊數。

```diagram
title: A 仍領先，B 八個月追到只差 200 人
desc: A 方案每月新註冊在 900 到 960 人之間持平；B 方案從 250 人一路升到 760 人，到 8 月兩者只差 200 人。
caption: 示意資料，縱軸從 0 起。
---
<svg viewBox="0 0 640 340">
  <text class="dg-small" x="64" y="32" dominant-baseline="central">每月新註冊（人）</text>
  <line class="dg-grid" x1="72" y1="60" x2="508" y2="60"/>
  <line class="dg-grid" x1="72" y1="120" x2="508" y2="120"/>
  <line class="dg-grid" x1="72" y1="180" x2="508" y2="180"/>
  <line class="dg-grid" x1="72" y1="240" x2="508" y2="240"/>
  <text class="dg-small" x="64" y="60" text-anchor="end" dominant-baseline="central">1000</text>
  <text class="dg-small" x="64" y="120" text-anchor="end" dominant-baseline="central">750</text>
  <text class="dg-small" x="64" y="180" text-anchor="end" dominant-baseline="central">500</text>
  <text class="dg-small" x="64" y="240" text-anchor="end" dominant-baseline="central">250</text>
  <text class="dg-small" x="64" y="300" text-anchor="end" dominant-baseline="central">0</text>
  <line class="dg-axis" x1="72" y1="300" x2="508" y2="300"/>

  <g class="dg-c-s1">
    <polyline class="dg-plot-line dg-plot-line--thin" points="80,84 140,79.2 200,81.6 260,74.4 320,76.8 380,72 440,74.4 500,69.6"/>
    <text class="dg-sub dg-text--series" x="512" y="68" dominant-baseline="central">A 方案 960</text>
  </g>
  <g class="dg-c-accent">
    <polyline class="dg-plot-line" points="80,240 140,228 200,208.8 260,192 320,170.4 380,151.2 440,132 500,117.6"/>
    <circle class="dg-point" cx="80" cy="240" r="4"/>
    <circle class="dg-point" cx="140" cy="228" r="4"/>
    <circle class="dg-point" cx="200" cy="208.8" r="4"/>
    <circle class="dg-point" cx="260" cy="192" r="4"/>
    <circle class="dg-point" cx="320" cy="170.4" r="4"/>
    <circle class="dg-point" cx="380" cy="151.2" r="4"/>
    <circle class="dg-point" cx="440" cy="132" r="4"/>
    <circle class="dg-point" cx="500" cy="117.6" r="4"/>
    <text class="dg-label dg-text--series" x="512" y="118" dominant-baseline="central">B 方案 760</text>
  </g>

  <text class="dg-small" x="80" y="320" text-anchor="middle" dominant-baseline="central">1 月</text>
  <text class="dg-small" x="140" y="320" text-anchor="middle" dominant-baseline="central">2 月</text>
  <text class="dg-small" x="200" y="320" text-anchor="middle" dominant-baseline="central">3 月</text>
  <text class="dg-small" x="260" y="320" text-anchor="middle" dominant-baseline="central">4 月</text>
  <text class="dg-small" x="320" y="320" text-anchor="middle" dominant-baseline="central">5 月</text>
  <text class="dg-small" x="380" y="320" text-anchor="middle" dominant-baseline="central">6 月</text>
  <text class="dg-small" x="440" y="320" text-anchor="middle" dominant-baseline="central">7 月</text>
  <text class="dg-small" x="500" y="320" text-anchor="middle" dominant-baseline="central">8 月</text>
</svg>
```

這張圖可以配四種標題：

| 標題類型 | 標題 | 讀者大概會帶走什麼 | 問題在哪 |
|---|---|---|---|
| 主題名詞 | A、B 方案每月新註冊數 | 自己找重點，多半看最顯眼的那條上升線 | 讀者得自己判斷；看得快的人和看得慢的人帶走的東西不同 |
| 結論，兩邊都寫 | A 仍領先，B 八個月追到只差 200 人 | 兩條線的關係 | 句子長一點 |
| 片面結論 | A 方案每月註冊始終領先 | A 領先，B 的追趕被略過 | 句子是真的，但只挑了一邊 |
| 過度推論 | B 方案降價奏效，年底就會超車 | 一個原因和一個預測 | 圖上沒有降價這件事，也沒有年底 |

第三種最難察覺：每個字都對得上圖，作者自己也不覺得在帶風向。下面的實驗裡，最有效的偏向正是這一種。

## 讀者先看標題，也記住標題

讀者回憶一張圖時，最常講出來的元素是標題（[Borkin 等人 2016](http://olivalab.mit.edu/Papers/07192646.pdf)）。同一研究在一組政府報告的圖裡也看到，放在圖上方的標題比放在下方的更常被看、被描述。這項眼動研究的實驗細節，見系列的論文導讀〈[好記的圖長什麼樣](/posts/design/2026-12-10-infographic-borkin-memorability)〉。

標題寫哪一層的內容也有差。一項實驗請 302 人看折線圖、寫下重點。描述趨勢的那一句放在標題時，最常出現在讀者寫下的重點裡；描述座標軸的那一句放在標題，很少被寫成重點（[Stokes 等人 2022](https://arxiv.org/abs/2208.01780)）。作者因此建議：趨勢寫在標題，數字貼著資料點，背景脈絡貼著相關的點。

2026 年一篇短論文用《紐約時報》和《華爾街日報》的 50 張新聞折線圖做測試（[Lim 等人 2026](https://arxiv.org/abs/2609.17485)）。長標題（11 個英文字以上）和帶評價語氣的標題，受試者認出的趨勢比較常跟設計者想傳的一致。同一篇也發現，趨勢本身很明顯的圖，配一個短短的中性標題，讀者一樣看得出來。

合起來看，結論式標題確實會把讀者帶到你要的那個重點。問題是這個力量不分方向。

## 好處比想像小：省力、好看，答題沒有更準

把結論寫進標題，讀者會不會讀得更準？一項 238 人的線上實驗直接比較了兩種標題（[Wanzer 等人 2021](https://doi.org/10.1016/j.evalprogplan.2020.101896)）。受試者讀一份虛構課輔方案的成效報告。一組的圖標題是「方案前後的平均英文成績」，另一組寫出結論：實驗組成績進步的學生比對照組多。

結論標題組自評花的心力比較少（9 分量表上，平均 3.95 降到 3.35），也覺得圖比較好看。答題正確率、作答時間、對結果的信任度、對方案成效的整體判斷，兩組都沒有差別。作者的建議是加結論標題值得考慮，因為讀者比較省力；但它沒有帶來更高的正確率。

這個實驗的限制要記得：答題時圖一直在畫面上，讀者可以邊看邊答；方案是虛構的；受試者來自 MTurk，比美國一般人口年輕、學歷高。在這種條件下，標題能幫的空間本來就小。另有一個作者也解釋不了的結果：同樣是結論標題，效果隨圖型反過來。簡單的折線圖配結論標題，讀者覺得方案比較沒效；換成複雜的堆疊長條圖，反而覺得比較有效。

作者也注意到另一件事：在他們的實驗裡，結論標題沒有讓讀者不假思索地照單全收。要注意的是，這個實驗的結論標題跟圖完全一致。標題跟圖講的不一樣時，結果就不同了。

## 風險：讀者跟著標題走，還覺得圖是中立的

### 同一張圖，相反的標題

Kong 等人 2018 年的實驗挑了兩張爭議題材的圖：各國接收敘利亞難民的人數與占人口比例、美國五十年來的國防預算。每張圖都畫了兩個變數，一個支持某個政策，一個反對。

以國防預算為例，換算成固定幣值的金額在上升，占 GDP 的比例在下降。研究者替每張圖寫了兩個平行的標題，各挑一個變數講。例如「國防預算占 GDP 比例五十年來持續下降」，對上「以固定幣值計，國防預算一路增加，2019 年將逼近 5,000 億美元」。兩個標題都是真的。

結果：受試者寫下的「這張圖的主要訊息」明顯跟著標題走。帶有立場的回答裡，[約四分之三跟標題同一邊](https://www.hidykong.com/papers/Kong-CHI18.pdf)。被問到這份資訊有多中立時，約八成受試者說它中立，不管標題跟自己原本的立場合不合。將近一半的人給的理由是：它只是呈現統計數字。有人直接寫「這是統計，不是誰的意見」。

最能說明問題的是這段。不少受試者事後說自己不記得標題，卻在「主要訊息」欄寫下了標題那句話。一位受試者寫道：

> the title was not important enough to save to memory. graph more important.

他寫下的主要訊息，幾乎就是他看到的那個標題。

作者在討論裡指出，最危險的不是語氣強烈的標題，而是只提一個變數、看起來最中立的那種。讀者會自己把點連起來，得出標題沒有明說的結論。實驗另一個發現也值得做圖的人記住：研究者請受試者替圖寫一個「中立」的標題，很多人寫出來的仍偏向自己原本的立場。帶風向的不一定是有心人，常常就是作者自己。

### 標題跟圖講相反的事

隔年同一組研究者把偏差加大（[Kong、Liu 與 Karahalios 2019](https://hidykong.com/papers/Kong-CHI19-titles.pdf)）。一組的圖用顏色和實線強調一邊、標題講另一邊；另一組更極端，標題講的那一邊在圖上被整個拿掉。

標題和圖矛盾得越明顯，讀者對資料、圖、標題的信任都越低，標題掉得最多。國防預算那張圖，覺得有偏見的人也明顯變多（難民那張沒有）。但各組仍有七成到近九成的人說資訊是中立的。最多人回憶時只記得主題；記得具體訊息的人裡，跟標題一致的有 133 人，跟圖一致的只有 68 人。

這篇沒有「標題和圖一致」的對照組，作者自己也寫明了這點，所以算不出矛盾的標題比一致的標題多拉走了多少人。兩篇都只用了兩張圖、都是爭議題材，受試者是美國線上樣本。

### 說明文字跟圖不一致時，讀者也可能信圖

另一個實驗的結果方向不同（[Kim、Setlur 與 Agrawala 2021](https://arxiv.org/abs/2101.08235)）。研究者先請人標出折線圖上最顯眼的特徵，再替同一張圖寫不同的說明文字，放在圖下方，請另一批受試者寫下看完記得的重點。

說明文字講的就是圖上最顯眼的特徵時，讀者帶走的重點最一致。說明文字講一個不顯眼的小起伏時，讀者反而照著圖，寫下最顯眼的那個特徵。只描述座標軸的說明文字，效果跟沒寫一樣。說明文字裡補上圖外的背景（例如「因為 2008 年金融海嘯」），讀者比較會把那個特徵當重點。

這跟 Kong 的結果不完全衝突，兩邊的條件不同。Kim 用的是圖下方的說明文字、中性題材、固定句型；Kong 用的是圖上方的標題、爭議題材、兩邊都有數字撐腰的圖。兩組結果合起來，對做圖的人有一個共同結論：標題和圖要指向同一件事。不一致時，讀者可能跟標題走，也可能跟圖走，你沒辦法控制是哪一個，而且多數人不會察覺：Kong 2019 裡各組仍有七成到近九成的人說資訊是中立的。

## 什麼時候寫結論、什麼時候寫問題

依上面的證據，我的判斷表如下。前四列有實驗撐腰。第五列用問題當標題，目前沒有實驗直接測過；它是從 Kong 的設計建議推出來的：讓讀者先看圖、晚一點再看到標題，或請讀者自己寫標題。

| 情況 | 標題寫什麼 | 例子 | 依據 |
|---|---|---|---|
| 圖只有一個明顯重點，你要讀者帶走它（報告、技術文章配圖） | 結論句：寫出變數、方向，最好有一個數字 | 「新版 API 的 p95 延遲從 420 降到 180 毫秒」 | Stokes 2022：趨勢放標題最常被帶走；Wanzer 2021：讀者較省力 |
| 圖上有兩個方向相反的事實（兩個變數、兩個指標） | 結論句把兩邊都寫進去；寫不下就用主標寫一邊、副標寫另一邊 | 「A 仍領先，B 八個月追到只差 200 人」 | Kong 2018：只挑一邊的標題會帶偏讀者 |
| 你要講的重點在圖上不顯眼 | 先改圖：裁切範圍、加強調色、加標註，讓它變顯眼，再寫結論 | 把 2009 年的小凹陷放大成主角，再寫「2009 年遊客數下滑」 | Kim 2021：說明文字講不顯眼的特徵，讀者會照圖 |
| 結論需要圖外資訊（原因、政策、預測） | 標題只寫圖上看得到的；原因放副標或內文，並標出處 | 主標「B 方案 3 月起加速」，副標「同月推出學生價（見內文）」 | Kim 2021：補背景會加強說明文字的效果，所以更要說清楚哪些是圖外資訊 |
| 題目有爭議，或讀者要依自己的條件權衡（政策、選型） | 問題或主題，兩邊的數字都直接標在圖上 | 「三家雲端的價格與延遲：你的流量下哪家划算？」 | Kong 2018、2019 的設計建議；未經實驗 |
| 讀者是來查數字的（儀表板、對照表、附錄） | 主題名詞 | 「各縣市 2026 年每月用電量」 | 查值不需要引導；Kim 2021 也發現只描述座標軸的文字不影響讀者帶走的重點 |

問題句不是自動安全。「B 方案即將超車？」這種問句，跟結論句一樣在帶方向。要讓問題句保持中立，問的應該是讀者自己要做的判斷，答案則由圖上兩邊的數字提供。

投影片的標題還牽涉到聽眾邊聽邊看。系列裡另有一篇〈[投影片標題寫一句結論：assertion–evidence 的實驗、反證與改稿做法](/posts/design/2026-12-10-infographic-assertion-evidence-slides)〉專門談。

## 交稿前的檢查：遮住標題，圖自己說得出這句話嗎

寫好標題後，做這三步，十分鐘內做得完：

1. **遮住標題給人看。** 把標題遮起來（截圖時裁掉，或用便利貼蓋住），找一個沒看過的人看圖 10 秒，問他「這張圖在講什麼？」把他的回答寫下來，跟你的標題對照。講的是同一件事，過關；講的是另一條線或另一個特徵，代表你的標題在跟圖搶，回到判斷表第三列先改圖。
2. **逐字對圖。** 標題裡每個名詞，圖上找不找得到？每個動詞（上升、領先、下降），圖上看不看得出來？出現「因為」「導致」「奏效」「將會」這類字，圖上通常沒有，把它移到副標或內文。
3. **找另一邊。** 圖上有沒有第二個變數、第二條線、第二種算法（金額對比例、總數對比率），講的方向跟標題相反？有的話，把它寫進標題或副標。這一步專門抓上面那種「每個字都對、但只挑一邊」的標題。

還有一個前提：這個檢查假設圖本身畫得誠實。韓國一份 2020 年新冠新聞圖表的稽核舉過一例：一張首爾累計確診圖，橫軸日期實際相隔 14 天、20 天、1 天，圖上卻排得像等距。結果最後幾天還在加速的疫情，看起來反而在趨緩（[Kwon 等人 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7930526/)）。這種圖配上「疫情趨緩」的標題，三步都會過。所以先看座標軸是否等距、縱軸從哪裡起，再檢查標題。

## 這些研究的限制

- **幾乎都是英語讀者。** 中文讀者怎麼讀結論式標題，目前沒有直接研究。中文標題常比英文短，結論和主題的界線也不一樣，這裡的結果搬過來要打折。
- **爭議題材只有兩張圖。** Kong 兩篇的結論建立在難民和國防預算兩張圖上，作者自己也說不能推到其他圖型。題材不那麼政治時，讀者原本的立場比較弱，結果可能不同。
- **受試者在線上專心看。** 多數實驗是付費受試者在螢幕前看圖答題。真實讀者在動態牆上滑過，可能只看標題、不看圖，標題的影響可能更大，但這一點沒有被直接量過。
- **新研究還小。** Lim 2026 是短論文，沒有分開測標題長短和語氣各自的影響，只能當方向參考。

## 自我檢查：改寫三個標題

下面三張圖都配了有問題的標題。先自己改寫，再看參考答案。

**題一：** 一張折線圖畫某服務 2026 年每月的 API 錯誤次數和錯誤率。這一年流量成長三倍，錯誤次數跟著上升，錯誤率從 0.8% 降到 0.3%。標題寫「API 錯誤暴增」。

<details>
<summary>參考答案</summary>

這是片面結論：錯誤次數真的增加了，但只挑了一邊。改成「流量三倍，錯誤次數跟著漲，錯誤率從 0.8% 降到 0.3%」。如果這張圖要回答的是「服務有沒有變穩定」，主角應該是錯誤率，錯誤次數放副標。

</details>

**題二：** 一張長條圖比較公司改成遠端工作前後，員工自評生產力的平均分（5 分量表，3.4 升到 3.7）。標題寫「遠端工作提高了生產力」。

<details>
<summary>參考答案</summary>

這是過度推論：圖上只有自評分數，沒有實際產出；「提高了」暗示因果，圖上也沒有對照組。改成「改成遠端後，員工自評生產力平均從 3.4 升到 3.7」。要談原因，放在內文並交代其他可能的解釋。

</details>

**題三：** 一張圖並排三家雲端供應商在三種流量規模下的月費與平均延遲。C 家在小流量時最便宜、延遲最高；A 家延遲最低、最貴。標題寫「C 是最好的選擇」。

<details>
<summary>參考答案</summary>

「最好」取決於讀者重視價格還是延遲、流量多大，這張圖是給讀者自己權衡用的。改成主題加問題：「三家雲端的月費與延遲：你的流量下哪家划算？」，並把每一格的數字直接標在圖上。如果文章本身有明確建議（例如「每月 1,000 萬次請求以下選 C」），把條件寫進標題，再寫結論。

</details>

還沒讀過系列總覽的話，可以先看[系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)；「讀者常記住標題而不是資料」這件事在[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)一篇也談過。標題負責趨勢；數字和脈絡怎麼貼在圖上，見〈[字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)〉。

## 參考資料

- Kong, H.-K., Liu, Z., & Karahalios, K. (2018). [Frames and Slants in Titles of Visualizations on Controversial Topics](https://www.hidykong.com/papers/Kong-CHI18.pdf). *CHI 2018*. DOI: [10.1145/3173574.3174012](https://doi.org/10.1145/3173574.3174012)
- Kong, H.-K., Liu, Z., & Karahalios, K. (2019). [Trust and Recall of Information across Varying Degrees of Title-Visualization Misalignment](https://hidykong.com/papers/Kong-CHI19-titles.pdf). *CHI 2019*. DOI: [10.1145/3290605.3300576](https://doi.org/10.1145/3290605.3300576)
- Kim, D. H., Setlur, V., & Agrawala, M. (2021). [Towards Understanding How Readers Integrate Charts and Captions: A Case Study with Line Charts](https://arxiv.org/abs/2101.08235). *CHI 2021*.
- Wanzer, D. L., Azzam, T., Jones, N. D., & Skousen, D. (2021). [The role of titles in enhancing data visualization](https://doi.org/10.1016/j.evalprogplan.2020.101896). *Evaluation and Program Planning*, 84. 資料與材料：[OSF](https://osf.io/hq824/)
- Borkin, M. A., et al. (2016). [Beyond Memorability: Visualization Recognition and Recall](http://olivalab.mit.edu/Papers/07192646.pdf). *IEEE TVCG*, 22(1).
- Stokes, C., Setlur, V., Cogley, B., Satyanarayan, A., & Hearst, M. A. (2022). [Striking a Balance: Reader Takeaways and Preferences when Integrating Text and Charts](https://arxiv.org/abs/2208.01780). *IEEE TVCG*, 29(1).
- Lim, J., Pandey, T., Wang, A. Z., & Quadri, G. J. (2026). [Quick-View Takeaways: How Does Title Framing Influences Pattern Identification in Line Charts?](https://arxiv.org/abs/2609.17485) arXiv:2609.17485.
- Kwon, O. N., et al. (2021). [Graphs in the COVID-19 news: A mathematics audit of newspapers in Korea](https://pmc.ncbi.nlm.nih.gov/articles/PMC7930526/). *Educational Studies in Mathematics*, 108.
