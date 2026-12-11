---
title: "關卡全過，成品卻輸了：本站資訊圖表 skill 四輪盲選的關卡、畫法與參考"
date: 2026-12-10
category: design
type: project
tags: [agent-skills, infographic, visualization, evaluation, ai-agent]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 112
tldr: "只檢查欄位有沒有填的關卡，在盲選中輸給沒有關卡的版本；改成檢查判斷（參考對得上、每個維度有資料、冷讀）才贏，但成品仍是方框圖。換成插畫、多件參考各出一張小稿讓人挑之後才明顯變好，只是四個變因一起改、每輪一人評一張圖，還不知道是哪一項起作用。測自己的 skill 時先做基準線、一次改一個變因、盲選。"
description: "本站 infographic-design skill 在 2026-12-08 做的四輪盲選實測：每輪改了什麼、怎麼測、結果與耗時，這組實測的限制，以及 SkillsBench 與 Vercel 的反證；文末附設計類 skill 的撰寫檢查表。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-site-case-gates-passed-en)

2026 年 12 月 7 日，本站替文章導讀影片寫了一個 agent skill，叫 [infographic-design](https://github.com/vincentxuu/quidproquo/tree/main/.agents/skills/infographic-design)。起因寫在[那筆 commit](https://github.com/vincentxuu/quidproquo/commit/e42b2bcbf)：影片畫面是「字裝在圓角框裡」的投影片風格，被評為醜、不專業。skill 裡寫了核心五則、七步流程和一份作品庫，讓 agent 畫圖前先想「這張圖回答什麼問題、用什麼隱喻」。

隔天拿它重畫 [CS329Z 第 7 堂記憶導讀](/posts/ai/2026-09-10-stanford-cs329z-lecture-07-memory)的配圖，成品還是灰框灰字。當時的想法是再加一層「關卡」，要求 agent 交圖前填好參考作品與要搬的做法。關卡會不會讓圖變好，與其爭論，不如直接試。那天晚上跑了四輪盲選，結果第一輪就出乎意料：關卡全過的那張輸了。

這篇寫給要讓 agent 出圖或審圖的 AI 工程師。如果還不熟 agent skill，先讀[Agent Skills 是一個資料夾，難的是那兩行 description](/posts/ai/2026-08-16-cs146s-agent-skills)。讀完你會知道四輪各改了什麼、結果如何、哪些結論這組實測撐不住。你也能照「先做基準線、一次改一個變因、盲選」設計自己的 skill 實驗。

## 怎麼測

四輪都用同一篇文章的配圖當題目，每輪兩組 agent，同時開工，各交一張圖。兩張圖拼成一張 `blind.png`，左右位置只記在另一個檔案 `blind_key.txt` 裡，第二輪的左右順序對調過。評審是一個人，看拼圖選一張，不知道哪張出自哪組。每組的筆記最後一行記下開工到交件的秒數。

| 輪 | 題目段落 | 兩組差在哪 | 盲選結果 | 耗時（秒） |
|---|---|---|---|---|
| 1 | 記憶類型與存放位置 | 一組無關卡；一組要填 `plan.json`（問題、參考圖、欄列代表什麼、要搬的做法） | 無關卡組贏 | 無關卡 168／有關卡 134 |
| 2 | MemGPT 分層記憶 | 一組無關卡；一組過「檢查判斷」的四道關卡 | 有關卡組贏 | 無關卡 240／有關卡 367 |
| 3 | 偏好改變後的記憶維護 | 兩組都有關卡；一組多加兩關（不讀字也看得出結論、主角不能是方框） | 多兩關的組贏 | 191／309 |
| 4 | 同第 3 輪 | 改用插畫，4 件參考作品各出一張小稿，排好給人挑 | 評語「好多了」，沒有對照組 | 沒記錄 |

## 第 1 輪：檢查「有沒有填」的關卡輸了

有關卡的那組照規定填好 `plan.json`：這張圖回答的問題、兩張參考圖的路徑、欄和列各代表什麼、從參考圖搬哪三個做法。每一欄都有內容，關卡全過。

輸的原因藏在兩組的筆記裡。無關卡組照 skill 原本的最後一步，另開一個 subagent 只看圖、說出重點，發現註解不直觀，改了一句再交。有關卡組的筆記最後一條則寫著還沒做冷讀，也就是只給 subagent 看圖、請它說出重點的那道檢查。看起來是填表吃掉了注意力，真正會改變成品的驗證反而沒做。有關卡組還比較快交件，少了兩成時間。

[Anthropic 的 skill 撰寫指南](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)確實建議「先產出計畫檔、用腳本驗證、再執行」，但它舉的例子是更新 50 個 PDF 表單欄位，答案可以逐欄核對。設計判斷沒有這種答案，欄位填了，只代表 agent 寫了字，不代表它想過。

## 第 2、3 輪：改成檢查判斷，贏了，但還是方框圖

第二輪把關卡整個換掉，每一關都要交出看得到的判斷：

- **參考要對得上**：寫一張物件對照表，參考圖的每個主要物件對到這一節的哪個東西。一半以上對不到就換參考；只搬「上下兩層」這種版面骨架不夠，要對到具體的物件。
- **每個維度都要有資料**：圖上的位置、顏色、大小各代表什麼，附上文章原句與行號；引不到的不准畫。
- **冷讀必過**：subagent 只看截圖說出重點，說錯就改圖，最多三輪，原話寫進計畫檔。
- **交件寫出搬了什麼**：逐項列出成品裡實際出現的參考元素。

這次有關卡的組贏了。無關卡組這輪也照 skill 做了冷讀，所以兩組的差別主要在物件對照表與資料出處。冷讀本身也真的改了圖。第三輪有一組的第一次冷讀，漏掉「兩條都貼進 prompt 是錯的」這個重點；補上「反例／建議做法」小標後，第二次冷讀三點全對。第三輪再加兩關：不讀任何字也要看得出標題的結論，畫面主角要是實物或場景，不能是方框加箭頭。多兩關的組又贏了一次。這關和前面的冷讀是兩回事：冷讀可以讀圖上的字，所以補小標有用；新的這關要求不靠任何字，小標幫不上。

但三輪交出來的圖，全都還是方框技術圖。第三輪的關卡自己寫明，仍須在網站的 `diagram` 圖表元件限制內畫，也就是不能直接寫色碼、不能放圖片、也不能畫自由曲線。顏色只能用元件預先定義的那幾種。作品庫裡的技術圖解參考，本身也是方框圖。輸的那組在自評裡寫「版面仍是三欄方框，視覺上偏框＋箭頭」。[收尾的 commit](https://github.com/vincentxuu/quidproquo/commit/e44a1199b) 這樣總結：畫法擋住了，參考也只搬得到版面骨架。

關卡越多也越花時間：第二、三輪有較多關卡的組，耗時分別多了 53% 與 62%。所以「多花時間」本身也可能是贏的原因之一。

## 第 4 輪：換畫法、換參考、發散、讓人挑

第四輪不再加關卡，而是一次換掉四件事：

1. **畫法**：改畫獨立的 SVG 插畫，顏色、曲線、圓角都不限，可以用 CC0 的手繪圖示與人物素材。
2. **參考**：指定四件手法差很多的設計工作室與編輯部作品。例如 Nigel Holmes 把肚子畫成容器的插畫，或日本 Yahoo 的豪雨危險度分級說明圖（キキクル）。
3. **發散**：每件參考各出一張小稿，限 5–8 分鐘，只交一版，說明裡寫明目標是「一眼看出學哪件作品」。
4. **讓人挑**：四張小稿排成對照圖給人選，不讓 agent 自評。

評語是「好多了」。四張小稿的筆記都誠實寫了最大弱點。分級圖的「黑與紅並非真的有嚴重度順序」，肚子容器裡的「水只是裝飾」。葉片圖的線數「沒有資料依據」，鬧鐘圖的「隱喻只當成容器，沒有發揮成機制」。意思是鬧鐘只拿來當外框，沒用上鬧鐘本身怎麼運作來說明重點。也就是說，前三輪練出來的兩關，看得出結論和每個維度有資料，在小稿階段還過不了。skill 因此把流程改成「先發散，再精修」，這兩關挪到使用者挑定方向之後的精修階段。發散這一步的研究與做法見〈[先發散，再收斂](/posts/design/2026-12-10-infographic-diverge-then-converge)〉。

隔天又走了一步：參考換成 [RE:LAB](/posts/design/2026-12-10-infographic-relab) 的作品內頁（原本的作品庫被評為「都很醜」），再請 OpenAI 的 coding agent Codex 互評兩輪。這張三欄插畫評語是「很優秀」，[已經放進 L07 文章的維護一節](/posts/ai/2026-09-10-stanford-cs329z-lecture-07-memory)。這一步同樣是好幾項一起改。

## 這組實測撐不住哪些結論

能說的只有方向：檢查「有沒有填」的關卡沒有幫上忙；檢查判斷的關卡比較好；換畫法加發散讓人挑之後，成品跳了一級。不能說的比較多：

- **一人評、一輪一張**：每組只畫一次，同一個設定再跑一次，結果可能翻盤。評審也只有一個人。
- **題目不同**：前三輪各換一段文章，難度沒有對齊。同一輪兩組畫同一段，輪內的輸贏不受影響；但「第一輪輸、後兩輪贏」這個跨輪變化，可能部分來自題目變了。
- **第 4 輪沒有對照組**：「好多了」是跟前三輪的成品比，不是跟同題的無關卡版本比。
- **四個變因一起改**：畫法、參考來源、發散、人來挑，哪一項最關鍵還沒拆開測，skill 本文也這樣寫。我猜畫法影響最大，因為第三輪的關卡、輸的那組的計畫檔和收尾 commit 都指向畫法限制，但這只是推測。
- **時間沒控制**：關卡多的組多花五到六成時間，贏的可能是時間，不是關卡。

[〈「研究顯示」能信幾分：Kosara 與 Haroz 談視覺化研究為什麼很少被重做〉](/posts/design/2026-12-10-infographic-kosara-haroz-replication)講的問題，在這裡縮小重演：只跑一次、沒有事先登記要比什麼，結果只能當線索。

## 外部研究：skill 沒被用上、自己寫的 skill 更差

兩份 2026 年的評測可以拿來對照，但任務都和設計判斷不同。

**skill 常常根本沒被用到。** Vercel 用 Next.js 16 新 API 做評測，[結果](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals)是 56% 的案例 agent 從沒呼叫 skill，有 skill 的通過率和完全沒給文件一樣。在 `AGENTS.md` 明講「先用這個 skill」之後才升到 79%，而且措辭改一點，結果就大幅變動。Vercel 沒公開題數，評的也是自家框架。對本站的意思是：測規則有沒有用之前，先確認 skill 有沒有被載入，否則你測的是觸發，不是內容。

**agent 自己寫的 skill 可能比沒有更差。** [SkillsBench](https://arxiv.org/abs/2602.12670)（arXiv:2602.12670）在 87 個終端機任務上比較，人工挑選、整理過的 skill 平均讓通過率提高 16.6 個百分點。讓 agent 先用 Anthropic 官方的 [skill-creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) 自己寫 skill 再解題，三組設定全都低於不用 skill。作者檢查軌跡，找到三個原因：寫好的 skill 沒被找到、寫 skill 擠掉了解題時間、用了之後把錯誤假設當成重點照做。這份評測只涵蓋終端機任務，作者也說結果不一定能推到圖形介面與多模態的工作。

本站的 skill 也是 agent 寫的，差別在每一版都根據人看過成品的回饋修改。這比較接近人工整理，不是 SkillsBench 的「自己寫、沒人看」，但本站沒有對照數據可以證明這一點。

## 照這個流程設計你的 skill 實驗

1. **先做基準線。** 不給 skill 跑三個代表性任務，存下成品和失敗處。Anthropic 指南把這列為第一步：「Create evaluations BEFORE writing extensive documentation.」本站寫 skill 前沒做這步，第一輪的無關卡組其實是遲來的基準線。
2. **固定題目。** 選一段文章當固定考題，每輪都畫同一段，跨輪才比得出差別。
3. **一次改一個變因。** 想知道畫法重不重要，就只換畫法，參考、流程都不動。四件一起換，只能知道「這包有用」。
4. **每個條件至少跑兩次。** 一次的結果可能是運氣。兩次方向一致，再往下一個變因走；兩次各贏一次，就當作還沒分出高下，加跑第三次再決定。
5. **盲選，並記下時間。** 拼圖、隨機左右、對照表放另一個檔案，評審選完才打開。skill-creator 也建議，設計品質這類主觀輸出用人評，不硬寫自動斷言；它的盲比做法是把兩份輸出交給不知道來源的評審。耗時每組都記，關卡多的組多花的時間要一起看。
6. **關卡寫成判斷，不寫成欄位。** 把「填參考圖」改成「參考圖的主要物件逐一對到本節的哪個東西」，把「有冷讀」改成「冷讀原話寫進計畫檔，說錯就改」。

## 附錄：設計類 skill 撰寫檢查表

- [ ] description 寫出做什麼與觸發詞，並在會用到它的其他 skill 裡點名它
- [ ] SKILL.md 本文控制在 500 行內，附檔只從 SKILL.md 往下連一層（Anthropic 指南的建議）
- [ ] 動手前先確認畫法能不能做出參考作品的樣子；做不到就先換畫法，不要靠加規則補
- [ ] 參考作品要先打開看，寫下要搬的物件、質感或標註方式，只搬版面骨架不夠
- [ ] 每道關卡檢查的是判斷（對得上嗎、有資料嗎、看得出來嗎），不是欄位有沒有填
- [ ] 圖上每個位置、顏色、大小都要附原文出處，引不到就不畫
- [ ] 冷讀只拿來驗「看不看得懂」，不拿來評美醜；美醜交給人選
- [ ] 重點圖先發散（多件參考各出一張小稿），讓人挑過方向再精修
- [ ] 每次改 skill 都留下基準線成品、盲選紀錄與耗時，改了什麼寫進 commit

## 參考資料

- [infographic-design skill 原始檔](https://github.com/vincentxuu/quidproquo/tree/main/.agents/skills/infographic-design)：本站 skill，含「實測依據」段
- [commit e42b2bcbf：新增資訊圖表設計 skill](https://github.com/vincentxuu/quidproquo/commit/e42b2bcbf)
- [commit e44a1199b：重點圖改成先發散再精修](https://github.com/vincentxuu/quidproquo/commit/e44a1199b)
- [commit 1ccc2dda9：重點圖參考改用 RE:LAB 內頁，加入 Codex 互評](https://github.com/vincentxuu/quidproquo/commit/1ccc2dda9)
- [Anthropic：Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- [Anthropic skills：skill-creator SKILL.md](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md)
- [Vercel：AGENTS.md outperforms skills in our agent evals](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals)（2026-01-27）
- [Li et al.：SkillsBench](https://arxiv.org/abs/2602.12670)（arXiv:2602.12670，v4 2026-06）
- [Agent Skills 是一個資料夾，難的是那兩行 description｜Stanford CS146S 第 3 週](/posts/ai/2026-08-16-cs146s-agent-skills)
- [RE:LAB 怎麼做資訊圖表與懶人包：五個設計法則、懶人包六步、八大圖表功能，與轉向互動測驗](/posts/design/2026-12-10-infographic-relab)
- [「研究顯示」能信幾分：Kosara 與 Haroz 談視覺化研究為什麼很少被重做](/posts/design/2026-12-10-infographic-kosara-haroz-replication)
