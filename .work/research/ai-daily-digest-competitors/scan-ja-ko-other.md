# 非英非中 AI 日報母群掃描（日、韓、歐、印、中東、拉美、非洲）

掃描日：2026-12-06（JST/KST 中午前後）
用途：日報競品，用來交叉檢核事實、補足選題的地區多元性。重點看兩件事：能不能用機器收集（RSS），有沒有連回一手來源。

欄位說明：
- **最近一期**：實際抓 RSS 或頁面看到的最新日期，不是推估。
- **頻率**：依 RSS 內 2026-11-29～12-06 有發文的天數，以及每天的篇數判斷。
- **RSS**：2026-12-06 用 curl 實測。HTTP 200、能解析為 XML 且有 item 才標可用。
- **附原始來源**：抽 1 篇文章，看內文有沒有連到非自家網域的一手來源（公司公告、論文、政府、原報導）。只抽一篇，所以標「抽樣」。
- 沒查到就寫「未查」。

## 日本

| 名稱 | URL | 語言/地區 | 頻率 | 最近一期 | 發行者類型 | RSS（實測） | 附原始來源 | 付費牆 |
|---|---|---|---|---|---|---|---|---|
| ITmedia AI+ | https://www.itmedia.co.jp/aiplus/ | ja/日本 | 每日多篇 | 2026-12-06 | 商業科技媒體 | https://rss.itmedia.co.jp/rss/2.0/aiplus.xml 200，20 items | 少。抽樣 1 篇只連到 support.claude.com | 未見 |
| Ledge.ai | https://ledge.ai/ | ja/日本 | 幾乎每日 | 2026-12-06（首頁 HTML 日期） | AI 專門媒體（レッジ） | 無。/feed、/rss、/rss.xml、/sitemap.xml 全部 404；需要爬首頁 | 未查。內文由 JS 載入，render 後仍沒抽到正文 | 未見明確付費牆，有登入/クリップ功能 |
| 日経クロステック（IT／AI 相關） | https://xtech.nikkei.com/ | ja/日本 | 每日多篇（全站） | 2026-12-04（RSS） | 商業媒體（日經 BP） | 全站 https://xtech.nikkei.com/rss/index.rdf 200，100 items；AI 專用 feed（xtech-ai.rdf、/top/ai/）404 | 抽樣頁沒有外部來源連結 | **有**：頁面有「有料会員／会員限定」 |
| Publickey | https://www.publickey1.jp/ | ja/日本 | 每週約 5 天 | 2026-12-03 | 個人主筆的雲端/開發媒體（不是 AI 專門） | https://www.publickey1.jp/atom.xml 200，15 items | 有。抽樣連到 aws.amazon.com、aboutamazon.com | 無 |
| AIBase AI日報（日文版） | https://news.aibase.com/ja/daily | ja（中國 AIBase 翻譯版） | 每日 1 期（近期期號 12/01、12/02、12/04） | 2026-12-04 | 中國 AI 資訊站，自動/半自動翻譯 | 無。/ja/rss 404；需要爬列表頁 | **沒有**。抽樣期內沒有外部連結 | 無 |
| 一般社団法人AI活用推進機構「今日のAIニュース」 | https://ai-kikou.or.jp/ai-news-matome | ja/日本（以中小企業為對象） | 每個工作日 | 2026-12-04 | 社團法人 | https://ai-kikou.or.jp/feed/ 200，10 items（混入非新聞文章） | 有。抽樣連到 prtimes.jp、itmedia.co.jp、techno-edge.net（多為二手報導） | 無 |
| Zenn 菅原友和（sugawara_ai）每日 AI 新聞 | https://zenn.dev/sugawara_ai | ja/日本 | 每日（近 7 天 7/7） | 2026-12-05 | 個人 | https://zenn.dev/sugawara_ai/feed 200，20 items | 有。抽樣連到 openai.com、theverge.com、techcrunch.com、github.com | 無 |
| Qiita aakan〖AI News まとめ〗生成AI ニュースレポート | https://qiita.com/aakan | ja（內容涵蓋 Global、China、Japan，每則標地區） | 每日自動產出 | 2026-12-06 | 個人自動 digest | https://qiita.com/aakan/feed 200（Atom） | 每則標「ソース」名稱與原文連結（例：Pandaily、InfoQ China），多為二手媒體 | 無 |
| Zenn topic feed（AI／生成AI） | https://zenn.dev/topics/ai | ja/日本 | 每日多篇（UGC） | 2026-12-06 | 社群平台 | https://zenn.dev/topics/ai/feed、/topics/生成ai/feed 200，各 20 items | 依作者而定 | 無 |
| Qiita tag AI | https://qiita.com/tags/ai | ja/日本 | 每日多篇（UGC） | 2026-12-06 | 社群平台 | https://qiita.com/tags/ai/feed 200（只有 4 items） | 依作者而定 | 無 |
| AINOW | https://ainow.ai/ | ja/日本 | 一週約 1 天，一次多篇 | 2026-12-03 | 企業媒體（ディップ） | https://ainow.ai/feed/ 200，10 items | 解說文有外部連結 | 無 |
| WEEL | https://weel.co.jp/media/ | ja/日本 | 每週數天 | 2026-12-05 | 企業媒體（AI 顧問公司） | https://weel.co.jp/feed/ 200，10 items | 有（arxiv、openai、EU） | 無 |
| AAIP Journal 生成AIニュース | https://aaip.co.jp/journal/ai-news | ja/日本 | 一週 1～2 篇加週報 | 2026-11-27 | 企業媒體 | /feed/ 404 | 未查 | 未查 |
| aifind.jp AI 日報 | https://aifind.jp/daily/ | ja/日本 | — | — | — | 頁面 HTTP 410（已下線） | — | — |

排除與降級：
- AINOW、WEEL 近期 RSS 全是 SEO 解說文（「〜とは？解説」），不是新聞日報。保留只為了表示「起點清單中這兩家已經轉型」。
- Mavericks AI ニュース（NoLang，自稱 8.5 萬訂閱）是週刊，所以排除。
- 每日新聞「生成AI」特輯不是日報，所以不收。

## 韓國

| 名稱 | URL | 語言/地區 | 頻率 | 最近一期 | 發行者類型 | RSS（實測） | 附原始來源 | 付費牆 |
|---|---|---|---|---|---|---|---|---|
| AI타임스 | https://www.aitimes.com/ | ko/韓國 | 每日多篇 | 2026-12-06 | AI 專門媒體 | https://www.aitimes.com/rss/allArticle.xml 200，50 items | 有。抽樣連到 anthropic.com、metr.org | 頁面出現「유료」字樣，屬於什麼服務未確認；抽樣正文可讀 |
| 인공지능신문 | https://www.aitimes.kr/ | ko/韓國 | 每日多篇 | 2026-12-06 | AI 專門媒體 | https://www.aitimes.kr/rss/allArticle.xml 200，50 items | 有。抽樣連到 nature.com | 未見 |
| 전자신문（etnews） | https://www.etnews.com/ | ko/韓國 | 每日多篇 | 2026-12-06 | 產業日報 | https://rss.etnews.com/Section901.xml 200，30 items（內容以 AI/SW 為主；這個分類代號的正式名稱未查） | 抽樣沒有一手來源連結 | 未見 |
| GeekNews（news.hada.io） | https://news.hada.io/ | ko/韓國 | 每日多篇（綜合科技；AI 占比未量化） | 2026-12-06 | 社群策展（個人營運） | https://news.hada.io/rss/news 200，20 items | **有**，每則直接連原文（抽樣連到 anthropic.com、claude.com） | 無 |
| AI 포스트 | https://www.aipostkorea.com/ | ko/韓國 | 每日多篇（近 7 天 6/7） | 2026-12-05 | AI 專門媒體 | https://cdn.aipostkorea.com/rss/gn_rss_allArticle.xml 200，50 items | 抽樣沒有一手來源連結 | 未見 |
| AI 매터스（AI Matters） | https://aimatters.co.kr/ | ko/韓國 | 每日 | 2026-12-06 | AI 專門媒體＋電子報 | /feed 回傳 HTML（反爬 `ckattempt`），curl 拿不到 | 未查 | 未見 |
| 위시허브 Ai 뉴스（yuwish） | https://yuwish.kr/news | ko/韓國（以小企業主為對象） | 每日 08:00，一次多則 | 2026-12-06 | 小型業者，疑似 AI 輔助產製 | https://yuwish.kr/feed.xml 200，20 items | **有**。抽樣連到 sec.gov、ftc.go.kr、techcrunch.com | 無（標示「全文免費」） |
| kimkj.com 글로벌 AI 데일리 브리핑 | https://kimkj.com/ai-board | ko（另有英、西版） | 每日（板上 12/02～12/05 每天一則） | 2026-12-06 | 個人，自動產製 | WordPress /feed/ 已停（最新 2026-02）；KBoard https://kimkj.com/wp-content/plugins/kboard/rss.php 200，20 items（混入 podcast 逐字稿與多語言版） | 未查 | 部分是 PDF 檔，付費與否未查 |
| dAIly（daily.bond） | https://daily.bond/ | ko | — | — | — | 首頁 404（JSON），未能確認 | — | — |

不收：中央日報「AI기자의 News Briefing」是綜合新聞，用 AI 產製，不是 AI 產業日報。

## 歐洲

| 名稱 | URL | 語言/地區 | 頻率 | 最近一期 | 發行者類型 | RSS（實測） | 附原始來源 | 付費牆 |
|---|---|---|---|---|---|---|---|---|
| THE DECODER（德文） | https://the-decoder.de/ | de/德國 | 每日多篇 | 2026-12-05 | AI 專門媒體 | https://the-decoder.de/feed/ 200，10 items | 抽樣 DE 篇沒有外部連結 | **有**（頁面出現 Premium/paywall 標記） |
| THE DECODER（英文） | https://the-decoder.com/ | en/德國團隊 | 每日多篇 | 2026-12-05 | 同上 | https://the-decoder.com/feed/ 200，10 items | 有。抽樣連到 openai.com、anthropic.com、whitehouse.gov | **有**（部分 Premium） |
| heise online KI 主題 | https://www.heise.de/thema/Kuenstliche-Intelligenz | de/德國 | 每日多篇 | 2026-12-05 | 老牌 IT 媒體 | https://www.heise.de/thema/Kuenstliche-Intelligenz.xml 200，100 items（起點猜的 heise-Rubrik-KI.rdf 是 404） | 有。抽樣連到 miit.gov.cn、bbc.com、theguardian.com | **部分**（heise+） |
| heise KI-Update（podcast＋文字摘要） | https://www.heise.de/thema/KI-Update | de/德國 | 每週約 3 期（週一、三、五 kompakt 加 Deep-Dive），不是每日 | 2026-12-04 | 同上 | https://www.heise.de/thema/KI-Update.xml 200 | 文字頁連到 the-decoder.de 等 | 部分 |
| KI News Daily（Pickert GmbH） | https://ki-news-daily.de/ | de/德國 | 每日（自稱 100% 自動化） | 2026-12-05 | 企業自動 digest | https://ki-news-daily.de/feed/ 200，10 items | 有，但多為二手（heise.de、theverge.com） | 無 |
| aban news | https://abannews.com/ | de/DACH | 宣稱每個工作日 | **2026-07-03（已停更）** | 小型電子報 | https://abannews.com/feed.xml 200，但最新一期是 7/3 | 未查 | 無 |
| ActuIA | https://www.actuia.com/ | fr/法國 | 每週數天，一天多篇 | 2026-12-04 | AI 專門媒體 | https://www.actuia.com/feed/ 200，15 items | 有。抽樣連到 anthropic.com、openai.com、techcrunch.com、theregister.com | 未見 |
| Brief IA | https://www.briefia.fr/ | fr/法國 | 每日多篇（疑似自動化，凌晨連發） | 2026-12-06 | 小型媒體 | https://www.briefia.fr/rss.xml 200，50 items | **沒有**。抽樣沒有外部來源連結 | 無 |
| KLEAA | https://kleaa.fr/ | fr/法國 | 每個工作日 05:00，每期 5 則 | 2026-12-04（sitemap lastmod） | 小型電子報 | 沒有 RSS（/feed、/rss.xml 404）；sitemap.xml 200 可以拿來輪詢 | 未查 | 無（檔案庫公開） |
| Sifted（AI 分類） | https://sifted.eu/sector/artificial-intelligence | en/歐洲新創 | 全站每週 5 天以上；AI 是其中一個分類 | 2026-12-04（全站 RSS） | 新創媒體（FT 投資） | https://sifted.eu/feed 200，24 items（全站，沒有 AI 專屬 feed） | 未查。curl 抓文章 403 | **有**（部分 Pro） |
| Las Noticias de la IA | https://lasnoticiasdelaia.com/ | es/西班牙 | 每日 | 2026-12-05 | 小型網媒 | https://lasnoticiasdelaia.com/feed/ 200，10 items | 抽樣沒有一手來源 | 無 |
| BuongiornoAI | https://buongiornoai.it/ | it/義大利 | 未查 | 未查 | 電子報 | /feed 404；首頁抓不到內容 | 未查 | 未查 |

Las Noticias de la IA 的 RSS 混進 La Primitiva、Bonoloto 樂透開獎結果，選題品質有問題，只適合當地區訊號，不適合當事實比對源。

## 印度、中東、非洲、拉美、全球南方

| 名稱 | URL | 語言/地區 | 頻率 | 最近一期 | 發行者類型 | RSS（實測） | 附原始來源 | 付費牆 |
|---|---|---|---|---|---|---|---|---|
| Analytics India Magazine（AIM） | https://analyticsindiamag.com/ | en/印度 | 每日多篇 | 2026-12-05 | AI 專門媒體 | https://analyticsindiamag.com/feed/ 200，50 items | 抽樣幾乎沒有，只連到 AIM 自家關係網域 | 未見 |
| The AI Daily（India） | https://theaidaily.in/ | en/印度 | 每日 1 期（近 7 天 7/7） | 2026-12-06 | 小型電子報 | https://theaidaily.in/feed.xml 200，54 items（另有 /feed-analysis.xml） | **有**。抽樣連到 openai.com、blog.google、inc42、medianama、economictimes | 頁面有 premium 字樣，未確認 |
| ET EnterpriseAI Daily Morning Newsletter | https://enterpriseai.economictimes.indiatimes.com/ | en/印度 | 每日 | 2026-12-06（電子報頁日期） | 大型媒體集團（Times） | 沒有找到 RSS link | 未查 | 未查 |
| Inc42 | https://inc42.com/ | en/印度 | 每日多篇（新創綜合，不是 AI 專門） | 2026-12-06 | 新創媒體 | https://inc42.com/feed/ 200，24 items | 未查 | **部分**（Inc42 Plus） |
| Middle East AI News（Carrington Malin） | https://www.middleeastainews.com/ | en/中東（UAE、沙烏地等） | 每日（近 7 天 7/7），另有週報 | 2026-12-05 | 個人 Substack | https://middleeastainews.substack.com/feed 200，20 items | 有。抽樣連到 zawya.com、omannews.gov.om | 未見 |
| AI in Arabia「The AI Mezze」 | https://aiinarabia.com/news | en/中東 | Mezze 是每日；RSS 7 天內只看到 12/03、12/04 兩期 | 2026-12-04 | 小型媒體 | https://aiinarabia.com/rss.xml 200，50 items（另有 google-news.rss） | 有。抽樣連到 wamda.com、mediaoffice.abudhabi、thenationalnews.com | 無 |
| Africa AI News（Carrington Malin） | https://www.africaainews.com/ | en/非洲 | 近乎每日 | 2026-12-04 | 個人 Substack | https://africaainews.com/feed 200，20 items | **有**，大量在地來源（dailynewsegypt、african.business、dailynews.gov.bw） | 未見 |
| diar.ia.br | https://diar.ia.br/ | pt/巴西 | 每個工作日 09:00 UTC | 2026-12-04 | 小型電子報 | https://diar.ia.br/feed.xml 200，50 items | 有。抽樣連到 aws.amazon.com、cnnbrasil、blog.n8n.io | 無（有贊助） |
| IA News（ianewsbr） | https://ianewsbr.com/ | pt/巴西 | 每日多篇（近 7 天 7/7） | 2026-12-05 | 小型媒體 | https://ianewsbr.com/feed.xml 200，50 items | 有。抽樣連到 openai.com | 無 |
| Al día con ADIA | https://adia.mx/reporte-ia | es/墨西哥 | 自稱每日 | 未查（頁面沒有日期） | 個人電子報 | 沒有 RSS（/feed 404） | 自稱「附原始來源」，未抽樣驗證 | 無（自稱免費） |
| Inteligencia Artificial en Español（Substack） | https://iaenespanol.substack.com/ | es/拉美與西班牙 | 每 2～3 天 | 2026-12-05 | 個人電子報 | https://iaenespanol.substack.com/feed 200，20 items | **有**（a16z、ai.meta.com、nist.gov 等） | 部分付費 |
| Rest of World | https://restofworld.org/ | en/全球南方 | 每週數篇（綜合科技，不是 AI 日報） | 2026-12-04 | 非營利媒體 | https://restofworld.org/feed/latest 200，12 items | 有（bbc、oag.ca.gov、blog.character.ai） | 無 |

## 統計（以上表格為準）

| 語言/地區 | 列入表格 | 2026-11～12 仍更新 | RSS 實測可用 |
|---|---|---|---|
| 日文 | 14 | 13（aifind 410；AAIP 最新 11/27，算仍更新） | 10 |
| 韓文 | 9 | 8（daily.bond 無法確認） | 7（AI Matters 被反爬擋住） |
| 德文 | 5 | 4（aban news 7/3 停更） | 5（含已停更的 aban） |
| 法文 | 3 | 3 | 2（KLEAA 只有 sitemap） |
| 西班牙文 | 3 | 2 確認（ADIA 未查） | 2 |
| 葡萄牙文 | 2 | 2 | 2 |
| 義大利文 | 1 | 未查 | 0 |
| 英文（區域：The Decoder EN、Sifted、印度 4、中東 2、非洲 1、Rest of World） | 10 | 10 | 9（ET EnterpriseAI 沒有找到 RSS；Sifted 只有全站 feed） |
| 合計 | 47 | 42 | 37（扣掉已停更的 aban 是 36） |

「真正符合母群」的家數比這少：要每日或每個工作日、AI 專門、不是 SEO 解說站。排除 AINOW、WEEL、Publickey、Inc42、Rest of World、Sifted、heise KI-Update（非每日）、UGC 平台、aban、aifind 之後，約 28 家。

## 掃描方法

- 起點清單先逐一用 curl 測 RSS，再看首頁的 `<link rel=alternate>`。腳本在 scratchpad，不在 repo。
- 擴充搜尋：
  - Groundlane web_search（tavily＋brave fusion），查詢詞為「AIニュース 毎日 生成AI 日刊」「AI 뉴스 데일리 뉴스레터」「KI News täglich」「newsletter diario IA」。
  - Keenable keyless：日（AI日報、生成AI ニュースレター 平日毎日）、韓（AI 데일리 브리핑）、法、義、德、西（拉美）、葡（巴西）、印度、中東、非洲、印尼。
- 推薦鏈：illo.im/ai-news（韓）、briefia.fr/meilleurs-medias-ia（法）、niusleters.com、newslettersia.com（西）、ki-kompass.at（德）、AAIP、TECH NOTES（日）。這些只用來找名字，沒有逐條展開。
- 新鮮度：解析 RSS 的 pubDate，統計 2026-11-29～12-06 有發文的天數。沒有 RSS 的看首頁或 sitemap 日期。
- 來源與付費牆：每家抽 1 篇，數非自家網域的外部連結（排除社群分享、CDN），再在 HTML 裡找「有料会員、heise+、Premium、paywall、유료」等字樣。這是粗篩：出現 paywall 字樣不等於該篇被鎖。
- toolDegradation：
  - Groundlane web_search 指定 `provider: exa` 回 UPSTREAM_ERROR 或 PROVIDER_UNAVAILABLE，brave 也間歇 unavailable。區域擴充搜尋因此改用 Keenable keyless（成功）。
  - Sifted 文章頁 curl 回 403，改用 Groundlane web_fetch 抓分類頁（成功），但文章正文沒有驗證。
  - Ledge.ai、AI Matters 要 render。Groundlane render=always 拿到殼，沒抽到 Ledge 正文。

## 掃到但未打開

- 日：Mavericks AI ニュース（週刊，已排除）、note「AIニュースレター」（NPCクリエイター，2025 年）、「AIニューストゥデイ」podcast、AiDL「本日AI日報」（LinkedIn）、ai.e-team.co.jp「アサヨミ」（LINE 推送，付費 B2B）、週刊AXニュース（週刊）、dsh-ai-brief（工具）、毎日新聞 生成AI 特輯。
- 韓：AI 뉴스 브리프 코리아（jinivision.com／korssq.site，會員制）、Ultrathink、JIINSI 일간 브리핑、ai-news-kr-umber.vercel.app、sipsip.ai、GPTers 데일리（社群）、GitHub 上的個人自動摘要專案（flying-adventure/daily-news、sodam-ai/ai-news-radar）、AiTing。
- 德：AI Briefing 24、FokusJETZT KI Insider、Rundbrief、AI Peanuts、evolutionki News24、basicthinking UPDATE、Smart Chiefs、Handelsblatt KI。
- 法：Hypernewsletter（週刊）、Incroyable.AI、ia-info.fr、AITO ISC。
- 義：cosmio.it、IA PRO（每週兩次）、intelligenzaartificiale.net、SIGNAL、radar-ia.it 推薦清單。
- 西／拉美：klaroia.com、aprendo.ai、Turing Magazine、Forbes MX「Algoritmo F」、OhMyNewst 目錄、IA al Día。
- 葡：Rolou na IA、pensa ia（每日 07:07）、Flipters Daily、atualizaia、newsletter.ia.br。
- 印度：AI Bulletin、NextAiToday（Hinglish）、The AI Samosa、AI Insider（週刊）、The AI Signal。
- 非洲、印尼：Afrilens Daily Brief、AI Africa Brief、Africa AI Ledger（ainews.africa）、Jekardah AI News、Classai Weekly（週刊）、Wawasan AI。

## 偏誤

1. **搜尋引擎偏誤**：擴充主要靠 tavily 與 Keenable，結果偏向有 SEO 與 llms.txt 的新站。2026 年大量 AI 自動產製的小型日報（Brief IA、yuwish、kimkj、KI News Daily、aakan 等）因此被高估。傳統媒體的 AI 版面（朝日、讀賣、朝鮮日報、Le Monde、El País 等）沒有系統性掃。
2. **語言能力偏誤**：查詢詞只用日、韓、德、法、西、葡、義、英、印尼。阿拉伯文、印地文、越南文、泰文、土耳其文、俄文、波蘭文都沒搜。中東與印度只拿到英文媒體。
3. **抽樣偏誤**：「附原始來源」與付費牆都只看 1 篇，而且只看 HTML 裡的連結。JS 渲染的內文（Ledge、AI Matters、Sifted）判不出來，標未查。
4. **頻率估計偏誤**：RSS 只保留最近 10～50 則。高產量站的 7 天視窗被截斷，「近 7 天天數」會低估（例：The Decoder EN 只看到 1 天）。這些站改標「每日多篇」。
5. **新聞日報 vs 單篇新聞站**：AI타임스、ITmedia AI+、heise 這類是逐篇新聞站，不是「一期一份」的 digest。拿來交叉檢核事實適合，比對「每日選題」要自己按日聚合。
6. **自動產製來源的風險**：AIBase 日文版、Brief IA、AIM、AI 포스트、etnews 抽樣都沒有一手連結。拿來檢核事實時只能當線索，不能當證據。
