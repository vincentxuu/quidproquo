# evidence：infographic-minard-nightingale-playfair（2026-12-10）

全文快照在 session scratchpad（不進 repo）：He 2025 PDF（arXiv v1，23 頁）、Friendly 2002 PDF、Small 1998 HTML、Small 2010 PDF、Taws 預印本 PDF、Kraak 2014 第 2 章試閱 PDF、Barbieri 2025 accepted manuscript PDF、Playfair 1801 Atlas（Internet Archive OCR）。

## He 2025（arXiv:2511.12510 v1，2025-11-16，stat.AP，單一作者，無期刊／會議）— 全文讀完
- 樣本：54 人；平均 25 歲（18–48）；多為學士或碩士在學；圖表經驗多為中到高階（§4）。
- 設計：Group A 27 人固定順序 Nightingale→Playfair→Minard；初步結果顯示 Minard 很低、Nightingale 很好，才加招 Group B 27 人，順序 Minard→Playfair→Nightingale（§3.2「added after the initial results as a supplementary condition」）。每組 27 人用 slot 系統涵蓋 3×3×3 組合；每組 27 人內每個資料集每個版本 9 人；兩組合計每版本 18 人（初版研究筆記寫 9 人是只算一組，正文已改 18）。
- 每個資料集 3 題四選一：easy 單點查值、medium 找型態、hard 推論（Appendix B）；有時含「Cannot determine」選項。
- NASA-TLX 只用 4 個分量表（心智、時間、努力、挫折），1–10 分。
- 版本：Nightingale 原版重繪／堆疊長條／熱圖；Playfair 原版兩線同軸／雙軸折線／另一版（Methods 寫 stacked area chart，Results 與圖說寫 slopegraph——論文內部不一致，正文只寫「另一個現代版本」）；Minard 流向圖重繪／小倍數折線／分組長條。
- 注意：受試者看的是「historical recreation」，不是原始石版畫（Appendix A 圖 9、11、13 左原圖右重繪）。
- 正確率（模型預測，§4.1.1）：Nightingale 三版都約 90%；Playfair 雙軸約 50%，原版與另一版都超過 75%（OR 雙軸≈0.3）；Minard 原版約 30%，小倍數折線接近 60%（OR≈3），分組長條 OR≈2。Nightingale 熱圖 OR≈0.3（但仍近天花板）。
- 反應時間：Nightingale 改版較快；Playfair 差不多；Minard 改版沒有變快，分組長條最慢。
- 工作負荷（§4.2）：Minard 比 Nightingale、Playfair 都高「roughly six points」（1–10 量表），是資料集層級比較，不是版本比較。
- 順序效果（§4.3）：Minard 原版放第一個時更差；version×order 交互作用不顯著。
- 作者解釋：Minard「relied on width along curved paths, a weak perceptual channel」；Nightingale 是任務對齊（季節循環配圓形）；Playfair 雙軸「introduced competing scales」。
- 限制（§5.3，作者自述）：樣本小、偏年輕高學歷；兩組性別不平衡；只有三張圖、改版只是眾多可能之一；任務只有查值與推論，沒測探索與敘事用途。
- 致謝寫用 ChatGPT 潤飾語言與 LaTeX。
- 重做／反駁：firecrawl_search 書名精確查詢只回 arXiv 本身與一個 ResearchGate 引用頁，沒有找到重做或回應（2026-12-10）。Groundlane 第二次呼叫時 session 掉線被拒，改用 firecrawl（toolDegradation：Groundlane → firecrawl）。

## Minard 溫度線爭議（一手與近一手）
- 原圖圖例（Commons File:Minard.png 法文轉錄＋英譯）：資料來自 Thiers、Ségur、Fezensac、Chambray 的著作與「Jacob 未出版日記，Jacob 自 10 月 28 日起任軍中藥劑師」；Minard 自承把 Jérôme 與 Davout 分出去的部隊當成一直跟主力走；溫度用列氏，只畫撤退段。
- 圖上數字（visualizing.jp 2025 逐項轉錄，與 Commons 原圖對照）：422,000 → 莫斯科 100,000 → 回到 Niemen 10,000；溫度 18 Oct 0° 到 6 Dec −30°R（−37.5°C）。
- Small 1998：「misleadingly suggests that Napoleon's army froze to death… most of the army was lost during the advance (300,000 men, vs. 90,000 in the retreat)」；Nightingale 本人研究過這場災難，結論是死於疾病。
- Kraak 2014 第 2 章：「The temperature diagram tempts readers to conclude that the cold created the calamity… the largest drop in troop numbers occurred on the march toward Moskva, which took place during autumn」；Kraak 2021：battle losses 只是小部分，hunger、diseases、desertion 更大。
- Taws 2021 預印本：只有撤退段配溫度；「death due to heat exhaustion (as well as starvation and disease) killed two-thirds of the army before it reached Moscow」。
- Friendly 2002 轉述 Wilkinson：溫度圖 Dec 6 與 Dec 7 兩點之間的位置隱含一天移動超過 50 英里，不太可能。
- Barbieri 等 2025（Current Biology，accepted manuscript）：Vilnius 13 名死於撤退的士兵牙齒 aDNA 找到副傷寒（Paratyphi C）與回歸熱（Borrelia recurrentis），沒偵測到斑疹傷寒；作者自述只有 13 人、不能說哪種病是主因，撤退死亡是疲勞、寒冷、飢餓與感染的組合。
- Kosara 2012：地圖讓讀者容易自己補故事，「can also lead to misinterpretation and wrong conclusions」。

## Nightingale
- 原圖圖例（Commons Nightingale-mortality.jpg）：「The Areas of the blue, red, & black wedges are each measured from the centre as the common vertex」→ 面積編碼有原圖文字為證。
- Small 1998：coxcomb 是她對小冊子的稱呼；bat's wing 是半徑長度卻看起來像面積，她加勘誤條後改成 wedges；1914 Cook 傳記首次把 coxcomb 用在這張圖。wedges 1858 年底出現。
- Small 2010：首次公開刊登在 1859 年 1 月《Contribution to the Sanitary History of the British Army》（1858 年 10 月的機密報告已有，但不算公開出版）；目的是反駁 John Simon「practically unavoidable」；長條圖三個缺點（前後兩年比較被月對月蓋過、季節難對、第一個一月極端值讓人以為是冬天害的）；面積＝平方根轉換壓低極端值；Small 對過原表，是面積。

## Playfair
- 1801 Atlas 序言（Internet Archive OCR）：「Information that is imperfectly acquired is generally as imperfectly retained… like a figure imprinted on sand」；「Men of high rank, or active business, can only pay attention to general outlines」；圖表「as near accuracy as is in any way useful」。
- Commons 東印度圖（Plate 3）：進口、出口兩條線同一 y 軸（單位百萬英鎊），中間塗色標「BALANCE AGAINST ENGLAND」；Commons 版本出自 1801 第三版，x 軸畫到 1800。
