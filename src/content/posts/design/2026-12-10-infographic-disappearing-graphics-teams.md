---
title: "消失的圖表團隊（2021–2026）：得獎團隊被裁、停更、改授權之後，判斷落在誰身上"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, journalism, open-source, reading-guide]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 108
tldr: "華盛頓郵報、FiveThirtyEight、Axios、Periscopic 的圖表團隊在 2025–2026 年被裁或結束營業，READr、Distill 停更，Our World in Data 的 Grapher 程式碼改成專有授權。引用範例前先查團隊、連結和授權還在不在；把做圖交給工具或 agent 之前，先寫下原本由團隊做的判斷改由誰做。"
description: "整理 2021–2026 年間圖表與資料視覺化團隊的裁撤、停更、改授權與轉型紀錄，每件附一手來源與日期；說明引用範例前要查的四件事，以及工具化之後「這張圖該不該這樣畫」的判斷落到誰身上。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-disappearing-graphics-teams-en)

2025 年 4 月 30 日，[新聞設計協會（SND）宣布](https://snd.org/de-volkskrant-politico-europe-the-washington-post-and-the-pudding-named-worlds-best-designed/)華盛頓郵報與 The Pudding 拿下「世界最佳數位設計」，這是 SND 能給一家媒體的最高榮譽。評審說郵報從插畫、影片、圖表到字體，都知道讀者在不同裝置上怎麼讀。

不到一年，2026 年 2 月初，郵報裁掉編輯部三分之一以上的記者。[Storybench](https://www.storybench.org/layoffs-at-the-washington-post-gut-an-innovative-newsroom/) 的報導寫道，外界多半在談體育版和書評版被砍，但設計與資料視覺化團隊「也被掏空了」。

這個系列一路引用各家編輯部的作品與做法。這篇反過來問：那些團隊現在還在嗎？讀完你會知道 2021 到 2026 年間哪些知名圖表團隊被裁、停更或改授權，也知道引用範例前要查哪四件事。最後談一個給做 AI 工具的人的問題：做圖被做成工具、交給非專業的人或 agent 之後，「這張圖該不該這樣畫」的判斷落在誰身上？

## 2021–2026：一張時間表

下表只收有一手來源或可靠報導、日期確定的事件。「網站現況」是 2026 年 12 月打開的結果。

| 時間 | 團隊 | 發生什麼 | 網站現況 |
|---|---|---|---|
| 2021-07 | [Distill](https://distill.pub/2021/distill-hiatus/)（機器學習互動解說期刊） | 宣布停刊一年，「可能無限延長」 | 舊文章都在，未復刊 |
| 2021-10 | [Malofiej 獎](https://en.unav.edu/web/school-of-communication/about-the-school/premios/premios-nh)（新聞資訊圖表獎） | 主辦的納瓦拉大學停辦，進入「反思期」 | 官網仍掛暫停公告 |
| 2022-02 | [Flourish](https://flourish.studio/blog/flourish-canva/)（新聞圖表工具） | 被 Canva 收購 | 仍營運 |
| 2024-10 | [TUBE GRAPHICS](http://www.tubegraphics.co.jp/company.html)（日本資訊圖表工作室） | 改名 Lecursus，原有業務由它接手，另加入系統開發與數位行銷 | 仍營運 |
| 2025-02 | [澎湃新聞](http://www.xinhuanet.com/zgjx/2019v/20251009/e0b3a9e4a87b4b04924c221054669c06/c.html)（上海） | 財經中心與視覺中心合併，主力改做財經解說短影音 | 仍營運 |
| 2025-03 | [Periscopic](https://www.linkedin.com/posts/dino-citraro-a6538b7_periscopic-press-release-4-march-2025pdf-activity-7302766406452789249-g9nf)（美國資料視覺化工作室） | 成立 20 年後「即日起結束營業」 | 作品頁還開得到 |
| 2025-03 | [FiveThirtyEight](https://www.niemanlab.org/2025/03/fivethirtyeight-is-shutting-down-as-part-of-broader-cuts-at-abc-and-disney/)（ABC 旗下選舉資料網站） | 全員裁撤，民調平均停止更新 | 網址轉到 ABC 政治新聞首頁 |
| 2026-02 | [華盛頓郵報](https://www.storybench.org/layoffs-at-the-washington-post-gut-an-innovative-newsroom/) | 大裁員，設計與資料視覺化團隊被掏空 | 仍營運 |
| 2026-04 | [READr](https://tian-jian.org/interview-with-readr/)（鏡週刊旗下資料新聞） | 4 月 19 日向讀者告別，網站保留但不再更新 | 網站還在 |
| 2026-05 | [Our World in Data](https://github.com/owid/owid-grapher)（OWID）的 Grapher | 圖表程式碼從 MIT 開源改成專有授權 | 圖表仍可依 CC BY 使用 |
| 2026-08 | [Axios](https://www.linkedin.com/posts/daniellealberti_danielle-alberti-activity-7497995430165729281-_Tf3) 資料視覺化團隊 | 整組裁撤 | Axios 仍營運 |

這十一件可以分成四種：裁撤、停更、改授權或換主人、轉型。

## 裁撤：團隊沒了，作品和工具留在網路上

**FiveThirtyEight。** 2025 年 3 月初，華爾街日報報導 Disney 要在 ABC News 與 Disney Entertainment 裁員，其中包括整個 538。據 [Nieman Lab](https://www.niemanlab.org/2025/03/fivethirtyeight-is-shutting-down-as-part-of-broader-cuts-at-abc-and-disney/) 整理，538 當時約 15 人。負責選舉預測的 G. Elliott Morris 隔天寫：「我們被指示不得再發布任何新內容，所有預定的民調資料與平均值更新都無限期取消。」今天打開 538 的總統支持度追蹤頁，會被轉到 ABC 的政治新聞首頁。

**Periscopic。** 這家在波特蘭成立的工作室，以「用資料做好事」為口號，新聞稿特別提到的代表作是美國槍枝死亡的視覺化。2025 年 3 月 4 日的[新聞稿](https://www.linkedin.com/posts/dino-citraro-a6538b7_periscopic-press-release-4-march-2025pdf-activity-7302766406452789249-g9nf)說它「即日起結束營業」，理由只有一句：隨著資料視覺化的環境改變，維持營運愈來愈困難。

**華盛頓郵報。** 前一年才拿下 SND 最高榮譽，2026 年 2 月的裁員裡，設計與資料視覺化團隊也被大幅裁減。[Storybench](https://www.storybench.org/layoffs-at-the-washington-post-gut-an-innovative-newsroom/) 那篇文章把郵報幾件視覺專題的幕後訪談重新列出來，有些受訪者就在這次被裁。

**Axios。** 2026 年 8 月，Axios 資料視覺化團隊的負責人 Danielle Alberti [在 LinkedIn 寫道](https://www.linkedin.com/posts/daniellealberti_danielle-alberti-activity-7497995430165729281-_Tf3)，公司要裁撤她帶了將近七年的團隊。這個團隊每天替全國版和地方版做幾十張快速出稿的圖，也做長篇專題。她接著寫：

> 我們做出了讓業界羨慕的工具，讓整個編輯部的人都能自己做出精緻的視覺化。我有時開玩笑說，我一直在努力把自己的工作自動化，自動化到把自己弄失業。這下好了。

## 停更：網站還在，但不再更新

**READr。** 2018 年由鏡週刊程式設計中心成立，做過新冠假訊息分析、上海封城求助訊息的視覺化，也做過政治獻金與選舉政見的群眾協作平台。2026 年初，總編輯簡信昌與製作人李又如接受[《田間》專訪](https://tian-jian.org/interview-with-readr/)，當時團隊是一位總編輯加四位記者。[Lingua Sinica](https://lingua-sinica.org/readr-signs-off/) 報導，總編輯在 2 月底、製作人在 3 月底先後請辭，4 月 19 日團隊向讀者告別；READr 沒有發正式的停刊公告，網站至今還開著。為什麼停，公開紀錄沒有說。

**Distill。** 這份期刊專門刊登機器學習的互動圖解與視覺化解說。2021 年夏天，編輯群在[停刊公告](https://distill.pub/2021/distill-hiatus/)裡寫得很直白：要讓更多人寫出 Distill 式的文章，瓶頸不是沒有地方發表，是做一篇要花的力氣。早期的文章，志工編輯常常要花 50 小時以上幫作者改圖、改文字，「這份看不見的工作，跟自己寫一篇短文差不多」。編輯群陸續過勞，於是停刊。

**Malofiej 獎。** 這個辦了將近三十年、被稱為「資訊圖表界普立茲」的獎，2021 年 10 月由主辦的[納瓦拉大學傳播學院](https://en.unav.edu/web/school-of-communication/about-the-school/premios/premios-nh)宣布停辦。理由是疫情下連續兩年在特殊條件下舉辦，想停下來「重新思考什麼是本質、什麼是附屬」。到 2026 年底，官網上仍是這份暫停公告。對讀者的影響很具體：拿 Malofiej 得獎名單找範例，資料停在 2021 年暫停之前；近年的作品要改看 SND 或 [Sigma 資料新聞獎](https://www.sigmaawards.org/)。

## 改授權或換主人：工具還能用，條件變了

**Our World in Data 的 Grapher。** OWID 網站上那些可以切國家、拉時間軸的互動圖，都是同一套叫 Grapher 的工具畫的。[官方介紹改版的文章](https://ourworldindata.org/redesigning-our-interactive-data-visualizations)還寫著「可重用是 Grapher 的核心」「和我們所有工具一樣，Grapher 是開源的，以 MIT 授權發布」。2026 年 5 月 12 日，GitHub 上的一筆 commit 把授權改成專有。現在的 [LICENSE](https://github.com/owid/owid-grapher/blob/master/LICENSE.md) 只允許「檢視與研究」原始碼，複製、修改、散布或用在自己的產品裡，都要先取得書面許可。改版之前取得的版本仍照 MIT 條款使用；判斷手上是哪一版，看那份程式碼附的 LICENSE 檔寫的是不是 MIT。

要分清楚的是：變的是程式碼，不是圖。依 OWID 的[常見問題](https://ourworldindata.org/faqs)，網站上帶 OWID 標誌與 CC BY 標記的圖表，標明出處就能使用、轉載。也就是說，把 OWID 的圖嵌進文章不受影響；拿 Grapher 的程式碼來改成自己的圖表工具，就要另外取得授權。

**Flourish。** 這個許多編輯部用來做互動圖的工具，2022 年 2 月[宣布加入 Canva](https://flourish.studio/blog/flourish-canva/)。當時的公告寫明，原本主打「圖表不公開」的付費個人方案不再開放新使用者。工具還在，但方案、價格與功能方向由新東家決定。

## 轉型：團隊還在，產出換了形式

**澎湃新聞。** 這家上海媒體一上線就成立了資料新聞團隊，招牌專欄叫「美數課」。資料新聞部總監張澤紅在[一篇自述文章](http://www.xinhuanet.com/zgjx/2019v/20251009/e0b3a9e4a87b4b04924c221054669c06/c.html)裡說，2025 年 2 月澎湃把財經中心與視覺中心合併，推出主打「財經解釋類短影片」的新品牌。文中寫到，一篇稿子從提案到發布通常要經過 22 道工序，由責任編輯負責統籌把關。

**TUBE GRAPHICS。** 1995 年拿過 Malofiej 金獎的日本資訊圖表工作室，2024 年 10 月 1 日[改名 Lecursus，原有業務由它接手](http://www.tubegraphics.co.jp/company.html)，創辦人木村博之改任顧問（fellow）。公司頁列出的業務除了資訊圖表，還有網路服務、系統開發與數位行銷。

## 裁員的原因，公開紀錄只說到這裡

看完這張表，很容易下結論說「工具或 AI 取代了圖表團隊」。這些紀錄撐不起這個結論。

能看到的原因都是組織層級的。538 是 Disney 整體裁員的一部分，郵報是編輯部裁掉三分之一以上的記者，Periscopic 說維持營運愈來愈難。Distill 說編輯過勞，Malofiej 說要重新思考，READr 沒有說。沒有任何一份公告把原因歸給 AI 或自動化工具。Alberti 那句「自動化到把自己弄失業」是自嘲，她沒有說 Axios 裁撤團隊是因為工具夠好了。

另一個限制是這張表只收得到「有人寫下來」的事件。小型編輯部的圖表組被併掉、一個人的圖表職缺沒有補，通常不會有新聞稿。

## 引用範例之前，查四件事

這個系列和許多設計教材都會拿得獎作品當範例。上面的紀錄告訴我們，範例本身會壞掉。引用之前花五分鐘查：

1. **連結還活著嗎。** 538 的圖表網址現在會轉到別的頁面；文章裡嵌的互動圖可能變成空白框。引用時附上 [Wayback Machine](https://web.archive.org/) 的存檔連結，或截一張靜態圖放在旁邊。
2. **團隊還在嗎。** 團隊不在了，作品裡的資料就不會再更新，錯誤也不會再修正。寫「某某團隊這樣做」時，加上年份，例如「Axios（2026 年以前）」。
3. **授權有沒有變。** 分開看「圖的授權」和「工具的授權」。OWID 的圖仍是 CC BY，Grapher 的程式碼已經不是 MIT。打算拿開源工具當自己產品的底層，先看 LICENSE 檔的最近一筆修改。
4. **獎項資料庫斷在哪一年。** Malofiej 的名單停在 2021 年暫停之前；要找近年作品，改查還在辦的獎。

## 工具化之後，判斷落在誰身上

回到 Alberti 那句話。Axios 團隊做的事，是把專業做圖的做法做成工具，讓整個編輯部的人都能自己做出像樣的圖。READr 走的是同一條路：總編輯在專訪裡說，這幾年他們少做特製頁面，改成開發套件，「工程師開發完就可以退場，記者下次要用套件時，只要把資料輸入進去，就可以產生他要的內容」。

工具能把「怎麼畫」固定下來：字級、配色、軸線、圖例位置。它固定不了的是另一類判斷：這組資料能不能回答這個問題、比較基準對不對（例如拿今年全年跟去年半年比，或直接比人口差好幾倍的兩個縣市的總數）、這張圖會不會讓讀者讀出資料沒有說的結論。在一個有圖表團隊的編輯部，這些判斷有人在做，即使沒有寫下來。Distill 的停刊公告把這件事講得最清楚：每篇文章背後有 50 多個小時「看不見的工作」，那就是判斷本身。澎湃的 22 道工序走的是另一條路，把判斷拆成明確的關卡，指定責任編輯把關。

團隊被裁掉之後，工具還在，判斷卻不會跟著留在工具裡。它落到按下「發布」的那個人身上，而那個人可能沒有受過做圖訓練，也沒有時間細想。換成 AI agent 也一樣：agent 可以照 skill 畫出格式正確的圖，但 skill 沒寫到的判斷，就沒有人做。「跑得出」不等於「畫得對」，這個落差見〈[AI 畫的資訊圖錯在哪](/posts/design/2026-12-10-infographic-ai-infographic-errors)〉。

所以，把做圖交給工具或 agent 之前，先列一張清單：原本團隊會在哪幾個時間點停下來看？看什麼？每一項寫上由誰負責。能寫成規則的交給腳本檢查，需要看例子的放進 skill（給 agent 讀的操作說明，可以附一張畫錯的圖和改好的版本），剩下的明確指定一個人。

## 今晚可以做的事

打開你最近寫的一篇文章或一份簡報，找出裡面引用的外部圖表或範例，逐一做兩件事：點一次連結，確認還打得開；查一次出處團隊或工具的現況，必要時在引用處加上年份或存檔連結。

如果你正在把做圖交給 agent，另外寫一份五行以內的清單：「以前這些圖是誰看過才發？他看的是什麼？」每一行旁邊寫上現在由誰負責。寫不出負責人的那一行，就是團隊離開後沒人接手的判斷。

## 參考資料

- Society for News Design, [de Volkskrant, Politico Europe, The Washington Post and The Pudding named World's Best Designed](https://snd.org/de-volkskrant-politico-europe-the-washington-post-and-the-pudding-named-worlds-best-designed/)（2025-04-30）
- Dan Zedek, [Layoffs at The Washington Post gut an innovative newsroom](https://www.storybench.org/layoffs-at-the-washington-post-gut-an-innovative-newsroom/)，Storybench（2026-02-06）
- Laura Hazard Owen, [FiveThirtyEight is shutting down as part of broader cuts at ABC and Disney](https://www.niemanlab.org/2025/03/fivethirtyeight-is-shutting-down-as-part-of-broader-cuts-at-abc-and-disney/)，Nieman Lab（2025-03-05）
- Periscopic, [Periscopic Announces Closure After Twenty Years of Pioneering Data Visualization](https://www.linkedin.com/posts/dino-citraro-a6538b7_periscopic-press-release-4-march-2025pdf-activity-7302766406452789249-g9nf)（新聞稿，2025-03-04）
- Danielle Alberti, [LinkedIn 貼文：Axios 裁撤資料視覺化團隊](https://www.linkedin.com/posts/daniellealberti_danielle-alberti-activity-7497995430165729281-_Tf3)（2026-08-25）
- 田間，[〈專訪 READr 總編輯簡信昌、製作人李又如〉](https://tian-jian.org/interview-with-readr/)（2026-01-27，含 2026-04 編按）
- Mark Chiu, [READr Signs Off](https://lingua-sinica.org/readr-signs-off/)，Lingua Sinica（2026-04）
- Distill Editorial Team, [Distill Hiatus](https://distill.pub/2021/distill-hiatus/)（2021-07-02）
- University of Navarra School of Communication, [Malofiej 與 ÑH 暫停公告](https://en.unav.edu/web/school-of-communication/about-the-school/premios/premios-nh)（2021-10）；Cool Infographics, [Malofiej Postponed](https://coolinfographics.com/news/2021/11/5/malofiej-postponed)（2021-11-05）
- Our World in Data, [Redesigning our interactive data visualizations](https://ourworldindata.org/redesigning-our-interactive-data-visualizations)（2023-10）；[owid-grapher LICENSE](https://github.com/owid/owid-grapher/blob/master/LICENSE.md) 與 [2026-05-12 授權變更 commit](https://github.com/owid/owid-grapher/commit/d692b048)；[OWID FAQs](https://ourworldindata.org/faqs)
- Flourish, [Some big news: Flourish is now part of the Canva family](https://flourish.studio/blog/flourish-canva/)（2022-02-02）
- 張澤紅，[〈學經濟學新聞學美術的，這下統一了〉](http://www.xinhuanet.com/zgjx/2019v/20251009/e0b3a9e4a87b4b04924c221054669c06/c.html)，中國記協網（2025-10-09）
- TUBE GRAPHICS／Lecursus，[會社概要](http://www.tubegraphics.co.jp/company.html)（2024-10 事業承繼）
- 本系列：[資訊圖表設計：系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)
