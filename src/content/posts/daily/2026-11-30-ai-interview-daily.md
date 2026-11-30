---
title: "AI Engineer 面試日練 — 2026-11-30：ML Fundamentals"
date: 2026-11-30
category: daily
type: digest
tags: [ai-engineer-interview, daily, machine-learning]
lang: zh-TW
description: "星期一主題 ML Fundamentals：從不平衡資料的 accuracy 陷阱出發，練習怎麼用 bias-variance、L1/L2 正規化、precision/recall/F1 跟 train/validation/test 資料切分，把「模型為什麼失敗」講成一條可以驗證的診斷鏈。"
tldr: "Accuracy 在不平衡資料下會失真，真正要檢查的是 bias-variance 診斷出的問題類型、L1/L2 怎麼修、precision/recall/F1 怎麼選，以及調參用的是 validation 還是不小心偷用了 test set；這五件事串起來才是面試官要聽的完整診斷鏈。"
series:
  name: "AI Engineer 面試日練"
  order: 103
---

> :globe: [English version](/posts/daily/2026-11-30-ai-interview-daily-en)

## 今日主題

星期一固定練 ML Fundamentals。今天不挑單一名詞，而是把「模型為什麼在 production 讓人失望」這句話拆成一條可以逐步驗證的診斷鏈：先用 bias-variance 判斷模型是學太少還是記太多，再看 L1/L2 正規化怎麼修，接著確認你選的評估指標在不平衡資料下有沒有騙了自己，最後回頭檢查調參用的到底是 validation 還是不小心偷用了 test set。這四步常被拆開單獨問，但面試官真正想聽的是你能不能一路講下去——這正是 ML system design 跟 take-home 最常見的追問方式。

## 核心概念速記

### Bias-variance tradeoff：先定位問題在哪一邊

一句話：模型太簡單會錯過真實規律（high bias），模型太複雜會把雜訊也記下來（high variance），兩者都會拉高測試誤差，公式是 `ExpectedTestError = Variance + Bias² + IrreducibleError`。拿同一組帶雜訊的資料分別 fit 一次線性、一次四次多項式、一次十五次多項式最直覺：線性模型在 train、test 上的分數都差，是 underfit；十五次多項式在 train 上近乎完美、test 上掉很多甚至變負值，是記住了雜訊的 overfit；四次多項式兩邊分數接近且都高，才是要選的那個。

### L1 跟 L2 正規化：修法不一樣，副作用也不一樣

Lasso（L1）會把不重要的特徵權重直接壓到剛好等於 0，等於內建做了特徵選擇；Ridge（L2）只會把權重整體縮小，不會真的歸零,所以不會丟掉任何特徵。選哪個看情境：只有少數幾個特徵真的有用時選 Lasso，模型更好解釋;很多特徵各自貢獻一點點時選 Ridge 比較穩定。要留意 Lasso 遇到兩個高度相關的特徵時，傾向留一個、丟另一個，丟哪個近乎隨機，這點常被拿來追問。

### 不平衡資料下，accuracy 會系統性騙你

95% 都是負例的資料集上，一個永遠猜負例的模型 accuracy 高達 95%，但 precision、recall、F1 全部是 0——因為它完全沒抓到正例。這就是為什麼看到「accuracy 99%」的模型要先問類別比例：正例占比越低，光靠猜多數類別就能把 accuracy 衝得很高，跟模型有沒有學到東西完全無關。面試官常用 fraud detection（99% 以上是正常交易）當情境，就是要測你第一反應會不會先問資料分布。

### Precision／recall 的取捨要綁到商業成本，不是背公式

Precision = TP/(TP+FP)，recall = TP/(TP+FN)，F1 是兩者的調和平均；調整決策閥值可以在兩者之間互換，閥值調高 precision 上去、recall 下來。選哪個當主指標要看哪種錯誤代價更高：fraud detection 漏抓一筆代價是真金白銀，優先顧 recall；垃圾信過濾誤殺一封重要信的代價更高，優先顧 precision。另外 ROC-AUC 在負例非常多時容易「看起來很漂亮」，因為 false positive rate 的分母是全部負例，一堆誤判也拉不動它太多——這種情況改看 PR-AUC 比較誠實。

### Train／validation／test 的切分，決定你的分數能不能信

Validation 用來調超參數、比較模型，test 只在最後碰一次；資料量小時用 k-fold 交叉驗證取代單一 validation set，可以讓分數更穩定。最常犯的錯是「試十組超參數,挑 test 分數最好的那組」——這麼做的瞬間,test set 其實已經變成第二個 validation set,報出來的分數會比模型真實上線表現樂觀,因為你等於拿它做了模型選擇。

```diagram
title: Train／Validation／Test 三份資料的流向，跟「拿 test 調參」的常見洩漏
desc: 訓練、驗證／調參、最終測試各自要用不同資料，拿 test set 去調參或反覆驗收，等於把它變成第二個 validation set，分數會比真實表現樂觀。
caption: 簡化示意：資料量小時，驗證步驟可用 k-fold 交叉驗證取代單一 validation set。
step: 用 train 資料訓練模型
step: 用 validation 資料調參、比較模型，資料小時可做 k-fold；如果改拿 test set 來做這件事，test set 已經變成第二個 validation set
step: 只在最後用 test 資料驗收一次；如果拿同一份 test 反覆驗收不同模型再挑最好的，分數會比真實上線表現樂觀
---
<svg viewBox="0 0 680 220">
  <path class="dg-line" d="M200 56H240" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M420 56H460" marker-end="url(#arrow)" data-step="3"/>

  <path class="dg-line dg-line--warn dg-line--dashed" d="M330 88V140" marker-end="url(#arrow-warn)" data-step="2"/>
  <path class="dg-line dg-line--warn dg-line--dashed" d="M550 88V140" marker-end="url(#arrow-warn)" data-step="3"/>

  <g data-step="1">
    <rect class="dg-box" x="20" y="24" width="180" height="64" rx="6"/>
    <text class="dg-label" x="110" y="47" text-anchor="middle" dominant-baseline="central">訓練模型</text>
    <text class="dg-sub" x="110" y="67" text-anchor="middle" dominant-baseline="central">train set</text>
  </g>
  <g data-step="2">
    <rect class="dg-box" x="240" y="24" width="180" height="64" rx="6"/>
    <text class="dg-label" x="330" y="47" text-anchor="middle" dominant-baseline="central">驗證／調參</text>
    <text class="dg-sub" x="330" y="67" text-anchor="middle" dominant-baseline="central">可用 k-fold</text>
  </g>
  <g data-step="3">
    <rect class="dg-box" x="460" y="24" width="180" height="64" rx="6"/>
    <text class="dg-label" x="550" y="47" text-anchor="middle" dominant-baseline="central">最終測試</text>
    <text class="dg-sub" x="550" y="67" text-anchor="middle" dominant-baseline="central">只驗收一次</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--warn" x="240" y="140" width="180" height="64" rx="6"/>
    <text class="dg-label dg-text--warn" x="330" y="163" text-anchor="middle" dominant-baseline="central">拿 test 調參</text>
    <text class="dg-sub" x="330" y="183" text-anchor="middle" dominant-baseline="central">變成第二個 val set</text>
  </g>
  <g data-step="3">
    <rect class="dg-box dg-box--warn" x="460" y="140" width="180" height="64" rx="6"/>
    <text class="dg-label dg-text--warn" x="550" y="163" text-anchor="middle" dominant-baseline="central">反覆驗收同一份</text>
    <text class="dg-sub" x="550" y="183" text-anchor="middle" dominant-baseline="central">分數比真實樂觀</text>
  </g>
</svg>
```

## 今日練習題

### 題目

你訓練了一個信用卡盜刷偵測模型，整體 accuracy 高達 99.2%，但風控團隊回報說上線後常常漏抓真正的盜刷交易，希望你解釋這個矛盾，並提出一個讓他們能信任的新評估方式。

**來源**：自擬（綜合不平衡分類評估的經典陷阱場景，常見於 fraud detection／異常偵測面試題）　**難度**：基礎　**環節**：phone screen

### 拆解思路

1. **先釐清問題**：先問盜刷交易在全部交易裡大概占多少比例（通常遠低於 1%），目前模型選擇跟監控用的指標是不是只有 accuracy，以及風控團隊真正在意的是「多抓到盜刷」還是「少打擾正常客戶」。
2. **建立框架**：把問題拆成「指標選錯了」跟「模型真的學不好」兩條線分開驗證，先畫出 confusion matrix，把 TP/FP/FN/TN 列出來，直接算 precision、recall、F1，看 accuracy 高是不是因為負例（正常交易）占比太高。
3. **深入核心**：講清楚 precision-recall 的 trade-off——調低判定為盜刷的機率閥值可以拉高 recall，但 precision 會下降；盜刷漏抓的代價（退款、信譽、監管罰款）通常遠高於多攔一筆正常交易被複查的成本，所以應該把 recall（或 F2 score，更重視 recall 的加權版本）當主指標，accuracy 只當輔助參考；同時指出負例太多時 ROC-AUC 容易「看起來很漂亮」，PR-AUC 才更能反映模型在少數類別上的真實表現。
4. **收尾**：把答案收斂成一句話——「這不是模型壞了，是我們一直用錯的尺量它」，並承諾後續用 precision-recall 曲線搭配可調整的閥值，讓風控團隊自己決定要在哪個 recall／precision 的組合上線。

### 範例回答（面試時可以這樣講）

> **先把「accuracy 高但漏抓」定位成指標選錯，不是模型一定不好**：盜刷交易通常占全部交易不到 1%，一個什麼都不學、永遠猜「不是盜刷」的模型，accuracy 照樣能有 99% 以上，卻一筆盜刷都抓不到。我會先畫 confusion matrix，把 TP/FP/FN/TN 列出來，直接算 precision、recall、F1，確認目前模型的 recall 是不是遠低於 accuracy 給人的印象——如果是，問題就不在模型本身學得好不好，而是我們一直用一個在這種資料分布下沒有意義的指標在看它。
>
> **接下來我會把討論收到 precision-recall 的 trade-off 上**：調低判定為盜刷的機率閥值，能讓模型多抓一些盜刷（recall 上升），但也會多誤判一些正常交易（precision 下降）。這裡要帶風控團隊一起算代價：漏掉一筆盜刷的成本是退款加上客戶信任流失，遠高於多攔一筆正常交易被複查的成本，所以我會建議用 recall 或更重視 recall 的 F2 score 當主要指標，而不是繼續用 accuracy 當唯一依據；同時我會提醒，因為負例（正常交易）數量龐大，ROC-AUC 在這種分布下容易顯得漂亮，看 PR-AUC 比較不會被誤導。
>
> **最後我會提供一個可操作的方案**：畫出 precision-recall 曲線，讓風控團隊自己選一個他們能接受的 recall／precision 組合對應的閥值，而不是我單方面決定，同時訓練時可以用 `class_weight="balanced"` 或對少數類別做適度過採樣，讓模型本身在訓練階段就更重視盜刷這個稀少類別,不只是靠事後調閥值。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 有指出 accuracy 在不平衡資料下會失真，不是模型一定有問題 | |
| 有用 confusion matrix 把 precision／recall／F1 算出來，而不是只看 accuracy | |
| 有把 precision／recall 的取捨綁到實際的業務成本（漏抓 vs 誤殺） | |
| 有提到負例太多時 ROC-AUC 容易失真，PR-AUC 更可靠 | |
| 有提到訓練階段可用 class_weight 或過採樣調整，不只靠事後調閥值 | |
| 加分：把結論交給業務方決定閥值，而不是自己單方面拍板 | |

## 延伸閱讀

- [Machine Learning Interview Questions for Data Science Freshers](https://devhives.in/blog/career-growth/machine-learning-interview-questions-data-science) — 用可跑的 sklearn 範例示範 bias-variance、L1/L2、不平衡資料指標跟 train/validation/test 切分，每段都附實際印出來的數字，適合照著重現一次。
- [Top 45+ Machine Learning Interview Questions and Answers — GeeksforGeeks](https://www.geeksforgeeks.org/machine-learning/machine-learning-interview-questions/) — 涵蓋今天五個概念的標準定義版本，overfitting、正規化、confusion matrix 都有獨立段落，適合當背景知識的字典查。
- [data-science-interviews — theory.md（GitHub）](https://github.com/alexeygrigorev/data-science-interviews/blob/master/theory.md) — 社群共同維護的面試筆記，今天引用的 bias-variance 公式跟 train/validation/test 流程說明都出自這份文件。

## 參考資料

- [Machine Learning Interview Questions for Data Science Freshers — devhives](https://devhives.in/blog/career-growth/machine-learning-interview-questions-data-science) — 對應今天 ML Fundamentals 主題裡「bias-variance」「L1 跟 L2 正規化」「不平衡資料」三節的範例程式碼與數字，練習題的 fraud detection 情境設計亦受此文啟發。
- [Top 45+ Machine Learning Interview Questions and Answers — GeeksforGeeks](https://www.geeksforgeeks.org/machine-learning/machine-learning-interview-questions/) — 對應正規化（early stopping／L1／L2／cross-validation／dropout）跟 overfitting 定義的標準說法來源。
- [data-science-interviews — theory.md（alexeygrigorev）](https://github.com/alexeygrigorev/data-science-interviews/blob/master/theory.md) — 對應 bias-variance 公式 `ExpectedTestError = Variance + Bias² + IrreducibleError` 與 train/validation/test＋k-fold 流程說明的原始出處。
