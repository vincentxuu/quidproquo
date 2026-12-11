---
title: "Scroll, Click, or One Static Chart: What Five Experiments Found on Comprehension, Readers Who Neither Click Nor Finish, and How to Pick One of Three"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, journalism, user-research, mobile]
lang: en
series:
  name: "Infographic Design"
  order: 79
tldr: "Experiments comparing scrollytelling with static charts, click-through slides, and free exploration mostly find no difference in comprehension; scrollytelling wins on how engaged readers say they feel, and most of that engagement evidence is self-report. Most readers do not click buttons and do not scroll to the end. Ask first whether readers need to look up their own situation: if so, build something interactive. Then ask whether the same chart has to change step by step: if so, use scroll-triggered changes. If neither, make a static chart and put the point in the title and annotations."
description: "A look at 2017–2026 experiments comparing scrollytelling with static charts, slideshows, and free exploration, a review of how good the evidence on visualization engagement is, data on how far readers scroll and how long they stay, and a content analysis of the New York Times and Washington Post moving from interactives to scrollytelling, ending with a decision chart for choosing static, scroll-triggered, or interactive."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-scroll-click-static)

You have a story to tell with charts and need to decide what form it takes. There are three common options:

- **Static**: one or more charts placed in the text. Readers only look.
- **Scroll-triggered** (scrollytelling): the chart stays pinned on screen; as readers scroll, text blocks appear beside it and the chart changes state. Readers only scroll.
- **Interactive**: readers have to click buttons, switch tabs, drag sliders, or hover for tooltips before they see things.

Scrollytelling and interactives take a lot of work, so it is worth knowing what the evidence says first. The short answer: scrollytelling does not make people understand more. Its advantage is that readers feel more engaged and find it smoother. And most readers neither click nor reach the end. [Getting clicked, remembered, and understood are three different things](/posts/design/2026-12-10-infographic-click-remember-understand-en), and the same is true here: some studies measure comprehension, others engagement, and their results have to be read separately.

## Does scrollytelling help people understand? Five experiments mostly tie

The table lists experiments that compared scrollytelling with other forms and measured comprehension. "Tie" means no statistically significant difference: the gap was small enough that it could be sampling luck. It does not mean the two are equally good, only that the experiment could not tell which is better.

| Study | Compared | Comprehension | Subjective |
|---|---|---|---|
| [McKenna et al. 2017](https://sci.utah.edu/~vdl/papers/2017_eurovis_narrative-flow.pdf), 240 people | Stepper (click next) vs. scroller, with static or animated transitions | Tie | Animated transitions more engaging; stepper vs. scroller no difference |
| [Song et al. 2022](https://cartographicperspectives.org/index.php/journal/article/download/1759/2103), 125 people | Longform scrolling infographic vs. slide-by-slide slideshow | Remembered more details; overall comprehension tied | Slideshow viewers more upset |
| [Méndez & Such 2026](https://arxiv.org/pdf/2603.04367), 454 people | Privacy policy: plain text, nutrition labels (a fixed-format table modeled on food nutrition labels), interactive vis, scrollytelling | Scrollytelling tied with text; nutrition label slightly ahead | Scrollytelling more engaging, clearer, lower load |
| [Chen et al. 2026](https://arxiv.org/pdf/2607.03023), 25 people | Visualization onboarding: static, scrollytelling, chatbot | Tie | Both interactive forms rated more engaging |
| [Agarwal & Anuva 2026](https://sejalagarwal.ca/scroll-or-stroll.pdf), 8 people | Scrollytelling vs. free exploration | Tie | Free exploration faster for lookup; scrollytelling more coherent and attractive |

The only study where one form won on how much people remembered is Song et al. People who saw the longform scrolling version answered recall questions about 6 percentage points more accurately than those who saw the slideshow. The authors' explanation: with scrolling you can flick back up to the map at any time, while a slideshow makes you step back slide by slide.

Discount this result. The two forms were shown to different people, and the group that saw the scrolling version reported more interest in, and familiarity with, the internet and computing. The authors themselves write that the scrolling advantage may come from that group being more motivated.

It does not contradict McKenna's finding that stepper and scroller tied. McKenna's stepper had progress dots and a back button; Song's slideshow had no quick way to look back. Read together, what trips readers up is whether they can look back at any time, more than whether they scroll or click.

People building interactives should note one more result from the privacy-policy experiment. The interactive visualization, which had no narrative order and left readers to explore, took the longest to answer comprehension questions with: about a minute and a half longer than scrollytelling and plain text. Accuracy was no higher.

## Discount "more engaging": it is mostly self-report

The right-hand column of the table comes almost entirely from questionnaires: after reading, participants rate "I felt engaged" or "it was clear." A 2026 [scoping review](https://arxiv.org/pdf/2611.02238) (Solen, Munzner, and colleagues) of 243 papers on visualization "engagement" found that among the papers that ran experiments or surveys, 77% used self-report measures, meaning readers rated themselves. None of the studies comparing two designs defined what engagement meant. The authors conclude that the overall quality of this research is poor and the evidence often weak.

Taiwan has a similar result. A [National Taiwan University information management master's thesis](https://www.airitilibrary.com/Article/Detail/U0001-0221240730575040) (in Chinese) compared a scrollytelling travel website with a regular web page; readers rated telepresence, enjoyment, and intention to visit higher. I could only read the abstract, and it did not measure comprehension.

Two more limits affect how you use these results. First, most participants were seeing scrollytelling for the first time; no study has followed whether the novelty wears off. Second, every experiment used a single story and online participants; none randomly assigned readers to different versions on a real news site.

So "scrollytelling is more engaging" is evidence that readers like it, not yet evidence that they understand more. If your goal is for readers to feel engaged and leave with a good impression, it helps. If your goal is for readers to understand one number and make a judgment, a static chart with clear annotations does no worse and costs far less.

## Will readers click? Don't hide important content behind interaction

In 2016, Archie Tse of the New York Times graphics desk gave the talk "[Why We Are Doing Fewer Interactives](https://raw.githubusercontent.com/archietse/malofiej-2016/master/tse-malofiej-2016-slides.pdf)" at the Malofiej conference. The slides say the desk used to make a lot of steppers, tabs, and sliders, but readers weren't getting to all of the content, because "readers just want to scroll." The second of his three rules:

> If you make a tooltip or rollover, assume no one will ever see it. If content is important for readers to see, don't hide it.

The "85% of readers ignore interactive graphics" figure often attached to this talk is not on the slides. It was Gregor Aisch's own measurement of clicks on one prominent button. He corrected it in "[In Defense of Interactive Graphics](https://www.vis4.net/blog/in-defense-of-interactive-graphics/)": those readers did look at the graphic; they just didn't click the button. His conclusion was not to hide important content behind clicks or hovers, and that the readers who do click are not nobody.

The full story is in "[How The New York Times Graphics Desk Works: Division of Labor, Who Signs Off, and Three Rules for Fewer Interactives](/posts/design/2026-12-10-infographic-nyt-graphics-en)." Which interactive elements get used and which almost nobody touches is covered, with click logs, in "[Should a Teaching Article Use Interactive Figures: Classroom Simulations, Interaction Added to Charts, Reader Usage, and Production Cost](/posts/learning/2026-10-14-interactive-figures-in-teaching-articles-en)." Their shared conclusion: interaction can serve readers who want to dig deeper, but readers who don't click must still get the point.

## Readers don't necessarily scroll to the end either

Scrollytelling splits a story into steps, and the last step is often the conclusion. The problem is that many readers never reach it.

- Eye tracking: [Nielsen Norman Group's 2018 data](https://www.nngroup.com/articles/scrolling-and-attention/) found 74% of page-viewing time fell within the first two screenfuls, with attention dropping sharply below.
- Mobile news: [Pew Research Center in 2016](https://www.pewresearch.org/journalism/2016/05/05/long-form-reading-shows-signs-of-life-in-our-mobile-news-world/) analyzed reading on phones and found articles of 1,000 words or more averaged about two minutes of engaged time.
- Analytics vendor: [Chartbeat's CEO wrote in TIME in 2014](https://time.com/12933/what-you-think-you-know-about-the-web-is-wrong/) that 55% of the visits they looked at spent fewer than 15 seconds actively on a page. The method is the vendor's own and is not published.

None of the three measured scrollytelling pieces specifically, and newsrooms have not published completion rates for their scrolling stories. But they point the same way: many people never see what sits below the first two screenfuls. So state a scrolling story's conclusion once at the start, and wrap up in the last step.

## The newsroom shift: from clicking to scrolling

The second half of Tse's slides lists what changed at the desk: most visuals are static; they write and edit a lot more text; if animation is needed, they try to trigger it when the reader scrolls; they still make interactives, but the bar is very high.

Later someone counted. [Roth et al.](https://cartographicperspectives.org/index.php/journal/article/download/2039/2571) compared map-containing news stories that the New York Times and Washington Post graphics teams shared on X (then Twitter) across two periods seven years apart. The share of stories with no interaction at all rose slightly, to 78%; by the later period, stories with interaction outnumbered those with animation by just one. The authors write that this confirms Tse's argument. They also observed scrollytelling increasing at the expense of static visual stories, while slide-by-slide slideshows and narrated animations had nearly vanished from newsrooms.

The study counts what two papers published, not whether readers understood it, and covers only two outlets at two points in time.

Putting the experiments and the newsroom shift together: big newsrooms choosing scrolling and fewer interactives matches the direction of the experiments, but their reasons were reader behavior and production cost, not that scrolling makes people understand more.

## Pick one of three: ask two questions

```diagram
title: Static, scroll-triggered, or interactive: ask two questions
desc: If readers need to look up their own situation, build an interactive; otherwise, if the same chart needs to change step by step, use scroll-triggered changes; if neither, make a static chart.
caption: Drawn from the experiments and newsroom rules in this post; all three forms must give the point to readers who don't click or don't finish.
---
<svg viewBox="0 0 440 436">
  <path class="dg-line" d="M124 34V56" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M240 112H260" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M124 164V204" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M240 260H260" marker-end="url(#arrow)"/>
  <path class="dg-line dg-line--accent" d="M124 312V352" marker-end="url(#arrow-accent)"/>

  <circle class="dg-dot" cx="124" cy="28" r="6"/>

  <g>
    <path class="dg-box" d="M124 60L240 112L124 164L8 112Z"/>
    <text class="dg-label" x="124" y="102" text-anchor="middle" dominant-baseline="central">Look up own case?</text>
    <text class="dg-sub" x="124" y="124" text-anchor="middle" dominant-baseline="central">region, income, inputs</text>
  </g>

  <g>
    <rect class="dg-box" x="264" y="84" width="172" height="56" rx="6"/>
    <text class="dg-label" x="350" y="102" text-anchor="middle" dominant-baseline="central">Interactive</text>
    <text class="dg-sub" x="350" y="124" text-anchor="middle" dominant-baseline="central">no click needed</text>
  </g>

  <g>
    <path class="dg-box" d="M124 208L240 260L124 312L8 260Z"/>
    <text class="dg-label" x="124" y="250" text-anchor="middle" dominant-baseline="central">Chart must change?</text>
    <text class="dg-sub" x="124" y="272" text-anchor="middle" dominant-baseline="central">order, zoom, compare</text>
  </g>

  <g>
    <rect class="dg-box" x="264" y="232" width="172" height="56" rx="6"/>
    <text class="dg-label" x="350" y="250" text-anchor="middle" dominant-baseline="central">Scroll-triggered</text>
    <text class="dg-sub" x="350" y="272" text-anchor="middle" dominant-baseline="central">text reads alone</text>
  </g>

  <g>
    <rect class="dg-box dg-box--accent" x="40" y="356" width="168" height="56" rx="6"/>
    <text class="dg-label" x="124" y="374" text-anchor="middle" dominant-baseline="central">Static chart</text>
    <text class="dg-sub" x="124" y="396" text-anchor="middle" dominant-baseline="central">point in title</text>
  </g>

  <text class="dg-edge" x="250" y="96" text-anchor="middle" dominant-baseline="central">Yes</text>
  <text class="dg-edge" x="134" y="184" text-anchor="start" dominant-baseline="central">No</text>
  <text class="dg-edge" x="250" y="244" text-anchor="middle" dominant-baseline="central">Yes</text>
  <text class="dg-edge" x="134" y="332" text-anchor="start" dominant-baseline="central">No</text>
</svg>
```

**First question: do readers need to look up their own situation?** For example, finding their county's number, entering their income, or adjusting parameters to see the result. This is where interaction earns its keep; a static chart can't do it. Hold two lines when you build it: the default view must tell the whole story on its own, so readers who never touch it still get it; and tooltips carry details, never the conclusion.

**Second question: does the same chart have to change step by step?** For example, adding events in time order, zooming from the whole country into one city, or drawing the forecast first and the actual result after. Here, with scroll-triggered changes the chart stays in place, so readers don't have to compare back and forth across separate images. The price is that it takes the most work of the three, which is exactly Tse's third rule: getting it to work on all platforms is expensive.

**If neither, make a static chart.** One chart answers one question, the conclusion goes in the title, and key numbers are labeled on the chart. In the experiments above, the static versions did not lose on comprehension.

Whichever you pick, two rules apply to all three: the point can't live only behind a click, a hover, or the last step; and the first screen must tell readers the conclusion.

## What you can do tonight

1. **Take an interactive or scrolling piece you've made and screenshot its default view or first screen.** Show only that screenshot to someone who hasn't seen it and ask them for the point. If they can't say it, move the conclusion into the title or annotations.
2. **List everything hidden in tooltips, tabs, or "see more."** For each item, ask: if readers don't know this, will they misread the whole chart? If yes, move it into the text or an on-chart label.
3. **For a scrolling piece, copy the text beside each step into one plain document and read it start to finish.** It passes only if it reads without the chart and the conclusion is in the first two paragraphs.
4. **Open it once at phone width.** When the scroll trigger or interactive element doesn't work, readers should at least see a static chart showing the point.

## References

- Tse, A. (2016). [Why We Are Doing Fewer Interactives](https://raw.githubusercontent.com/archietse/malofiej-2016/master/tse-malofiej-2016-slides.pdf). Malofiej conference slides.
- Aisch, G. (2017). [In Defense of Interactive Graphics](https://www.vis4.net/blog/in-defense-of-interactive-graphics/).
- McKenna, S., Henry Riche, N., Lee, B., Boy, J., & Meyer, M. (2017). [Visual Narrative Flow: Exploring Factors Shaping Data Visualization Story Reading Experiences](https://sci.utah.edu/~vdl/papers/2017_eurovis_narrative-flow.pdf). *Computer Graphics Forum (EuroVis)*.
- Song, Z., Roth, R. E., Houtman, L., Prestby, T., Iverson, A., & Gao, S. (2022). [Visual Storytelling with Maps: An Empirical Study on Story Map Themes and Narrative Elements, Visual Storytelling Genres and Tropes, and Individual Audience Differences](https://cartographicperspectives.org/index.php/journal/article/download/1759/2103). *Cartographic Perspectives*, 100.
- Méndez, G. G., & Such, J. (2026). [Scrollytelling as an Alternative Format for Privacy Policies](https://arxiv.org/pdf/2603.04367). CHI '26.
- Chen, E., Shete, A., Anavekar, A., Peiris, R., & Kong, H. (2026). [A Comparative Study of Static, Scrollytelling, and Chatbot Visualization Onboarding Techniques for UX Designers](https://arxiv.org/pdf/2607.03023). arXiv.
- Agarwal, S., & Anuva, S. (2026). [Scroll or Stroll: Evaluating Scrollytelling and Free Exploration for Data Stories](https://sejalagarwal.ca/scroll-or-stroll.pdf).
- Solen, M., Barth, C.-M., O'Brien, H. L., & Munzner, T. (2026). [User Engagement in Visualization: A Scoping Review of 243 Research Articles](https://arxiv.org/pdf/2611.02238). arXiv.
- Roth, R. E., Kelly, M., Baldrica-Franklin, G., Rose, C., Steinberg, J., et al. (2026). [Designing Maps in News Stories: A Longitudinal Visual Content Analysis of Cartographic Design in US Data Journalism](https://cartographicperspectives.org/index.php/journal/article/download/2039/2571). *Cartographic Perspectives*, 109.
- 楊佳真 (2024). [滾動講述網頁設計對遠距臨場感、感知趣味性與造訪意圖的影響](https://www.airitilibrary.com/Article/Detail/U0001-0221240730575040) (in Chinese; master's thesis, National Taiwan University, Department of Information Management; abstract only).
- Fessenden, T. (2018). [Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/). Nielsen Norman Group.
- Mitchell, A., Stocking, G., & Matsa, K. E. (2016). [Long-Form Reading Shows Signs of Life in Our Mobile News World](https://www.pewresearch.org/journalism/2016/05/05/long-form-reading-shows-signs-of-life-in-our-mobile-news-world/). Pew Research Center.
- Haile, T. (2014). [What You Think You Know About the Web Is Wrong](https://time.com/12933/what-you-think-you-know-about-the-web-is-wrong/). *TIME*.
