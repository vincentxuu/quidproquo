# evidence：消失的圖表團隊（2021–2026）

查證日期 2026-12-11。工具：Groundlane web_fetch（Nieman Lab、Lingua Sinica、LinkedIn Alberti 成功；Storybench、田間逾時 300s）→ curl 直抓（Storybench、UNAV、TUBE、Flourish、新華網、Periscopic LinkedIn、OWID、Distill、SND）→ jina read_url（田間，curl 遇 Cloudflare 檢查頁）；Groundlane web_search（Malofiej 日期、SND 獎）。jina search_web 需要 API key，未用。

| 事件 | 日期 | 原文摘錄 | 來源 | 讀取 |
|---|---|---|---|---|
| Distill 停刊 | 2021-07-02 | "Starting today Distill will be taking a one year hiatus, which may be extended indefinitely."；"the primary bottleneck is the amount of effort it takes to produce"；"volunteer editors would often spend 50 or more hours improving articles" | https://distill.pub/2021/distill-hiatus/ | 全文 ✅ |
| Malofiej 暫停 | 2021-10-01（Wikipedia 記載；Cool Infographics 2021-11-05 轉載） | "decided to stop holding Malofiej and ÑH, and to open a period of reflection"；首屆 1993；疫情兩年 | https://en.unav.edu/web/school-of-communication/about-the-school/premios/premios-nh ；https://coolinfographics.com/news/2021/11/5/malofiej-postponed | UNAV 頁全文 ✅（頁面無日期；2026-12-11 仍掛暫停文） |
| Flourish 加入 Canva | 2022-02-02 | "we've joined the Canva family"；Personal 方案對新用戶退場 | https://flourish.studio/blog/flourish-canva/ | 全文 ✅ |
| TUBE GRAPHICS 事業承繼改名 Lecursus | 2024-10-01 | 「2024.10.1 事業承継と同時に会社名を変更」；代表交代、木村博之轉 fellow；業務欄 Web service／System dev／DX／Infographics；1995 Malofiej 金賞 | http://www.tubegraphics.co.jp/company.html | 全文 ✅ |
| 澎湃財經＋視覺中心合併 | 2025-02（文章 2025-10-09） | 「將財經中心與視覺中心合併為『財經與視覺中心』」；《財晓得》財經解釋類短視頻；「從報題到發布往往需經歷22道工序」；「責任編輯負責統籌把關」；美數課 2014 上線 | 中國記協網轉載張澤紅（澎湃數據新聞部總監） http://www.xinhuanet.com/zgjx/2019v/20251009/e0b3a9e4a87b4b04924c221054669c06/c.html | 全文 ✅ |
| Periscopic 結束營業 | 2025-03-04 | "will cease operations effective immediately"；2004 由 Kim Rees、Dino Citraro 創立；"faced increasing challenges in sustaining its operations" | Dino Citraro LinkedIn 新聞稿 | 全文 ✅；periscopic.com 2026-12-11 仍可開 |
| 538 關閉 | 2025-03-05（WSJ 3/4 晚報導） | Disney 裁 ABC News 與 Disney Entertainment 約 200 職位，538 約 15 人；2023 年約 35 人；Morris："instructed not to publish any new content, all planned updates to polls data and averages are canceled indefinitely" | https://www.niemanlab.org/2025/03/fivethirtyeight-is-shutting-down-as-part-of-broader-cuts-at-abc-and-disney/ | 主要段落 ✅ |
| 538 網址現況 | 2026-12-11 | abcnews.go.com/538 → 301 → /politics；projects.fivethirtyeight.com/polls/approval/donald-trump/ → 302 → abcnews.go.com/politics | curl -I | 實測 ✅ |
| WaPo SND 世界最佳數位設計 | 2025-04-30 | SND46 "The Washington Post and The Pudding have been named World's Best Designed Digital" | https://snd.org/de-volkskrant-politico-europe-the-washington-post-and-the-pudding-named-worlds-best-designed/ | ✅ |
| WaPo 裁員 | 2026-02-04（週三；Storybench 2026-02-06 文） | "laid off more than 300 of about 800 journalists"；"the design and data visualization teams were also gutted" | https://www.storybench.org/layoffs-at-the-washington-post-gut-an-innovative-newsroom/ （Dan Zedek） | 開頭段 ✅ |
| READr 停更 | 2026-04-19 | 田間編按：「2026年4月19日，《READr》與讀者告別，但會維持現有網站，只是不再更新。」；Lingua Sinica："made no formal announcement of closure"；總編 2 月底、製作人 3 月底請辭；團隊一名總編四名記者；「比較多朝向開發套件……工程師開發完就可以退場，記者下次要用套件時，只要把資料輸入進去」 | https://tian-jian.org/interview-with-readr/ ；https://lingua-sinica.org/readr-signs-off/ | 全文 ✅；readr.tw 2026-12-11 仍可開，最新精選 2025-11 |
| OWID Grapher 改授權 | 2026-05-12（commit d692b048） | "switch to proprietary licence and add contributor agreement"；LICENSE.md："You may view and study the source code ... you may not copy, modify, distribute"；舊版 MIT 不可撤回；2023 文："the Grapher is open-source ... MIT license"；FAQ：自製圖表仍 CC BY | gh api repos/owid/owid-grapher；https://ourworldindata.org/redesigning-our-interactive-data-visualizations ；https://ourworldindata.org/faqs | ✅ |
| Axios 資料視覺化團隊裁撤 | 2026-08-24（貼文 2026-08-25 "Yesterday I learned"） | "eliminating the data visualization team I've built and led for nearly seven years"；最多 13 人；"We built tools that were the envy of the industry and gave people across the newsroom the ability to make sophisticated visualizations themselves. I sometimes joked that I was trying to automate myself out of a job. Whoops." | Danielle Alberti LinkedIn | 全文 ✅ |

未用：Vox.com 裁員（WGAE 只讀摘要，且非圖表團隊）、HuffPost／JFM（🟡）、Observable（🟡）、Press Gazette 裁員總數（未重新開啟）。
因果：沒有任何來源說是 AI 或工具取代圖表團隊。
