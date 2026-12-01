---
title: "SWE-bench 是怎麼做出來的：從 GitHub issue 到下一步該量什麼｜Stanford CS329Z 第 16 堂"
date: 2026-09-10
updated: 2026-12-01
category: ai
type: deep-dive
tags: [cs329z, ai-course, stanford, ai-agent, benchmark, coding-agent]
lang: zh-TW
series:
  name: "Stanford CS329Z 導讀"
  order: 17
tldr: "SWE-bench 的作者回顧這個 benchmark 怎麼做出來：GitHub issue 與修好它的 PR 天然就是題目與標籤，想法一天成形，三四個月花在一個個手動搭執行環境。首發最佳只有約 2%，他們認為這比 0% 好。之後的路線是先做 benchmark、再做 SWE-agent 這類 baseline、最後才訓練；評估要可信，關鍵在知道訊號從哪裡來。"
description: "依 Stanford Online 錄影與自動字幕導讀 CS329Z 第 16 堂（2026-11-16）SWE-bench 客座：Carlos Jimenez、Alexander Wettig 與講師 John Yang 談題目怎麼從 GitHub 取得、記憶化疑慮與 2% 起點、手動搭環境、驗證來自真實 PR、發布後的推廣、SWE-agent 與 harness 變薄、下一步該量什麼與現場問答，並對照讀物 SWE-bench 論文的出題與判分方式。"
draft: false
---

> :globe: [English version](/posts/ai/2026-09-10-stanford-cs329z-lecture-16-swe-bench-guest-en)

**影片狀態：已附影片。** [影片來源與說明](#課程影片來源)。錄影由 Stanford Online 公開上架，全片 82 分 20 秒，本文依序涵蓋整場對談與現場問答，另用一節讀指定讀物；每節開頭有錄影時間連結，想聽原話時點進去即可。這支影片只有 YouTube 自動產生的英文字幕，引文以自動字幕為準。

第 16 堂（11/16 週一）沒有投影片，是一場客座對談：來賓是 [SWE-bench](https://arxiv.org/abs/2310.06770) 的兩位共同作者 Carlos Jimenez 與 Alexander Wettig（都在 Anthropic，Jimenez 做評估、Wettig 做預訓練），主持人是本課講師、同樣是 SWE-bench 共同作者的 John Yang。三人當年都在 Princeton（Jimenez 與 Wettig 是博士生）。前 54 分鐘是 Yang 照自己準備的問題一路問，之後約 28 分鐘開放現場與線上提問。

這堂排在[第 15 堂 LLM 裁判](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-llm-as-judge)之後、[第 17 堂 agent 安全](/posts/ai/2026-09-10-stanford-cs329z-lecture-15-agent-safety)之前，Yang 自己說課程正處在談評估與資料的那一半（總覽的閱讀路線表把它排在「安全與應用」的開頭）。Yang 在課堂上提到學生正在做 HW2，要自己出 benchmark 題目，所以整場對談的重點不在 SWE-bench 的分數，而在「一份評估實際上是怎麼做出來的」。讀完這篇，你應該能說明 SWE-bench 一題怎麼判定解出、判斷低分什麼時候代表評估壞掉、說出自己出題時力氣該花在哪裡，以及用「訊號從哪裡來」決定造評估時哪些步驟可以交給 agent。

讀這篇時把三種內容分開看：一般段落轉述講者在錄影裡說的話；「讀物」那一節依論文寫，不是錄影內容；標「**連回課程**」或「本文註」的段落是本文的整理，不是講者的說法。字幕沒有標說話者，本文依自我介紹與彼此的稱呼判定；判定不了的地方寫「一位來賓」。

```youtube
url: https://www.youtube.com/watch?v=heiGKFgvJvk
title: How SWE-bench Was Built | Stanford CS329Z Guest Lecture with Carlos Jimenez, Alex Wettig & John Yang
```

## 2023 年的程式評估：長 context 很紅，但沒人想到 agent

[錄影 02:33–05:38](https://www.youtube.com/watch?v=heiGKFgvJvk&t=153s)

Yang 請兩人回到 2023 年 5、6 月，開始做 SWE-bench 之前：大家怎麼想評估、程式與長 context？

Jimenez 說那時剛出了幾個 context 長很多的模型，十萬 token 已經算長。他記得 SWE-bench 最初的 baseline 用的是 32,000 token 的 GPT-4，那在當時就算長 context（他說自己不完全確定記得對）。評估長 context 的資料集不多，像 needle in a haystack 這類，多半有點玩具、有點刻意。他當時一直在想：長 context 模型到底能拿來做什麼？例如把很大的檔案、甚至整個程式碼庫塞進 context，看模型處理不處理得了。程式方面，最有名的是 [HumanEval](https://arxiv.org/abs/2107.03374) 這類 few-shot 補完或改錯題，以及程式競賽風格的題目。

一位來賓補了一句：那時沒有人真的在想 agent，評估多半是單步的，丟 token 進去、讓模型生成、再用某個評分函式打分。

**連回課程**：用[第 13 堂](/posts/ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks)的四元組看，HumanEval 的 request 是一個函式簽名加 docstring、答案只有幾行，environment 幾乎沒有（只是一個跑測試的 Python 環境），scorer 是幾個單元測試。SWE-bench 改變的是 environment（整個程式碼庫）與 request（真實 issue），scorer 仍然是測試。

**理解檢查**：用 Jimenez 的描述說明，2023 年的程式評估缺了什麼，讓 SWE-bench 有機會出現？**答案判準**：要提到兩件事：一是程式題多半是幾行、自成一體的單步生成，沒有大型程式碼庫的情境；二是長 context 模型剛出現，卻缺少不刻意的長 context 評估。只答「題目太簡單」不夠。

## 為什麼是 GitHub issue 與 PR：天然成對的題目與標籤

[錄影 05:38–07:48](https://www.youtube.com/watch?v=heiGKFgvJvk&t=338s)

Yang 問：後來大家探索過 Terminal-Bench 等各式程式題，當時是什麼讓 GitHub issue 與 PR 看起來是對的起點？

Jimenez 的回答從機器學習資料的基本結構講起：任何資料集，不管訓練還是評估，都需要「題目」和「題目的標籤」。GitHub 上的 issue 與修好它的 pull request 天然就是這種成對結構，而且是公開、資訊量很高的資料，只是在那之前沒有人把兩者接起來。他認為這個題型某種程度上是遲早會出現的：

> I think that SWE-bench would have been inevitable

（字幕把 SWE-bench 聽成 "Sweebench"，本文引文統一寫正確名稱。）他也說這比當時常見的 LeetCode 式題目野心大，但模型在進步，issue 與 PR 這種問答對就攤在公開網路上。

**理解檢查**：用「題目／標籤」的框架說明，一個 GitHub issue 與它的 PR 各扮演什麼角色？這個框架少了什麼，才變成能自動判分的評估？**答案判準**：issue 是題目，PR 的修改是人類專家給的標籤（參考解）。但光有參考解只能比對文字，要判斷模型的修改對不對，還需要能執行的環境與測試，這就是後面講者說最花力氣的部分。

## 讀物：SWE-bench 論文怎麼出題、怎麼判分

本節依指定讀物 Jimenez、Yang 等人的 [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770)（ICLR 2024；本文對照 arXiv 第 3 版），不是錄影內容。後面幾節講者談「怎麼做出來」的地方，這裡先把成品講清楚。[第 18 堂導讀](/posts/ai/2026-09-10-stanford-cs329z-lecture-17-coding-agents)的「讀物 5」也讀過這篇，那邊偏重怎麼拿它評 coding agent，這裡偏重它怎麼建成。

### 三階段把九萬個 PR 篩成 2,294 題

論文從 12 個熱門的開源 Python repo 抓了約 90,000 個 PR，用三個階段篩選：

1. **選 repo、抓資料**：挑熱門 repo，因為通常維護得較好、有貢獻指引、測試覆蓋率較高。每個 PR 對應一個 base commit，也就是改動前的程式碼庫快照。
2. **屬性過濾**：只留已合併、而且（1）解決了某個 GitHub issue、（2）有改到測試檔的 PR。改到測試檔代表作者很可能補了驗證這個 issue 的測試。
3. **執行過濾**：把 PR 的測試部分套上去，分別記錄套用 PR 其餘改動前後的測試結果。至少要有一個測試從失敗變成通過，否則剔除；安裝或執行出錯的也剔除。

最後剩 2,294 題，分布最多的是 django（850 題）與 sympy（386 題）。

### 一題長什麼樣、怎麼判分

模型拿到 issue 文字與整個程式碼庫，要輸出一份 patch。評估時用 unix 的 `patch` 套上去，再跑這題相關的測試。測試分兩組：

- `FAIL_TO_PASS`：修好之前失敗、修好之後應該通過的測試，檢查 issue 有沒有被解決。
- `PASS_TO_PASS`：修改前後都應該通過的測試，檢查原有功能有沒有被弄壞。

兩組全部通過，這題才算 resolved；benchmark 的分數就是 resolved 的比例。patch 套不上去（自動修補一次後仍失敗）或測試指令跑不起來，直接算 0。

論文 Table 1 的平均數字說明了為什麼這比 HumanEval 難：issue 平均 195 個英文單字，程式碼庫平均 3,010 個非測試檔、43.8 萬行，參考解平均只改 1.7 個檔、3 個函式、32.8 行。模型要在大海裡找到那幾十行。

**本文教學例子**（數字是自擬的，不是論文裡的某一題）：某題有 3 個 `FAIL_TO_PASS` 與 50 個 `PASS_TO_PASS` 測試。模型的 patch 套上後，3 個 `FAIL_TO_PASS` 全過，但 `PASS_TO_PASS` 有 1 個從通過變成失敗。

- 推理：resolved 要求兩組「全部」通過，`PASS_TO_PASS` 的 49/50 不夠。
- 結果：這題不算解出，雖然 issue 描述的問題確實修好了。
- 意思：SWE-bench 量的不是「修好 bug」而是「修好 bug 而且沒弄壞別的」，這正是 `PASS_TO_PASS` 存在的理由。第 13 堂說的 scorer 規格，在這裡寫成兩組測試。

### 發表時的結果

論文的 baseline 不是 agent，而是檢索：用 BM25 依 issue 文字找出可能相關的檔案，塞進 context，讓模型一次生成 patch。最好的 Claude 2 只解出 1.96%。換算回題數，2,294 × 1.96% ≈ 45 題，兩千多題裡解出約 45 題。

論文還做了幾個分析，後面講者都有提到：

- **oracle 檢索**：直接給模型「參考解改到的檔案」，Claude 2 升到 4.8%。作者自己微調的 SWE-Llama 13b 在這個設定拿到 3.97%，高於 GPT-4 的 1.74%（GPT-4 因預算只在 25% 隨機子集上評估）。
- **SWE-Llama**：以 CodeLlama-Python 7b 與 13b 為底，用另外 37 個 repo 的 19,000 組 issue–PR 做監督式微調，訓練 repo 與評估 repo 不重疊。
- **記憶化**：把題目分成 2023 年以前與之後，多數模型兩邊的表現差不多，作者認為模型不太可能靠背出較新版本的程式碼作弊。
- **context 越長越差**：context 增加時 Claude 2 的表現明顯下降，模型常常找不到該改的地方；模型產生的 patch 也比參考解短得多。

arXiv 後來的版本補上 300 題的 SWE-bench Lite 子集，以及 Claude 3 Opus 等之後的結果。2024 年 8 月，OpenAI 與 SWE-bench 作者合作推出 [SWE-bench Verified](https://openai.com/index/introducing-swe-bench-verified/)：93 位專業開發者標註了 1,699 題，篩掉 issue 描述不足、或測試會把正確解也判錯的題目，留下 500 題，並推出用 Docker 容器的新評估 harness。

**理解檢查**：(1) 為什麼論文要求 PR「改到測試檔」，又要求「至少一個測試從失敗變成通過」？(2) 有人說「SWE-bench 1.96% 代表模型幾乎不會寫程式」，這個說法哪裡不對？**答案判準**：(1) 改到測試檔是便宜的屬性篩選，表示可能有針對 issue 的測試；但只有實際執行、看到 fail-to-pass，才能確定這組測試真的能區分修好與沒修好，否則這題無法判分。(2) 1.96% 是在 BM25 檢索、單次生成、沒有 agent 迴圈的設定下量到的；給對檔案（oracle）就升到 4.8%，表示很大一部分難度在定位，不只是寫程式。

## 擔心模型背過答案，結果首發只有 2%

[錄影 07:48–15:36](https://www.youtube.com/watch?v=heiGKFgvJvk&t=468s)

Yang 問 Wettig：當時對這份資料有沒有疑慮？

Wettig 回憶，整條資料管線很大，要抓下所有 issue、存下所有 repo，還得在學術界的基礎設施上跑。等終於把題目整理好丟給模型，他們完全不知道模型會考幾分。最怕的是模型訓練時看過這些題目，因為資料都在網路上，可能不必推理、直接吐出完美的 diff。結果沒有發生：模型其實非常差。

他對記憶化的看法是：如果你把它當成內部真的想持續推高分數（hill-climb）的 benchmark，就該小心別拿這份資料訓練；但任何公開 benchmark，只要拿它訓練，技術上都能拿到 100% 或一個看似可信的高分。他還提出一個有趣的推測：要把 issue 連到 PR，得先透過 GitHub API 把所有 issue 和所有 PR 都抓下來才能比對。如果 GitHub 當初的 API 直接提供「這個 issue 連到這個 PR」，模型可能早在預訓練時就背熟了。實際上模型很差，後來進步的方式也不是背出答案。

Yang 接著把數字攤開：當時最好的模型只有 1.96%，而簡單得多的 MMLU 剛推出時也只有 40–50%。只有 2%，模型要怎麼把分數推上去？什麼讓他們有信心繼續推？

來賓的回答是：拿到 2% 比拿到 0% 令人興奮得多。

> getting 2% on a benchmark is much more exciting than getting 0%

（原話中間有口吃重複，已省略。）理由是 0% 依經驗多半代表你有 bug，或要花更多工夫查清楚發生什麼事；2% 代表題目裡有某種結構，模型抓得住。他說現在很難做出模型剛好站在梯子最下面一階的 benchmark。他當時的印象是題型很自然、資料一直都會有，終端機這類相對確定的回應環境也在，所以很有信心 coding agent 會成為模型抓得住的真實能力。

另一位來賓補充寫論文的部分：benchmark 是最有影響力的論文類型之一，但很難在一份八頁的文件裡說服審稿人「這是好 benchmark，不是隨便湊的資料」。幫上忙的是額外分析：只給模型參考解改到的檔案（ground truth files），解題率就上升，表示題目很難、但簡化後模型比較做得到；他們順便訓練的 SWE-Llama 在這種 oracle 設定也有明顯提升，還贏過部分 API 模型。

**連回課程**：這些回答和上一節的論文數字一一對得上：「2%」是 BM25 設定的 1.96%，「給對檔案就提升」是 oracle 的 4.8%，「贏過部分 API 模型」是 SWE-Llama 13b 的 3.97% 對 GPT-4 的 1.74%。談 benchmark 的性質時，「分數要有區分度」常被簡化成「別太難也別太簡單」；這裡給了更具體的判準：低分沒關係，但要能證明低分來自題目難，而不是評估本身壞掉，oracle 分析就是那個證明。

**理解檢查**：你的新 benchmark 第一次跑，所有模型都是 0%。依來賓的經驗，你該先懷疑什麼？怎麼用 oracle 式分析區分「題目太難」與「評估壞掉」？**答案判準**：先懷疑評估管線有 bug（環境、判分、輸入格式）。區分方法是給模型更多提示（例如正確檔案、部分解）再跑一次：分數明顯上升，代表評估能區分對錯、只是題目難；仍是 0%，就回頭查管線。只說「題目太難，換簡單一點」不算。

## 一天想出題型，三四個月花在搭環境

[錄影 15:36–24:48](https://www.youtube.com/watch?v=heiGKFgvJvk&t=936s)

Yang 開始講執行面，因為班上同學正在做 HW2、自己出題。他回憶那年夏天三人在 Princeton，校園正在施工、整天鑽地。他放了 Jimenez 早期 Notion 筆記的截圖，裡面已有 SWE-bench 的雛形；之後他在 GitHub 上找到一個 scikit-learn 的 issue，傳給兩人說「這個好像就是你們在找的」。第一天三人在白板上把東西寫下來。他說老實講，想法一天就成形了，但最後花了三到四個月才把它做出來。

Jimenez 說快的部分非常快：他和 Yang 一討論，大概十五分鐘內整個結構就很清楚。原因還是資料的結構：大量帶時間戳的題目，加上專家透過 PR 提供的解答，這在機器學習裡是典型的高價值資料來源。他坦承當時非常擔心被搶先發表，因為想法太清楚了，所以馬上開工。真正的勞力在建環境，也就是能拿模型輸出和人類標籤比對的執行環境。

Wettig 說環境的最大貢獻者是 Yang。repo 是人工挑的，例如考慮過 NumPy 和 Hugging Face Transformers。NumPy 有複雜的 C 依賴，有些歷史依賴已經沒人支援，Yang 得翻遍安裝三年前 NumPy 版本的 log；某條管線對較新的 issue 可以，對舊 PR 就不行。解析各種測試框架也是。他說 SWE-bench 的主意看起來很簡單，但邊界情況很多：已經有 fail-to-pass 和 pass-to-pass 的概念，那如果某些測試因為環境問題、缺依賴而直接出錯，結果是未定義，該怎麼處理？光討論這些邊界情況就花了不少時間。

他接著說，現在有很強的 coding agent，這些工作容易多了。Yang 後來的 SWE-smith 受 SWE-bench 的題型啟發，把 agent 放進環境裡，讓它自己裝依賴、解析測試；當時沒有這種工具，只能手動做。

Yang 收尾時說 Jimenez 有句話三人常拿來互相打氣："trudge through mud"（在泥巴裡跋涉）。他對同學的建議是：要用 coding agent，但沒有什麼比親自動手更好；不要怕手動做。等你搞清楚第一題長什麼樣，你們有當年他們沒有的 coding agent 可以把其餘的自動化。一位來賓補充：環境和 issue、PR 裡有大量長尾問題，不看資料就發現不了；他也承認當時趕著截稿，品質保證做了一些，後來的 Verified 幫了很大的忙。

**連回課程**：Wettig 說的「測試因環境出錯、結果未定義」，就是論文第三階段「剔除安裝或執行出錯的題目」背後的工作量；SWE-smith 把這件事交給 agent，詳見[第 12 堂導讀的 SWE-smith 一節](/posts/ai/2026-09-10-stanford-cs329z-lecture-12-data-selection)。

**理解檢查**：依這節的經驗，你替 HW2 規劃三週時間，第一週該做什麼？**答案判準**：題型可以很快定下來，但時間要留給環境：先手動把一兩題從頭到尾做完一輪（裝環境、跑測試、確認 fail-to-pass 成立），親自看資料找出長尾問題，搞清楚第一題長什麼樣之後，再用 coding agent 擴大規模。只答「先寫很多題」不算。

## 驗證從真實 PR 來，而不是自己寫

[錄影 24:48–30:20](https://www.youtube.com/watch?v=heiGKFgvJvk&t=1488s)

Yang 提到上一堂講過驗證，可以把一題看成問題描述、環境、驗證三個部分。後來的 [Terminal-Bench](/posts/ai/2026-09-10-stanford-cs329z-lecture-10-terminal-bench) 是人工寫驗證，SWE-bench 則選擇從 PR 裡「撿」驗證。為什麼這樣選？

Wettig 先說 MMLU 也類似，是從網路收集再加人工品質保證。選哪種要看評估想瞄準什麼。SWE-bench 的一大優點是題目分布是他們自己寫不出來的：他們懂一些 Python、機器學習、分散式訓練，但對 Matplotlib 的後端一無所知。這份題目很有代表性，匯集了成千上萬名程式設計師的專業，也容易延伸，例如之後的多語言版本。

反過來，以科學為主題的 Terminal-Bench 題組，貢獻者標準非常高，來自不同背景，策劃者認識寫題的人，所以能要求更高的標註標準；SWE-bench 不可能回頭問每個開源貢獻者「你怎麼看這幾種解法」。這是取捨。他說現在 AI 評估受到的關注比當年多太多，SWE-bench 之後軟體工程領域出現大量付費標註與後續工作：

> we didn't build the perfect benchmark, but we were able to kind of kick off […] a huge process.

### 環境的長尾：conda 名稱上限與題目規模

[錄影 28:25–30:20](https://www.youtube.com/watch?v=heiGKFgvJvk&t=1705s)

Yang 講了他最喜歡的一個 bug：早期他們用 conda 建環境，還沒用 Docker，一直遇到失敗，最後發現 conda 環境名稱超過大約 128 個字元時，會出現隨機、非確定性的錯誤。他的結論是：遇到環境整理的麻煩別灰心，這很正常，反而表示你在做有意思、有難度的事。一位來賓補充，他們還試過在沒有 root 權限的 Slurm 叢集上跑全部東西。

一位來賓問 Yang 原本的 SWE-bench 是不是太大：一開始想做 10,000 題。Yang 說他本來很支持，但第一次跑完 benchmark 後，三人覺得問題不是時間而是價格；那筆錢和現在大家花在評估上的相比微不足道，而且價格也降了很多。

**本文註**：論文裡也看得到預算的痕跡：GPT-4 因為預算限制，只在 25% 的隨機子集上評估。

**連回課程**：用[第 13 堂](/posts/ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks)的四元組看，SWE-bench 把 scorer 的來源外包給了真實世界：測試是 PR 作者寫的，不是 benchmark 作者寫的。好處是題目分布廣、自己寫不出來；代價是測試品質不由你控制，有的測試要求 issue 沒提到的細節，這正是後來 Verified 要篩掉的問題。

**理解檢查**：你要做一個評估「agent 處理公司內部報表需求」的 benchmark。依 Wettig 的取捨，什麼情況下該從歷史工單與修改紀錄撿驗證，什麼情況下該自己寫驗證？**答案判準**：歷史紀錄的好處是分布真實、涵蓋你自己想不到的需求，適合想量「實際工作長什麼樣」；缺點是驗證品質參差，需要額外篩選（類似 Verified）。自己寫或找專家寫，標準較高、可控，但分布受限於出題者的專業。好的答案要提到「分布代表性 vs 驗證品質」這組取捨。

## 發布之後：頭幾個月沒人用，接著是 Devin

[錄影 30:20–37:46](https://www.youtube.com/watch?v=heiGKFgvJvk&t=1820s)

Yang 說 SWE-bench 達到了逃逸速度，不只是一篇 ICLR 論文。但 Jimenez 九月發推文發布後，頭幾個月其實沒什麼人用；真正讓它被大量使用的，是 Cognition 在 2024 年 3 月發表 Devin。

Jimenez 說發布後沒有立刻得到同等的關注，這也許在意料之中，部分原因是他們之前在這個方向做得不多。但他和 Cognition 的人聊過，印象是對方讀到論文，也想到可以做 AI 驅動的寫程式產品或服務；他們從學術界的角度得到同樣的結論。他再次說這個想法某種程度上遲早會出現；事後看，語言模型喜歡可驗證的問題，只要有可驗證的問題和大量資料，就能拿來訓練或改進模型。一位來賓插話說，那時還沒有 RLVR（用可驗證獎勵做強化學習）這個說法，大家多半只做監督式微調。

Yang 問怎麼經營後來的社群。Jimenez 說 SWE-bench 在他的博士生涯裡很特別，因為需要大量社群勞動：發布後至少一年，他們花很多時間做開源維護、維護排行榜、修 bug、維護 harness，也和其他人合作讓 agent 設定更容易跑。當時把語言模型的輸出直接接到終端機、讓這個迴圈跑起來，在 Yang 先前做的 InterCode 之前幾乎沒有人做，他們在 SWE-agent 裡又把流程改進了很多。他把它比喻成做產品：使用體驗要好，行銷也有幫助。

Wettig 補充：發布後他們投入大量工作讓它容易執行，把所有東西轉成 Docker 這類可攜的標準，和業界各方合作讓它跑得起來。他說做完一件事就想馬上跳到下一件是很常見的直覺，但事後投入的工作在這裡回報很大。他們也持續跟進：SWE-agent 某種程度上就是 SWE-bench 的 baseline，可以當成 SWE-bench 論文的附錄來讀；他們沒有急著往「針對 SWE-bench 訓練、盡快推高分數」走，先做 agent baseline，大約兩年後才做專注訓練資料的 SWE-smith。

**連回課程**：Wettig 說的 Docker 化，對應到 OpenAI 公告 Verified 時和 SWE-bench 作者一起推出的容器化 harness；Yang 的 SWE-smith 在[第 12 堂](/posts/ai/2026-09-10-stanford-cs329z-lecture-12-data-selection)與[第 11 堂](/posts/ai/2026-09-10-stanford-cs329z-lecture-11-data-for-agents)都出現過。對寫 benchmark 的人來說，這節的實際意思是：「別人跑得起來」是 benchmark 的一部分，不是發表後的雜事。

**理解檢查**：依這節，一個 benchmark 從發表到被廣泛採用，作者那邊需要做哪些事？Wettig 說他們先做 agent baseline、兩年後才做訓練資料，這個順序有什麼好處？**答案判準**：作者端的工作包括維護排行榜、修 bug、維護 harness、轉成 Docker 這類可攜格式、讓 agent 設定容易跑。順序的好處，講者給的是：agent baseline 本身就成了有意思的研究（SWE-agent 可以當 SWE-bench 的附錄讀），他們也沒有太早跳去推高分數。本文的延伸推論（不是講者的話）：先有合理的 baseline，大家才知道分數的意思與改進空間；太早針對 benchmark 訓練，會讓它過早變成訓練目標。答得出講者的理由即可，推論部分加分。

## 從 benchmark 到 harness：SWE-agent 與越來越薄的外殼

[錄影 37:46–44:30](https://www.youtube.com/watch?v=heiGKFgvJvk&t=2266s)

Yang 把課程前半的 agent 設計（ReAct、記憶、多 agent）接回來問：做出新評估之後，它怎麼反過來改進 agent 系統？harness 要怎麼跟著評估一起演化？一位來賓先總結順序：先做 benchmark，再做更好的 baseline、更靈活的 harness，最後才針對 benchmark 訓練。

Jimenez 回答，SWE-bench 最初的 baseline 是類 RAG 的檢索設定，目的是在不加上「找檔案」等額外難題的情況下，先測模型的原始智慧能不能解題。之後的 SWE-agent 是很重的 harness：為了讓模型在終端機環境裡表現正常，加了大量 prompt 和安全網，例如模型下了不合法的指令，就注入額外提示讓它換個做法。有人插話：那時的模型是聊天模型，得像跟聊天模型說話一樣跟它們說話。Jimenez 說他們等於要強迫一個被訓練來和人聊天的模型，透過命令列和電腦對話。後來模型被訓練得更會做這件事，harness 也就能越來越輕。

他的建議是：面對新的、更難的問題，也許還是得先扶模型一把，做個 harness 把它的原始能力引出來，看看有沒有訊號；等模型聰明到能自己摸清環境，

> minimal harness is frequently the best

他說隨著模型變強，他們看到 harness 越來越輕量。

Yang 補了兩個例子。一個是早期軌跡裡的好笑安全網：`rm -r` 成功時不會有任何輸出，模型看到沒有成功訊息，就判斷檔案沒刪掉，再跑一次 `rm -r`。另一個是哪些東西留了下來：他們做過檔案編輯器、檔案檢視器；後來的 mini-SWE-agent 全部只用 bash，也就是同學現在在用的那個；但 Codex、Claude Code 這類 coding agent harness 裡仍有自訂工具。哪些部分會透過資料被模型吞掉、哪些會留下，他認為沒有標準答案，一直在演化。

一位來賓最後提醒：試著站在模型的位置，每一次任務開始，它面前都是突然冒出一個問題要解。我們解題時常有大量預設的脈絡，模型不一定有。所以要看模型在評估裡做了什麼，看它是不是總在某個兔子洞裡浪費大量工具呼叫，而那從模型的角度可能完全可以理解。

**連回課程**：SWE-agent 的介面設計（ACI）在[第 18 堂導讀](/posts/ai/2026-09-10-stanford-cs329z-lecture-17-coding-agents)有完整的讀物整理；「harness 是什麼」見[第 5 堂框架](/posts/ai/2026-09-10-stanford-cs329z-lecture-05-frameworks)。Jimenez 的「先扶一把、再拿掉」可以當成一條實務順序：新任務先用較重的 harness 確認有訊號，再逐步拆掉看分數掉不掉。

**理解檢查**：你在一個新任務上用很重的 harness（大量 prompt、工具與防呆）拿到 30%，用只有 bash 的最小 harness 拿到 5%。依 Jimenez 的說法，這代表什麼？半年後換更強的模型，你預期會看到什麼？**答案判準**：代表模型的原始能力存在，但還不會自己摸清這個環境，重 harness 把能力引出來了；這時評估仍有訊號。換更強的模型後，預期最小 harness 的分數追上甚至超過重 harness，因為重 harness 的部分功能被模型吸收，甚至可能變成干擾。答案要提到「harness 的作用是引出能力，不是能力本身」。

## 研究習慣：別把評估當成理所當然

[錄影 44:30–48:00](https://www.youtube.com/watch?v=heiGKFgvJvk&t=2670s)

Yang 問兩人怎麼看研究習慣與合作。

Jimenez 接著 Yang 前面講的「下苦工」：很常見的情況是，尤其想訓練模型的人，把資料或評估當成理所當然。你應該花時間逐步看模型實際看到什麼，然後你會發現「喔，它少了一個依賴」，所以根本解不了題。他說只要有資料、結構合理，機器學習很常是會成功的，你只是得調整一些東西。

Wettig 附和這句 "Do not take the eval for granted."，接著講他覺得 SWE-bench 最有意思的地方：Jimenez 最初的筆記是從長 context 模型出發的，當時模型剛從 1K token 跳到 16K，有些到 100K（來賓插話說，他印象中 Claude 2 是第一個 100K 模型）。筆記裡的問題是「超長 context 模型讓什麼變得可行」。他說很多有意思的研究就是從這種很開放的問題開始，有時會把你帶到很不一樣的地方；現在沒有人把 SWE-bench 當成長 context 評估。

**理解檢查**：Jimenez 說的「逐步看模型看到什麼」，在評估 coding agent 時具體要看什麼？舉一個看了才會發現的問題。**答案判準**：要看實際送進模型的輸入與環境狀態（prompt、檔案內容、工具輸出、錯誤訊息），以及軌跡。例子如環境缺依賴導致測試必定失敗、工具輸出被截斷、題目描述漏掉測試要求的細節。只答「看分數」或「看 log 總結」不算。

## 接下來值得量什麼

[錄影 48:00–53:46](https://www.youtube.com/watch?v=heiGKFgvJvk&t=2880s)

Yang 說 SWE-bench 的 Verified 與多語言版本已經相當飽和，多模態版也快了。他整理到目前的走向：從 GitHub repo 與 issue 走到 Terminal-Bench，發現終端機能做很多事（操作 AWS、純程式的生物實驗），再到 [τ-bench](https://arxiv.org/abs/2406.12045) 把使用者放進迴圈。看起來終端機環境留了下來，變的是驗證方式、交給模型的題目與附帶檔案。這個範式要繼續，還是有別的？

Wettig 說這是好問題，他們不一定有很好的答案。他很喜歡一個有點異想天開的評估：Claude 玩寶可夢。它考的是很不一樣的能力，重點在探索一個全新的環境、用很不一樣的方式和數位世界互動，不是程式碼庫加終端機。他另一個觀察是：模型在可驗證任務上一直進步，但在人際互動的細微面向，進展看起來不穩定得多，也還沒有人做出好的評估；那裡的評估也許不會是「題目、答案、驗證」的形式。

Jimenez 說他同意，並把 SWE-bench 重新描述成「從網路上非結構化的資料取得人類訊號」：PR 是人把自己的專業編碼進資料的勞動成果，你得建環境、把模型產生的 diff 拿去和這份人類訊號比對，評估的監督訊號就從這裡來。他認為也許還有其他地方，網路上或別的管道，有類似結構的人類訊號，只是要花工夫把題目和人類訊號接起來。

**理解檢查**：用 Jimenez 的「人類訊號」框架，說明 SWE-bench 的分數到底在跟誰比。再舉一個你認為也有這種結構的資料來源。**答案判準**：分數是在比模型的修改能不能通過 PR 作者寫的測試，也就是跟人類專家留下的驗證比，而不是跟某個標準答案字串比。例子要同時有「題目」與「人類留下、可執行或可比對的判準」，例如資料庫遷移紀錄配上遷移後的檢查查詢、試算表公式修正配上修正後的報表數字；只有題目沒有判準的資料不算。

## 現場問答

[錄影 53:46–82:14](https://www.youtube.com/watch?v=heiGKFgvJvk&t=3226s)

開放提問後共五題。現場提問多半收音不清，以下依 Yang 的複述整理問題。

### 用 coding agent 造評估：訊號要從哪裡來

[錄影 53:46–60:13](https://www.youtube.com/watch?v=heiGKFgvJvk&t=3226s)

問題：現在大家越來越常用 coding agent 和模型建環境、出題，這個工作流程長什麼樣？

Jimenez 分兩部分回答。第一，工程變便宜了：只要問題想得夠清楚，模型大概能端到端做完實作，不太需要人介入，他認為這仍是最有力的用法。但真正高品質的專家人類訊號仍是黃金標準，他說人某種程度上仍是衡量一切的尺度。第二，合成資料，也就是讓模型自己產生題目或解答，也行得通，但要注意題目與驗證過程的產生方式，必須讓模型真的得解題，不能只靠自己的知識、缺少外部驗證：

> Basically signal has to come from somewhere

他說純粹模型對模型的做法通常比較弱，要從合成的評估裡拿到訊號，得加上大量計算、一些人類輸入，或額外的工作。

Yang 追問兩人現在實際怎麼建評估。Wettig 說每個人都得找到自己的工作流程，但有幾個通則：重點是做好介面，讓你能監督模型、搞清楚它們在做什麼。以前 Yang 得一個個翻 scikit-learn 的 PR，找參考解裡有測試的那一個；現在可以直接問模型有沒有這種東西，找到後再自己去核對。開始建環境、抓資料之後，要有好的儀表板顯示正在處理什麼；派很多 agent 進各個環境時，要讓它們都回報到同一個地方，你能進去看 log、抽查，也可以有一個外層 agent 讓你查詢、給你摘要。他也建議主動想可能出錯的情境，直接問模型：發生過哪些錯誤、各個 agent 怎麼修的？因為你不希望它們用損害資料品質的方式硬修。

**連回課程**：「訊號要從哪裡來」和[第 15 堂 LLM 裁判](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-llm-as-judge)的核心問題相同：用模型評模型時，裁判本身的可信度要靠人工標註校準。

### 其他角色能幫什麼；SWE-bench Verified 怎麼做出來

[錄影 60:13–66:25](https://www.youtube.com/watch?v=heiGKFgvJvk&t=3613s)

問題：除了研究員，TPM、PM 這類角色在出題時能負責什麼？

一位來賓說，傳統 PM 很重要的工作是研究產品在真實世界的表現、使用者體驗、該看哪些統計、做使用者訪談。模型也是產品，會收到海量回饋；要判斷哪些回饋可以行動，把一大堆回饋濃縮成少數最重要的事，這需要很多判斷，也要深入看實際情境。最好的做法是再把它做成某種可重複、確定性的進度量測，也就是評估；他說 SWE-bench 就替整個產業的模型開發定了方向。

Yang 以 SWE-bench Verified 為具體例子：那次主要是和 OpenAI 的 Preparedness 團隊合作，研究員負責一部分，但對方做得很好的一件事是組織整個人工標註：找標註者、標註、發展評分 rubric。他說現在文字很便宜，生一份 rubric 很容易，難的是你同不同意這份 rubric、它是不是你真正想落實的東西。他認為 Verified 除了是大家回報分數的那 500 題，某種意義上是一個對齊專案：我在乎這個測試嗎？它測的是我真正在乎的東西嗎？

### 怎麼知道評估指標有意義

[錄影 66:25–72:14](https://www.youtube.com/watch?v=heiGKFgvJvk&t=3985s)

問題：用 LLM 當評估者會有偏差、不確定；像寶可夢這種大世界，怎麼驗證驗證者、確認任務有意義而且值得在乎？

Jimenez 說答案是：可能非常難。最終你得說服別人你提出的指標有意義。SWE-bench 剛開始流行時，大家詮釋分數的方式有點隨意；SWE-bench 90% 只有放在 SWE-bench 的脈絡裡才有意義，不熟這份 benchmark 的人看到也不知道代表什麼。他認為最重要的是：人看了輸出之後，同不同意這個指標有效。實際做法就是大量看你的資料，看正面結果，也看負面結果。至於非確定性，可以試著用實驗降低，例如建多個替代環境，量哪一個變異比較低。

Wettig 接著說這也是他前面講工作流程的理由：LLM 是非確定性的，你得知道訊號從哪裡來，可能來自最後非常仔細的人工驗證，或只把 agent 用在不是那麼關鍵的部分。像他說的儀表板，用來建環境；環境能不能跑很容易驗證，可以寫好檢查、建立信心，而 SWE-bench 真正的訊號仍來自人寫的測試，或在上面再加一層 Verified 式的品質保證。重點是知道訊號來源、清楚自己的雜訊來源，事先有清楚的高層想法，

> basically not vibing it out

他說如果只是跟模型互動著「來設計一個評估任務吧」，最後得到的東西大概沒那麼有意圖。他也建議把評估想成考試：什麼是一份好考卷、一題好作業，沒有客觀標準，但你看得出來，也知道壞題目長什麼樣。

**連回課程**：Jimenez 的判準「人看了正負例之後同意」，就是第 15 堂校準 LLM 裁判時做的事：抽樣、人工標註、比對一致率。

### 2026 年的「長 context 問題」是什麼

[錄影 72:14–77:24](https://www.youtube.com/watch?v=heiGKFgvJvk&t=4334s)

一位同學說，Jimenez 2023 年規劃文件裡那句「超長 context 模型讓什麼變得可行」很有啟發；如果今天寫筆記，2026 年的版本是什麼？

Yang 先答。他說很多人覺得寫程式已經解決了、好像要闔上書了，他認為這比較像想像力與創造力的極限。他自己關心高度個人化與客製化。當初三人決定做 SWE-smith 的一個關鍵動機就是：不確定未來是「一個模型統治一切」，還是如果你是 SymPy 的維護者、只在乎把 SymPy 維護好，應該拿一個小模型在 SymPy 上大量微調。他說個人化不一定要用小型客製模型做到，那只是一種形式。他也提到現在很多公司在做個人 agent，連上你的信箱、銀行帳戶與各種服務，他覺得有點可怕，希望法規跟著演進，讓人仍坐在駕駛座上；個人化和失去控制、失去自主是一體兩面，所以他特別在意「增強人的能力」那一面。

一位來賓說模型現在非常強，很難想到它們做不到的事，但其實還有很多。他的思路是從「模型現在能做什麼、這自然會延伸到哪裡」出發，例如模型現在很會用電腦，但他沒看到很有說服力的相關評估（他也說自己沒有密切追文獻）；也許有些問題不只是使用電腦，電腦只是完成更大目標的工具。另一位來賓補充：如果你現在一天、頂多兩三天就能做出品質不錯的 SWE-bench，那它大概太簡單了，很快就會有人做出來；值得想的是，把模型用到極致，幾週內能做到什麼。

### 主觀、個人化的任務要怎麼驗證

[錄影 77:24–82:14](https://www.youtube.com/watch?v=heiGKFgvJvk&t=4644s)

問題：任務變得更開放、更主觀、更貼近特定族群或個人時，驗證要怎麼演變，相對於確定性的範式？

一位來賓說他不確定有特別的見解。提問者想像的理想評估是一個人和模型一次次互動，這比 SWE-bench 的範式野心大得多，因為它是互動的、跨多步的。他也提到 SWE-smith 等開源訓練方法，多半是先找到通往解答的路徑再拿來訓練，或用 GRPO 這類強化學習。

另一位來賓說提問把幾件事放在一起了：個人化接近機器學習文獻裡的持續學習（continual learning），主觀性則是另一個問題，兩者都是學術界有很多人在做的開放問題，也還有很多空間發現新能力、做新評估。就單一專案而言，聚焦在一種特定能力可能比較有幫助；同時，任何結構良好、帶著某種訊號的資料，大概都是最快能用的東西。

**理解檢查**（第四、五題）：你想做一個評估「agent 替使用者規劃旅行」的 benchmark。依兩位來賓在最後兩題的說法，怎麼判斷它是不是太容易？如果任務是主觀、因人而異的，你第一個專案該怎麼縮小範圍、訊號從哪裡來？**答案判準**：太容易的判準是用現有模型幾天內就能把它做出來、解出來；值得做的是把模型用到極致、幾週才做得到的事。主觀與個人化要拆開看（個人化接近持續學習，主觀是另一個問題），第一個專案聚焦一種能力（例如只量「預算限制下行程是否可行」這種能檢查的部分），並找結構良好、帶人類訊號的資料（例如使用者真的採用或修改過的行程）。只說「找人來評分」不算。

**理解檢查**（問答綜合）：問答中兩位來賓都把「訊號從哪裡來」當成判斷評估好壞的核心。請說明在用 coding agent 造評估時，哪些部分可以放心交給 agent，哪些部分的訊號必須來自人？**答案判準**：可以交給 agent 的是容易驗證的工程部分，例如建環境、裝依賴，因為「環境能不能跑」可以寫自動檢查；訊號來源（SWE-bench 是 PR 作者寫的測試）、驗證本身是否測到你在乎的東西（Verified 的人工標註），以及指標是否有效（人看正負例是否同意），要來自人。答案要說明理由是「可自動檢查 vs 不可自動檢查」，只列清單不算。

## 它在課程裡的位置

這堂是期中之後的客座，Yang 說課程此時正在談評估與資料。[第 13 堂](/posts/ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks)把評估寫成四元組，SWE-bench 是四元組的經典實例：request 是 issue，environment 是固定在 base commit 的程式碼庫，stopping criteria 是交出 patch，scorer 是 `FAIL_TO_PASS` 加 `PASS_TO_PASS`。[第 14 堂 Andrew Ng 爐邊對談](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-andrew-ng-fireside)講可驗證任務進步快，這堂從出題者的角度補上「可驗證」是怎麼做出來的；[第 15 堂 LLM 裁判](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-llm-as-judge)處理沒有測試可跑的情況，問答裡「人看了是否同意」是同一個判準。SWE-smith 與資料規模見[第 12 堂](/posts/ai/2026-09-10-stanford-cs329z-lecture-12-data-selection)，SWE-agent 與 coding agent 的介面設計見[第 18 堂](/posts/ai/2026-09-10-stanford-cs329z-lecture-17-coding-agents)。全課程的閱讀路線見 [CS329Z 總導讀](/posts/ai/2026-08-21-stanford-cs329z-engineering-ai-agents)。

## 自我檢查（綜合）

**題目**：你要替團隊維護的一個開源 Python 函式庫，做一份 SWE-bench 式的內部評估，用來比較幾個 coding agent。請說明：(1) 題目從哪裡來、怎麼篩；(2) 一題怎麼判分；(3) 哪些步驟交給 coding agent、哪些要人做；(4) 第一次跑全部模型都是 0% 時，你怎麼辦。

**判準**：(1) 從已合併、連結 issue 且改到測試檔的 PR 取題，固定 base commit，實際執行確認至少一個測試從失敗變成通過，剔除裝不起來的題。(2) 套上 patch 後，`FAIL_TO_PASS` 與 `PASS_TO_PASS` 全過才算解出。(3) 建環境、裝依賴、解析測試可以交給 agent，並用儀表板與抽查監督，因為環境能不能跑可以自動檢查；確認測試真的對應 issue、issue 描述是否足夠（Verified 式篩選）要人做，因為那是訊號來源。(4) 先懷疑管線有 bug，用 oracle 式分析（給正確檔案）看分數會不會上升，區分題目太難與評估壞掉。

## 課程影片來源

- 錄影：[How SWE-bench Was Built | Stanford CS329Z Guest Lecture with Carlos Jimenez, Alex Wettig & John Yang](https://www.youtube.com/watch?v=heiGKFgvJvk)（Stanford Online 頻道，2026-11-30 上架，說明欄註明錄於 2026-11-16，全片 82 分 20 秒）
- 課程播放清單：[Stanford CS329Z Engineering AI Agents | Autumn 2026](https://www.youtube.com/playlist?list=PLPRcF5HR02_U)；官方課表：[cs329z.stanford.edu](https://cs329z.stanford.edu/)（11/16 一列，本堂沒有投影片，指定讀物為 SWE-bench 論文）
- 查核日期：2026-12-01。
- 內容核對：已依字幕核對（2026-12-01）：影片沒有上傳的字幕軌，以 YouTube 自動產生的英文字幕（en-orig，00:05–82:14 全段）核對各節時間連結、轉述與引文；專名依上下文更正，引文去掉口吃重複；字幕沒有標說話者，依自我介紹與彼此稱呼判定，無法判定的寫「一位來賓」；現場提問多半收不到，以主持人的複述為準；原音未逐句回聽，畫面上的投影片與截圖未核對。

## 參考資料

- 錄影：[How SWE-bench Was Built | Stanford CS329Z Guest Lecture](https://www.youtube.com/watch?v=heiGKFgvJvk)
- 課程：[CS329Z 官網課表](https://cs329z.stanford.edu/)
- 讀物：Jimenez, Yang, Wettig, Yao, Pei, Press, Narasimhan, [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770)（ICLR 2024）
- OpenAI：[Introducing SWE-bench Verified](https://openai.com/index/introducing-swe-bench-verified/)（2024-08-13）
- 相關 benchmark：Chen et al., [Evaluating Large Language Models Trained on Code（HumanEval）](https://arxiv.org/abs/2107.03374)；Yao et al., [τ-bench](https://arxiv.org/abs/2406.12045)
- 站內：[第 5 堂：Agent Frameworks](/posts/ai/2026-09-10-stanford-cs329z-lecture-05-frameworks)、[第 10 堂：Terminal-Bench 客座](/posts/ai/2026-09-10-stanford-cs329z-lecture-10-terminal-bench)、[第 11 堂：Data for Agentic Systems](/posts/ai/2026-09-10-stanford-cs329z-lecture-11-data-for-agents)、[第 12 堂：Data Selection & Quality](/posts/ai/2026-09-10-stanford-cs329z-lecture-12-data-selection)、[第 13 堂：Evaluation Fundamentals & Benchmark Design](/posts/ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks)、[第 14 堂：Andrew Ng 爐邊對談](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-andrew-ng-fireside)、[第 15 堂：LLM-as-Judge](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-llm-as-judge)、[第 17 堂：Agent Safety & Guardrails](/posts/ai/2026-09-10-stanford-cs329z-lecture-15-agent-safety)、[第 18 堂：Coding & Software Agents](/posts/ai/2026-09-10-stanford-cs329z-lecture-17-coding-agents)、[CS329Z 總導讀](/posts/ai/2026-08-21-stanford-cs329z-engineering-ai-agents)
