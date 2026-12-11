---
title: "How Studios and Newsrooms Make a Graphic: Nine Teams Side by Side on Who Signs Off, Templates Versus Scratch, and Where the Time Goes"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, visualization, journalism, workflow, taiwan, japan]
lang: en
series:
  name: "Infographic Design"
  order: 98
tldr: "Put the published workflows of RE:LAB, Jun Sakurada, ZEIT Online, The New York Times, SCMP, The Pudding, The Reporter, CommonWealth Magazine and Nikkei Visual Data side by side and three things show up almost everywhere: research and data cleanup take the most time, sketches go to someone who was not involved, and at least one more person looks before anything is published. The teams differ on who looks and on whether they use templates or build each piece from scratch. Split your own graphic into research, sketch and check, and write down what each step hands over and who reviews it."
description: "A comparison of how nine information design studios, designers and newsrooms say they make graphics: who has to see a graphic before it runs (ZEIT's four-eyes principle, the Times's experts and head of graphics, Nikkei's outside-the-project reader), templates versus building from scratch (Datawrapper, component libraries, Nikkei's scratch builds), and how much time goes into research and data. Then a teardown of RE:LAB's electricity bill redesign shows how to turn research, sketch and check into outputs someone else can pick up."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-studio-newsroom-workflow)

Say you need a graphic for your company's annual report, or you are leading two or three people on an explainer. Three questions come up before you start. Who has to see it before it goes out? Do you use a template or draw it fresh each time? Where should the time go?

Information design studios and newsrooms have answered these questions in public. This series has already taken several of them apart one at a time: [RE:LAB](/posts/design/2026-12-10-infographic-relab-en), [The New York Times graphics desk](/posts/design/2026-12-10-infographic-nyt-graphics-en), [SCMP's graphics team](/posts/design/2026-12-10-infographic-scmp-graphics-en), [The Pudding](/posts/design/2026-12-10-infographic-the-pudding-en) and [The Reporter](/posts/design/2026-12-10-infographic-twreporter-en). This post lines them up with four more: the data visualization team at Germany's ZEIT Online, the Japanese infographic designer Jun Sakurada, CommonWealth Magazine's digital storytelling team in Taiwan, and Nikkei Visual Data. For the details of each team, follow the links; here we only compare their answers to the three questions.

Side by side, the common ground is clearer than the differences: research and data cleanup take the most time, sketches get shown to someone else, and at least one more person looks before publication. By the end you should be able to split one of your own graphics into three steps, research, sketch and check, and write down what each step hands over and who looks at it.

## Nine teams side by side

| Team | Who looks before it runs | Templates or scratch | Most laborious stage, or published timeline |
|---|---|---|---|
| RE:LAB (Taipei, information design firm) | A partner owns the content; RE:LAB runs user testing | Fixed method (six steps for explainers), visuals designed per project | Understanding the subject |
| Jun Sakurada (Japan, infographic designer) | The last step is verification against a checklist | Seven steps, each with a defined output | Organizing the thinking is 80%, the look 20% |
| ZEIT Online data visualization team (10 people) | Every chart seen by at least two people | Datawrapper with a house style; custom code only for special charts | — |
| The New York Times graphics desk | Maker checks first, then editors and experts, head of graphics last | Repeated work turned into tools and templates | About two days to a week for a graphics video |
| SCMP graphics team | Sketches go to the reporter first; testing finished before launch | A few basic templates, no single house illustration style | Research, sometimes half the project |
| The Pudding | No internal editor vetting quality, each person judges their own; outside pitches get edited | Every project from scratch | Usually months per commissioned story |
| The Reporter | Feature reporter, data reporter, designer and engineer hand off in stages | Reusable components since 2020 | Finding data and converting units in the middle stage |
| CommonWealth Magazine digital storytelling team (4 people in 2022) | Interview experts after doing the analysis | Code written per project | Collecting and cleaning data, such as turning government PDFs into tables |
| Nikkei Visual Data | Shown to staff outside the project partway through | Each piece built from scratch, only header and footer shared | [One week to two or three months](https://hack.nikkei.com/jobs/visual_journalism/) |

Some entries in the last column name the most laborious stage; others are only an overall timeline, so they cannot be used to compare speed. What matters is where each team puts its effort.

## Who looks before it runs: three kinds of reviewers catch three kinds of errors

Lay out who looks at a graphic and three kinds of reviewers emerge, each catching different errors.

**Fellow chart makers check the drawing**: colors, labels, chart type and similar craft details. Julius Tröger of the [ZEIT Online](https://www.zeit.de/) data visualization team told [Datawrapper](https://www.datawrapper.de/)'s Unwrapped conference that they decided to treat charts the way they treat text: every text at ZEIT Online is read by at least two people, so every chart now has to be edited under a "four-eyes-minimum principle." In the [talk transcript](https://www.datawrapper.de/blog/zeit-online-julius-troeger) (published January 2024), a colleague asking for "Bügeln" (ironing) in Slack is asking someone to edit a chart; one thread ran to 24 replies, arguing over small things like colors and labels. About a dozen people across the newsroom make their own charts, so the team built a Slack bot that posts whenever someone publishes or edits one, and team members step in to help.

Nikkei Visual Data uses a different kind of reviewer: someone who was not involved. In a [2021 interview](https://visual-shift.jp/19105/), Itazu (板津直快), head of the newsroom's media strategy department, said the people making a piece understand it better the longer they work on it and stop seeing what is hard to follow, so partway through they show it to colleagues who had no part in the piece and ask for reactions.

**People who know the subject check the facts.** A New York Times science graphic passes the science desk editor, outside researchers and NASA technical staff; see [How The New York Times Graphics Desk Works](/posts/design/2026-12-10-infographic-nyt-graphics-en). In 2022 CommonWealth's digital storytelling team had [only four people](https://feja.org.tw/63720/) (in Chinese): an editor, a project manager, a front-end engineer and a UI designer, and the editor, Silva Shih, also reported. She laid out the order in her [WiDS Taipei 2022 talk](https://medium.com/cw-graphics/%E4%B8%80%E5%80%8B%E8%A8%98%E8%80%85%E7%9A%84%E8%A7%80%E9%BB%9E-%E5%A6%82%E4%BD%95%E9%80%8F%E9%81%8E%E6%95%B8%E6%93%9A%E4%BA%86%E8%A7%A3%E9%80%99%E5%80%8B%E4%B8%96%E7%95%8C-wids-taipei-2022-b39d7a3b1062) (in Chinese): collect and analyze the data yourself first, then take the results to experts. When you arrive with the analysis done, experts are more willing to answer in depth instead of just endorsing a point.

RE:LAB sits in a different position. It is a design firm working for clients and does not produce its own content. Co-founder Liu Yu-hsuan said in a [2018 interview](https://www.wowlavie.com/article/ae1801847) (in Chinese) that on political topics they first agree with a content partner on how the issue will be presented, then split the work: RE:LAB draws, writes code, designs the calculation mechanism and the interface, and runs user testing, while the partner sorts and classifies the source material and rewrites it in plain language. Who owns the facts is settled before work begins.

**Readers check whether it makes sense.** SCMP finishes usability and readability testing before publication, and RE:LAB's process includes user testing. This round catches what the first two miss: the numbers are right, the drawing is right, and readers still do not get it.

The Pudding is the exception. Founder Matt Daniels said in a [2024 interview](https://www.off-menu.com/thinking/the-proof-is-in-the-pudding/) that there is no traditional editor vetting colleagues' work for quality; each person acts as their own editor. Pitched projects from outside contributors do get edited, because the team does not yet have the trust it has with colleagues. This works because staff members mostly carry a story from research to code alone, with no handoffs. If your team hands work from one person to another, you need a second pair of eyes.

Ask only one kind of reviewer and the other two kinds of error slip through. A team of three can still cover all of them: one colleague who makes charts checks the drawing, one person who knows the subject checks the numbers, and someone who was not involved tells you what they see.

## Templates or scratch

ZEIT made the cleanest switch. Tröger said their basic charts used to have "no labels," "unnecessary interactivity" and "no focus," and the better ones had to be coded by hand in [D3](https://d3js.org/). They redesigned their chart style in Figma, deleted unnecessary lines, and moved most charts to Datawrapper, building even small multiples (the same chart repeated in a grid) and scrollytelling directly in their content management system. When they need a personalized chart for each county, they generate 400 of them from a single template chart through the API. Only tiny special charts for the homepage, or chart types Datawrapper does not offer such as Sankey diagrams, go back to D3.

Nikkei Visual Data goes the other way. Newsroom engineer Tojo (東條晃博) wrote in a [2024 post](https://hack.nikkei.com/blog/edi-vdata-frontend/) (in Japanese) that apart from the header and footer, the content of every piece is "made from scratch, one at a time," with the technology chosen to fit each piece's requirements, schedule and the skills of whoever is building it. The cost shows up in revisions: news content changes often, and hand-coded HTML means hunting down every spot to fix, so they turned recurring parts like headings and tables into React components. Nikkei does use templates in one place: for a series, the designers propose a color plan and per-device layouts for the whole run up front.

The rest fall in between. The New York Times turns repeated work into tools, such as [ai2html](https://github.com/newsdev/ai2html), which converts Illustrator artwork into web pages. SCMP relies on a few basic templates to speed things up and does not force a single illustration style. The Reporter began replacing one-off interactive pieces with reusable components in 2020 and published them as a component library in 2024.

None of the nine has published a comparison of which approach produces graphics readers understand better. The benefits they claim are that templates are faster and more consistent, while scratch builds fit the subject better. Decide by how many of your graphics share the same shape. For the bar and line charts that go out every week, make a template first; for the once-a-year feature, leave time to draw from scratch. For the reasoning behind tool defaults, see [Datawrapper and Flourish: How Chart Rules Become Tool Defaults](/posts/design/2026-12-10-infographic-datawrapper-flourish-en).

## Where the time goes: research and data cleanup

The teams in the last column that name a most laborious stage all point to the same place: before any drawing starts.

- SCMP's official process graphic says research "can take weeks or months, sometimes up to half the time of a project."
- The Reporter's production notes for its 2016 tuna infographic say the most time went into finding and converting data in the middle stage.
- Jun Sakurada told [the Asahi Shimbun](http://www.asahi.com/miraimedia/dj/interview/05/02.html) (in Japanese) that in an infographic the look is 20% and organizing the thinking is 80%. His first step is to rank the information he has gathered and lay out its structure in a plain text file.
- For CommonWealth's story on Chinese military aircraft near Taiwan, the Ministry of National Defense published PDFs, so the team first turned the text into tables, then aligned each flight-path image to a real map before they could overlay and compare them.
- RE:LAB said that on energy topics it had to request data from many agencies and "spend a great deal of time understanding the content before design could begin."

Sakurada also explained why this stage cannot be skipped: if you decide the conclusion first and then make the data into an attractive picture, the data's original meaning gets diluted; when the results differ from what you expected, you still follow the data.

"Finding the metaphor," meaning deciding which image or angle will carry the topic (in the RE:LAB case below, the electricity bill carries the electricity-law debate), usually comes after research. RE:LAB's six steps for explainers put "plan the design concept" fifth, after four steps that all deal with content. Judging by its table of contents, Sakurada's 2024 book *[Infographic Production Guide](https://www.hanmoto.com/bd/isbn/9784802512497)* (in Japanese) has seven steps: planning, gathering information, organizing information, choosing the angle, layout design, detailed production and verification. Choosing the angle is the metaphor step, and it too comes after organizing.

Nikkei brings designers in early. In the same interview, Kamata (鎌田健一郎), who oversees the designers and engineers, said designers join at the planning stage, do the background research with reporters and draw the rough drafts together. Sakurada made a similar point to the Asahi: designers and programmers often join after the whole flow has been decided and end up in a subordinate position, and he thinks they should discuss as equals from the start. The two ideas fit together: the metaphor is settled after research, but the person who will draw it should be in the room during research, so they know what the data can support.

## Example: taking apart RE:LAB's electricity bill redesign

In 2022 RE:LAB published a case on its Info Info site: the [electricity bill redesign](https://infoinfo.relab.cc/taiwan-power-bill/) (in Chinese), done for Greenpeace. Greenpeace wanted to lobby ministries, legislators and businesses to back a more ambitious amendment to Taiwan's Electricity Act, but power policy is dense and ordinary people struggle to join the conversation. RE:LAB's entry point was the bill that Taipower, the state utility, mails every two months.

Split into research, sketch and check:

| Step | What happened in the case | What it handed over |
|---|---|---|
| Research | Instead of assuming an audience, RE:LAB posted an open call for anyone who had used an electricity bill and thought it should be better designed; participants ranged from students renting rooms to parents, and RE:LAB found that grouping people by behavior avoided preconceptions better than picking an audience in advance | Who the graphic is for: the person at home who pays the electricity bill |
| Sketch | A workshop where participants reordered the information on the bill; they chose to enlarge the rate tiers, the generation mix and the usage comparison | Several versions of a redesigned bill |
| Check and publish | The redesigned bills were used to open conversations with stakeholders in the bill; RE:LAB says many of them asked for copies | Reader reactions, and a direction for Greenpeace's next round of outreach |

What sets this case apart is the sketch step: readers decided in the workshop which information should be enlarged. RE:LAB moved "show it to someone who was not involved" forward into the design stage.

Compare it with your own project and one cell needs filling in: who checked the generation mix and rate tiers printed on the bill? The published case page does not cover that part. In your project, that cell should have a name in it, for example "Greenpeace's energy researcher checks against Taipower's published data." If the check step is only "readers found it clear," nobody will notice when a number is wrong.

## Turning the three steps into outputs someone can pick up

What the nine teams do comes down to one sentence: at the end of each step, hand over something another person can understand, and name who will look at it.

```diagram
title: Each step hands over something another person can read
desc: Research hands over one question, a cleaned data sheet and sources, checked by whoever asked for the graphic to confirm the question has not drifted. The sketch hands over a hand-drawn sketch and a one-sentence conclusion title, shown to someone who was not involved to say what they see. The check hands over a line-by-line number comparison and a change log, reviewed by someone who knows the subject for the numbers and another chart maker for the drawing.
caption: Distilled from the published workflows of the nine teams in this post, not any one team's original process.
---
<svg viewBox="0 0 420 232">
  <path class="dg-line" d="M72 56V88" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M72 136V168" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box" x="16" y="16" width="112" height="40" rx="6"/>
    <text class="dg-label" x="72" y="36" text-anchor="middle" dominant-baseline="central">1 Research</text>
  </g>
  <text class="dg-sub" x="144" y="26" dominant-baseline="central">Output: question, data, sources</text>
  <text class="dg-sub" x="144" y="46" dominant-baseline="central">Reviewer: the requester</text>
  <g>
    <rect class="dg-box" x="16" y="96" width="112" height="40" rx="6"/>
    <text class="dg-label" x="72" y="116" text-anchor="middle" dominant-baseline="central">2 Sketch</text>
  </g>
  <text class="dg-sub" x="144" y="106" dominant-baseline="central">Output: sketch, conclusion title</text>
  <text class="dg-sub" x="144" y="126" dominant-baseline="central">Reviewer: an outsider</text>
  <g>
    <rect class="dg-box dg-box--accent" x="16" y="176" width="112" height="40" rx="6"/>
    <text class="dg-label" x="72" y="196" text-anchor="middle" dominant-baseline="central">3 Check</text>
  </g>
  <text class="dg-sub" x="144" y="186" dominant-baseline="central">Output: number check, change log</text>
  <text class="dg-sub" x="144" y="206" dominant-baseline="central">Reviewer: expert + chart maker</text>
</svg>
```

Each output has to be written down rather than kept in someone's head, because of handoffs. The Reporter's data reporter joined after the feature reporter had been working for a while, opened the folder and found mostly text that had to be cleaned up from the start. If the first step had handed over a data sheet, whoever joined later could have picked it up directly. The same logic applies when you hand a graphic to an AI agent: once the question, the data sheet and the conclusion title are written down, the agent has something to follow and you have something to check its work against.

## How far these workflows can be trusted

Everything here is self-reported: talks, interviews, team blogs. None of the nine has published whether adding a review step or switching to templates changed reader understanding or error rates. These workflows show how experienced teams divide the work; they do not guarantee that copying them produces clearer graphics.

The teams themselves are also changing. This series' [The Disappearing Graphics Teams (2021–2026)](/posts/design/2026-12-10-infographic-disappearing-graphics-teams-en) covers teams that were cut or went quiet. Before you cite a team's process, check that it still works that way.

## Self-check: write down each step's output for one of your graphics

Pick a graphic you have to make soon and fill in this table. Any cell you cannot fill is where this graphic is most likely to go wrong.

| Step | What I hand over | Who reviews it | The one question they answer |
|---|---|---|---|
| Research | | | Is this the question you meant to ask? |
| Sketch | | | What do you see first? |
| Check | | | Does every number match its source? |

## What you can do tonight

1. **Write the research for your next graphic on one page.** One question at the top, a data sheet below it, a source on every row. Until that page is done, do not open a design tool.
2. **After sketching, show it for ten seconds to someone who was not involved.** Ask them what they see before you explain anything. If their answer differs from your title, change the sketch instead of arguing.
3. **Add a four-eyes check before publishing.** Ask a colleague who makes charts to check the drawing and someone who knows the subject to check the numbers. If one person can do both, one is enough; the only person who does not count is you.
4. **Count how many shapes your graphics took this month.** Any shape (say, bar charts, whether they compare departments or months) that appears three or more times gets a template. Three is this article's suggested starting point, not any team's rule.

## References

- Tröger, J. (2024-01-29). [How we ditched D3 and mostly used Datawrapper](https://www.datawrapper.de/blog/zeit-online-julius-troeger) (transcript of an Unwrapped conference talk). Datawrapper Blog
- 東條晃博 (2024). [日経ビジュアルデータのコンテンツ制作の開発環境を紹介します](https://hack.nikkei.com/blog/edi-vdata-frontend/) (Development environment for Nikkei Visual Data production). HACK The Nikkei (in Japanese)
- Nikkei Inc. [Visual Journalism: Newsroom Designer, Newsroom Engineer](https://hack.nikkei.com/jobs/visual_journalism/) (job page, accessed 2026). HACK The Nikkei (in Japanese)
- 高橋沙織 (2021-02-08). [日経ビジュアルデータ、"情報の可視化"がもたらすメリットとは](https://visual-shift.jp/19105/) (interview with 板津直快 and 鎌田健一郎). VISUAL SHIFT (in Japanese)
- Shih, S. (2022-07-15). [一個記者的觀點：如何透過數據了解這個世界？（WiDS Taipei 2022）](https://medium.com/cw-graphics/%E4%B8%80%E5%80%8B%E8%A8%98%E8%80%85%E7%9A%84%E8%A7%80%E9%BB%9E-%E5%A6%82%E4%BD%95%E9%80%8F%E9%81%8E%E6%95%B8%E6%93%9A%E4%BA%86%E8%A7%A3%E9%80%99%E5%80%8B%E4%B8%96%E7%95%8C-wids-taipei-2022-b39d7a3b1062) (A reporter's view: understanding the world through data). CommonWealth digital storytelling team on Medium (in Chinese)
- 陳洧農 (2022-03-02). [資料分析作為新聞技能](https://feja.org.tw/63720/) (Data analysis as a journalism skill; panel report). Foundation for Excellent Journalism Award newsletter (in Chinese)
- 黃銘彰 (2018-09-05). [Infographic當道！把硬政治變成好消化的資訊](https://www.wowlavie.com/article/ae1801847) (interview with Liu Yu-hsuan). La Vie (in Chinese)
- RE:LAB (2022-11-04). [電費帳單改造－綠色和平政策溝通資訊圖表](https://infoinfo.relab.cc/taiwan-power-bill/) (Electricity bill redesign for Greenpeace). Info Info (in Chinese)
- Asahi Shimbun Digital, Future Media Project. [データジャーナリスト・インタビュー：櫻田潤](http://www.asahi.com/miraimedia/dj/interview/05/02.html) (Data journalist interview: Jun Sakurada) (in Japanese)
- Sakurada, J. (2024). *[インフォグラフィック制作ガイド](https://www.hanmoto.com/bd/isbn/9784802512497)* (Infographic Production Guide). BNN (catalog entry and table of contents, in Japanese)
- Off Menu (2024-06-12). [The proof is in the Pudding](https://www.off-menu.com/thinking/the-proof-is-in-the-pudding/) (interview with Matt Daniels)
- In this series: [How RE:LAB Makes Infographics and Explainer Packs](/posts/design/2026-12-10-infographic-relab-en), [How The New York Times Graphics Desk Works](/posts/design/2026-12-10-infographic-nyt-graphics-en), [How the SCMP Graphics Desk Runs Its Process](/posts/design/2026-12-10-infographic-scmp-graphics-en), [How The Pudding Picks Stories](/posts/design/2026-12-10-infographic-the-pudding-en), [How The Reporter (Taiwan) Built an Award-Winning Infographic](/posts/design/2026-12-10-infographic-twreporter-en)
