---
title: "插畫、隱喻與主視覺：值不值得畫，要看畫的是什麼"
date: 2026-12-10
category: design
type: guide
tags: [infographic, visualization, learning-science, design]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 64
tldr: "跟內容無關、只為了有趣的插圖會讓讀者學得差一點，最新的統合分析估計扣分不大；把文章本來就要講的東西畫得有表情、有溫度，反而小幅加分。放不放先問三題：畫的是不是文章要講的東西、讀者能不能指出它對應哪一句、圖裡的隱喻和文字是不是同一套說法。人形圖示別期待它讓讀者更有同理心。"
description: "文章主視覺、情境插畫、擬人圖示的證據：無關插圖（seductive details）的負效果與 2026 年統合分析的修正、emotional design 的小幅正效果、概念圖與裝飾圖的差別、隱喻與文字一致的實驗、人形圖示與同理心的研究，以及用本站 CS329Z 第 7 堂的兩張情境插畫走一遍放不放檢查表。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-illustration-metaphor-en)

替一篇文章配主視覺、在段落中間放一張情境插畫、把統計數字畫成一排小人，這三件事都要花時間。做完的圖通常比較好看，問題是讀者有沒有因此更懂。

研究的答案分成兩半。跟內容無關、只為了吸引人的插圖，讀者會學得差一點；把文章本來就要講的東西畫得有表情、有溫度，讀者反而學得好一點。差別不在「有沒有插畫」，在插畫畫的是什麼。

讀完你可以用一張放不放檢查表，決定一張主視覺或情境插畫要不要放，並且說得出圖裡的隱喻對應文中哪一句話。主視覺和情境插畫常常服務不同的目標。還沒決定這張圖要被點開、被記住還是被看懂的話，先讀〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉。

## 先分清楚三種圖

本文講的是三種圖，重點都在圖「畫成什麼樣子」，不在它表示多少數量：

- **主視覺**：放在文章開頭或分享縮圖上的那張圖，目的是讓人點進來、對主題有第一印象。
- **情境插畫**：段落中間的一張或一串畫面，用人物、物件和場景把一個抽象的概念演一遍。
- **擬人圖示**：把概念畫成有臉的角色，或把數字畫成人形。一排小人的個數確實承載資料，但這裡只問「畫成人」這件事有沒有讓讀者更有感。

數據圖上的裝飾（圓頂長條、背景插畫）見〈[裝飾不是原罪](/posts/design/2026-12-10-infographic-icons-pictographs)〉；怎麼用小人的個數準確表示數量，見〈[把機率畫成可以數的東西](/posts/design/2026-12-10-infographic-countable-probability)〉。

## 無關但有趣的插圖會扣分，扣得比以前以為的少

教育心理學把「有趣但跟學習目標無關」的圖片、故事、趣聞叫作 seductive details。多媒體學習研究把「拿掉它們」列為 coherence 原則，[Noetel 等人 2021 年整理多媒體設計的統合分析](https://osf.io/pynzr)時，這條也是證據穩健的幾條之一。

扣多少分，估計值一直在變小。下面的數字叫效果量 g，意思是兩組平均分數差了幾個標準差；0.2 左右算小，0.5 左右算中等。

[Sundararajan 與 Adesope 2020 年的統合分析](https://doi.org/10.1007/s10648-020-09522-4)合併數十個比較，放了無關細節的那組平均低 0.33 個標準差。換個說法：原本成績排在正中間的人，大約會掉到第 37 百分位。[Cheng、Wu、Wang 與 Wang 2026 年的多層次統合分析](https://link.springer.com/article/10.1007/s10648-025-10099-z)納入更多研究，估計值降到 −0.16。方向仍然是負的，只是小。這份我只讀到摘要；摘要說負效果在理解題最明顯，效果大小也會隨研究樣本數、無關內容的語言和學習環境改變。

這兩個數字能告訴你的是方向：無關插圖沒有幫忙，平均來說小幅扣分。有些情況扣得比較多，有兩個條件值得記：

- **一直留在畫面上的比較傷**。同一份 2020 年統合分析依呈現方式分組，無關內容一直在畫面上的研究，平均扣 0.43 個標準差。只短暫出現的那組，差異沒有達到統計上顯著。
- **扣分來自注意力被帶走**。[2023 年一個約 250 人的實驗](https://doi.org/10.1007/s11251-023-09632-w)比較了兩種解釋，結論是讀者把注意力轉去處理有趣的細節（diversion），而不是插圖打斷了閱讀（disruption）。

教學文章裡放趣聞、故事的實驗細節，另見〈[教學文章要不要講用途、放趣聞](/posts/learning/2026-10-14-utility-interest-seductive-details)〉。

## 把該講的東西畫得有感情，反而小幅加分

另一條研究線叫 emotional design，做法是讓材料本身好看、有情緒：暖色、圓潤的形狀、有臉的角色。[Plass 等人 2014 年的實驗](https://nschwartz.yourweb.csuchico.edu/Multimedia%20Learning%20Effects%20of%20Shape%20and%20Color.pdf)教的是疫苗怎麼運作，內容不變，只把畫面元素改成圓潤、像臉的形狀，配上暖色。暖色和像臉的形狀各自都讓理解題分數提高。

把這類研究合起來看，[Brom、Stárková 與 D'Mello 2018 年的統合分析](https://artemis.ms.mff.cuni.cz/main/papers/emodesign_manuscript_1rev_180928_FINAL_norev.pdf)估計理解題的效果量約 0.3。這裡的效果量是 Cohen's d，讀法和上面的 g 一樣，都是差了幾個標準差。[Liu 與 Su 2024 年一份只看「加臉」的統合分析](https://doi.org/10.1186/s40561-024-00332-7)，方向也一致。

這和上一節看起來矛盾，其實兩邊畫的東西不同：

| | 無關插圖（seductive details） | emotional design |
|---|---|---|
| 畫什麼 | 文章沒有要講的東西：一張咖啡杯、一隻吉祥物、一段名人軼事 | 文章本來就要講的東西：細胞、資料流、一個步驟 |
| 改了什麼 | 加進新的元素 | 同一個元素，換成有表情、有溫度的畫法 |
| 平均效果 | 小幅扣分 | 小幅加分 |

實務上的界線不一定好劃。一隻代表 API 的小貓，算「把 API 畫得可愛」還是「加了一隻貓」？判準是讀者看到牠時，腦中出現的是 API 的行為，還是貓。如果圖說要花一句話解釋「這隻貓代表 API」，牠多半是後者。

## 圖要畫概念，不是畫氛圍

同樣是插圖，畫概念和畫氣氛的效果差很多。[Yang、Yuan 與 Wang 2026 年的實驗](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1971241/full)請 179 名大學生讀火山與冰河的科學文章。文章分三個版本：配概念圖（畫出過程）、配裝飾圖（好看但不說明過程）、純文字。概念圖組的記憶與推論題都比另外兩組好。閱讀能力高的學生受益最多；閱讀能力低的學生，三組差異沒有達到顯著，作者也說不能據此斷定概念圖對他們沒用。

測驗題的研究結果一致。[Lindner 等人 2020 年](https://www.sciencedirect.com/science/article/pii/S0959475219307054)在科學與數學試題旁加圖。畫出題目內容的「表徵圖」讓學生答得較好，作答時也較愉快。只是裝飾的圖，對成績、愉悅感、覺得難不難都沒有顯著影響。

主視覺的情況比較特別，它的第一個任務是讓人點進來。讀者看一張資訊圖表半秒，就形成穩定的好不好看判斷，主要依據是色彩和視覺複雜度（[Harrison、Reinecke 與 Chang 2015](https://valt.cs.tufts.edu/pdf/harrison2015infographic.pdf)）。這個判斷跟看不看得懂是兩回事。[Kim 等人 2023 年研究視覺化縮圖](https://arxiv.org/pdf/2305.17051)時，吸引人點開又讓人看得懂的縮圖，是把資料重點、標示和可辨認的物件組合在一起，不是一張氣氛圖。

所以主視覺可以負責吸引人，但最好同時畫出文章的核心概念。一張「機器人坐在書堆裡」的主視覺會讓人點進來。另一張畫出「問題 → 找到的段落 → 答案」，中間那格標成錯的；讀者還沒點進來，就知道這篇在講檢索出錯。

## 隱喻要跟文字用同一套說法

情境插畫幾乎都會用到隱喻：記憶是便條、資料庫是櫃子、寄出是紙飛機。隱喻能不能幫忙，取決於文字是不是也用同一個隱喻。

[Ziemkiewicz 與 Kosara 2008 年的實驗](https://media.eagereyes.org/papers/2008/Ziemkiewicz-InfoVis-2008.pdf)拿同一份階層資料的兩種畫法給 33 名大學生看。矩形樹狀圖（treemap）用一層套一層的方框，像容器；節點連線圖用上下分層，像樓層。問題則用「A 在 B 裡面」或「A 在 B 下面」兩種說法提問。問法跟圖的隱喻不合時，答題平均比較慢。不過這個差異沒有達到統計顯著，練習幾輪之後也消失了。比較清楚的發現在個人層次：平均差異雖然不顯著，但有些人在問法和圖的隱喻一致時答得快很多，而這些人整體正確率也比較高。

這個證據不強，但方向和其他研究一致。[Huang、Lee 與 Nobre 2025 年的研究](https://arxiv.org/pdf/2506.03385)用生活中的物件類比，教 128 名新手讀沒看過的圖表。類比幫助他們學會讀圖，學會之後也能用同樣的方法讀真正的圖表；效果會隨圖表複雜度改變。[MetaClimage 2025 年的評分研究](https://arxiv.org/pdf/2507.09225)比較氣候變遷的視覺隱喻與直接畫出現象的字面圖片，隱喻圖被評為較美、也較難懂，說服力沒有差別。

能做的事很具體：畫之前寫下這張圖對應文中的哪一句話，把那句話的動詞圈出來，確認圖裡的動作就是那個動詞。文字說「取回」，圖就畫從櫃子裡抽出來；文字說「貼進 prompt」，圖就畫貼便條。文字和圖各說各的（文字說「搜尋」，圖畫「撒網」），讀者就得自己翻譯一次。

## 人形圖示別期待它帶來同理心

把受害者人數畫成一排小人，常見的期待是讀者會更有感、更願意捐款。研究多半沒量到這個效果。

比較人形圖示和一般長條圖的一系列實驗裡，[Boy 等人 2017 年](http://visualizingrights.org/pdf/showing-people-behind-data.pdf)發現兩者對同理心與捐款意願「效果非常相似」，而作者原本預期人形會比較好。[Morais 等人 2021 年](https://hal.inria.fr/hal-03132731)換成資訊更豐富的人形圖示，用 788 人的大樣本再測，結論是對捐款分配「至多有很小的效果」。

[2025 年一篇人形圖示與族群的研究](https://arxiv.org/pdf/2509.09910)找到一點差別：圖示標示的族群和讀者相同時，讀者的情緒變化稍大。量到的是情緒，不是捐款。

人形圖示還有代價。[Dhawka、He 與 Willett 2022 年](https://arxiv.org/pdf/2210.02660)檢視既有作品，指出常見的問題是把邊緣群體畫成一模一樣的簡單小人，等於抹掉了個體差異。

這不表示人形都不能用。上一節的 emotional design 研究裡，「有臉」是讓學習材料本身有溫度，量的是理解，不是同理心。要用人形，就清楚它在圖裡做什麼：是一個在說話、在做動作的角色，還是在替數字博取情緒。

## 例子：本站 CS329Z 第 7 堂的兩張情境插畫

[〈讓 agent 記住該記的事〉](/posts/ai/2026-09-10-stanford-cs329z-lecture-07-memory)這篇課程導讀配了幾張情境插畫。下面用檢查表走一遍其中兩張。這些圖沒有做過讀者測試，以下是照研究推出來的判斷，不是量到的結果。

<figure>
<picture>
<source media="(max-width: 640px)" srcset="/images/posts/2026-09-10-cs329z-l07/remember-vs-act-stacked.svg" width="360" height="1293">
<img src="/images/posts/2026-09-10-cs329z-l07/remember-vs-act.svg" alt="三格圖：第一格，一個人說「整理報價，只做草稿，等我確認再寄」，旁邊記下「只做草稿」；第二格，隔天同一個人說「預算改成八萬元，繼續剛才的比較」，取回八萬元、來源 ID、只做草稿三項，標示全對；第三格分兩種結果，停在草稿等確認為合格，畫成紙飛機的「把繼續當成寄出」為不合格。" width="740" height="328" loading="lazy">
</picture>
<figcaption>取自本站 CS329Z 第 7 堂導讀，情境為該文自擬。插畫素材：Open Peeps、Khushmeen Doodle Icons（CC0）。</figcaption>
</figure>

**第一張：記得對，做得不一定對。**

- 畫的是不是文章要講的東西？是。文中的例子是使用者先說「只做草稿」，隔天說「繼續」，助理可能把「繼續」當成寄出授權。三格就是這三步。
- 能指出對應哪一句嗎？能：「助理可以完成比較草稿，卻不能把『繼續』解讀為寄出授權。」
- 隱喻和文字一致嗎？紙飛機代表「寄出」，文字也用「寄出」。
- 人物在做什麼？這個人是下指令的使用者，對話框要有人講，所以人物是必要元素；畫成有表情的人，屬於 emotional design 那一邊。人物指向旁邊的手勢沒有承載資訊，刪掉也不影響理解。

<figure>
<picture>
<source media="(max-width: 640px)" srcset="/images/posts/2026-09-10-cs329z-l07/retrieve-vs-act-stacked.svg" width="360" height="1067">
<img src="/images/posts/2026-09-10-cs329z-l07/retrieve-vs-act.svg" alt="同一次任務分開計兩個分數。分數一「取回了正確的記憶嗎？」：資料櫃抽出記著某條約束的便條，這次已取回這條約束。分數二「最後行動有遵守約束嗎？」：已取回的便條交給最後行動，但行動單上那一列打紅叉，這次最後行動違反了這條約束。下方補充：多步任務失敗時也檢查記憶、工具與規劃；另測新偏好出現後，下次行動採用哪一個。" width="720" height="695" loading="lazy">
</picture>
<figcaption>取自本站 CS329Z 第 7 堂導讀，情境為該文自擬。</figcaption>
</figure>

**第二張：取回與行動分開計分。**

- 對應的句子是「自測可分別保留『取回是否正確』與『最後行動是否合規』兩個分數」。
- 「取回」畫成從資料櫃抽出便條，文字和圖用同一個動作。
- 同一篇的維護一節，文字寫「也不該把兩條無差別貼入 prompt」。對應的圖把兩個偏好畫成兩張便條，欄位標題寫「兩條都貼進 prompt」，文字和圖用同一個動詞。美中不足的是同一欄的小字寫成「一起塞進去」，又換了一個動詞；讀者會多想一下「塞」和「貼」是不是兩回事。

兩張圖還有一件事做得不完整。情境插畫常要補上文字沒有的細節：人物長相、物件、場景。這些細節不是課程給的。原文裡，維護那張的圖說寫了「本文自擬例子」，上面第一張寫「本文例子」，第二張沒有寫。三張都標成自擬示意會更一致。

補細節這件事有台灣的前例。《蘋果日報》的動新聞用 3D 動畫重建社會新聞。[江靜之 2012 年的分析](https://doi.org/10.6123/jcrp.2012.007)指出，文字轉成動畫時要「填補大量視覺及聽覺細節」，影響記者的查證工作（我讀到的是摘要）。一張自擬的情境插畫規模小得多，但道理一樣：畫面上每個細節都會被讀者當成事實的一部分。

## 放不放檢查表

```diagram
title: 一張主視覺或情境插畫，放不放
desc: 三個問題依序判斷。第一題：圖裡畫的是文章要講的東西嗎？否：不放，非放不可就只放開頭、不要一直留在畫面上。是：進第二題：讀者能指出它對應文中哪一句嗎？否：改畫那句話講的概念、步驟或對照。是：進第三題：圖裡的隱喻和人物動作，跟文字用同一套說法嗎？否：改字或改圖，讓兩邊用同一個動詞。是：放，必要元素可以畫得有表情、有溫度。
caption: 本文整理的判斷順序，依據是上面各節的研究；沒有一份研究直接測過這張表。
---
<svg viewBox="0 0 440 456">
  <path class="dg-line" d="M220 100V132" marker-end="url(#arrow)"/>
  <text class="dg-sub" x="230" y="118" dominant-baseline="central">是</text>
  <path class="dg-line" d="M220 220V252" marker-end="url(#arrow)"/>
  <text class="dg-sub" x="230" y="238" dominant-baseline="central">是</text>
  <path class="dg-line" d="M220 340V372" marker-end="url(#arrow)"/>
  <text class="dg-sub" x="230" y="358" dominant-baseline="central">是</text>
  <rect class="dg-box" x="16" y="16" width="408" height="84" rx="6"/>
  <text class="dg-label" x="220" y="38" text-anchor="middle" dominant-baseline="central">畫的是文章要講的東西嗎？</text>
  <text class="dg-sub" x="220" y="60" text-anchor="middle" dominant-baseline="central">不是氣氛、不是吉祥物</text>
  <text class="dg-sub dg-text--warn" x="220" y="82" text-anchor="middle" dominant-baseline="central">否 → 不放；非放不可就只放開頭</text>
  <rect class="dg-box" x="16" y="136" width="408" height="84" rx="6"/>
  <text class="dg-label" x="220" y="158" text-anchor="middle" dominant-baseline="central">讀者能指出它對應哪一句嗎？</text>
  <text class="dg-sub" x="220" y="180" text-anchor="middle" dominant-baseline="central">寫得出那句話才算</text>
  <text class="dg-sub dg-text--warn" x="220" y="202" text-anchor="middle" dominant-baseline="central">否 → 改畫那句話的概念、步驟或對照</text>
  <rect class="dg-box" x="16" y="256" width="408" height="84" rx="6"/>
  <text class="dg-label" x="220" y="278" text-anchor="middle" dominant-baseline="central">隱喻和文字用同一套說法嗎？</text>
  <text class="dg-sub" x="220" y="300" text-anchor="middle" dominant-baseline="central">圖裡的動作＝文中的動詞</text>
  <text class="dg-sub dg-text--warn" x="220" y="322" text-anchor="middle" dominant-baseline="central">否 → 改字或改圖，讓兩邊用同一個動詞</text>
  <rect class="dg-box dg-box--accent" x="16" y="376" width="408" height="64" rx="6"/>
  <text class="dg-label" x="220" y="398" text-anchor="middle" dominant-baseline="central">放</text>
  <text class="dg-sub" x="220" y="420" text-anchor="middle" dominant-baseline="central">必要元素可以畫得有表情、有溫度</text>
</svg>
```

三題之外，還有兩個補充：

- **有人形的話**，寫下它在圖裡做什麼（說話、操作、被影響）。如果答案是「讓讀者有感」，研究不支持這個期待。
- **自擬的細節**，圖說寫「示意」或「本文自擬例子」，讓讀者知道哪些不是來源給的。

## 今晚就能做的事

1. 打開你最近一篇文章的主視覺，在旁邊寫一句「這張圖在講什麼」。寫出來的是文章的結論，就留著；寫出來的是「科技感」「AI 的氛圍」，就改畫文章裡的一個概念或對照。
2. 挑一張情境插畫，找出它對應的那句話，把那句話的動詞圈起來，對照圖裡的動作。不一樣的，改其中一邊。
3. 找一個一直留在畫面上的裝飾（側欄吉祥物、每段都有的小圖示），確認它跟內容無關就拿掉。

## 自我檢查

一篇題為「RAG 答錯的三個原因：沒找到、找錯段、找到了沒用上」的技術文章，有三個主視覺提案。各自放不放、怎麼改？

**一、** AI 生成的插畫：一個機器人坐在圖書館裡翻書，暖色調、構圖漂亮。

<details>
<summary>參考答案</summary>

第一題就沒過。圖裡沒有文章要講的東西（沒找到、找錯、沒用上），只有「AI 在讀書」的氣氛。它可能讓人想點開，但對理解沒有幫助。如果要保留這個角色，讓它做文章裡的事：例如三格分別畫機器人空手、拿錯書、拿對書卻答錯。

</details>

**二、** 三格圖：「問題 → 找到的段落 → 答案」，第二格的段落標成紅色，旁邊寫「找錯段」。

<details>
<summary>參考答案</summary>

放。它畫的是文章三個原因之一，對應得到「找錯段」那一節，圖和文字都用「找」這個動作。還可以再進一步：改成三條並排的小流程，每條各畫一種答錯。沒找到的那條，中間一格是空的；找錯段的那條，段落標紅；找到了沒用上的那條，段落是對的、答案仍是錯的。這樣主視覺就等於文章的地圖。

</details>

**三、** 用「撒網捕魚」當隱喻：網子撈起一些魚，有的魚從網孔漏掉。文章內文都寫「搜尋」「排序」「top-k」。

<details>
<summary>參考答案</summary>

第三題沒過。圖的動作是「撈」和「漏」，文字的動詞是「搜尋」和「排序」，讀者要自己把兩套說法對起來。兩個改法擇一：內文改用同一套說法（例如「切塊太大，就像網孔太大，小魚會漏掉」），或者把圖改成直接畫搜尋結果的排序。

</details>

## 參考資料

- [Sundararajan & Adesope, Keep it Coherent: A Meta-Analysis of the Seductive Details Effect（Educational Psychology Review, 2020）](https://doi.org/10.1007/s10648-020-09522-4)
- [Cheng, Wu, Wang & Wang, Seductive Details, Cognitive Load, and Learning Outcomes: A Multi-level Meta-analysis and MASEM（Educational Psychology Review, 2026；只讀到摘要）](https://link.springer.com/article/10.1007/s10648-025-10099-z)
- [Noetel et al., Multimedia Design for Learning: An Overview of Reviews With Meta-Meta-Analysis（Review of Educational Research, 2021，OSF 預印本）](https://osf.io/pynzr)
- [Seductive details hamper learning even when they do not disrupt（Instructional Science, 2023）](https://doi.org/10.1007/s11251-023-09632-w)
- [Plass, Heidig, Hayward, Homer & Um, Emotional design in multimedia learning: Effects of shape and color on affect and learning（Learning and Instruction, 2014）](https://nschwartz.yourweb.csuchico.edu/Multimedia%20Learning%20Effects%20of%20Shape%20and%20Color.pdf)
- [Brom, Stárková & D'Mello, How effective is emotional design? A meta-analysis（Educational Research Review, 2018，作者稿）](https://artemis.ms.mff.cuni.cz/main/papers/emodesign_manuscript_1rev_180928_FINAL_norev.pdf)
- [Liu & Su, Effectiveness of facial anthropomorphism design for improving multimedia learning outcomes: systematic review and meta-analysis（Smart Learning Environments, 2024）](https://doi.org/10.1186/s40561-024-00332-7)
- [Yang, Yuan & Wang, Who needs illustrations more? The simple view of learning from illustrated texts（Frontiers in Psychology, 2026）](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1971241/full)
- [Lindner et al., Representational and decorative pictures in science and mathematics tests（Learning and Instruction, 2020）](https://www.sciencedirect.com/science/article/pii/S0959475219307054)
- [Harrison, Reinecke & Chang, Infographic Aesthetics: Designing for the First Impression（CHI 2015）](https://valt.cs.tufts.edu/pdf/harrison2015infographic.pdf)
- [Kim et al., Towards Visualization Thumbnail Designs that Entice Reading Data-driven Articles（IEEE TVCG, 2023）](https://arxiv.org/pdf/2305.17051)
- [Ziemkiewicz & Kosara, The Shaping of Information by Visual Metaphors（IEEE InfoVis 2008）](https://media.eagereyes.org/papers/2008/Ziemkiewicz-InfoVis-2008.pdf)
- [Huang, Lee & Nobre, From Reality to Recognition: Evaluating Visualization Analogies for Novice Chart Comprehension（EuroVis 2025 Education Paper）](https://arxiv.org/pdf/2506.03385)
- [Scalingi et al., MetaClimage: A novel database of visual metaphors related to Climate Change, with costs and benefits analysis（2025）](https://arxiv.org/pdf/2507.09225)
- [Boy, Pandey, Emerson, Satterthwaite, Nov & Bertini, Showing People Behind Data: Does Anthropomorphizing Visualizations Elicit More Empathy for Human Rights Data?（CHI 2017）](http://visualizingrights.org/pdf/showing-people-behind-data.pdf)
- [Morais, Jansen, Andrade & Dragicevic, Can Anthropographics Promote Prosociality? A Review and Large-Sample Study（CHI 2021）](https://hal.inria.fr/hal-03132731)
- [Seeing Identity in Data: Can Anthropographics Uncover Racial Homophily in Emotional Responses?（EuroVis short paper, 2025）](https://arxiv.org/pdf/2509.09910)
- [Dhawka, He & Willett, Representing Marginalized Populations: Challenges in Anthropographics（IEEE VIS 2022 VIS4Good Workshop）](https://arxiv.org/pdf/2210.02660)
- [江靜之，從媒材轉換談動畫新聞對傳統新聞產製與標準之影響：以《動新聞》為例（傳播研究與實踐，2012；只讀到摘要）](https://doi.org/10.6123/jcrp.2012.007)
- [讓 agent 記住該記的事：MemGPT、Letta、Mem0 與 Generative Agents｜Stanford CS329Z 第 7 堂](/posts/ai/2026-09-10-stanford-cs329z-lecture-07-memory)
- [教學文章要不要講用途、放趣聞：告知用途、自己寫用途、給選擇與無關細節的實驗](/posts/learning/2026-10-14-utility-interest-seductive-details)
- [被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)
- [把機率畫成可以數的東西](/posts/design/2026-12-10-infographic-countable-probability)
