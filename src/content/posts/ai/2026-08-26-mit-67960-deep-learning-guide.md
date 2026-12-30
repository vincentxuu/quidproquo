---
title: "一門課兩個官方版本——想修完走 2024 OCW，要最新內容讀 2025 投影片｜MIT 6.7960 課程總覽"
date: 2026-08-26
category: ai
type: guide
tags: [mit, ai-course, deep-learning, course-guide]
lang: zh-TW
series:
  name: "MIT 6.7960 導讀"
  order: 1
tldr: "[MIT 6.7960 Deep Learning](https://deeplearning6-7960.github.io/) 有兩個公開程度截然不同的官方版本：Fall 2025 課站 21 講投影片全公開但 psets 在 Gradescope、解答與錄影鎖在 Canvas（A2）；[MIT OCW 的 Fall 2024 版](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/)連影片、五份作業題目與起始檔都開放（接近 A3）。兩版綱要重疊約六成，講師從 Isola／Bernstein 換成 Kaiming He／Omar Khattab，不能拿舊影片硬配新講義。本文給出按目的分流的兩條自學路線。"
description: "導讀 MIT 6.7960 Deep Learning 的兩個官方版本：Fall 2025 課站的 21 講投影片與免費教科書路線，MIT OCW Fall 2024 的錄影、五份作業與解答，以及按目的分流的兩條校外自學路線。"
draft: false
---

> :globe: [English version](/posts/ai/2026-08-26-mit-67960-deep-learning-guide-en)

**影片狀態：僅附官方入口或錄影清單。** [影片來源與說明](#課程影片來源)

[MIT 6.7960: Deep Learning](https://deeplearning6-7960.github.io/) 是 MIT EECS 的研究所級深度學習課，Fall 2025 由 [Sara Beery](https://beerys.github.io/)、[Kaiming He](https://people.csail.mit.edu/kaiming/) 與 [Omar Khattab](https://omarkhattab.com/) 三人合授。整學期的 21 講投影片每一份都以 Dropbox PDF 直接公開，每週 readings 排在 schedule 上，期末 project 的 [guidelines PDF](https://www.dropbox.com/scl/fi/mwqtppp1dlub9l0i75qyh/6_7960_Fall_2025_Project_Guidelines.pdf?rlkey=j07t54chig54yqzmnv9l47dlg&st=xeh3qw8j&dl=0) 也看得到。

但這不是一門全公開課。psets 從 [Gradescope](https://www.gradescope.com/courses/1110115) 發布、解答放在 [Canvas](https://canvas.mit.edu/courses/33933)，上課錄影同樣只在 Canvas——三樣都要 MIT 身分。按照本站[全球 AI／CS 課程地圖](/posts/learning/2026-08-21-global-ai-cs-course-map)的四級標準，它是 **A2：教材部分開放**。不過故事沒有停在這裡：同一門課的 [Fall 2024 版上了 MIT OCW](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/)，影片與作業全部公開。所以「6.7960 能不能自學」的答案不是一句話，而是先選版本。

本文要回答四件事：這門課教什麼、三位講師怎麼分工、21 講的主題怎麼接起來，以及兩個版本各自能讓你走到哪裡。查證範圍是 Fall 2025 官方課站與 MIT OCW Fall 2024 的完整 schedule、grading 與 policies。我沒有逐份打開每個投影片 PDF 檢查內頁；以下對各講內容的描述來自官網自己的摘要文字。

## 先判斷它是不是你要的課

官方描述是「深度學習的基礎，理論與應用並重」：神經網路架構（MLP、CNN、RNN、graph nets、transformers）、反向傳播與自動微分、高維度的學習理論與泛化，再接到電腦視覺、自然語言處理和機器人。先修列得很硬：18.05（機率統計），外加 6.3720、6.3900 或 6.C01 擇一——進教室前你應該已經修過一門機器學習或演算法課。它是 3-0-9 學分的正式課；因為選課人太多，這學期連跨校註冊都不收。

跟[MIT 6.S191](/posts/ai/2026-08-21-mit-6s191-introduction-to-deep-learning)相比，定位完全不同。6.S191 是九週 bootcamp，廣度優先；6.7960 是整學期的主幹課，帶證明與理論。泛化理論、逼近論、資訊理論這些在 bootcamp 被跳過的東西，這裡各佔整整一講。如果你想要的是「理解為什麼」而不只是「會呼叫 API」，這門課的骨架值得走一遍。

評分結構也透露它的重心：5 個 psets 各佔 10%，合計一半；剩下的一半由 midterm 和期末 research project 對分。筆試兩小時、閉卷，只能帶一頁手寫筆記——這門課預期你把推導內化，不是查表。

## 三位講師，正好一人七講

21 講在三位講師之間均分，每人恰好七講。分工不是輪流代課，而是各自負責一條主線：

| 講師 | 主線 | 負責講次 |
|---|---|---|
| [Sara Beery](https://beerys.github.io/) | 工程基礎與部署 | 1–2、4、6、17–18、20 |
| [Kaiming He](https://people.csail.mit.edu/kaiming/) | 表示學習與生成模型 | 5、8、10、13–14、16、21 |
| [Omar Khattab](https://omarkhattab.com/) | 理論與基礎模型 | 3、7、9、11–12、15、19 |

Beery 拍板「怎麼把模型訓練起來、部署到真世界」：開場兩講的訓練基礎、CNN、Transformer、OOD 泛化、transfer learning，最後一堂 evaluation。He 負責「模型內部發生什麼」：序列建模、三種 representation learning、生成模型的四講，以及壓軸的 Applying Deep Learning to Your Problems。Khattab 承接理論與 LLM 一側：逼近理論、泛化理論，還有他本行的 neural information retrieval。foundation models 從 pre-training 到 post-training 三講，加上 inference-time algorithms，也都在他手上。

這個陣容本身就有故事。Kaiming He 是 ResNet 作者；Omar Khattab 是 [ColBERT](https://arxiv.org/abs/2004.12832) 與 DSPy 的作者。Fall 2024 這門課由 Phillip Isola、Jeremy Bernstein 與 Sara Beery 合授（OCW 影片說明：Beery 主講 Lec 01、02、04、10、12、17、18，Isola 主講 Lec 05、06、08、09、11、14、15、16，Bernstein 主講 Lec 03、07、13），換血之後課綱明顯往 LLM 與檢索靠——foundation models 三講和 inference-time algorithms 都是新的。

## 21 講的主題地圖

把 schedule 攤開，21 講可以切成六段：

| 段落 | 講次 | 內容 |
|---|---:|---|
| 地基 | 1–3 | DNN 積木、SGD／backprop／autodiff、universal approximation 到 Barron's theorem |
| 架構 | 4–6 | CNN（grid）、RNN／LSTM（memory）、Transformer（tokens、attention、positional codes） |
| 泛化與表示學習 | 7–10 | 泛化理論、重建式表示學習、相似度式（contrastive、InfoNCE）、資訊理論視角 |
| 基礎模型 | 11–12、15 | pre-training、scaling laws、post-training |
| 生成模型 | 13–14、16 | 生成基礎、VAE 與 GAN、diffusion 與 flows |
| 實務與部署 | 17–21 | OOD 泛化、transfer learning、inference-time algorithms、evaluation、實戰建議 |

三件事值得注意。第一，架構只佔三講：MLP、CNN、RNN、Transformer 各自被當成「同一組想法的變體」教，而不是逐一介紹熱門模型。第二，「泛化」出現兩次——第 7 講講理論，第 17 講講 distribution shift 與 robustness，理論面和工程面分開處理。第三，LLM 不是一門獨立講座，而是拆散成 pre-training、scaling laws、post-training、inference-time algorithms 四塊，嵌在整條深度學習主線裡。

中間穿插三場 guest lecture：Rose E Wang（OpenAI）、Zongyi Li（MIT/NYU）、Jiajun Wu（Stanford），沒有公開投影片。另有一次 PyTorch tutorial，[Colab notebook](https://colab.research.google.com/drive/1nZg9_wYpVYWS9xZAiSft5_gyluuQpBWY?usp=sharing) 是公開的，校外也能直接跑。

## 兩本免費教科書，就是你的錄影替身

錄影拿不到，readings 就成了校外自學的主力。好消息是這門課的 readings 大量對應免費教科書：

- [Foundations of Computer Vision](https://visionbook.mit.edu/)（Torralba、Isola、Freeman 著，MIT Press，全文免費線上閱讀）。required readings 多數出自這裡：第 1 講配 neural networks 章；第 2 講配 gradient-based learning 與 backpropagation 兩章；CNN 與 Transformer 也各有一章對應。
- [Understanding Deep Learning](https://udlbook.github.io/udlbook/)（Simon Prince 著，免費 PDF）。官網原話稱它是「probably the best textbook devoted entirely to deep learning」。課站沒有逐講指定章節，但 UDL 的 inference、diffusion、transformer 各章剛好補上 visionbook 不深談的部分。
- 想複習機器學習基礎，官網另外指向 [6.390 的公開 notes](https://introml.mit.edu/notes/?fbclid=PAQ0xDSwMxDVNleHRuA2FlbQIxMAABp0r1wjiBU7px9Kf6ziMGCn6NGB3GhTW-QhmDeMG5oCD9T6qAQW5ItdrbpohF_aem_jL3v0-a5F6jpmw5iOtA7Aw)。

optional readings 同樣認真：

- 泛化理論一講列了 [Understanding deep learning requires rethinking generalization](https://arxiv.org/abs/1611.03530)。
- pre-training 一講列了 GPT-3 論文 [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165) 與開源模型的 OLMo 2。
- scaling laws 一講配 [Kaplan et al.](https://arxiv.org/abs/2005.10242) 加上 [Chinchilla](https://arxiv.org/abs/2203.15556)，還附了「emergent abilities 是不是海市蜃樓」的正反兩篇。

這些全是公開連結，等於一份策展過的深度學習必讀清單。

自學時的做法很直接：把官網 schedule 當課綱，每講先讀 required readings 再開投影片，投影片裡看不懂的推導回到教科書對應章節重算。UDL 作者還提供全套 [notebook](https://github.com/udlbook/udlbook)，公式看不懂可以直接跑程式驗證。

## 作業鏈的缺口，明確列出

這是 A2 與 A3 的分界線，逐項寫清楚（以 Fall 2025 課站為準）：

| 項目 | 狀態 | 說明 |
|---|---|---|
| 21 講投影片 | 公開 | Dropbox PDF 直連 |
| 每週 readings | 公開 | 教科書章節免費、論文在 arXiv |
| Project guidelines | 公開 | 含評分方向與分組規則 |
| PyTorch tutorial | 公開 | Colab notebook 可直接執行 |
| psets 題目 | 不公開 | 經 Gradescope 發布，需課程邀請 |
| psets 解答 | 不公開 | 連結指向 Canvas 檔案 |
| 上課錄影 | 不公開 | Canvas 外部工具，僅限選課生 |
| 助教、office hours、回饋 | 不公開 | 課內環境 |

project 是唯一「校外能做完整版」的評量。[guidelines PDF](https://www.dropbox.com/scl/fi/mwqtppp1dlub9l0i75qyh/6_7960_Fall_2025_Project_Guidelines.pdf?rlkey=j07t54chig54yqzmnv9l47dlg&st=xeh3qw8j&dl=0) 明確要求新穎的實驗與視覺化呈現、至多三人一組，而且課程提供 Google Colab Pro、明言不要規劃大算力——「be creative」。這個設計對自學者非常友善：一個小而乾淨的研究問題，比堆 GPU 時數更符合課程期待。

順帶一提它的 [AI 使用政策](https://deeplearning6-7960.github.io/#AI_policy)：對 ChatGPT 等 AI 助手的規定與對人類助理完全相同——歡迎問概念、不許代寫，用了要在作業開頭聲明。這門課把「玩懂 AI 能做什麼、不能做什麼」當成課程內容的一部分，政策寫得比多數課程誠實。

遲交政策也有參考價值：超過期限最多收 7 天，分數乘以 (1−n/14)，每人自動豁免十天罰則額度。這套設計假設生活會出狀況，不用逐案求情。

## 校外自學路線

承認缺口之後，能走的路其實很清楚。我的建議是把「讀完」換成「做出」：

1. **先測水溫**：打開 PyTorch tutorial 的 Colab，不看解答完成第一個 cell 區塊。卡住就先回去補 6.390 notes，不要硬闖。
2. **選一條路線再動工**：要影片和作業就走 OCW Fall 2024（見下方分流表）；只追最新課綱才留在 2025 投影片。不要兩版來回混著走。
3. **以教科書為主、投影片為輔**：前三週照 readings 讀 visionbook 的 learning 部分（gradient-based learning、backpropagation、neural networks 三章），搭配第 1–3 講投影片。每讀完一章，在白紙上重推一次關鍵式子。
4. **練習用真題**：走 2024 路線直接做 OCW 的五份作業；留在 2025 路線的人，可以借用 OCW 對應主題的 pset 當練習，或像讀完 backprop 後用 NumPy 對一層 network 做 finite-difference gradient check——這不能冒充正式 pset，但足以驗證你有沒有真的懂。
5. **foundation models 四講配論文讀**：這段是 2025 新增的課綱重心，optional readings 的 GPT-3、OLMo 2、Kaplan、Chinchilla 就是正文材料。
6. **期末做一個 mini project**：按 guidelines 的精神選一個能在免費 Colab 上跑完的小問題，寫成像 Distill 那樣的分析文章。這是唯一能完整重現的評量環節。

節奏上，正式課走 15 週；校外自學抓 12 週比較現實，因為你沒有 office hours，卡住的時間要自己吸收。

## 一門課，兩個官方版本：按目的分流

[MIT OCW 的 Fall 2024 版](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/)補掉了 Fall 2025 的大部分缺口——但先說清楚：**這不是同一門課的錄影版**。兩版綱要重疊約六成，差異集中在換講師就換掉的進階主題：

| | Fall 2024（OCW） | Fall 2025（課站） |
|---|---|---|
| 講師 | Isola、Beery、Bernstein | Beery、**Kaiming He、Omar Khattab** |
| 評分 | psets 65% ＋ project 35%，無期中考 | psets 50% ＋ midterm 25% ＋ project 25% |
| 獨有內容 | graph nets、optimization scaling rules、metrized deep learning | foundation models 三連講（pre-training／scaling／post-training）、diffusion and flows 獨立成講、evaluation |

OCW 版公開的東西很完整：

- [Lecture videos](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/video_galleries/lecture-videos/)：Lec 01–21、23、24 的錄影（Lec 20 只有前 38 分鐘；Lec 22、25 沒有公開）
- [Homework](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/lists/homework/)：HW1–5 題目 PDF，HW3／HW4／HW5 附 LaTeX 起始檔，**HW5 有官方解答**
- [Final project ideas](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/pages/project-ideas/) 與 [grading rubric](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/pages/final-project-grading-rubric/)：Fall 2025 只有一份 guidelines PDF

所以「6.7960 能不能自學」變成一張分流表：

**路線 A：想完整修完一門課 → 走 OCW Fall 2024。** 影片對應自己的作業，題目做得下去、HW5 還能對解答。代價是內容停在 2024：沒有 post-training、沒有 He 的生成模型視角，graph nets 反而比新版多。

**路線 B：要最新內容 → 讀 Fall 2025 投影片 ＋ 免費教科書。** foundation models 三連講和 diffusion 是 2025 才有的課綱重心。代價是無影片無作業，練習只能借用 OCW 對應主題的 pset——用之前先對照兩版 schedule，確認主題真的接得上。

我的建議是主線走 A：把五份作業做完，走到 generative models 段落之後切去 B 讀新投影片補 foundation models 那段。兩版重疊的主幹看 A 就夠，不用來回跳。

站上相關背景可搭配[MIT AI／ML 課程地圖](/posts/learning/2026-08-21-mit-ai-ml-course-map)與[CMU 11-785 導讀](/posts/ai/2026-08-22-cmu-11785-course-overview)一起看：前者解釋 6.7960 在 MIT 課程階梯的位置，後者是另一門「講授公開、作業封閉」的同型課。

## OCW Fall 2024 逐堂對照

OCW 的 [Readings 頁](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/pages/readings/)列出 25 堂。其中 23 堂有公開的錄影與投影片，本站各有一篇導讀：

| 堂次 | OCW 主題 | 本站導讀 |
|---|---|---|
| 1 | Introduction to Deep Learning | [第 1 堂](/posts/tech/2026-08-30-mit-67960-l01-introduction) |
| 2 | How to Train a Neural Net | [第 2 堂](/posts/tech/2026-10-13-mit-67960-l02-how-to-train-a-neural-net) |
| 3 | Approximation Theory | [第 3 堂](/posts/tech/2026-08-30-mit-67960-approximation-theory) |
| 4 | Architectures: Grids | [第 4 堂](/posts/tech/2026-08-30-mit-67960-cnn-architectures) |
| 5 | Architectures: Graphs | [第 5 堂](/posts/tech/2026-08-30-mit-67960-gnn) |
| 6 | Generalization Theory | [第 6 堂](/posts/tech/2026-10-13-mit-67960-l06-generalization-theory) |
| 7 | Scaling Rules for Optimization | [第 7 堂](/posts/tech/2026-08-30-mit-67960-l07-scaling-rules-optimization) |
| 8 | Architectures: Transformers | [第 8 堂](/posts/tech/2026-08-30-mit-67960-l08-transformers) |
| 9 | Hacker's Guide to Deep Learning | [第 9 堂](/posts/tech/2026-08-30-mit-67960-l09-hackers-guide) |
| 10 | Architectures: Memory | [第 10 堂](/posts/tech/2026-08-30-mit-67960-l10-memory-sequence) |
| 11 | Representation Learning: Reconstruction-Based | [第 11 堂](/posts/tech/2026-08-30-mit-67960-l11-representation-reconstruction) |
| 12 | Representation Learning: Similarity-Based | [第 12 堂](/posts/tech/2026-08-30-mit-67960-l12-representation-similarity) |
| 13 | Representation Learning: Theory | [第 13 堂](/posts/tech/2026-08-30-mit-67960-l13-representation-theory) |
| 14 | Generative Models: Basics | [第 14 堂](/posts/tech/2026-08-30-mit-67960-l14-generative-basics) |
| 15 | Generative Models: Representation Learning Meets Generative Modeling | [第 15 堂](/posts/tech/2026-08-30-mit-67960-l15-vae) |
| 16 | Generative Models: Conditional Models | [第 16 堂](/posts/tech/2026-08-30-mit-67960-l16-conditional-generative) |
| 17 | Generalization: Out-of-Distribution (OOD) | [第 17 堂](/posts/tech/2026-08-30-mit-67960-l17-out-of-distribution) |
| 18 | Transfer Learning: Models | [第 18 堂](/posts/tech/2026-08-30-mit-67960-l18-transfer-learning) |
| 19 | Transfer Learning: Data | [第 19 堂](/posts/tech/2026-10-13-mit-67960-l19-transfer-learning-data) |
| 20 | Scaling Laws | [第 20 堂](/posts/tech/2026-10-13-mit-67960-l20-scaling-laws)；公開錄影只有前 38 分鐘，後半依投影片 |
| 21 | Language Models | [第 21 堂](/posts/tech/2026-10-13-mit-67960-l21-language-models) |
| 22 | AI for Musical Creativity | 沒有導讀：錄影與投影片都沒有公開 |
| 23 | Metrized Deep Learning | [第 23 堂](/posts/tech/2026-10-13-mit-67960-l23-metrized-deep-learning) |
| 24 | Inference Methods for Deep Learning | [第 24 堂](/posts/tech/2026-10-13-mit-67960-l24-inference-methods) |
| 25 | Efficient Policy Optimization Techniques for LLMs | 沒有導讀：錄影與投影片都沒有公開 |

**第 22 與第 25 堂為什麼沒有導讀。** OCW 的 [Lecture Notes 頁](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/lists/lecture-notes/)寫著「Lectures 22 and 25 are not available」，錄影列表也沒有這兩堂；沒有可讀的材料，所以不寫。OCW 沒有說明不公開的原因。能查證的只有兩件事：依[授課教師的課程網站](https://phillipi.github.io/6.7960/)，第 22 堂（2024-11-21）是 Anna Huang 的客座演講，第 25 堂（2024-12-10）由 Kianté Brantley 主講，兩位都不是這門課的授課教師；而且這兩堂在課程網站上也沒有投影片連結，其他各堂都有。最合理的推測是講者沒有授權公開，但這是本站的推論，不是官方說法。客座本身不是原因：第 21 堂也是客座（Jacob Andreas），錄影與投影片都有公開。

**第 20 堂的錄影只有前半。** 公開的影片長 38 分鐘（其他各堂約 68 到 83 分鐘），官方逐字稿也在句子中間結束。導讀的後半只依投影片整理，文中有標明。

除了逐堂導讀，本系列另有三篇不對應單一堂次的主題單元（[優化總覽](/posts/tech/2026-08-30-mit-67960-optimization-sgd-adam)、[正則化實戰](/posts/tech/2026-08-30-mit-67960-regularization)、[現代 CNN 架構](/posts/tech/2026-08-30-mit-67960-modern-cnn)）與一篇[作業 1 走查](/posts/tech/2026-08-30-mit-67960-ps1-mlp-backprop)。

## 小結

6.7960 的自學答案取決於你要什麼。走 OCW Fall 2024，你拿到的是接近 A3 的完整包——影片、五份作業、起始檔、一份解答、project rubric；讀 Fall 2025 投影片，你拿到最新的 foundation models 課綱，但要自己造練習。兩版都公開了策展過的 readings 和免費教科書路線，也都不給你 office hours 和 MIT 的學分。先選版本，再開第一份作業。

## 課程影片來源
本篇涵蓋多個講次，請由官方錄影索引依主題與講次選擇影片。2026-11-09 已即時回 MIT OCW Fall 2024 官方錄影列表核對：列有 Lec 01–21、Lec 23、Lec 24 與 PyTorch Tutorial 的公開錄影；Lec 22 官方標示 not available。逐講影片附在各講文章。2026-10-13 補查 Readings 與 Lecture Notes 頁：全課 25 堂，Lec 22 與 Lec 25 的錄影與投影片都沒有公開；Lec 20 的公開錄影只有 38 分鐘。

課程與錄影入口：

- [mit-6-7960-fall-2024-ocw — official course materials and recording index](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/video_galleries/lecture-videos/)

查核日期：{{course-check}}。

內容核對：已依字幕核對（2026-10-10）：本篇沒有嵌入影片，只核對文中關於影片的說法：讀了 Lec 01–18 共 18 支講課影片的字幕與影片說明（Lec 19 以後未讀），確認 Fall 2024 的講者是 Isola、Bernstein、Beery 三位（Beery 並非 2025 才加入），原「Fall 2024 由 Isola 與 Bernstein 合授」漏了 Beery，已更正。

## 更新紀錄

- 2026-10-10：標註影片狀態，核對錄影來源與取得方式。
- 2026-10-10：重查影片狀態。即時核對官方入口，各講錄影列在官方頁，逐講影片附在各講文章；狀態維持「僅附官方入口或錄影清單」。
- 2026-10-10：依字幕核對影片內容。更正 Fall 2024 講者（補上 Sara Beery），並註明各講主講人。
- 2026-10-13：新增「OCW Fall 2024 逐堂對照」，補上第 2、6、19、20、21、23、24 堂的導讀連結，說明第 22、25 堂沒有公開教材、第 20 堂錄影只有前半；標題範圍由「主題單元」改為「課程總覽」。
- 2026-11-09：即時重查影片來源，官方頁面與公開頻道的狀態不變，只更新查核日期。
- 2026-12-06：即時重查影片來源，官方頁面與公開頻道的狀態不變，只更新查核日期。

## 參考資料

- [MIT 6.7960 Deep Learning, Fall 2025 課程官網](https://deeplearning6-7960.github.io/) — 21 講 schedule、grading、policies 與所有公開連結的原始出處
- [6.7960 Fall 2025 Project Guidelines PDF](https://www.dropbox.com/scl/fi/mwqtppp1dlub9l0i75qyh/6_7960_Fall_2025_Project_Guidelines.pdf?rlkey=j07t54chig54yqzmnv9l47dlg&st=xeh3qw8j&dl=0) — 期末 project 要求、分組與算力建議
- [PyTorch Tutorial Colab](https://colab.research.google.com/drive/1nZg9_wYpVYWS9xZAiSft5_gyluuQpBWY?usp=sharing) — Week 2 官方 tutorial notebook
- [Foundations of Computer Vision](https://visionbook.mit.edu/)（Torralba、Isola、Freeman）— 多數 required readings 的來源教科書，全文免費線上
- [Understanding Deep Learning](https://udlbook.github.io/udlbook/)（Simon Prince）— 官網推薦的免費深度學習教科書
- [6.7960 Fall 2024 課站](https://phillipi.github.io/6.7960/) — Isola／Bernstein 時期的課綱與投影片
- [MIT OCW：6.7960 Fall 2024](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/) — 公開錄影與完整作業的歷史版本
- [OCW Fall 2024 Homework](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/lists/homework/) — HW1–5 題目、HW3–5 起始檔與 HW5 官方解答
- [OCW Fall 2024 Lecture Videos](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/video_galleries/lecture-videos/) — 全學期公開錄影
- [OCW Fall 2024 Final Project Ideas](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/pages/project-ideas/) 與 [Grading Rubric](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/pages/final-project-grading-rubric/)
- [6.s898 Fall 2023 課站](https://phillipi.github.io/6.s898/index.html) — 更早的課程版本
- [6.390 Intro to ML 公開 notes](https://introml.mit.edu/notes/) — 官網指定的 ML 基礎複習材料
- [Understanding deep learning requires rethinking generalization（arXiv:1611.03530）](https://arxiv.org/abs/1611.03530) — 第 7 講 optional reading
- [Language Models are Few-Shot Learners（GPT-3，arXiv:2005.14165）](https://arxiv.org/abs/2005.14165) — 第 11 講 optional reading
- [Scaling Laws for Neural Language Models（arXiv:2005.10242）](https://arxiv.org/abs/2005.10242) — 第 12 講 optional reading
- [Training Compute-Optimal LLMs（Chinchilla，arXiv:2203.15556）](https://arxiv.org/abs/2203.15556) — 第 12 講 optional reading
- [ColBERT（arXiv:2004.12832）](https://arxiv.org/abs/2004.12832) — 講師 Khattab 的代表作，第 9 講相關
- 站內：[世界名校 AI／CS 課程地圖](/posts/learning/2026-08-21-global-ai-cs-course-map) — A0–A3 公開程度分級的定義
- 站內：[MIT AI／ML 課程地圖](/posts/learning/2026-08-21-mit-ai-ml-course-map) — 6.7960 在 MIT 課程階梯中的位置
