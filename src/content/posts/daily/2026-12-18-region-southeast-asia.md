---
title: "區域焦點｜東南亞"
date: 2026-12-18
category: daily
tags: [ai-agent, region, daily, southeast-asia]
lang: zh-TW
type: deep-dive
description: "馬來西亞傳出要同時蓋美、中兩套主權 AI 系統，越南的 AI 法已生效、印尼的規章還在等簽署；東南亞的主權問題正從「自己蓋模型」轉成「管得動、換得掉外來模型」。"
tldr: "Bloomberg 報導馬來西亞準備建立兩套主權 AI 系統，一套由 IBM、Nvidia、AWS 組成的美方聯盟負責，一套預期使用華為 Ascend 晶片，目前未見官方確認。越南 AI 法自 3 月生效，要求高風險系統的外國供應商在當地設法律聯絡人；印尼的 AI 與倫理規章仍在草案階段；東協數位經濟框架協議（DEFA）11 月簽署、預計 2027 年初生效。Sea 則公開說 Codex 已進入工程團隊的 CI/CD 流程。"
series:
  name: "AI Region Focus"
  order: 32
---

> :globe: [English version](/posts/daily/2026-12-18-region-southeast-asia-en)

## 區域：東南亞

這個區域上次被寫進區域焦點是 10/30，距今 7 週，是目前缺口最大的區域。本週東南亞的新聞看似分散：馬來西亞的主權 AI 專案、印尼和越南的法規、Sea 的工程團隊，但放在一起有同一條線。這個區域幾乎沒有一個國家握有完整的 AI 技術堆疊，所以各國現在比的已經不是誰能自己蓋模型，而是誰管得動、換得掉別人蓋的模型。

## 本週重要動態

### 馬來西亞傳出要同時蓋美、中兩套主權 AI 系統

Bloomberg 12/9 報導，馬來西亞準備建立兩套各自獨立的主權 AI 系統：一套用美國技術，一套用中國技術。起因是美國國務卿 Rubio 在 10 月底致電總理 Anwar，要求美國公司參與馬來西亞約 20 億令吉（約 4.8 億美元）的旗艦 AI 專案。報導指出美方提議的聯盟由 IBM 領軍，成員包括 Nvidia 和 AWS，美方並表示會另外提供 5,000 萬美元，支持第二個主權 AI 計畫。中國技術這條線預期仍使用華為 Ascend 910C 晶片，這是馬來西亞原本屬意的選擇；專案營運方 Telekom Malaysia 則是公開招標選出，目前提供以 Nvidia 晶片為基礎的 AI 運算服務。（[AI Weekly 轉述 Bloomberg](https://aiweekly.co/alerts/malaysia-plans-dual-sovereign-ai-stacks-after-rubio-push) · [Bloomberg 原文](https://www.bloomberg.com/news/articles/2026-12-09/malaysia-said-to-grant-us-request-on-ai-project-to-counter-china)）

這則要保守看待：僅見於 Bloomberg 的匿名消息，細節我是透過 AI Weekly 的轉述讀到（Bloomberg 原文付費牆，另一個轉載站也被擋），截至目前未見馬來西亞政府確認，待交叉驗證。報導本身也承認兩套系統會帶來額外基礎建設、平台如何互通、成本是否增加等疑問。

### 越南 AI 法已生效，印尼規章仍在等簽署

ISEAS 12/15 的評論指出，越南《人工智慧法》（No. 134/2025/QH15）自 2026 年 3 月 1 日生效，是東南亞第一部生效的全面性 AI 法。它跟歐盟 AI Act 一樣依風險分級，但最值得注意的是域外條款：高風險系統的外國供應商必須在越南設有法律聯絡人，需要事前認證的系統還要設商業據點或指派授權代表。馬來西亞有類似框架但尚未成為法律。（[ISEAS Perspective 2026/87](https://iseas.edu.sg/articles-commentaries/iseas-perspective/2026-87-when-the-model-is-foreign-but-the-risks-are-local-southeast-asias-ai-dependency-problem-by-aditya-vikram-kashyap)）

Fulcrum 12/10 的整理則列出各國路線：泰國、馬來西亞、菲律賓是草案階段，印尼的 AI 路線圖與倫理規章在等總統簽署，新加坡走軟法路線，例如 IMDA 的 Agentic AI 治理框架（Model AI Governance Framework for Agentic AI）。（[Fulcrum](https://fulcrum.sg/article/aseanfocus/share-the-work-protect-sovereignty-aseans-next-steps-on-ai)）印尼通訊數位部副部長 Nezar Patria 也公開表示，《人工智慧與 AI 倫理總統規章》草案已備妥，主張以人為中心、由人類保有控制權（[Komdigi 新聞稿](https://komdigi.go.id/berita/siaran-pers/detail/wamen-nezar-patria-masa-depan-ai-bergantung-pada-kendali-manusia)；該頁面我這邊抓取回 403，內容依日報訊號摘要，未讀到全文）。

### 東協 DEFA 簽署，但 AI 安全網路尚未運作

東協經濟部長 11/14 在馬尼拉簽署《數位經濟框架協議》（DEFA），預計 2027 年初生效，涵蓋跨境資料流、網路安全與 AI。Fulcrum 同時提醒，2025 年成立的東協 AI 安全網路（ASEAN AI Safety Network）尚未實際運作，區域層級的 AI 協調目前主要還停在共通原則與指南。（[Fulcrum](https://fulcrum.sg/article/aseanfocus/share-the-work-protect-sovereignty-aseans-next-steps-on-ai)）

### Sea 說 agent 已進入 CI/CD

OpenAI 12/16 發佈 Sea（Shopee 母公司）共同創辦人 David Chen 的訪談：Sea 正在工程團隊推廣 Codex，OpenAI 內部數據顯示 87% 的使用者是週活躍；Chen 表示 AI agent 已在 CI/CD 流程中推演需求、提出測試驅動的實作，並提到 Sea 正在對外辦 Codex Hackathon 系列。（[OpenAI](https://openai.com/index/sea-david-chen)）這是 OpenAI 自家發佈的客戶訪談，87% 是廠商提供的使用數字，沒有獨立查證。

## 深度分析

我認為本週的主題可以用 ISEAS 那篇評論的三個能力來拆：**法律管轄力**、**獨立驗證力**、**退出力**（能不能真的換掉供應商）。這是借用一個分析框架，不是各國官方說法。

- **法律管轄力**：越南最前面，用「外國供應商要有在地聯絡人」把模型廠商拉進自己的法域。其他國家多半還在草案。
- **獨立驗證力**：新加坡有獨立的 AI 測試能力，但 ISEAS 提醒，測試能顯示系統怎麼表現，不一定能找出失敗的原因。
- **退出力**：這是政策裡最少被談到的一項。馬來西亞的雙系統傳聞，剛好是這個問題的反面教材：如果報導屬實，它不是主動設計的「可替換」，而是被兩個大國同時施壓後的結果，代價是兩套基礎設施、兩套運維。真正的退出力是已經測過、可以切換的替代方案，不是合約裡寫了終止條款。

用五力分析的「供應商議價力」看，Sea 這類平台企業的處境很有意思：它把核心工程流程交給外部的 agent 工具，同時又是區域裡最有能力自己建模型的公司之一。我認為這代表東南亞的企業選擇是「租用最好的，但保持能切換」，而不是自建，這跟中國的垂直整合路線明顯不同。

## 對台灣創業者的啟示

- 如果你的產品賣給東南亞的銀行或政府：把「退出條款」做成賣點。越南這類法規要求外國供應商有在地聯絡人，而且客戶越來越在意能不能換掉你；準備好資料匯出、模型可替換、服務中斷時的備援方案，比多一個功能更能過採購審查。
- 如果你要進越南：先確認你的系統會不會被歸入高風險；若是，法律聯絡人甚至商業據點是進入門檻，要在定價與時程裡算進去。
- 如果你做的是基礎設施或晶片相關：馬來西亞的案例顯示，東南亞買家會被地緣政治推著同時採購兩邊技術。能同時相容兩個生態的中介層、監控與治理工具，會比押單一陣營更容易賣進這個市場。
- 馬來西亞的細節尚未確認，不要據此調整計畫，等官方說法或第二個獨立來源再行動。

## 今日收穫

之前以為東南亞的「主權 AI」就是各國自己蓋模型、自己建資料中心。看完本週的資料才知道，這個區域更現實的問題是：模型多半來自別處，所以主權取決於你能不能管得到供應商、查得到證據、換得掉它。

## 參考資料

- [Malaysia Plans Dual Sovereign AI Stacks After Rubio Push（AI Weekly，轉述 Bloomberg）](https://aiweekly.co/alerts/malaysia-plans-dual-sovereign-ai-stacks-after-rubio-push)
- [Malaysia said to grant US request on AI project to counter China（Bloomberg）](https://www.bloomberg.com/news/articles/2026-12-09/malaysia-said-to-grant-us-request-on-ai-project-to-counter-china)
- [ISEAS Perspective 2026/87：When the Model is Foreign but the Risks are Local](https://iseas.edu.sg/articles-commentaries/iseas-perspective/2026-87-when-the-model-is-foreign-but-the-risks-are-local-southeast-asias-ai-dependency-problem-by-aditya-vikram-kashyap)
- [Share the Work, Protect Sovereignty: ASEAN's Next Steps on AI（Fulcrum）](https://fulcrum.sg/article/aseanfocus/share-the-work-protect-sovereignty-aseans-next-steps-on-ai)
- [Wamen Nezar Patria: Masa Depan AI Bergantung pada Kendali Manusia（Komdigi）](https://komdigi.go.id/berita/siaran-pers/detail/wamen-nezar-patria-masa-depan-ai-bergantung-pada-kendali-manusia)
- [Sea's View on the Future of Agentic Software Development with Codex（OpenAI）](https://openai.com/index/sea-david-chen)
