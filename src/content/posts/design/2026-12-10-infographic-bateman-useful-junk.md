---
title: "裝飾圖表比較好記嗎：Bateman 2010〈Useful Junk?〉的 20 人實驗、Few 的批評與四次重做"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, user-research]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 60
tldr: "Bateman 2010 讓 20 名大學生看 Nigel Holmes 的插畫圖表和灰階素圖，當下描述得一樣準，兩三週後插畫版記得比較多。2023 年別的團隊重做四次，最穩定的結果是讀者更容易讀出作者的立場，長期記憶的優勢在線上表單版消失。加插畫前先寫下這張圖要傳的那句話，插畫畫得出那句話才留，讀者要讀精確數字就用素圖。"
description: "導讀 Bateman 等人 CHI 2010〈Useful Junk?〉：Holmes 插畫圖表與素圖的對照實驗怎麼做、量到什麼、作者自己畫的界線，Stephen Few 與 Kaiser Fung 的批評，Li 與 Moacdieh 加上時間限制的延伸，Syeda 等人 2023 年四次重做哪些結果站得住，以及加插畫前怎麼判斷。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-bateman-useful-junk-en)

談圖表設計的人常分成兩派。一派跟著 Edward Tufte，認為圖上不畫資料的東西都該刪。另一派跟著《時代》雜誌的圖像設計師 [Nigel Holmes](https://www.nigelholmes.com/)，把數字畫進怪獸、人物和物件裡。兩派吵了快三十年，卻很少有人拿 Holmes 這種插畫圖表做實驗。2010 年，加拿大薩斯克其萬大學的 Scott Bateman 等六人在人機互動年會 CHI 發表〈[Useful Junk? The Effects of Visual Embellishment on Comprehension and Memorability of Charts](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf)〉。他們拿 Holmes 的原作和改畫的素圖做對照實驗。這篇拿下當年的[最佳論文獎](http://www.chi2010.org/attending/advance-program/130.html)，之後一再被引用成「研究證明插畫圖表比較好記」。

這篇導讀把實驗從頭講完：用了哪些圖、問了什麼、量到什麼、作者自己承認哪些限制。接著看兩位批評者怎麼拆它，以及 Northeastern 大學的團隊 2023 年[重做四次](https://osf.io/dferj)之後，哪些結果還站得住。

如果你做懶人包、社群圖卡或簡報時，常被要求「加張插圖比較吸睛、比較好記」，這篇會告訴你這句話的研究根據只到哪裡。讀完你能做兩件事：聽到「研究說裝飾好記」時，知道它只在哪些條件下成立；自己要加插畫時，先問它服務的是哪一句訊息。

## 論文要證明什麼

作者在摘要裡把結論寫得很短：

> We found that people's accuracy in describing the embellished charts was no worse than for plain charts, and that their recall after a two-to-three-week gap was significantly better.

白話說：加了插畫的圖，讀者當下描述得一樣準，隔兩三週還記得比較多。

同一段摘要接著踩了煞車："we are cautious about recommending that all charts be produced in this style"（我們不建議所有圖都照這種風格做）。引言講得更清楚：他們不把插畫當通則推薦，因為強烈的圖像本身就在傳遞訊息，可能有意或無意地左右讀者怎麼解讀資料。作者想證明的比較窄：極簡派的前提（裝飾一定害理解）沒有被實驗支持，裝飾的效果值得研究。

## 爭議的兩邊：資料墨水比與 Holmes 的怪獸

Tufte 在 1983 年的《[The Visual Display of Quantitative Information](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/)》提出「資料墨水比」。它指圖上用來畫資料的墨水占整張圖的比例，越接近 1 越好。不畫資料的裝飾他叫做 chartjunk（圖表垃圾）。這個詞與他對投影片的批評，在〈[PowerPoint 讓人變笨嗎](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia)〉有介紹。

Holmes 站在另一邊。他說資料圖像「must engage the reader's interest」（得先勾起讀者的興趣）。論文的討論段引了他另一段話，說明他替誰做圖：

> TIME magazine charts were aimed at lay readers, not unintelligent ones, but busy ones. I knew they'd get the point quicker if they were somehow attracted to the graphic.

意思是：《時代》的讀者不笨，只是很忙；被畫面吸引，他們會更快抓到重點。

論文的招牌例子是 Holmes 的〈Monstrous Costs〉，畫的是美國眾議院競選支出從 1972 到 1982 年一路上升。長條畫成一隻怪獸張開的嘴，牙齒一顆比一顆長。素圖版是同樣的資料、同樣的標題，只剩灰色長條。

## 實驗怎麼做

**圖。** 作者從 Holmes 1984 年的書《Designer's Guide to Creating Charts and Diagrams》挑了 14 張，每張自己畫一張素圖。素圖的資料、圖型、標題、軸標籤和刻度都和原作一樣。差別是拿掉 X、Y 軸線，長條圖和折線圖外面加一個黑框，全部灰階。前兩張當練習，不計分。

**人。** 20 名薩斯克其萬大學的學生，多數平常會做圖也會讀圖。每人看完全部的圖，每張只看其中一個版本，插畫版和素圖版各半。

**問題。** 受試者坐在螢幕前，看圖時間不限，研究者當面口頭問四題：

1. 主題：這張圖在講什麼？
2. 類別與數值：圖怎麼分類，有哪些數值？
3. 趨勢：有沒有變化，怎麼變？（圓餅圖不問）
4. 價值訊息：作者是想表達某個觀點，還是只呈現客觀資訊？

第四題論文叫「價值訊息」（value message），問的是讀者看不看得出作者對這件事的態度，下文沿用這個說法。

答得不完整，研究者會依序追問，從「可以講具體一點嗎」到直接問「X 軸上的數值是多少」。每題 0 到 3 分，由同一位研究者計分。

**回憶。** 受試者事先不知道有回憶測驗，研究者跟他們說兩個部分彼此無關，避免他們刻意背圖。看完圖之後分兩組，每組 10 人：一組先玩 5 分鐘遊戲再回憶，另一組兩三週後回來。回憶時先自己想，想得起哪張就描述哪張；想不起的，研究者念出標題再問一次。

**眼動。** 看圖時用眼動儀記錄視線落在資料、裝飾，還是「同時是資料也是裝飾」的區域（例如怪獸的牙齒本身就是長條）。

```diagram
title: 當下描述差不多，兩三週後插畫版記得較多
desc: 20 名受試者先看圖並口頭回答四題，當下只有「價值訊息」一題插畫版較好。接著分兩組各 10 人：玩 5 分鐘遊戲後回憶的一組，也只有價值訊息較好；兩三週後回憶的一組，主題、類別、趨勢、價值訊息四題都是插畫版較好。
caption: 依 Bateman 等人 2010 的方法與結果段整理；「較好」指統計上顯著。
---
<svg viewBox="0 0 640 300">
  <path class="dg-line" d="M204 150H232V72H256" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M204 150H232V228H256" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M430 72H452" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M430 228H452" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box" x="24" y="110" width="180" height="80" rx="6"/>
    <text class="dg-label" x="114" y="138" text-anchor="middle" dominant-baseline="central">看圖並口述</text>
    <text class="dg-sub" x="114" y="162" text-anchor="middle" dominant-baseline="central">20 人，每張問四題</text>
  </g>
  <text class="dg-small" x="114" y="214" text-anchor="middle" dominant-baseline="central">當下：只有價值訊息</text>
  <text class="dg-small" x="114" y="234" text-anchor="middle" dominant-baseline="central">插畫版較好</text>
  <g>
    <rect class="dg-box" x="260" y="40" width="170" height="64" rx="6"/>
    <text class="dg-label" x="345" y="62" text-anchor="middle" dominant-baseline="central">5 分鐘後回憶</text>
    <text class="dg-sub" x="345" y="84" text-anchor="middle" dominant-baseline="central">10 人，先玩遊戲</text>
  </g>
  <g>
    <rect class="dg-box" x="260" y="196" width="170" height="64" rx="6"/>
    <text class="dg-label" x="345" y="218" text-anchor="middle" dominant-baseline="central">兩三週後回憶</text>
    <text class="dg-sub" x="345" y="240" text-anchor="middle" dominant-baseline="central">10 人，事先不知情</text>
  </g>
  <g>
    <rect class="dg-box" x="456" y="40" width="168" height="64" rx="6"/>
    <text class="dg-label" x="540" y="62" text-anchor="middle" dominant-baseline="central">只有價值訊息</text>
    <text class="dg-sub" x="540" y="84" text-anchor="middle" dominant-baseline="central">插畫版較好</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="456" y="196" width="168" height="64" rx="6"/>
    <text class="dg-label" x="540" y="218" text-anchor="middle" dominant-baseline="central">四題都是插畫版較好</text>
    <text class="dg-sub" x="540" y="240" text-anchor="middle" dominant-baseline="central">主題、類別、趨勢、訊息</text>
  </g>
</svg>
```

## 量到什麼

**當下描述。** 主題、類別、趨勢三題，兩種圖沒有差別。只有價值訊息一題，看插畫版的人比較常說出作者想表達的立場。這裡的「有差別」是統計上顯著：這個差距不太像是運氣造成的，但不代表差距很大。看圖花的時間也差不多，插畫版平均約 2.6 分鐘，素圖版約 2.4 分鐘，差距不顯著。

**5 分鐘後。** 跟當下一樣，只有價值訊息插畫版較好，其他三題沒有差別。

**兩三週後。** 四題都是插畫版較好，而且看素圖的人需要研究者追問比較多次，才想得起主題、類別和趨勢。這是整篇最常被引用的結果。

**眼睛看哪裡。** 看插畫版時，受試者約 40% 的時間落在有裝飾的區域，其中大部分是同時畫著資料的部分（怪獸的牙齒），純裝飾只占一成多。看裝飾的時間沒有讓描述變慢。

**喜好。** 問卷裡受試者一面倒選插畫版：比較喜歡、比較吸引人、覺得比較好記、比較快講得出來。

## 作者怎麼解釋，又承認了什麼

作者對「插畫沒害理解、長期還記得較多」提了幾個可能原因：

- **插畫和資料綁在一起。** 怪獸的嘴和牙齒就是上升的長條，標題的「Monstrous」也是怪獸。記得那張畫，等於記得趨勢。
- **每張插畫都長得不一樣。** 素長條圖彼此很像，插畫圖各有特色，比較不會混在一起。
- **情緒。** 喜歡或被畫面觸動，可能讓人更容易想起來。

價值訊息那一題，作者的解釋很直接：圖像本來就在傳遞立場，而且多半是設計師刻意的。怪獸帶著負面意味，很難想像用同一招畫「平均壽命持續上升」。

作者也自己畫了幾條界線：

- **不限時。** 讀者有時間把資料和插畫都看完。時間一短，花在資料上的時間可能被插畫吃掉。
- **只問大意。** 四題都只要讀者說出大意。需要細讀數值的分析工作，裝飾可能有害；飛航管制這類攸關安全的畫面，應該只放必要資訊。
- **極端的裝飾。** 作者刻意挑了最誇張的卡通插畫，也承認不是每個主題都適合 Holmes 的畫法，做得好要靠有功力的設計師。

討論段還有一個常被忽略的論點：素圖不等於客觀。排序、軸的範圍、標題都能帶立場，兩張〈Monstrous Costs〉都用了「monstrous」這個字。作者的結論是，Holmes 的圖不一定比素圖更偏頗，只是更有效地把立場傳出去。

## Few 與 Fung 怎麼拆這個實驗

論文剛發表時有人叫好。視覺化研究者 Robert Kosara 在部落格 eagereyes 寫〈[Chart junk considered useful after all](https://eagereyes.org/blog/2010/chart-junk-considered-useful-after-all)〉，說這篇得獎實至名歸。他也提醒，實驗沒量讀者記不記得精確數字，結論不適用在分析工作上。批評隨後也來了，主要來自兩位資料視覺化評論者。

**Stephen Few** 在 2011 年的長文〈[The Chartjunk Debate](https://perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf)〉先把結論重寫一遍，補上所有條件。條件是：訊息簡單到一句話講得完、插畫和那句訊息有關、數值只是陪襯。在這些條件下，讀者理解得一樣好，兩三週後比較記得主題和走勢，短時間內沒有差別。換句話說，結果成立，但適用範圍很窄。他同意 Holmes 的插畫「do in fact support the message」（確實在支撐訊息），所以才幫得上記憶。

他的主要批評有三點：

- **素圖做得很醜。** 原話是 "The plain charts used in this study were in fact plain ugly."：長條只有外框沒有填色，整張圖又框起來；有一張折線圖有正有負，卻沒畫零線。拿做壞的素圖去比，對極簡派不公平。
- **用途不典型。** 實驗裡的圖都是報紙式的一句話小圖，大多數工作上的圖要讀者比較數值、找出差異，插畫幫不上忙。他舉鋼鐵工人時薪的例子：兩種圖都看得出美國最高，但要比各國差多少，插畫版只能去讀標上的數字。
- **20 名大學生太少。** 樣本小、也不代表一般讀者，結果只能當成提示。

Few 也說了公道話：Bateman 把原始資料交給他、回答了他所有問題。

**Kaiser Fung** 在部落格 Junk Charts 寫了一系列批評，其中〈[More questions than participants](https://www.junkcharts.com/more-questions-than-participants/)〉算了一筆帳。這個實驗一口氣回答了 31 個問題，受試者卻只有 20 人。這些問題包括描述與兩種回憶各四題、兩種回憶的追問次數各四題、看圖時間，再加十題偏好。問的題目一多，就算兩種圖其實沒差，也會有幾題純靠運氣跑出「顯著」，統計上叫多重比較問題。他估計這樣的實驗至少出現一個假結果的機率約一半。他也指出由同一位研究者口試、追問、計分，主觀空間很大。

另外，作者在方法段寫明，回憶的比較用的是單尾檢定：事先只檢查「插畫版比較好」這一個方向，比兩個方向都檢查更容易過門檻。

## 2014：加上時間限制

Bateman 等人自己點出「不限時」是限制，2014 年 Li 與 Moacdieh 在人因工程學會年會發表〈[Is "chart junk" useful?](https://doi.org/10.1177/1541931214581316)〉，補上這一塊。他們同樣用 Holmes 的圖對照灰階素圖，但只挑資料點 10 個以上的圖，並限制看圖時間。

這篇只讀到摘要。摘要說，時間限制影響了理解和短期回憶，圖的種類也影響短期回憶，受試者同樣覺得 Holmes 的圖比較吸引人、比較好記。2023 年的重做團隊轉述它的結果：理解上兩種圖沒有顯著差別。

## 2023：四次重做，哪些結果站得住

2023 年，Northeastern 大學的 Uzma Haque Syeda 等人在 OSF 發表預印本〈[More Useful Junk?](https://osf.io/dferj)〉。作者之一 Michelle Borkin，就是〈[好記的圖長什麼樣](/posts/design/2026-12-10-infographic-borkin-memorability)〉那篇記憶度研究的第一作者。這個重做計畫起於一門進階視覺化課，學生分組重做 Bateman，後來擴成四個正式研究，每個 20 人。

他們碰到的第一個問題是材料不全。原論文只公開了 14 張圖裡的 5 張，他們又聯絡不到原作者，只好從同一本 Holmes 的書另外挑圖、自己畫素圖。當時正值疫情，四次都改在線上做，眼動也沒辦法重做。四次的做法刻意不同，有幾次是他們預期會做不好的：

| 研究 | 怎麼做 | 結果 |
|---|---|---|
| 1 | 線上表單、自己打字作答、沒有人追問 | 所有題目都沒有顯著差別，平均分數插畫版略高 |
| 2 | Zoom 視訊、照原研究流程、會追問 | 價值訊息在描述、5 分鐘後、兩三週後都是插畫版較好；其他題不顯著 |
| 3 | 線上表單、每人兩個版本都看、只做立即回憶 | 主題描述反而是素圖版較好 |
| 4 | Zoom 視訊、不追問、只做兩三週後回憶 | 價值訊息描述較好；兩三週後主題、趨勢、價值訊息插畫版較好 |

綜合起來：

- **最穩的是價值訊息。** 有研究者在場的兩次（2、4）都重現了；研究 1 雖然不顯著，平均也偏向插畫版。
- **長期記住細節不穩。** 原研究最出名的是「兩三週後四題都較好」，只有研究 4 大致重現，研究 1、2 都不顯著。研究 4 的作者也說，主題、類別、趨勢這幾題的效果量小。效果量指差距實際有多大，跟「顯著」是兩回事。
- **理解不輸，但有一次例外。** 當下描述類別與趨勢，五個研究都沒差；研究 3 的主題描述是素圖版較好。
- **喜好最一致。** 有做統計的三次都是插畫版較受歡迎。

重做團隊自己的解讀偏正面。他們認為有研究者在場的視訊版比較接近原研究，品質也比較好。表單版的受試者打字費力、容易累，看不懂價值訊息那題也沒人可問。平均五個研究的分數，他們的結論是插畫幫助回憶。

同一份資料也可以讀成另一件事：效果跟著做法走。有人在旁邊問、會追問時，插畫版的優勢比較明顯；讀者自己看、自己寫時，優勢就變小或消失。重做團隊也承認研究 2 的追問可能帶進確認偏誤，也就是研究者不自覺地引導受試者答出預期的答案。他們還指出，所有研究用的素圖都是灰階、極簡到不像真實世界的圖，受試者也都是西方大學生。

這個重做在〈[「研究顯示」能信幾分](/posts/design/2026-12-10-infographic-kosara-haroz-replication)〉被當成例子，說明一條設計主張被重做過以後該怎麼讀。

## 為什麼被讀成「裝飾有用」，今天還值得讀嗎

被誤傳的原因不難理解。標題〈Useful Junk?〉的問號很容易被拿掉，「兩三週後記得較多」又是一句能直接抄走的結論。作者寫的條件（不限時、只問大意、極端插畫、素圖本身做得差）散在方法和討論段，轉述時最先被丟掉。反方向也有誤讀：拿這篇的 20 人小樣本當理由，一口咬定裝飾無用，同樣超過證據能撐的範圍。

這篇今天仍然值得讀，理由有三個：

- **它把「裝飾好不好」拆成四個可以分開量的問題。** 主題、數值、趨勢、立場，結果各不相同。之後讀裝飾、圖示、懶人包的研究，都可以先問量的是哪一題。
- **它最穩的發現其實是立場。** 插畫最可靠的作用是讓讀者讀出作者想說什麼，這同時是說服力，也是偏誤的來源。
- **它是視覺化領域少數被正式重做的研究。** 原研究加上四次重做，讓你看到一個結果在換了做法之後怎麼變形。

## 好看和看懂是同一件事嗎

這個系列一直在問，一張圖被點開、被記住、被看懂是不是同一件事（〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉）。Bateman 和它的重做給的答案是：插畫很穩定地讓人喜歡，也比較穩定地讓人讀出作者的立場。當下讀出類別和數值，從來沒有因為插畫變好過。兩三週後還記不記得細節，則要看怎麼量。插畫和圖示放在哪裡才不會害讀者讀錯數字，見〈[裝飾不是原罪](/posts/design/2026-12-10-infographic-icons-pictographs)〉。

所以插畫的用處是讓一句訊息更突出、更帶情緒，它不會讓數字更好讀。這句訊息對不對、讀者需不需要更多細節，插畫不會替你回答。

## 動手時怎麼用

### 判斷方法：插畫在替哪一句話說話

看到一張插畫圖表，或想替自己的圖加插畫時，依序問三題：

1. **這張圖要讀者帶走的是一句話，還是一組數字？** 一句話（「競選支出年年暴增」）可以考慮插畫；要讀者比較、查值，就用素圖。
2. **插畫有沒有畫出那句話？** Holmes 的怪獸牙齒就是長條，插畫跟資料是同一件事。插畫只是放在旁邊的情境圖（咖啡杯旁邊放咖啡銷售數字），就沒有這篇實驗的支撐。
3. **插畫帶著什麼立場，你願意負責嗎？** 怪獸、紅色警示、哭臉都在替資料下評語。這是你要說的話才用；不是的話，換一個中性的圖像。

### 今晚就能做的三件事

1. **寫下那一句話。** 打開你最近做的一張插畫圖卡或簡報，在旁邊寫一句「讀者看完應該記得什麼」。寫不出來，或插畫跟這句話沒關係，先把插畫拿掉。
2. **蓋住插畫看一次。** 用便利貼蓋住插畫，只看資料部分。數字還讀得出來、趨勢還看得出來嗎？讀不出來，代表插畫動到了資料本身，要改回正常的長條或線。
3. **問一個朋友「作者想說什麼」。** 給他看 10 秒，請他講一句這張圖的立場。他講出的立場比你想的更強烈，就把插畫的語氣收一點，例如把怪獸換成單純的上升箭頭。

## 附錄：原研究與後續研究的設定

| 研究 | 圖 | 受試者 | 做法 | 主要結果 |
|---|---|---|---|---|
| Bateman 等 2010 | Holmes 14 張與自製素圖，前 2 張練習 | 薩斯克其萬大學 20 人，18–40 歲 | 實驗室、口述、會追問、眼動；回憶分 5 分鐘與 2–3 週各 10 人 | 描述：價值訊息 p=.003，其他三題不顯著；長期回憶四題都顯著（單尾）；裝飾區注視約 40% |
| Li & Moacdieh 2014 | Holmes 圖與灰階素圖，資料點 10 個以上 | 摘要未寫 | 限制看圖時間 | 時間限制影響理解與短期回憶；圖的種類影響短期回憶（只讀到摘要） |
| Syeda 等 2023 研究 1 | 14 張，另選 | 20 人，剔除 1 人 | 線上表單、無追問 | 全部不顯著 |
| 研究 2 | 14 張，另選 | 20 人 | Zoom、照原流程、會追問 | 價值訊息描述 p=.005、5 分鐘後 p=.032、2–3 週後 p=.026 |
| 研究 3 | 5 組，每人兩版都看 | 20 人 | 線上表單、只做立即回憶 | 主題描述素圖較好 p<.001 |
| 研究 4 | 8 張 | 20 人 | Zoom、無追問、只做 2–3 週後 | 價值訊息描述 p=.002；長期主題、趨勢、價值訊息顯著（α=.006） |

p 值是「假如兩種圖其實沒差，還會看到這麼大差距的機率」，越小越不像是運氣；各研究的門檻（α）不同，所以表裡寫出研究 4 用的門檻。

## 參考資料

- Bateman, S., Mandryk, R. L., Gutwin, C., Genest, A., McDine, D., & Brooks, C. (2010). [Useful Junk? The Effects of Visual Embellishment on Comprehension and Memorability of Charts](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf). *CHI 2010*, 2573–2582. [DOI](https://doi.org/10.1145/1753326.1753716)
- [CHI 2010 Advance Technical Conference Program: Graphs session](http://www.chi2010.org/attending/advance-program/130.html)（最佳論文標記）
- Few, S. (2011). [The Chartjunk Debate: A Close Examination of Recent Findings](https://perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf). *Visual Business Intelligence Newsletter*.
- Fung, K. (2010). [More questions than participants](https://www.junkcharts.com/more-questions-than-participants/). Junk Charts.
- Kosara, R. (2010). [Chart junk considered useful after all](https://eagereyes.org/blog/2010/chart-junk-considered-useful-after-all). eagereyes.
- Li, H., & Moacdieh, N. (2014). [Is "chart junk" useful? An extended examination of visual embellishment](https://doi.org/10.1177/1541931214581316). *Proceedings of the Human Factors and Ergonomics Society Annual Meeting*, 58(1), 1516–1520.
- Syeda, U. H., South, L., Raynor, J., Panavas, L., Saffo, D., Morriss, T., Dunne, C., & Borkin, M. A. (2023). [More Useful Junk? Replicating the Effects of Visual Embellishment on Description and Recall of Charts](https://osf.io/dferj). OSF preprint.
- Tufte, E. R. (1983). [The Visual Display of Quantitative Information](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/). Graphics Press.
- [Nigel Holmes](https://www.nigelholmes.com/) 個人網站。
