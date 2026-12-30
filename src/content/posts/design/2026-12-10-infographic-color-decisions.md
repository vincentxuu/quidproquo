---
title: "配色的五個決定：顏色數量、強調色、數值色階、色盲與聯想色"
date: 2026-12-10
category: design
type: guide
tags: [color, visualization, infographic, accessibility]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 23
tldr: "類別色從 2 類加到 10 類，讀者判讀準確度只從約 96% 慢慢降到 87%，沒有「7 色」斷崖，但類別多就先合併成灰色的「其他」。強調用灰底加一個顏色；數值色階用 viridis 這類亮度單調的色階，淺底上深色代表多；色盲靠顏色加直接標籤加形狀，模擬器只能抓到一部分問題；具體類別（水果、品牌）才照聯想配色。"
description: "替一張圖做配色的五個決定：用幾種類別色、哪個當強調、數值用什麼色階、色盲讀者怎麼辦、要不要照顏色聯想配色。每個決定附研究證據、證據強度標示，以及 ColorBrewer、viridis、Chrome DevTools、Color Oracle 的檢查步驟。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-color-decisions-en)

你畫了一張十個部門的業績折線圖，工具自動配了十種顏色，圖例放在右邊。看起來很繽紛，問題卻有三個。讀者要在線和圖例之間來回對色。你想讓讀者注意的那條線，和其他九條一樣搶眼。台灣每 30 個男生大約有 1 個紅綠色盲，對他來說其中幾條線是同一個顏色。

配色常被當成品味問題，其實可以拆成五個有研究可查的決定：

| 決定 | 預設做法 | 證據 |
|---|---|---|
| 用幾種顏色 | 類別越少越好；超過 4 類先考慮合併成灰色的「其他」 | :green-circle: 有實驗（準確度隨類別數慢慢下降）＋ :yellow-circle: 編輯部共識（4 類） |
| 哪個當強調 | 全部先設灰，只替重點上一個顏色 | :yellow-circle: 編輯部共識，部分有實驗 |
| 數值用什麼色階 | 亮度單調的色階（從淺到深一路變，中間不會忽明忽暗；viridis、ColorBrewer 單色系），淺底上深色代表多 | :green-circle: 有實驗 |
| 色盲怎麼辦 | 顏色＋直接標籤＋形狀或線型，不只換色盤 | :green-circle: 有實驗 |
| 要不要照聯想配色 | 具體類別（水果、品牌）照聯想；抽象類別不必 | :green-circle: 有實驗，受試者多為美國人 |

三種圓點標示的意思見[系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)。品牌色系統和介面配色，站上[Design System 配色系統導讀](/posts/design/2026-06-05-design-system-color-palettes)有整理。

## 決定一：用幾種顏色

常聽到的規則是「類別色不要超過 7 種」。實驗不支持「7」這個斷點。[Tseng 等人 2023 年的實驗](https://arxiv.org/pdf/2303.15583)請受試者在彩色散佈圖裡找出平均值最高的一類，類別數從 2 類到 10 類。類別越多答對率越低，但是一路緩降，從 96.4% 降到 86.6%。作者寫道：

> Contrary to past heuristics, we found that performance remained relatively high even for more than seven categories.

但作者也觀察到，類別一多，受試者主觀上覺得難很多。讀得準和讀得輕鬆是兩回事，而一般讀者看圖不會像受試者那麼專心。所以實驗給的是「多於 7 類也還讀得出來」，不是「多放沒關係」。編輯部的規則比實驗保守。[《經濟學人》的圖表風格手冊](https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf)寫「any more than 4 categories is probably too many and you should have a rethink」。手冊也要「其他」「不知道」一律用灰色。

另外兩個條件會讓你需要更大的色差：

- **色盤本身**：同一個實驗裡，7 類以下 ColorBrewer Set3 表現好，類別更多時 D3 Category10 較好。2024 年的[後續實驗](https://arxiv.org/pdf/2404.03787)比了 20 種色盤，靠色相（紅、藍、綠這種顏色種類）拉開的類別色盤最好，顏色之間明暗也不同的話，讀者分得更好。
- **標記的粗細**：細線、小點比大色塊更難分辨顏色。[Szafir 2018](https://danielleszafir.com/colordiff_vis2017.pdf) 用 461 人量到，能察覺的最小色差大致和標記粗細成反比。手機上的細折線，顏色要拉得比你在色票上挑的時候更開。

**今晚能做的事**：數一下圖上有幾種顏色。超過 4 種，問自己：讀者真的要分辨每一類嗎？不需要的就合併成灰色的「其他」。每一類都要看，就改成小倍數圖（每類一小格），或直接在線尾標名字。

## 決定二：哪個當強調

圖上一切都有顏色時，沒有東西會跳出來。編輯部的共同做法是先全灰、再上色。Datawrapper 的[〈Emphasize what you want readers to see with color〉](https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations)第二條就是「Make everything gray except what's important」。文中說明讀者的視線順序：先看對比最高、最飽和的顏色，再看較淡的，最後才看灰色。次要類別不要換新色相，用同一色相降飽和度或不透明度。

這條規則有一部分實驗支持。[Ajani 等人 2021](https://par.nsf.gov/servlets/purl/10350268) 比較雜亂版、去雜訊版、去雜訊加聚焦版。聚焦版用獨特顏色突顯一部分資料，再加一句說出結論的標註。看過聚焦版的讀者，事後比較常寫出與故事相關的結論；只去雜訊沒有這個效果。顏色是和那句標註一起測的，單獨的效果沒有拆出來，細節見系列〈[讓重點跳出來：聚焦勝過去雜訊](/posts/design/2026-12-10-infographic-focus-over-declutter)〉。

顏色也不是最強的強調。[Mairena 等人](https://hci.usask.ca/wp-content/cache/mendeley-file-cache/668cb985-b192-30ca-84de-31114a9bce59.pdf)比較模糊／聚焦、大小、顏色三種強調，結論是模糊最醒目、顏色最不醒目，而且每種強調都是差距越大越明顯。強調色和灰的差距要夠大，淺灰配淡藍等於沒強調。

**今晚能做的事**：把圖上所有系列改成同一個淺灰，只替你要讀者看的那一條或那一根上色，顏色旁直接寫一句說明它是什麼。

## 決定三：數值用什麼色階

用顏色表示數值（熱圖、分級著色地圖）時，色階的選擇會直接影響讀數。[Liu 與 Heer 2018](https://idl.cs.washington.edu/files/2018-QuantitativeColor-CHI.pdf) 請受試者比較色階上三個顏色，判斷哪一個和參考色的數值比較近。結果 viridis 的錯誤最少，老牌的 jet 彩虹色階錯最多，作者也確認「a naïve rainbow colormap performs the worst」。

彩虹色階也不是一無是處。[Reda 與 Szafir 2021](https://scholarworks.indianapolis.iu.edu/bitstream/1805/28432/1/Reda2020Rainbows.pdf) 測的是另一種任務：四張熱圖並排，三張由同一種規律產生、一張由不同規律產生，請受試者挑出不一樣的那張。這時跨越越多「叫得出名字」的顏色的色階，受試者越準，彩虹反而有優勢，也沒有讓人看出不存在的資料特徵。差別在任務：要讀出某一格的數值，用亮度單調的色階；要讓讀者分出幾個區段、看整體型態，多色相的色階可以考慮。不過彩虹色階對紅綠色盲讀者仍是問題，這點在決定四。

色階還有方向的問題。讀者預設「深色＝多」：[Schloss 2025 的綜述](https://par.nsf.gov/servlets/purl/10648638)整理的實驗中，圖例寫「越深代表越多」時，讀者判斷得比較快。[Schoenlein 等人 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12929228/) 整理先前的實驗指出，這背後還有「越不透明＝越多」的預期，而背景決定哪一端看起來比較不透明。淺色背景上，深色看起來比較實。深色背景上，色階的深色端跟背景幾乎一樣黑、淺色端最亮，看起來像從背景浮出來，讀者會傾向把淺的那端讀成多。網站有深色模式時，同一張熱圖可能在兩種模式下被讀反。

**今晚能做的事**：
- 在 matplotlib 不用另外指定，預設 colormap 從 2.0 起就是 viridis（[官方說明](https://matplotlib.org/stable/release/prev_whats_new/dflt_style_changes.html)）；看到 `cmap="jet"` 或 `cmap="rainbow"` 就改回來。R 用 [viridis 套件](https://cran.r-project.org/package=viridis)（目前 0.6.5）的 `scale_fill_viridis_c()`。
- 用 [ColorBrewer 2.0](https://colorbrewer2.org/) 時，先選資料性質：sequential（由少到多）、diverging（有中間點，例如高於或低於平均）、qualitative（類別）。
- 淺色背景上讓深色代表多；圖例照這個方向寫。網站有深色模式時，兩種模式各看一次，確認讀者不會讀反。

## 決定四：色盲讀者看得到什麼

台灣的盛行率比常被引用的「男性 8%」低。[Kuo 等人 2023](https://www.mdpi.com/1422-0067/24/20/15247) 分析高雄國小到國一學生的色覺篩檢，男生紅綠色覺異常的比例是 3.46%，女生 0.14%。換成你的讀者：大約每 30 個男性讀者有 1 位。常見的「8%」是 [Crameri 等人 2020](https://www.nature.com/articles/s41467-020-19160-7.pdf) 這類文章引用的全球估計，Kuo 等人在文中指出它接近白人男性的比例。

色盲友善不等於換一組「色盲安全」色盤。[Angerbauer 等人 2022](https://visvar.github.io/assets/pdf/angerbauer2022accessibility.pdf) 把上千張視覺化論文的圖模擬成四種色覺異常，請群眾評分，約 60% 被評為可讀。作者發現問題常常跟可讀性有關，例如字太小、線條太細，不只是顏色。作者給的建議是「Don't rely on accessible color choices only」。

模擬器也只抓得到一部分問題。[Jiang 等人 2025 的 Hue-Man 研究](https://chrisbryan.github.io/assets/pdf/jiang2026hueman.pdf)讓正常色覺者看模擬版、讓確診的色覺異常者看原版，再訪談 18 人。結論是模擬能呈現顏色往哪個方向偏，卻反映不出真實讀者的讀圖困難；困難最常出現在缺少重複編碼（標籤、形狀）和版面結構的圖上。ColorBrewer 自己也說明，它的色盲標示是依理論和一位紅綠色覺異常者的評估做的，作者希望有更完整的測試（[Harrower 與 Brewer 2003](https://www.cs.rpi.edu/~cutler/classes/visualization/S18/papers/colorbrewer.pdf)）。

下面這張圖用同一份資料畫 3、6、10 類，再模擬兩種紅綠色盲。只有 3 類時，綠色盲模擬下還分得開，但紅色盲模擬下橘和綠已經撞在一起；到 10 類，撞色的組數更多，要靠圖例把線對回去就更難了。

![同一張折線圖分別用 3、6、10 種顏色，下面兩列是綠色盲與紅色盲模擬：3 類在紅色盲模擬下有 1 組撞色，6 類兩種模擬各 2 組，10 類綠色盲 4 組、紅色盲 3 組](/images/posts/2026-12-10-infographic-color-decisions/palette-cvd-3-6-10.svg)

網頁無障礙規範也是同一個方向。WCAG 的[成功準則 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) 要求顏色不能是傳達資訊的唯一方式，[1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) 要求看懂圖所需的圖形部分和相鄰顏色至少 3:1 的對比。數位發展部修正的《網站無障礙規範》2026 年 11 月 30 日生效，參考標準已改為 WCAG 2.2。整篇文章的無障礙要求，站上[教學文章的無障礙](/posts/learning/2026-10-14-accessibility-in-teaching-articles)一文有逐條整理。要給螢幕閱讀器、低視能讀者什麼，見系列〈[替代文字之外：讓看不到圖的人也讀到重點](/posts/design/2026-12-10-infographic-accessibility-beyond-alt)〉。

**今晚能做的事**：
- 每條線在尾端直接寫名字，拿掉圖例；散佈圖的類別再加形狀，折線再加實線／虛線。
- 把圖轉成灰階看一次。灰階下分不出來的兩類，色盲讀者多半也分不出來。
- 跑一次模擬（工具在下面的檢查步驟），但把它當最低門檻。可以的話，請一位色覺異常的同事看圖，問他「哪一條是 A？」

## 決定五：要不要照聯想配色

如果類別有天生的顏色，照著配會比較好讀。[Lin 等人 2013](https://idl.cs.washington.edu/files/2013-SemanticColor-EuroVis.pdf) 請受試者讀長條圖、比較各類大小，類別是水果蔬菜或品牌、飲料。顏色照聯想指定（香蕉黃、蘋果紅）時，受試者比用預設色盤時快，效果在水果這種具體類別上最大。

聯想配色的限制：

- **抽象類別幫助不大**。「方案 A、方案 B」沒有天生的顏色，硬配只會多一層要記的規則。
- **聯想色可能撞在一起**。蘋果紅、草莓也紅，兩類照聯想配就分不開。Schloss 的綜述把這叫「語意可分辨度」：顏色要對得上概念，也要彼此分得開。
- **聯想有文化差異**。這些實驗的受試者多是美國人，台灣讀者的顏色聯想沒有找到同類研究。例如台股以紅色代表上漲、綠色代表下跌（[Yahoo 股市說明](https://tw.help.yahoo.com/kb/SLN35897.html)），把漲畫成綠色的圖，台灣讀者可能讀反。這類慣例要照讀者所在的地方決定。

**今晚能做的事**：列出圖上每個類別，問「讀者看到這個詞，會先想到一個顏色嗎？」會的就用那個顏色。兩類聯想色太像時，讓次要的那類退成灰色或改用形狀。沒有聯想的類別，回到 ColorBrewer 的 qualitative 色盤。

## 交圖前的配色檢查

1. **決定色盤類型**：類別資料用 qualitative；有順序的數值用 sequential；有中間點用 diverging。在 [ColorBrewer 2.0](https://colorbrewer2.org/) 依類別數選色盤，勾「colorblind safe」只是第一層篩選。
2. **數顏色**：超過 4 類，合併成灰色的「其他」或改小倍數圖。
3. **設強調**：全部改灰，只替重點上色，並在旁邊直接寫說明。
4. **檢查色階**：數值圖用 viridis 或 ColorBrewer 的 sequential；淺底深色＝多；有深色模式時兩種模式都看。
5. **跑色盲模擬**，任選一個：
   - Chrome DevTools：開 Rendering 分頁，「Emulate vision deficiencies」選 Protanopia、Deuteranopia、Tritanopia（[官方說明](https://developer.chrome.com/docs/devtools/rendering/apply-effects)，Chrome 83 起內建），適合網頁上的圖。
   - [Color Oracle](https://colororacle.org/)：Windows、macOS、Linux 免費，全螢幕濾鏡，什麼軟體都能用；目前版本 1.3。
   - [Sim Daltonism](https://michelf.ca/projects/sim-daltonism/)：macOS 與 iOS，Mac 版在螢幕上開一個濾鏡視窗，iOS 版用相機即時看。
   - [Coblis](https://www.color-blindness.com/coblis-color-blindness-simulator/)：上傳圖檔，計算在你自己的瀏覽器裡完成。
6. **看灰階與對比**：轉灰階看一次；線、點和背景至少 3:1。
7. **拿掉顏色也讀得出來**：每一類都有直接標籤，必要時加形狀或線型。

## 自我檢查

下面五張圖各錯在哪一個決定？先想再展開答案。

**一、** 一張 12 個縣市的人口折線圖，每個縣市一種顏色，圖例在右邊。

<details>
<summary>參考答案</summary>

錯在「用幾種顏色」。12 種顏色讀者對不回圖例。只留要討論的兩三個縣市上色、其餘灰色，或改成每個縣市一小格的小倍數圖，線尾直接寫縣市名。

</details>

**二、** 簡報裡比較五家雲端服務的延遲，五根長條各一種鮮豔顏色，你要講的是自家服務最慢。

<details>
<summary>參考答案</summary>

錯在「哪個當強調」。五根都鮮豔，等於沒有強調。四根改灰，自家那根上色，旁邊寫「我們的服務」。

</details>

**三、** 一張全台氣溫地圖用彩虹色階，讀者要回答「台中比台北高幾度」。

<details>
<summary>參考答案</summary>

錯在「數值用什麼色階」。讀出數值的任務用彩虹色階錯誤最多，色盲讀者也分不出紅綠兩端。改用 viridis 或單色系 sequential 色階，重點城市直接標溫度。

</details>

**四、** 一張系統狀態圖用紅點代表故障、綠點代表正常，沒有其他標示。

<details>
<summary>參考答案</summary>

錯在「色盲怎麼辦」。紅綠是紅綠色盲最難分的一對，也違反 WCAG 1.4.1。故障改用不同形狀（例如叉號）或直接寫「故障」，顏色只當輔助。

</details>

**五、** 一張水果銷售長條圖，香蕉是紫色、葡萄是黃色。

<details>
<summary>參考答案</summary>

錯在「要不要照聯想配色」。水果是具體類別，有天生的顏色，照聯想配會讀得比較快；反著配，讀者每次都要回頭查圖例。

</details>

這篇沿用[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)的分法：配色要服務的是「看懂」，好不好看的評分要另外量。

## 參考資料

- Tseng, C., Quadri, G. J., Wang, Z., & Szafir, D. A. (2023). [Measuring Categorical Perception in Color-Coded Scatterplots](https://arxiv.org/pdf/2303.15583). CHI.
- Tseng, C., Wang, A. Z., Quadri, G. J., & Szafir, D. A. (2024). [Revisiting Categorical Color Perception in Scatterplots: Sequential, Diverging, and Categorical Palettes](https://arxiv.org/pdf/2404.03787). EuroVis (short).
- Szafir, D. A. (2018). [Modeling Color Difference for Visualization Design](https://danielleszafir.com/colordiff_vis2017.pdf). *IEEE TVCG*.
- The Economist. (2017). [Chart style guide](https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf).
- Muth, L. C. [Emphasize what you want readers to see with color](https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations). Datawrapper Blog.
- Ajani, K., Lee, E., Xiong, C., Knaflic, C. N., Kemper, W., & Franconeri, S. (2021). [Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268). *IEEE TVCG*.
- Mairena, A., Dechant, M., Gutwin, C., & Cockburn, A. [A Baseline Study of Emphasis Effects in Information Visualization](https://hci.usask.ca/wp-content/cache/mendeley-file-cache/668cb985-b192-30ca-84de-31114a9bce59.pdf).
- Liu, Y., & Heer, J. (2018). [Somewhere Over the Rainbow: An Empirical Assessment of Quantitative Colormaps](https://idl.cs.washington.edu/files/2018-QuantitativeColor-CHI.pdf). CHI.
- Reda, K., & Szafir, D. A. (2021). [Rainbows Revisited: Modeling Effective Colormap Design for Graphical Inference](https://scholarworks.indianapolis.iu.edu/bitstream/1805/28432/1/Reda2020Rainbows.pdf). *IEEE TVCG*.
- Schloss, K. B. (2025). [Perceptual and Cognitive Foundations of Information Visualization](https://par.nsf.gov/servlets/purl/10648638). *Annual Review of Vision Science*, 11.
- Schoenlein, M. A., Sidibe, A., & Schloss, K. B. (2026). [Opaque-is-more and saturated-is-more biases in colormap data visualizations](https://pmc.ncbi.nlm.nih.gov/articles/PMC12929228/). *Attention, Perception, & Psychophysics*.
- Kuo, H.-K., Tsao, S.-T., & Wu, P.-C. (2023). [Prevalence of Congenital Color Vision Deficiency in Southern Taiwan and Detection of Female Carriers by Visual Pigment Gene Analysis](https://www.mdpi.com/1422-0067/24/20/15247). *International Journal of Molecular Sciences*, 24(20).
- Crameri, F., Shephard, G. E., & Heron, P. J. (2020). [The misuse of colour in science communication](https://www.nature.com/articles/s41467-020-19160-7.pdf). *Nature Communications*, 11, 5444.
- Angerbauer, K., et al. (2022). [Accessibility for Color Vision Deficiencies: Challenges and Findings of a Large Scale Study on Paper Figures](https://visvar.github.io/assets/pdf/angerbauer2022accessibility.pdf). CHI.
- Jiang, Z., Arunkumar, A., & Bryan, C. (2025). [The Hue-Man Factor: An Empirical Evaluation of Visualization Perception and Accessibility Across Color Vision Profiles](https://chrisbryan.github.io/assets/pdf/jiang2026hueman.pdf). *IEEE TVCG*（2026 卷）.
- Yahoo 奇摩股市服務中心。[連漲連跌訊號顏色如何分辨？](https://tw.help.yahoo.com/kb/SLN35897.html)
- Harrower, M., & Brewer, C. A. (2003). [ColorBrewer.org: An Online Tool for Selecting Colour Schemes for Maps](https://www.cs.rpi.edu/~cutler/classes/visualization/S18/papers/colorbrewer.pdf). *The Cartographic Journal*, 40(1).
- Lin, S., Fortuna, J., Kulkarni, C., Stone, M., & Heer, J. (2013). [Selecting Semantically-Resonant Colors for Data Visualization](https://idl.cs.washington.edu/files/2013-SemanticColor-EuroVis.pdf). EuroVis.
- Machado, G. M., Oliveira, M. M., & Fernandes, L. A. F. (2009). [A Physiologically-based Model for Simulation of Color Vision Deficiency](https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html). *IEEE TVCG*（本文圖的模擬矩陣）.
- W3C. [Understanding SC 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)；[Understanding SC 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- 數位發展部（2026）。[《網站無障礙規範》修正令](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032097/ch05/type2/gov87/num11/images/Eg01.pdf)，行政院公報。
- 工具：[ColorBrewer 2.0](https://colorbrewer2.org/)、[viridis（CRAN）](https://cran.r-project.org/package=viridis)、[matplotlib 預設樣式變更](https://matplotlib.org/stable/release/prev_whats_new/dflt_style_changes.html)、[Chrome DevTools 渲染效果](https://developer.chrome.com/docs/devtools/rendering/apply-effects)、[Color Oracle](https://colororacle.org/)、[Sim Daltonism](https://michelf.ca/projects/sim-daltonism/)、[Coblis](https://www.color-blindness.com/coblis-color-blindness-simulator/)。
