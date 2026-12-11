# The Pudding 篇查證紀錄（2026-12-11）

工具：Groundlane web_fetch（pitch、about、pivot、gendered-descriptions 成功；後段多次 300s 逾時）→ curl 直接抓 pudding.cool 與訪談頁 → Firecrawl Alexandria web-archive-org captures/content（Wayback 直連被拒，curl 連線失敗）。toolDegradation：Groundlane fetch 逾時、Wayback curl 被擋，改 Firecrawl。

## 一手來源與逐字

| 來源 | 讀取 | 用到的內容 |
|---|---|---|
| https://pudding.cool/pitch/ （2026-12-11 現行） | ✅ 全文 | 五個問題逐字；「We do not accept pitches solely from AI agents.」；「We've reached capacity for 2026 and have paused pitches for the rest of the year.」；$7,200 end-to-end；several months；review monthly；"commission just a few custom visual essays each quarter"；第三方目錄收費要求退款句 |
| Wayback 版本比對（Firecrawl captures/content） | ✅ | 2025-09-06、2025-11-11、2025-12-14、2026-02-11、2026-04-10、2026-06-10：舊版三條（worthy of public discourse / 20 minutes；deeper truth；showing not telling）。2026-07-10、07-22、08-09、09-10：五問版，含 human curiosity，**無** AI agents 句。2026-10-16：出現 AI agents 句，尚未暫停。2026-11-05：暫停公告＋表單移除＋第三方目錄退款句。2026-11-20：頁首「2026 Pudding Cup is now open」。curl 舊快照：2022-08～2023-12 稿費 $7,000；2024-06 起 $7,200 |
| Nieman Lab 2017-05-05 | ✅ | 自由撰稿 flat rate $5,000；Polygraph 客戶案養編輯部；三名全職；「weekly journal」「not news related」 |
| https://pudding.cool/about/ | ✅ | since 2017；collective，個人自選題、從研究到程式；no deadlines；many ideas killed；團隊名單 10 人；Awards 表（SND Best in Show 2024、2025 等） |
| SND46 公告 2025-04-30 | ✅ | Washington Post 與 The Pudding 獲 World's Best Designed Digital；評審：「Innovators may occasionally risk imperfections」「more is simply more」 |
| Amber Thomas〈Continue, Pivot, or Put it Down〉2020-08 | ✅ 全文（含流程圖文字） | 岔路問題：unique question、answered with data、data exist、collect yourself、ethical、results interesting、right person；例：Summoning Salt 放下、香蕉食譜資料缺一世紀放下、Florida Man 倫理放下、Hipster Summer Reading List 翻轉問題（前 1% 書占 20% 借閱）、Ali Wong 放幾個月後換角度、男裝 T 恤顏色 600 件無差放下；口袋問題改寫例 |
| Erin Davis〈The Courage (and Disappointment) of Pitching a Visual Essay〉 | ✅ 全文 | Trader Joe's 停車場：約 200 家加州店＋100 家 Safeway/Whole Foods，40 小時，無差異；退件信原文「we'd like to see a stronger narrative」；成功案：gendered descriptions，「No matter the results, there'd be something interesting」；一年；Hard work != good work |
| The Pudding〈Can an AI make a data-driven, visual story?〉2024-07，Russell Samora、Michelle Pera-McGhee | ✅ 全文 | 四階段評分 C+、B-、B+、D，總分 C+；ChatGPT(4) 與 Claude (3 Opus) 並行後專注 Claude；「lack of iteration」；IKEA 比喻；仍用 AI 寫輔助腳本、標題選項、點子對練、Git、在大量文件找人名；「more as editors of the small tasks」 |
| Off-Menu 訪談 Matt Daniels 2024-06-12 | ✅ | 約 8 名員工自選題；rubric；prior art research；內部沒有傳統編輯把關；「We accept the losses from having a low filter」；故事先於程式、有只做故事的合約；quirky brand vs juvenile detention |
| Film Dialogue 2017-03 | ✅ | census rather than a study；100 字門檻；Schindler's List 100% vs 99.5%；individual films will definitely have errors |
| archives 頁 | ✅ | #214（2026-02）～#230（2026-12）；2026 年 17 篇 |
| github.com/the-pudding/data（gh） | ✅ | Public，描述「Data sets created for stories on The Pudding, open to the public.」 |

## 不寫進正文／限制
- 頁面沒有說明加 AI agents 句的原因；正文只寫時間點與條文，不推因果。
- 團隊規模：about 列 10 人，Daniels 2024 說約 8 人；正文寫「十人上下」並附 about。
- facet-orgs 說「SND46 World's Best Digital」✅ 與原文相符（2025-04 公告，評 2024 年作品）。
