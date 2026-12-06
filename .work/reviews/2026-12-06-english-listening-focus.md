# 2026-12-06-english-listening-focus — 三節審稿

日期：2026-12-06。範圍：新稿中英兩版（learning/2026-12-06-english-listening-focus、-en），系列「英文口說練習」order 34（方法區）。
研究依據：`.research/2026-12-06-l2-listening-focus.md`（三份子報告 A／B／C）。

## post-verify

- 執行者：獨立 subagent。它不讀作者的研究筆記，直接打開 19 個外部連結的原文（PDF／全文頁／Google 說明頁）逐條比對。完整報告與 PDF 文字檔存在本機 scratchpad，不進版控。
- 結果（修正前）：共 39 條宣告，🟢 24、🔵 Misframed 10、🟡 Unverifiable 5、🔴 0、🟠 0。19 個連結都指向文中所稱的論文或頁面。
- 修正：
  - B1／B8：tldr 與小標從「英文詞彙比中文弱」改為「第二語言詞彙量弱於母語」，註明 Klimovich 是德、法、英語組合的閱讀研究；限制段改寫為「比較母語與第二語言的研究來自閱讀與歐洲語言，華語證據來自講座影片、比較的是字幕語言」。
  - B2／B3：Steindorf 改寫為「母語者聽加了雜訊的故事音檔」，Feng 改寫為「母語者讀難易文本」，不再說成聽力研究。
  - B4／U1：Deep Dive 只描述為「兩位主持人用聊天方式對談、只有聲音」；「多人不照稿較難」改為經 Papageorgiou 轉述的 Read 2002（三人不照稿討論比獨白難，半數受試者覺得講太快）。
  - B5：tldr 改為兩組數字並列，正文補上「三組是不同的人，中文字幕組全是華語母語者、另兩組約一半，屬組間比較」。
  - B6／U2：Chang 2019 補上「只聽的組別也進步，逐字稿的額外效果說不準」。研究對象是台灣學生、非隨機分派，這兩點來自研究子報告 C 的部分全文；獨立查核員只取得摘要，保留原寫法。
  - B7：Shintani 改為「由學生自己掌控聽力材料」。
  - B9：Pujadas 補上「用英文字幕測試、C2 組人數不多」。
  - B10（英文版）：刪去「80-person」，改為 the experiments。
  - U3：「受試者都是母語者」改為「都是美國大學生，聽英文講座」。
  - U4／U5：改成「我找到的研究都沒有直接量過」「我沒有找到對照實驗」。
  - 綠色項目的但書：Chang & Read 2008 的準備遠長於 3 分鐘，且有老師帶中文討論，第 1 步已補一句；Rouhi 2014 改寫為「主題背景組分數最高」，不再說成同樣排序。
- 未重新跑第二輪獨立查核，修正後的句子由作者回原文報告逐條對照。

## post-review

- 機械檢查：`pnpm verify` 全綠；`pnpm astro check` 0 errors；`check:references`、`check:tw`、`check-process-leak` 都通過。
- `check:links`：
  - `support.google.com/gemininotebook/answer/16212820?hl=en` 回 404；用一般瀏覽器 User-Agent 以 curl 重試回 200，判斷是檢查器被擋。
  - tandfonline、academia.edu、ijlt.ir 回 403，屬於擋機器人；查核時這幾個連結都打開過。
- frontmatter：tags 5 個，都是既有 tag；type 為 guide；tldr 與 description 不重複。
- 已修：
  - NotebookLM 繁中輸出、YouTube 自動翻譯字幕補上 inline 官方連結。
  - 第 3 步連到站內跟讀研究文與 `/vocabulary/`，處理主題歸屬：跟讀的效果交給 order 2，本篇不重講。
- 對象覆蓋：這篇是方法文，沒有單一外部對象；NotebookLM 的功能只描述練習要用到的部分。
- 台灣讀者位置：讀者設定為中文母語者，引用了台灣大學生研究與繁中輸出，前三段已交代情境。

## post-polish

- register-scan（修正後）：
  - 長句 4 句，扣除連結文字後都在 60 字左右，占比低於 10%。
  - 但書段落 17%；引述區塊 0；研究者姓名當主詞 0；模板化轉折 0。
- 數字密度：有 3 段被標，但多半是連結文字裡的年份造成的誤判；正文每個主張只留一個數字。
- writing-phrase-ledger：無命中。
- 可執行動作：「今晚就能做的事」三條，以及五步驟每一步都寫了具體做法。
- 改動：拆了 8 句長句，「不是意志力的問題」改成「和意志力關係不大」。數字與研究結論都沒有刪。
