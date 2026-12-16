# 審稿紀錄：誤導的圖多半是做壞的，還是被讀錯的：Cairo《How Charts Lie》

檔案：`src/content/posts/design/2026-12-10-infographic-cairo-how-charts-lie.md`（＋ `-en.md`）
日期：2026-12-15。單章導讀：只讀出版社公開的導論（23 頁 PDF）與 Marketplace 授權摘錄；第 2–6 章只引章名。三關依序跑完，問題直接改進中英兩檔。逐條原文與工具紀錄見 `.work/infographic-cairo-how-charts-lie/evidence.md`。

範圍卡對照：聚焦問題「誤導多半來自做壞的圖，還是讀錯的圖？」用公開章節＋Lisnic／Pandey／Rho 可完整回答，不需縮題。「Cairo 的五類誤導」以第 2–6 章章名呈現（繁中目錄），內容只示範導論涵蓋的幾類；不確定性一類導論沒有例子，正文只列章名，沒有轉述。

## post-verify

來源：導論 PDF（curl＋pdftotext 全文）、Marketplace 摘錄（firecrawl）、Norton 書頁（firecrawl）、繁中目錄（天瓏，firecrawl）、國資圖書目（Groundlane search 結果頁）、Pew short read（Groundlane）、Lisnic 2023 作者版 PDF（全文）、Pandey 2015 ACM PDF（firecrawl pdf，全文）、Rho 2024 作者 PDF（全文）、Skepchick 2014（firecrawl）。

🔴 已修
1. 初稿寫「平裝版另加了一篇 COVID-19 後記」：Norton 頁只寫 "an updated afterword"，沒說限平裝 → 改成「出版社介紹提到書末有一篇更新過的後記」。
2. 初稿寫 Rho 2024「截斷 y 軸正確率只有小幅下降」：表 2 原始正確率其實掉了約 26–29 個百分點，作者是依混合模型的勝算比判定「negligible」→ 改成「在他們的統計模型裡效果小到可以忽略」，不寫原始正確率。
3. 初稿表格「最接近的章名」把例子硬對到第 2–6 章：導論沒有逐一標章，第 3、5 章內容沒讀到 → 改成對到 Cairo 導論自己列的說謊方式（資料不夠／設計做壞／讀者不會讀／讀者讀過頭），並註明歸類是本篇整理。
4. 初稿寫「導論裡六個例子只有一個是做壞的圖」：表格只有五列、摘錄不在導論 → 改成「只有稅率長條是做壞的圖」，並在表前寫明摘錄不出自導論。
5. 初稿寫 Lisnic「誤導主要靠推論」但沒交代約 85% 推文是中立的，讀者會以為多數推文在誤導 → 補背景句與「懷疑論推文的圖 87% 無違規」。

🟡 已修
6. 「每個例子都附重畫的版本」：Pew、King 沒有重畫 → 改成「多數例子」。
7. Chan 靈感圖原寫「用滴血隱喻畫的長條圖」→ 照 Skepchick 改為「長條往下垂，像在滴血」。
8. 刪掉「Cairo 另兩本偏重做圖、這本偏重讀圖」：無來源的概括；改引導論原句 "By becoming a better chart reader, you may also become a better chart designer."
9. 倒置軸在 Lisnic 資料「0.6%」的分母在原文有歧義（"of all posts" 出現在「推論錯誤推文中最常見的違規」句）→ 改寫「不到 1%」。
10. Rho 的文獻來源原寫「Cairo 2019」→ 確認參考文獻就是 How Charts Lie 後改寫「Cairo 這本書」。

🟢 Confirmed（細節見 evidence）
- Trump 訪談引語、80% 面積、46.1／48.2、304／227；Posobiec 封面；Krugman 與 FBI 數字、"bobbles"；酒吧比喻；Fox 35→39.6、"most conspicuous trick"、"many others…far less easy to spot"；Pew 37%（Pew 原文 63% 選對）；Columbia 100+、pineapple；King 16.74；生態謬誤；Balchin；兩段 blockquote 逐字。
- Marketplace：30 人公司、3/5、平均男高、Barclays 43.5%、作者自承犯過書中多數錯誤。
- Lisnic：抽樣期間與流程、9,958、四人 400 則低一致、中立 84.5%、12%／11%／13%、87%、七類推論錯誤與例子、>40% 儀表板、58% 截圖、vulnerable visualizations、兩個解釋、Lo 57%、設計建議、三項限制。
- Pandey：MTurk、38 人中 30 答反、控制組 39/40、刺激物、截斷長條 Likert 差異。
- Rho：68 人、14 種、快速讀圖指示、0.970→0.165、排名第二、截斷 negligible、圖示長條與壓縮軸不顯著、3D 比較、限制。
- Chan 推文日期與原話、2005 年法案。
- `pnpm check:links`：13 條外部連結無壞連結；ACM DOI 與 eScholarship 回 403（擋機器人，已用其他工具開過）。

## post-review

機械檢查：`pnpm check:references`（本篇兩檔無錯；全站 3 個 error 屬同批其他未完成篇的 -en 連結）、`pnpm check:tw` 0 blocking、`pnpm check:no-emoji` 通過、`check-process-leak` 通過、`check-post-quality` 只剩 tag 對應詞警告（已在正文補「錯誤資訊」／"misinformation"）。

🔴 已修
1. inline 來源：開頭段與導論各例子的數字原本只在第二段之後有連結 → 「導論」二字連到 PDF，例子區塊開頭註明出處；Marketplace 小節開頭加連結。
2. H2「每一種謊各示範一次」與內容不符（導論沒示範不確定性、可疑資料）→ 改為「只有一個是做壞的圖」，直接扣聚焦問題。

🟡 已修
3. 冷讀預判會卡的術語：雙軸、截斷軸第一次出現補白話；CogSci、CHI 補一句是什麼會議。
4. 系列連結篇名對照 written-posts 與 en 版 title（「Area on a Map Is Not People」「Should a Chart Title State the Conclusion?」）。

🟢
- 書籍導讀正文先後：開頭三段交代作者、出版、讀哪幾章與為什麼能代表全書、讀者能做什麼 → 1a 核心主張兩段原文 → 例子本身 → Cairo 自己對「做壞的圖」的定位 → Lisnic／Pandey／Rho → 值不值得讀 → 回答系列問題 → 三步做法＋今晚動作。
- 規劃用語、固定標籤 H2：無。查證過程沒進正文；「第 2–6 章沒公開」是會改變讀者理解的限制，留一句。
- 主題歸屬：選舉地圖的處理連到〈地圖上的面積不是人〉，不重講；設計誤讀連到圓餅篇。
- 圖解：用一張比較表（例子 × 對錯 × 類型）代替圖；兩條證據線（頻率 vs 嚴重度）以一段文字對照，內容只有兩項，不另畫圖。
- tags：visualization、infographic、reading-guide、misinformation、books，全為既有 tag。

## post-polish

register-scan（zh）：長句由初稿 41/162 句（25%）斷到 2 句；但書密度 10%；引述區塊 2；姓名當主詞 0；模板化轉折 0；scan-ledger 無命中。

已修
1. 開頭三段與 Krugman、King、Lisnic 方法段逐句斷句；英文長引句改為中文意譯（malice 原則、"Even if a chart is correctly designed…"），只保留兩段 blockquote 與三句短英文原話。
2. 數字密度：King 的 16.74 改「十幾倍」；Krugman 段年份改相對說法；Lisnic 抽樣期間改「2020 年中到 2021 年秋」；Pandey 只留 38 人中 30 人；Rho 刪重複的「14 種裡」。剩下 4 個以上數字的段落都是日期＋單一關鍵數字，保留。
3. 英文版同步上述改動；英文另照原文用詞（bobbles、Business Weekly Publications）。

## 冷讀

子 agent 冷讀依本批指示不派；以下是作者自己只看渲染正文的冷讀，獨立冷讀由主 session 另以 Codex 補做。

1. 論點是什麼？能答：Cairo 2019 年《How Charts Lie》主張圖會因資料錯、資料太少、設計壞、讀者讀過頭而「說謊」；導論用 2016 各郡地圖、Krugman 謀殺率、Fox 稅率長條、Pew 散布圖、King 死亡率表示範。
2. 作者說法與後來研究差在哪？能答：Cairo 已說截斷軸最顯眼但只是之一；Lisnic 2023 量化：9,958 則推文只有約 12% 違規、與是否誤導無關，誤導靠挑資料、自訂門檻、因果推論；Pandey、Rho 補上倒置軸在快速閱讀時讓多數人讀反。
3. 讀完能做什麼、對系列多說了什麼？能答：寫一句最可能的誤讀、把缺的前提畫上圖、檢查軸方向；系列層面是「讀得懂」要延伸到圖被截圖斷章取義時仍站得住。
4. 卡住的詞：初讀時「雙軸」「截斷軸」「CogSci」沒解釋 → 已在正文補白話。未見規劃用語或對岸用語。

## Codex 獨立冷讀

主 session 以 Codex 對中文版做獨立冷讀（只給正文），第 1–2 題答得出主張與今晚動作。第 3–5 題逐條處理，中英同步：

卡住處
1. 「只有一個是做壞的圖」定義不清（刻意少放資料算不算）→ 例子段末補定義：做壞＝畫法違反讀圖慣例（刻度不從 0、軸倒置、面積表數量）；刻意少放資料也是問題，但錯在選資料不在畫法。
2. 「逐則編碼」→ 改為「由研究者人工逐則分類」，並列出分類項目（圖的來源、文字立場、設計違規、推論錯誤）。
3. 「自訂門檻」→ 改為「自己定『多嚴重才算嚴重』」，補一句：疫情嚴重度沒有公認標準，發文者自己畫線再說數字沒過線。
4. 截斷長條「效果可忽略」與 Pandey「放大差距」看似矛盾 → Rho 句改成「對答對題目的影響」可忽略；另加一段說明兩者並存：Pandey 量差距的印象，Rho 量讀出數值的正確率，截斷長條放大印象但不太讓人讀錯數字，倒置軸則讀反方向。
5. 「區間帶」→ 補白話（折線上下一條淡色帶子，標出可能範圍），連到〈誤差線為什麼常被讀錯〉。

翻譯腔與筆記感
6. 「最後的數字地圖」→「最終結果的地圖」。
7. 「導論是全書縮影」「只引章名不轉述」「歸類是本篇整理的」「下表與各小節除了最後一段摘錄」全部刪除；只讀導論＋書摘的揭露併成開頭第二段一句，後文「從公開的導論看」改「從導論看」，不再重複。
8. 「放在『之一』的位置」→「Cairo 在導論裡已經說截斷軸只是眾多手法之一」。
9. 「前者量的是…後者量的是」→「Lisnic 算的是誤導多常發生，Rho 等人量的是誤導發生時有多嚴重」。

結構
10. 開頭川普故事後的出版社、頁數、授權兩段壓成兩三句（作者、出版社與繁中版、公開導論），全書目次段刪除，章名併成「Cairo 想證明什麼」節末一句；該節移到例子之後，故事直接接第一張表。寫書動機一句併入該節。

改後重跑：check:references（全站 0 error）、check:tw 0 blocking、register-scan 長句剩 2 句、check:no-emoji、check-process-leak 皆通過。
