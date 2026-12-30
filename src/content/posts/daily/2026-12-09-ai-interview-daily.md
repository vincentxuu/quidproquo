---
title: "AI Engineer 面試日練 — 2026-12-09：ML System Design"
date: 2026-12-09
category: daily
type: digest
tags: [ai-engineer-interview, daily, system-design]
lang: zh-TW
description: "星期三主題 ML System Design：用一題 Amazon 風格的長尾商品搜尋題，練習把 BM25 和 two-tower 向量檢索並排、用 RRF 合併候選，再說清楚負樣本、ANN 索引與長尾評估怎麼設計。"
tldr: "描述型的長尾查詢用關鍵字比對常常找不到東西，但向量檢索也會找回看起來相關、其實錯的商品，所以答案是兩路並行再合併。面試重點在負樣本怎麼挑、ANN 的 recall 和延遲怎麼換，以及評估要單獨切出長尾查詢。"
series:
  name: "AI Engineer 面試日練"
  order: 112
---

> :globe: [English version](/posts/daily/2026-12-09-ai-interview-daily-en)

## 今日主題

星期三固定練 ML System Design。前幾個星期三練過 feature store、推薦系統、詐欺偵測、A/B 測試跟大規模 pipeline，今天換到搜尋：使用者打了一句很口語的長句，例如「something to keep my dog from scratching the leather couch」，關鍵字比對找不到像樣的商品，你要怎麼設計一套檢索系統補上這個洞？這題考的是候選生成（candidate generation）這一層，也就是 ranker 根本看不到的那些商品是在哪裡掉的。

## 核心概念速記

### 關鍵字比對為什麼在長尾查詢上失手

倒排索引加 BM25 很快、很準，但只認字面。Amazon 的商品語意比對論文列了三個典型弱點：不懂上下位詞與同義詞、對單複數這類詞形變化很脆弱、對拼錯字很敏感。描述型長句裡真正要的東西（沙發防抓套、寵物防抓噴劑）常常根本沒出現在查詢裡，所以 BM25 再怎麼調權重都找不回來。

### Two-tower 的關鍵在負樣本

查詢塔和商品塔各自把輸入編成向量，用內積當分數，商品向量可以離線先算好。面試官會追問負樣本：只用隨機負樣本，模型學不會分辨「看起來很像但不對」的商品。同一篇論文的做法是把負樣本分成兩種：隨機抽的商品，以及有曝光但沒被購買的商品，loss 裡對這兩種設不同門檻。反過來要小心 false negative：沒被點的商品不一定不相關，可能只是排太後面。

### ANN 索引是拿 recall 換延遲

幾億件商品不可能每次查詢都算一遍內積，所以用 HNSW 這類近似最近鄰索引。搜尋寬度開越大，recall 越高、延遲越長。一個小型合成資料的實驗裡，HNSW 在 efSearch=320 時 recall@10 約 94.4%，也就是每查一次就有大約 5.6% 的真正前十名被漏掉。新上架的商品要能進索引，索引也要跟 embedding 模型版本綁在一起，不然查詢向量和商品向量會對不上。

### 兩路候選用 RRF 合併

BM25 分數跟 cosine 相似度的尺度不同，直接相加沒有意義。Reciprocal Rank Fusion 只看名次：每份清單貢獻 `1 / (k + rank)`，k 常設 60，加總後重新排序。這樣精確的料號查詢仍然會被 BM25 那一路排到前面，語意那一路則負責補上字面沒對到的商品。

### 長尾要單獨評估

整體指標會被高頻查詢主導，長尾變好或變差都看不出來，所以離線評估要切出長尾查詢的子集，另外算 Recall@K。還要把兩種 recall 分開量：ANN recall 是索引跟精確搜尋比，檢索 recall 是候選集有沒有涵蓋 ranker 會選的商品。ranker 只能排序被檢索留下來的東西，在候選集裡算的指標看不到被漏掉的部分。

## 今日練習題

### 題目

Amazon 的長尾搜尋查詢，例如「something to keep my dog from scratching the leather couch」，只靠關鍵字比對常常回傳很差的結果。請設計一套結合關鍵字檢索與 embedding 檢索、能跑在整個商品目錄規模上的檢索系統。

**來源**：Codemia 題庫，標注為 Amazon Machine Learning Engineer 的 system design 回合（2026-11-29 更新）　**難度**：進階　**環節**：system design

### 拆解思路

1. **先釐清問題**：目錄多大？檢索這一層的延遲預算是多少？要交給 ranker 幾個候選？成功指標是長尾查詢的轉換率，還是整體相關性？
2. **建立框架**：先講為什麼 BM25 不夠，再畫兩路並行（倒排索引 + two-tower ANN）、合併、交給 ranker 的漏斗。
3. **深入核心**：面試官真正在挖的是 two-tower 的負樣本、ANN 索引的選型與更新，以及兩路候選怎麼合併還不會讓語意那一路帶進一堆「看似合理但錯」的商品。
4. **收尾**：用長尾子集的評估和線上 A/B 測試收尾，並主動提料號查詢這種應該交給 BM25 的情境。

```flow-diagram
{
  "title": "兩路檢索並行，再用名次合併交給 ranker",
  "lang": "zh-TW",
  "width": 600,
  "height": 470,
  "nodes": [
    {"id": "query", "label": "使用者查詢", "x": 300, "y": 50, "w": 150},
    {"id": "bm25", "label": "BM25\n倒排索引", "x": 140, "y": 180, "w": 150, "h": 64},
    {"id": "ann", "label": "Two-tower\nANN 索引", "x": 460, "y": 180, "w": 150, "h": 64},
    {"id": "merge", "label": "RRF 合併\n去重", "x": 300, "y": 300, "w": 150, "h": 64, "tone": "accent"},
    {"id": "ranker", "label": "Ranker 精排", "x": 300, "y": 420, "w": 150}
  ],
  "edges": [
    {"from": "query", "to": "bm25", "step": 1, "via": [[140, 50]]},
    {"from": "query", "to": "ann", "step": 1, "via": [[460, 50]]},
    {"from": "bm25", "to": "merge", "step": 2, "via": [[140, 300]]},
    {"from": "ann", "to": "merge", "step": 2, "via": [[460, 300]]},
    {"from": "merge", "to": "ranker", "step": 3}
  ],
  "steps": [
    "同一個查詢同時送進兩路：BM25 倒排索引找字面相符的商品，查詢塔把查詢編成向量，到 ANN 索引找語意相近的商品。",
    "兩路各自回傳一份排好名次的候選清單，用 RRF 依名次加總分數、去掉重複商品，不直接比較 BM25 分數和相似度。",
    "合併後約一千個候選交給 ranker，用更重的模型和更多特徵排出最後結果。"
  ],
  "caption": "簡化示意：省略過濾條件、個人化特徵和重排序這一層，重點是兩路並行、依名次合併。"
}
```

### 範例回答（面試時可以這樣講）

> **先定範圍與問題**：我先假設目錄有幾億件商品，檢索這一層每個查詢要在 p99 30 毫秒內交出大約一千個候選。BM25 在料號、品牌這種精確詞上很好，但描述型長句裡使用者真正要的東西常常不在字面上，同義詞、詞形變化、拼錯字也都會讓它漏掉。所以我不會拿 embedding 取代 BM25，而是兩路並行。
>
> **再講語意那一路**：用 two-tower，商品塔吃標題、品牌、類別等欄位，離線算好向量放進 HNSW 索引，依類別或 ID 分片；查詢塔每次請求即時算。負樣本除了隨機抽，我會加入「有曝光但沒購買」的商品當較難的負樣本，但要處理 false negative，例如排除同一查詢在其他 session 被買過的商品。新上架商品走增量寫入，索引跟模型版本一起發布。兩份清單用 RRF 合併，k 先設 60，再交給 ranker；ranker 加上 BM25 分數、類別是否相符這類特徵，壓住語意漂移，例如把「真皮狗項圈」排到「沙發防抓套」前面這種錯。
>
> **最後講評估**：離線看長尾查詢子集的 Recall@1000，並分開量 ANN recall 跟檢索 recall；線上用 A/B 測試看長尾查詢的轉換率和改寫查詢的比例，同時盯住高頻查詢不能退步。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 說出 BM25 在長尾查詢上失手的具體原因，並保留它而不是取代 | |
| two-tower 的負樣本分層，以及 false negative 的處理 | |
| ANN 索引的 recall 與延遲取捨、分片、新商品更新 | |
| 兩路候選依名次合併，不直接比原始分數 | |
| 長尾子集評估，ANN recall 與檢索 recall 分開量 | |
| 加分：料號查詢、語意漂移的防護、索引與模型版本綁定 | |

## 延伸閱讀

- [Design Hybrid Semantic Retrieval for Long-Tail Product Search Queries（Codemia）](https://codemia.io/practice/design-hybrid-semantic-retrieval-for-long-tail-product-search-queries) — 今天的題目原文，附面試官預期與追問清單。
- [Semantic Product Search（Nigam et al., KDD 2019）](https://arxiv.org/abs/1907.00937) — Amazon 商品語意比對的原始論文，負樣本分層的做法出自這篇。
- [How recommendation systems work: retrieve, rank, cache](https://dev.to/systemdesignsimple/how-recommendation-systems-work-retrieve-rank-cache-1ic1) — 把 ANN recall 和檢索 recall 分開量的做法講得很清楚。

## 參考資料

- [Design Hybrid Semantic Retrieval for Long-Tail Product Search Queries](https://codemia.io/practice/design-hybrid-semantic-retrieval-for-long-tail-product-search-queries) — 練習題原文、面試官預期、追問（hard negatives、索引更新、料號查詢）與規模假設。
- [Semantic Product Search](https://arxiv.org/abs/1907.00937) — 關鍵字比對的三個弱點、隨機負樣本與「有曝光沒購買」負樣本的分層 loss。
- [How recommendation systems work: retrieve, rank, cache](https://dev.to/systemdesignsimple/how-recommendation-systems-work-retrieve-rank-cache-1ic1) — two-tower 與 ANN 索引、HNSW efSearch=320 的 recall@10 實驗、兩種 recall 的差別。
- [Hybrid BM25 + Dense Retrieval Engine with Reciprocal Rank Fusion in Pure Python](https://martinuke0.github.io/posts/2026-11-25-hybrid-bm25-dense-retrieval-engine-with-reciprocal-rank-fusion-in-pure-python/) — RRF 公式與 k=60 的常見設定。
- [Design a Semantic Search System（AlgoMaster）](https://algomaster.io/learn/ml-system-design/design-semantic-search-system) — 保留 BM25 當基準、與語意檢索並行的多階段架構，embedding 模型版本要跟資料一起記錄。
- [Design a search ranking system: the system design interview walkthrough](https://dev.to/gowthampotureddi/design-a-search-ranking-system-the-system-design-interview-walkthrough-14ph) — 檢索負責 recall、ranker 負責 precision 的漏斗設計。
