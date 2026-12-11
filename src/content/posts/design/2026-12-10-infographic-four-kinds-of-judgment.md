---
title: "把設計判斷拆成四種：腳本、知識、範例、人——哪些交給 lint、哪些查準則、哪些看範例、哪些只能人來挑"
date: 2026-12-10
category: design
type: guide
tags: [infographic, visualization, agent-skills, llm-as-judge, evaluation]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 110
tldr: "把 skill 裡的每條設計規則分成四類：有對錯、量得出來的寫成腳本；有準則但看情境的，找出相關準則給模型，再用是非題驗收；說不清楚但看得出來的，給相似範例；美感高低、隱喻好不好、會不會誤導讀者，交給人挑。不要讓 VLM 替整張圖打 1–5 分，它跟人的一致度只有 0.43 左右。"
description: "給要讓 agent 出圖或審圖的人：把設計規範分成腳本、知識、範例、人四類，各配驗收方式。證據包括 Draco 的硬約束與軟約束、先找出設計準則再生成的配對實驗、UICrit 少樣本評論、VisJudge-Bench 的 VLM 評審一致度、DesignRepair 的硬規則與軟規則修復差距，以及 CHARTOM 的誤導圖測試；最後用本站 infographic-design skill 的檢查表逐條分類。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-four-kinds-of-judgment-en)

你替 agent 寫了一份出圖的 skill，裡面有三十條設計規則。agent 每條都說「已檢查」，交出來的圖還是一看就不對。問題常常不在規則寫得不夠多，而在每條規則都用同一種方式交代：寫成一句話，期待模型讀了就會照做、做完會自己檢查。

設計規則其實有好幾種。「字不能超出畫布」有標準答案，量一下就知道。「這份資料該用長條還是折線」有準則可查，但要看讀者要做什麼判斷。「學 [RE:LAB](/posts/design/2026-12-10-infographic-relab) 那種圖解手法」說不清楚，給一張範例就懂。「這張比那張好看」，連設計師之間都常常意見不一。四種判斷，適合的交辦方式和驗收方式都不一樣。

這篇給已經在寫 agent skill 的人。還不熟 skill 是什麼，先讀站內的 [Agent Skills 介紹](/posts/ai/2026-04-10-agent-skills-engineering-workflows)和 [CS146S 第 3 週導讀](/posts/ai/2026-08-16-cs146s-agent-skills)。

## 四種判斷，一張表

| 類型 | 怎麼認 | 例子 | 交給什麼 | 怎麼驗收 |
|---|---|---|---|---|
| 腳本 | 有對錯，量得出來 | 字疊字、字超出畫布、節點太多、用了禁用詞 | lint、量 SVG／DOM 的程式 | 腳本紅綠燈；拿一個故意做錯的例子測腳本會不會紅 |
| 知識 | 有準則，但要看情境 | 選長條還是折線、折線要不要從 0 起、標題寫結論 | 只找出跟這張圖有關的幾條準則給模型 | 把準則改寫成有標準答案的是非題，交給 VLM（看得懂圖的語言模型）或人 |
| 範例 | 說不清楚，看得出來 | 某家工作室的圖解手法、插畫質感 | 給 3–4 張相似的參考圖 | 先寫下要搬的手法，逐項對成品；冷讀（只給圖，請另一個模型說出重點） |
| 人 | 好壞因人而異，或會騙過模型 | 美感高低、隱喻選得好不好、會不會誤導讀者 | 讓人從幾張小稿裡挑 | 盲選 |

分類的問法只有一個：**這條規則被違反時，誰能可靠地說出「錯了」？** 程式能說，就是腳本。查得到準則、而且能寫成是非題，就是知識。只能指著一張圖說「要像這樣」，就是範例。連懂行的人都會吵起來，就是人。

## 腳本：有對錯、量得出來的

把視覺化設計知識寫成程式，常被引用的例子是 [Draco](https://idl.cs.washington.edu/files/2019-Draco-InfoVis.pdf)（2018）。它怎麼沿用 1986 年 APT 的通道排名，見〈[把選圖準則寫成程式](/posts/design/2026-12-10-infographic-mackinlay-apt)〉。它把規則分成兩種。硬約束定義什麼設計不合法，例如用大小表示數值，只能用在點或文字上。軟約束是偏好，違反了扣分，扣多少可以手調，也可以從知覺實驗的結果學出來。[Draco 2](https://arxiv.org/abs/2308.14247) 沿用同一個分法。硬約束就是這裡說的腳本：沒有商量餘地，程式判得出來。

腳本為什麼要從 VLM 手上搶過來，[VisEval](https://arxiv.org/abs/2407.00981)（它量到的錯誤類型見〈[AI 畫的資訊圖錯在哪](/posts/design/2026-12-10-infographic-ai-infographic-errors)〉）的作者遇過一個很具體的例子。他們本來想讓 GPT-4V 判斷圖上的字有沒有超出畫布，試了幾種提示詞，準確度都不夠。原因是模型看到半個字，會自己補回整個字，以為字都顯示完整。最後他們改用模擬瀏覽器，直接量 SVG 元素的邊界框，這一項的準確度變成全對。

本站的 [`check:diagram-text`](https://github.com/vincentxuu/quidproquo/blob/main/scripts/check-diagram-text.mjs) 走的是同一條路：用字級估算每段字的外框，抓字疊字、字壓框線、字跑出 viewBox，不需要開瀏覽器。[`check:diagram-geometry`](https://github.com/vincentxuu/quidproquo/blob/main/scripts/check-diagram-geometry.mjs) 檢查連線：箭頭被框蓋住、線穿過框，一張圖超過 9 個節點就擋。這兩支都只擋「圖壞了」，不判斷「圖好不好懂」。新聞圖表工具 Datawrapper 更直接，把[長條圖縱軸從 0 開始做成改不了的設定](/posts/design/2026-12-10-infographic-datawrapper-flourish)，規則變成工具本身。

寫腳本時有一個取捨要先想清楚。本站檢查台灣用語的 [`check:tw`](https://github.com/vincentxuu/quidproquo/blob/main/scripts/check-tw-terms.mjs) 把詞分兩級。在台灣沒有正當用法的中國用語直接擋；同一個詞在物理課本裡沒問題、在一般文章裡才要換的，只提示、不擋。腳本開頭寫著理由：寧可漏抓也不要有噪音，因為紅燈要能被信任。腳本一旦常常誤擋，大家就會學會忽略它。要看語境才能判的規則，不要硬塞進腳本。

**今晚能做的事**：從規則清單挑出所有「有數字門檻」或「有固定禁用清單」的條目，每條寫一支檢查。再故意做一張違規的圖，確認腳本會紅。

## 知識：有準則，但要看情境的

「讀者要比大小就用長條」「折線不必從 0 起」這類規則有出處，但每條都有適用條件。全部塞進提示詞，模型要在幾十條裡自己找相關的；只給跟這張圖有關的幾條，效果比較好。

[一篇 2025 年的研究](https://arxiv.org/abs/2512.20306)把七百多條視覺化準則整理成結構化資料，每條寫清楚建議、適用情境、例外與出處。生成圖之前，先找出相關的幾條給模型。同一個模型、同一個需求，有附準則和沒附準則的圖兩兩配對比較，有附準則的那張在 70.8% 的配對裡得分較高。進步最多的是設計風格，資料忠實度反而略降。作者也說，找出來的準則通常只定下圖型和分析方向，橫向還是直向、堆疊還是並排這些細節，模型還是要自己決定。要注意的是，這篇的分數是另一個評審模型打的，不是真人。

本站的 [infographic-design skill](https://github.com/vincentxuu/quidproquo/blob/main/.agents/skills/infographic-design/SKILL.md) 用的是比較粗的版本：主檔只放五條核心判斷和流程。[各家編輯部的規則](https://github.com/vincentxuu/quidproquo/blob/main/.agents/skills/infographic-design/references/newsroom-rules.md)和選圖型的對照表放在附檔，流程走到「選形式」那一步才叫 agent 去讀。哪些編輯部規則有實驗撐腰、哪些只是共識，[〈編輯部的規則，哪些有證據：直接標註、灰底強調、長條從 0 可以放心照做，圖例和框要看情境〉](/posts/design/2026-12-10-infographic-newsroom-rules-evidence)逐條分過；放進知識庫前，先標好這條是哪一種。

知識類規則還要再分一次：一定要遵守的（硬）和只是建議的（軟）。這裡的「硬」只表示沒有商量餘地，不代表程式量得出來。[DesignRepair](https://arxiv.org/abs/2411.01606)（ICSE 2025）把 Google 的 Material Design 3 規範拆成硬約束（必須做、不准做）和軟約束（建議），再讓模型照著修網頁前端。硬約束的問題約九成被找出並修好，軟約束只有七成左右，而且軟約束的測試樣本少很多。26 位評分者盲評修改前後的頁面，約五分之一的評分偏好修改前的版本；訪談時評分者說，有些軟約束的修改太主觀。軟約束交給模型自動套用，修了可能更糟；比較穩的做法是讓模型提出建議，由人決定要不要改。

**今晚能做的事**：把規則清單裡要看情境的條目，各寫一行「什麼時候適用、什麼時候不適用」；再把每條標成硬或軟，軟的那些從「必須修」改成「提出建議」。

## 範例：說不清楚、但看得出來的

「要有 RE:LAB 那種圖解感」寫成文字，模型只能猜。給它看三張相似的作品，它比較知道你要什麼。

證據最直接的是 [UICrit](https://arxiv.org/abs/2407.08850)（UIST 2024）。研究者請幾位資深設計師替近千個 App 畫面寫評論，再拿這些評論當範例，請模型評新的畫面。挑幾則跟新畫面在任務和外觀上都相似的評論當範例，並在截圖邊緣加座標刻度，設計專家盲評時，模型評論的品質比不給範例高 55%。挑範例的方式有差：只看外觀相似或只看任務相似，效果都比兩者兼顧差。不過，就算給了範例，模型評論的品質仍明顯低於設計師本人。

這個研究測的是「評圖」，不是「畫圖」。給生圖的模型看參考作品，成品會不會變好，目前還沒有資訊圖或概念圖的對照實驗。本站的做法是讓範例也能拿來驗收成品。infographic-design skill 後來加了一條規則：畫圖前要先打開參考作品的圖，寫下三個要搬的視覺手法（物件、質感、標註方式），版面骨架不算。起因是 agent 只看速查表上的作品名稱就動手，畫出來還是灰框灰字（經過見〈[關卡全過，成品卻輸了](/posts/design/2026-12-10-infographic-site-case-gates-passed)〉）。寫下手法之後，驗收就有了對象：成品裡逐項找得到那 3 個手法嗎？

**今晚能做的事**：替你最在意的一種圖，挑 3 張相似的好作品放進 skill 的附檔，每張旁邊寫一行「要學的是什麼」；驗收時逐項對。

## 人：美感高低、會不會誤導讀者

最後一類，是連評審模型都靠不住的判斷。

[VisJudge-Bench](https://arxiv.org/abs/2510.22373)（ICLR 2026）收了三千多張真實的圖表、多圖組合與儀表板，由人評過品質與美感，再請十幾個模型照同樣的量表打分。表現最好的 GPT-5，分數跟人的相關係數只有 0.428（相關係數 1 代表完全一致，0 代表毫無關係）。多數模型還有灌分的毛病，平均分數都比人高，有幾個模型的分數擠在 4 分附近，好圖壞圖分不開。

人自己也不一致。上面 UICrit 那 6 位設計專家，替同一批評論打分，彼此的一致度只有「尚可」的程度。這不代表人不可靠，而是美感本來就有分歧；把分歧壓成一個分數，等於假裝這件事有標準答案。

誤導讀者這件事，模型也會中招。[CHARTOM](https://arxiv.org/abs/2408.14419) 拿同一份資料畫正常版和動過手腳的版本（例如把 y 軸倒過來、截斷座標軸），測試的每個模型在動過手腳的圖上錯得都明顯比較多。作者的結論是「跟人一樣，模型會被操弄騙過」；而且模型一旦被騙，被騙的程度比人嚴重得多。誤導圖的各種手法，[〈誰在管誤導圖表：年報、廣告裁罰與政治廣告〉](/posts/design/2026-12-10-infographic-misleading-chart-regulation)整理過實例。

交給人，也不是叫人從零開始看。比較省力的做法是讓 agent 出 2–4 張手法差很多的小稿，排在一起，讓人挑一張再精修（做法見〈[先發散，再收斂](/posts/design/2026-12-10-infographic-diverge-then-converge)〉）。人只做「哪一張比較好」這種比較，不必寫評語，也不必打分。

**今晚能做的事**：找出規則清單裡所有寫著「好看」「專業」「有質感」的條目，把它們從自我檢查裡移出來，改成交件時附 2–4 張小稿讓人挑。

## VLM 評審：問是非題，不問幾分

前面三類的驗收都提到 VLM。同一個模型能不能當評審，差別在你怎麼問它。

問題能拆成有標準答案的小題時，模型跟人相當一致。[Text2Vis](https://arxiv.org/abs/2507.19969) 讓模型判斷每張圖「通過或不通過」，跟人工判定的一致度 κ 為 0.78（κ 是扣掉碰巧猜中之後的一致程度，0.6 以上通常就算相當一致）。VisEval 的可讀性評分也是先用程式量版面，再把量到的問題交給模型打分，跟專家評分的一致程度，比專家彼此之間還高。反過來，問「這張圖好看嗎？給 1–5 分」，就回到上一節那種情況。

所以 VLM 的問題要這樣寫：

| 不要問 | 改成問 |
|---|---|
| 這張圖設計得好嗎？1–5 分 | 標題是一句完整的結論，還是只有主題名詞？ |
| 配色恰當嗎？ | 除了強調的那一筆，其他資料都是灰色嗎？ |
| 讀者看得懂嗎？ | 只看圖，說出 1–3 個重點；跟作者列的重點一樣嗎？ |
| 有沒有誤導？ | （交給人，或交給量座標軸的腳本） |

第三列「讀者看得懂嗎」的寫法，就是本站 skill 的「冷讀」。做法是另開一個 subagent，只給截圖、不給正文，請它說出重點和最主要的視覺物件，再跟作者預先寫下的重點比對。有標準答案可以對，這題就落在模型做得到的範圍。

## 例子：把一份檢查表逐條分類

本站 infographic-design skill 的[交件檢查表](https://github.com/vincentxuu/quidproquo/blob/main/.agents/skills/infographic-design/references/checklist.md)有 21 條，全部寫成「每項答是才過」，由 agent 自己勾。挑其中幾條，照上面的四類重分一次：

| 檢查表原文 | 類型 | 改成什麼驗收 |
|---|---|---|
| 字級 ≤4 級，最小 28px（影片） | 腳本 | 從 DOM 或 SVG 讀出所有字級，數級數、找最小值 |
| 只有一個元素是強調色 | 腳本 | 數有幾個元素用了強調色的 class |
| 只有 2 個點的資料沒有畫成折線；長條從 0 起 | 腳本 | 有座標軸設定時直接檢查；沒有就降為是非題 |
| 標題是問句或結論句，不是主題名詞 | 知識 | 是非題交給 VLM |
| 形式是照「這張圖想說什麼」選的（skill 裡 form-chooser.md 那張對照表） | 知識 | 先寫下讀者要做的判斷，再問 VLM：這個圖型適合這個判斷嗎？ |
| 有視覺隱喻時，資料真的畫在隱喻上（例如數量越多，隱喻裡的物件越大或越多）；去掉字仍猜得到主題 | 範例 | 對照參考圖寫下的手法；去字後冷讀 |
| 給沒看過內容的人看，他說出的重點跟你的一樣 | 範例＋人 | 一般圖用冷讀；重點圖再給人看 |
| 框的數量能再少一個嗎？ | 人 | 出一張少一個框的版本，讓人挑 |
| 沒有陰影、3D、光暈、浮水印、無關裝飾 | 拆開 | 陰影、3D、光暈交給腳本找；「無關裝飾」交給人 |

分完之後有兩件事會變清楚。第一，表裡前三條原本靠 agent 自己勾，其實可以直接寫成腳本，不必再相信它說的「已檢查」。第二，最後一列說明一條規則可能混了兩類，要拆開交辦。

## 自我檢查

**題一：** 你的 skill 規定「圖上所有文字都不能超出畫布」，目前的驗收方式是交件前請模型看截圖確認。這樣夠嗎？

<details>
<summary>參考答案</summary>

不夠。這條有標準答案，屬於腳本類。VisEval 的作者試過讓 GPT-4V 判斷字有沒有超出畫布，準確度不夠，因為模型會從半個字補回整個字。改成量 SVG 或 DOM 元素的邊界框，用程式判斷。

</details>

**題二：** 品牌部門要求「配色要有我們的品牌感」。這條該放進哪一類？

<details>
<summary>參考答案</summary>

拆開來看。品牌色票的色碼是固定清單，「只用這幾個顏色」可以寫成腳本。「有品牌感」說不清楚，放幾張品牌過去的好作品當範例；最後成品像不像，交給品牌部門的人從幾張小稿裡挑。

</details>

**題三：** 同事的流程是讓模型替每張圖打 1–5 分，低於 4 分就退回重畫。你會怎麼改？

<details>
<summary>參考答案</summary>

整體打分是模型最不可靠的用法：VisJudge-Bench 裡最好的模型跟人的相關只有 0.43 左右，而且多數模型會灌分，有些模型的分數擠在 4 分附近，門檻設在 4 分擋不住多少圖。改成幾道有標準答案的是非題（標題是不是結論句、強調色是不是只有一個、冷讀說出的重點對不對得上），能量的交給腳本，美感留給人挑。

</details>

## 參考資料

- Moritz, D., et al. (2019). [Formalizing Visualization Design Knowledge as Constraints: Actionable and Extensible Models in Draco](https://idl.cs.washington.edu/files/2019-Draco-InfoVis.pdf). *IEEE TVCG (InfoVis 2018)*.
- Yang, J., et al. (2023). [Draco 2: An Extensible Platform to Model Visualization Design](https://arxiv.org/abs/2308.14247). *IEEE VIS 2023 short paper*.
- Chen, N., et al. (2024). [VisEval: A Benchmark for Data Visualization in the Era of Large Language Models](https://arxiv.org/abs/2407.00981). *IEEE TVCG (VIS 2024)*.
- Gyarmati, P. F., Moritz, D., Möller, T., & Koesten, L. (2025). [Structured Visualization Design Knowledge for Grounding Generative Reasoning and Situated Feedback](https://arxiv.org/abs/2512.20306). arXiv:2512.20306（v3，2026-06）.
- Yuan, M., et al. (2025). [DesignRepair: Dual-Stream Design Guideline-Aware Frontend Repair with Large Language Models](https://arxiv.org/abs/2411.01606). *ICSE 2025*.
- Duan, P., et al. (2024). [UICrit: Enhancing Automated Design Evaluation with a UI Critique Dataset](https://arxiv.org/abs/2407.08850). *UIST 2024*.
- Xie, Y., et al. (2026). [VisJudge-Bench: Aesthetics and Quality Assessment of Visualizations](https://arxiv.org/abs/2510.22373). *ICLR 2026*.
- Bharti, S., et al. (2025). [CHARTOM: A Visual Theory-of-Mind Benchmark for LLMs on Misleading Charts](https://arxiv.org/abs/2408.14419). arXiv:2408.14419.
- Rahman, M., et al. (2025). [Text2Vis: A Challenging and Diverse Benchmark for Generating Multimodal Visualizations from Text](https://arxiv.org/abs/2507.19969). *EMNLP 2025*.
- 本站 skill 與檢查腳本：[infographic-design SKILL.md](https://github.com/vincentxuu/quidproquo/blob/main/.agents/skills/infographic-design/SKILL.md)、[checklist.md](https://github.com/vincentxuu/quidproquo/blob/main/.agents/skills/infographic-design/references/checklist.md)、[newsroom-rules.md](https://github.com/vincentxuu/quidproquo/blob/main/.agents/skills/infographic-design/references/newsroom-rules.md)、[check-diagram-text.mjs](https://github.com/vincentxuu/quidproquo/blob/main/scripts/check-diagram-text.mjs)、[check-diagram-geometry.mjs](https://github.com/vincentxuu/quidproquo/blob/main/scripts/check-diagram-geometry.mjs)、[check-tw-terms.mjs](https://github.com/vincentxuu/quidproquo/blob/main/scripts/check-tw-terms.mjs)
