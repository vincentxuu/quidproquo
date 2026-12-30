---
title: "AI 時代，品味是放大器"
date: 2026-08-20
category: learning
type: deep-dive
tags: [taste, judgment, product-sense, ai]
lang: zh-TW
series:
  name: "品味修煉"
  order: 1
tldr: "AI 把執行成本壓到接近零，結果品味好的人產出更多價值，品味差的人產出更多垃圾。差別不在會不會用 AI，而在用之前腦中有沒有值得被放大的東西。這個系列記錄我系統性磨利判斷力的過程。"
description: "品味修煉系列第一篇。為什麼品味在 AI 時代反而更重要、品味的 31 個可訓練維度（七層分類）、以及這個系列的寫法。"
draft: false
---

> :globe: [English version](/posts/learning/2026-08-20-taste-as-amplifier-en)

工具把執行成本壓到極低之後，差距不是縮小了，是放大了。

一個有品味的人拿到 AI，能把腦中原本做不完的東西落地。一個沒品味的人拿到同一套工具，只是更快、更大量地產出平庸的東西。AI 是放大器，不是生成器——它放大你已經有的東西，不會憑空給你沒有的。

看到一個好設計，第一反應是「我也來用 AI 做一個差不多的」，這本身就暴露了位置。真正有品味的反應是：為什麼這個好？它解決了什麼問題？我從中學到什麼？我能不能做出更好的？

所以問題變成：品味能不能練？

## 品味不是天賦

日本創意總監水野學設計了熊本熊，他對品味的定義是：**知道什麼是普通。** 大量接觸讓你建立基線，偏離基線的能力才是品味。不是天賦，是知識的累積。

Paul Graham 在 2002 年寫了 [Taste for Makers](https://paulgraham.com/taste.html)，列出好設計的 14 個特徵——簡潔、解決對的問題、看起來容易但其實很難。2021 年他又寫了 [Is There Such a Thing as Good Taste?](https://paulgraham.com/goodtaste.html)，用反證法：如果品味不存在，那好的藝術就不存在，那藝術家就不可能擅長自己的工作——這顯然是錯的。

余鎮文在〈[判斷的重量：AI 時代的「品味」是什麼？](https://vincentcwyu.substack.com/p/ai-e06)〉裡給的框架更操作化：品味是**模式辨識**（大量接觸建立「普通 vs 出色」的基線）加上**判斷準則的建立與辯護**（說出 WHY，接受反駁，更新準則）。關鍵在後半：品味不是偏好本身，而是對品質差異的感知，以及讓判斷接受修正的能力。

如果你願意被反駁，你的品味就會進步。如果你不願意，你只是在表演品味。

## 31 個維度

品味不是一個東西，是好幾種判斷力的組合。我交叉比對了 11 個品味框架（Paul Graham、Shreyas Doshi、Julie Zhuo、Logan Lincoln、NN/g、Intercom、PostHog）、設計心理學（Don Norman、Christopher Alexander）、YC 的創業判斷體系（Kevin Hale、Michael Seibel、Dalton Caldwell、Garry Tan、Peter Thiel）、Steve Jobs 和 Jony Ive 的設計哲學、以及行銷理論（Rory Sutherland、Byron Sharp、April Dunford），整理出 31 個可以獨立訓練的維度，按八層分。

不是每篇都用全部——每篇挑 2–3 個最切題的維度切入。這張表是掃描用的檢查清單，不是考試。

```diagram
title: 31 個維度分七層：由下往上練
desc: 由下而上是基本功、人與市場、後果思考、上層建築、創業者視角、行銷與感知，最上層是 AI 時代的新盲區。
caption: 維度清單見下方各表；每篇只挑 2–3 個維度切入。
---
<svg viewBox="0 0 440 472">
  <path class="dg-axis" d="M36 440V48" marker-end="url(#arrow)"/>
  <text class="dg-sub" x="36" y="32" text-anchor="middle" dominant-baseline="central">上層</text>
  <text class="dg-sub" x="36" y="456" text-anchor="middle" dominant-baseline="central">基礎</text>
  <rect class="dg-box dg-box--accent" x="72" y="16" width="352" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="44" dominant-baseline="central">L7</text>
  <text class="dg-label" x="124" y="32" dominant-baseline="central">AI 時代</text>
  <text class="dg-sub" x="124" y="56" dominant-baseline="central">認知投降偵測</text>
  <rect class="dg-box" x="72" y="80" width="352" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="108" dominant-baseline="central">L6</text>
  <text class="dg-label" x="124" y="96" dominant-baseline="central">行銷與感知</text>
  <text class="dg-sub" x="124" y="120" dominant-baseline="central">感知重構・心智可得性・定位判斷</text>
  <rect class="dg-box" x="72" y="144" width="352" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="172" dominant-baseline="central">L5</text>
  <text class="dg-label" x="124" y="160" dominant-baseline="central">創業者視角</text>
  <text class="dg-sub" x="124" y="184" dominant-baseline="central">髒活盲區・反直覺・手工・執念・獨立思考</text>
  <rect class="dg-box" x="72" y="208" width="352" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="236" dominant-baseline="central">L4</text>
  <text class="dg-label" x="124" y="224" dominant-baseline="central">上層建築</text>
  <text class="dg-sub" x="124" y="248" dominant-baseline="central">克制・文化・創造力・連貫性・校準</text>
  <rect class="dg-box" x="72" y="272" width="352" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="300" dominant-baseline="central">L3</text>
  <text class="dg-label" x="124" y="288" dominant-baseline="central">後果思考</text>
  <text class="dg-sub" x="124" y="312" dominant-baseline="central">系統・二階・反演・第一性原理・超線性・時間</text>
  <rect class="dg-box" x="72" y="336" width="352" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="364" dominant-baseline="central">L2</text>
  <text class="dg-label" x="124" y="352" dominant-baseline="central">人與市場</text>
  <text class="dg-sub" x="124" y="376" dominant-baseline="central">人性・反人性・倫理・市場・訊號感知</text>
  <rect class="dg-box" x="72" y="400" width="352" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="428" dominant-baseline="central">L1</text>
  <text class="dg-label" x="124" y="416" dominant-baseline="central">基本功</text>
  <text class="dg-sub" x="124" y="440" dominant-baseline="central">工藝・同理心・領域知識・本能・在意・喜悅</text>
</svg>
```

### 基本功——看懂東西

| 維度 | 問什麼 |
|---|---|
| **工藝** | 做得好不好？細節到不到位？ |
| **同理心** | 當那個使用者是什麼感覺？不是分析需求，是站進去感受 |
| **領域知識** | 你對這個領域懂到什麼程度？不懂就別評 |
| **本能反應** | 前 0.5 秒的直覺——「哇」還是「嗯」？ |
| **在意** | 連沒人看到的地方都在意嗎？背面的圍牆也漆了嗎？ |
| **喜悅** | 有沒有持續的、帶玩心的愉悅？不只是第一秒的 wow |

工藝看做工，同理心看體驗，領域知識是前提。[Intercom 的 Paul Adams](https://www.intercom.com/blog) 講得直接：品味是 domain-specific 的，沒有通用的好判斷。

本能反應跟工藝不一樣——做得好但沒感覺 vs 粗糙但有磁力，是不同的事。在意跟工藝也不一樣——表面精緻但底下亂七八糟，Jobs 不會接受。Ive 說：「人在沒人看到時做什麼，才是真正在意什麼的證據。」喜悅則是時間軸上的事——iMac 的顏色讓你每天走進辦公室都開心，不只是開箱那一刻。

### 人與市場——看懂人

| 維度 | 問什麼 |
|---|---|
| **人性** | 抓住了什麼人性需求？為什麼人會用、會買、會留？ |
| **反人性** | 刻意逆了什麼人性？為什麼？存錢 app 故意讓提款變難 |
| **倫理** | 規模化後世界變好還是變壞？ |
| **市場** | 時機對不對？結構上誰會贏？護城河在哪？ |
| **訊號感知** | 使用前它就在傳達什麼訊息？包裝、重量、開箱手感 |

光會看工藝的人只能當評論員，能同時讀懂人性跟市場的人才能做產品。[Ben Thompson 的 Aggregation Theory](https://stratechery.com/2015/aggregation-theory/) 是理解網路市場結構最乾淨的框架。訊號感知來自 Markkula 1977 年寫的 Apple Marketing Philosophy 第三條——Impute：人真的會以貌取人，你怎麼呈現就決定了別人怎麼感知。

### 後果思考——看遠一點

| 維度 | 問什麼 |
|---|---|
| **系統** | 六個月後讓什麼變容易、什麼變難？ |
| **二階效應** | 「然後呢？」問三次 |
| **反演** | 不問怎麼成功，問怎麼會死 |
| **第一性原理** | 最底層的真相是什麼？拆到原料層重新算 |
| **超線性思維** | 回報曲線是凸的嗎？會 compound 嗎？ |
| **時間體驗** | 第 1 天 vs 第 30 天 vs 第 365 天，體驗加深還是劣化？ |

六個方向的思考工具：系統往外看、二階往前推、反演從終點回推、第一性原理往下挖、超線性看曲線形狀、時間體驗看展開。[Farnam Street 整理的 Munger 心智模型](https://fs.blog/inversion/)裡，反演（Invert, always invert）是殺掉爛注最有效的工具。[Gary Klein 在 HBR 寫的 pre-mortem](https://hbr.org/2007/09/performing-a-project-premortem)——假設專案已經失敗，逆推原因——讓人產出的失敗理由數量約增加三成（原研究量的是理由數量，不是判斷正確率）。Paul Graham 的 [Superlinear Returns](https://paulgraham.com/superlinear.html) 點出多數人用線性思考，但最重要的結果是超線性的。

### 上層建築——品味的品味

| 維度 | 問什麼 |
|---|---|
| **克制** | 願不願意砍掉「看起來合理」的功能？ |
| **文化** | 什麼地方該熟悉、什麼地方必須獨特？ |
| **創造力** | 不只評價，自己能想出什麼新解法？ |
| **連貫性** | 所有部分在說同一個故事嗎？拿掉任一塊會變弱嗎？ |
| **校準** | 不是「我覺得會成」，而是「35% 會成，如果看到 X 我改判斷」 |

克制看你能不能不做，文化看你能不能不抄，創造力看你能不能不只當評審，連貫性看整體有沒有大於部分之和，校準看你能不能誠實面對自己的判斷品質。[Julie Zhuo 的 The Tax of New](https://medium.com/the-year-of-the-looking-glass/the-tax-of-new-f777ec49f24a) 講得最直接——每個新功能都帶隱藏稅，而砍掉不成功的功能比上線難得多。連貫性來自 Christopher Alexander 的「Quality Without a Name」——拿掉任何一塊，整體就變弱了嗎？如果不會，那那塊本來就不該在。

### 創業者視角——YC 心法

| 維度 | 問什麼 |
|---|---|
| **髒活盲區** | 你無意識迴避了什麼有價值但看起來很煩的問題？ |
| **反直覺判斷** | 這是「看起來爛但其實好」的點子，還是 tarpit？ |
| **手工精神** | 願意做醜的、不能規模化的髒活嗎？ |
| **執念** | 真的停不下來，還是只是有興趣？ |
| **獨立思考** | 你的思考能產出非共識的結論嗎？ |

這五個來自 Paul Graham 的 essays 和 YC partners 的框架。[Schlep Blindness](https://paulgraham.com/schlep.html)：Stripe 成功因為別人都無意識地迴避支付基礎設施。[Black Swan Farming](https://paulgraham.com/swan.html)：最好的創業點子一開始看起來像壞主意。[Do Things That Don't Scale](https://paulgraham.com/ds.html)：Airbnb 挨家挨戶敲門。[Bus Ticket Theory](https://paulgraham.com/genius.html)：偉大的工作來自停不下來的執念。[How to Think for Yourself](https://paulgraham.com/think.html)：你是獨立思考者還是從眾者？

### 行銷與感知——怎麼被看到

| 維度 | 問什麼 |
|---|---|
| **感知重構** | 能不能不改東西本身，只改體驗的框架？ |
| **心智可得性** | 人需要的時候會不會想到你？ |
| **定位判斷** | 你該選擇在哪個賽場打？哪個框架讓你的價值最明顯？ |

Rory Sutherland 在[《Alchemy》](https://www.harriman-house.com/alchemy)裡的核心論點：你可以用改變現實 10% 的成本，達到改變感知 100% 的效果。Uber 的地圖不縮短等待時間，縮短的是等待的焦慮。Byron Sharp 在[《How Brands Grow》](https://www.marketingscience.info/how-brands-grow/)裡證明：品牌成長靠的是 mental availability（記憶結構的質與量），不是差異化。April Dunford 的[《Obviously Awesome》](https://www.aprildunford.com/obviously-awesome)則指出：同一個產品放在不同類別，觸發完全不同的期待——定位不是行銷的最後一步，是第一步。

### AI 時代——新的盲區

| 維度 | 問什麼 |
|---|---|
| **認知投降偵測** | 你有在想，還是只是在核准 AI 的輸出？ |

模型提議、框架、推薦、寫稿，人類「核准」但貢獻零獨立思考。如果你不能不用模型的語言來辯護這個決策，你還沒想完。

## 這個系列怎麼寫

每篇挑一個對象——一個產品、一個設計決策、一個技術選擇、一個市場現象——用 2–3 個維度切入。結構固定：

1. **這是什麼**——對象 + 它解決的問題
2. **我的判斷**——論點先行，先說結論
3. **拆解**——用 2–3 個維度支撐判斷，指名道姓，指出具體的畫面跟決策
4. **提煉原則**——從這個案例能帶走什麼，一句話
5. **自我校準**——三個月後回頭看，這個判斷對了嗎

第五步是這個系列最重要的設計。品味的成長不在於你做了多少判斷，而在於你有沒有回頭驗證。[Annie Duke](https://annieduke.substack.com/p/dont-be-a-resulter) 講得很清楚：好的結果不等於好的決策，要分離決策品質跟結果品質，需要的不是更多信心，而是更誠實的校準。

所以這不是一個評論系列。這是一個判斷力的訓練日誌，公開的，可被反駁的。

每一篇都是在練同一件事：看到一個東西，在腦中形成一個明確的判斷，說出來，然後等著被現實校準。

---

## 更新紀錄

- 2026-12-20：補入 31 維度七層分層圖。
- 2026-12-19：更正 premortem 的 30% 措辭——原研究量的是產出理由數量，非辨識正確率。
- 2026-10-25：品味框架的引用改為余鎮文 Substack 原文（原先引用的經理人雜誌版本是轉載）。

## 參考資料

**品味方法論**
- [余鎮文 — 判斷的重量：AI 時代的「品味」是什麼？（2026）](https://vincentcwyu.substack.com/p/ai-e06)
- [Paul Graham — Taste for Makers (2002)](https://paulgraham.com/taste.html)
- [Paul Graham — Is There Such a Thing as Good Taste? (2021)](https://paulgraham.com/goodtaste.html)
- [Dieter Rams — Ten Principles for Good Design](https://www.vitsoe.com/us/about/good-design)
- [Logan Lincoln — Product Taste Handbook](https://loganlincoln.com/handbook/taste)
- [Logan Lincoln — Taste Is the Last Skill AI Can't Commoditise](https://loganlincoln.com/blog/taste-last-skill-ai-cant-commoditise)
- [Frank Harris — The Ingredients of Taste](https://www.franktakeaways.com/p/the-ingredients-of-taste)
- [Kristen Berman — Product Teardowns](https://kristenberman.substack.com/)
- [PostHog — Good Taste Makes Great Products](https://posthog.com/newsletter/good-taste-great-products)

**市場與後果思考**
- [Ben Thompson — Aggregation Theory (2015)](https://stratechery.com/2015/aggregation-theory/)
- [Farnam Street — Inversion](https://fs.blog/inversion/)
- [Farnam Street — Second-Order Thinking](https://fs.blog/second-order-thinking/)
- [Gary Klein — Performing a Project Premortem (HBR, 2007)](https://hbr.org/2007/09/performing-a-project-premortem)
- [Julie Zhuo — The Tax of New](https://medium.com/the-year-of-the-looking-glass/the-tax-of-new-f777ec49f24a)
- [Annie Duke — Don't Be a Resulter](https://annieduke.substack.com/p/dont-be-a-resulter)
- [Paul Graham — Superlinear Returns](https://paulgraham.com/superlinear.html)

**YC 創業判斷**
- [Paul Graham — Schlep Blindness](https://paulgraham.com/schlep.html)
- [Paul Graham — Black Swan Farming](https://paulgraham.com/swan.html)
- [Paul Graham — Do Things That Don't Scale](https://paulgraham.com/ds.html)
- [Paul Graham — The Bus Ticket Theory of Genius](https://paulgraham.com/genius.html)
- [Paul Graham — Earnestness](https://paulgraham.com/earnest.html)
- [Paul Graham — How to Think for Yourself](https://paulgraham.com/think.html)
- [Kevin Hale — How to Evaluate Startup Ideas (YC)](https://www.youtube.com/watch?v=DOtCl5PU8F0)
- [Michael Seibel — The Real Product Market Fit](https://www.michaelseibel.com/blog/the-real-product-market-fit)
- [Dalton Caldwell — Tarpit Ideas: The Sequel (YC Library)](https://www.ycombinator.com/library/LH-tarpit-ideas-the-sequel)
- [Garry Tan — YC in the Age of AI (Vanta)](https://www.vanta.com/resources/why-the-next-unicorns-are-built-by-ai)
- [Peter Thiel — CS183: Startup (Blake Masters 筆記)](https://blakemasters.tumblr.com/peter-thiels-cs183-startup)
- [Sam Altman — How to Start a Startup (Stanford CS183B)](https://startupclass.samaltman.com/)
- [Gustaf Alströmer — How to Get Users and Grow (YC)](https://www.youtube.com/watch?v=T9ikpoF2GH0)
- [Patrick Collison — Craft & The Future of Payments (Dwarkesh)](https://www.dwarkesh.com/p/patrick-collison)

**行銷與感知**
- [Rory Sutherland — Alchemy](https://www.harriman-house.com/alchemy)
- [Byron Sharp — How Brands Grow](https://www.marketingscience.info/how-brands-grow/)
- [April Dunford — Obviously Awesome](https://www.aprildunford.com/obviously-awesome)

**設計心理學**
- [Don Norman — The Design of Everyday Things](https://www.nngroup.com/books/design-everyday-things-revised/)
- [Christopher Alexander — A Pattern Language](https://en.wikipedia.org/wiki/A_Pattern_Language)
