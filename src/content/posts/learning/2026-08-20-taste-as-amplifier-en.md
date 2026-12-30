---
title: "In the AI Era, Taste Is an Amplifier"
date: 2026-08-20
category: learning
type: deep-dive
tags: [taste, judgment, product-sense, ai]
lang: en
series:
  name: "品味修煉"
  order: 1
tldr: "AI pushes execution cost toward zero. People with good taste create more value; people with poor taste create more garbage. The difference is not whether you can use AI, but whether your mind contains something worth amplifying before you use it. This series documents my attempt to sharpen judgment systematically."
description: "The first essay in the Taste Practice series: why taste matters more in the AI era, 31 trainable dimensions organized into seven layers, and the structure of the series."
draft: false
---

> :globe: [中文版](/posts/learning/2026-08-20-taste-as-amplifier)

Once tools drive execution costs extremely low, differences do not shrink. They expand.

Give AI to someone with taste and they can realize ideas that previously exceeded their capacity. Give the same tools to someone without taste and they merely produce mediocrity faster and at greater volume. AI is an amplifier, not a generator: it magnifies what you already have. It does not conjure what is missing.

Seeing a good design and immediately thinking, "I'll use AI to make something like that," reveals your position. A person with taste asks: Why is this good? What problem does it solve? What can I learn from it? Can I make something better?

The question, then, is whether taste can be trained.

## Taste Is Not a Gift

Japanese creative director Manabu Mizuno, who designed Kumamon, defines taste as **knowing what is ordinary**. Broad exposure establishes a baseline; taste is the ability to depart from it. It is accumulated knowledge, not talent.

Paul Graham's 2002 essay [Taste for Makers](https://paulgraham.com/taste.html) listed fourteen properties of good design: simplicity, solving the right problem, and looking easy despite being difficult. In 2021, [Is There Such a Thing as Good Taste?](https://paulgraham.com/goodtaste.html) argued by contradiction: if taste does not exist, good art does not exist and artists cannot be good at their work—an obviously false conclusion.

Vincent Cheng-Wen Yu makes the idea more operational in [an essay on what taste means in the AI era](https://vincentcwyu.substack.com/p/ai-e06) (in Chinese): taste combines **pattern recognition**—exposure that builds an ordinary-versus-excellent baseline—with **creating and defending criteria**. Explain why, accept objections, and update the standard. Taste is not preference itself. It is sensitivity to quality differences and a willingness to revise judgment.

If you are willing to be contradicted, your taste improves. If you are not, you are performing taste.

## 31 Dimensions

Taste is not one faculty but a combination of judgments. I compared eleven frameworks from Paul Graham, Shreyas Doshi, Julie Zhuo, Logan Lincoln, NN/g, Intercom, and PostHog; design psychology from Don Norman and Christopher Alexander; YC's startup judgment from Kevin Hale, Michael Seibel, Dalton Caldwell, Garry Tan, and Peter Thiel; Steve Jobs and Jony Ive's design philosophy; and marketing theory from Rory Sutherland, Byron Sharp, and April Dunford. The result is 31 independently trainable dimensions in eight layers.

No essay uses all of them. Each selects the two or three most relevant dimensions. This table is a scanning checklist, not an exam.

```diagram
title: 31 dimensions in seven layers, built bottom-up
desc: Bottom-up: fundamentals, people and markets, consequences, superstructure, founder's view, marketing and perception; the top layer is the AI era's new blind spot.
caption: Full dimension lists in the tables below; each essay uses only 2-3 dimensions.
---
<svg viewBox="0 0 620 472">
  <path class="dg-axis" d="M36 440V48" marker-end="url(#arrow)"/>
  <text class="dg-sub" x="36" y="32" text-anchor="middle" dominant-baseline="central">Top</text>
  <text class="dg-sub" x="36" y="456" text-anchor="middle" dominant-baseline="central">Base</text>
  <rect class="dg-box dg-box--accent" x="72" y="16" width="532" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="44" dominant-baseline="central">L7</text>
  <text class="dg-label" x="124" y="32" dominant-baseline="central">The AI Era</text>
  <text class="dg-sub" x="124" y="56" dominant-baseline="central">Detecting cognitive surrender</text>
  <rect class="dg-box" x="72" y="80" width="532" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="108" dominant-baseline="central">L6</text>
  <text class="dg-label" x="124" y="96" dominant-baseline="central">Marketing &amp; Perception</text>
  <text class="dg-sub" x="124" y="120" dominant-baseline="central">Reframing · mental availability · positioning</text>
  <rect class="dg-box" x="72" y="144" width="532" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="172" dominant-baseline="central">L5</text>
  <text class="dg-label" x="124" y="160" dominant-baseline="central">The Founder's View</text>
  <text class="dg-sub" x="124" y="184" dominant-baseline="central">Schlep · contrarian · handwork · obsession · independent</text>
  <rect class="dg-box" x="72" y="208" width="532" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="236" dominant-baseline="central">L4</text>
  <text class="dg-label" x="124" y="224" dominant-baseline="central">Superstructure</text>
  <text class="dg-sub" x="124" y="248" dominant-baseline="central">Restraint · culture · creativity · coherence · calibration</text>
  <rect class="dg-box" x="72" y="272" width="532" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="300" dominant-baseline="central">L3</text>
  <text class="dg-label" x="124" y="288" dominant-baseline="central">Consequences</text>
  <text class="dg-sub" x="124" y="312" dominant-baseline="central">Systems · 2nd-order · inversion · 1st principles · superlinear</text>
  <rect class="dg-box" x="72" y="336" width="532" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="364" dominant-baseline="central">L2</text>
  <text class="dg-label" x="124" y="352" dominant-baseline="central">People &amp; Markets</text>
  <text class="dg-sub" x="124" y="376" dominant-baseline="central">Human nature · anti-nature · ethics · market · signals</text>
  <rect class="dg-box" x="72" y="400" width="532" height="56" rx="6"/>
  <text class="dg-sub" x="92" y="428" dominant-baseline="central">L1</text>
  <text class="dg-label" x="124" y="416" dominant-baseline="central">Fundamentals</text>
  <text class="dg-sub" x="124" y="440" dominant-baseline="central">Craft · empathy · knowledge · instinct · care · delight</text>
</svg>
```

### Fundamentals: Understanding the Thing

| Dimension | Question |
|---|---|
| **Craft** | Is it well made? Do the details hold up? |
| **Empathy** | What does it feel like to be that user? Not requirement analysis—inhabiting the experience. |
| **Domain knowledge** | How well do you know the field? If you do not understand it, do not judge it. |
| **Instinct** | In the first half-second: "wow" or "hmm"? |
| **Care** | Did they care even where nobody looks? Is the back of the fence painted? |
| **Delight** | Is there sustained, playful pleasure, not just a first-second wow? |

Craft examines construction, empathy the experience, and domain knowledge the prerequisite. [Intercom's Paul Adams](https://www.intercom.com/blog) states it plainly: taste is domain-specific; there is no universal good judgment.

Instinct differs from craft: polished but lifeless and rough but magnetic are different cases. Care also differs from craft: Jobs would reject a beautiful surface hiding chaos beneath it. Ive argued that what people do when nobody sees proves what they truly care about. Delight unfolds over time: the iMac's color could make entering the office pleasant every day, not only during unboxing.

### People and Markets: Understanding Humans

| Dimension | Question |
|---|---|
| **Human nature** | What human need does it capture? Why will people use, buy, and stay? |
| **Against human nature** | What impulse does it deliberately resist, and why? A savings app may make withdrawals difficult. |
| **Ethics** | At scale, does it make the world better or worse? |
| **Market** | Is the timing right? Who wins structurally? Where is the moat? |
| **Signal perception** | What does it communicate before use—packaging, weight, unboxing? |

Someone who sees only craft can be a critic. Someone who also reads human nature and markets can build products. [Ben Thompson's Aggregation Theory](https://stratechery.com/2015/aggregation-theory/) is the cleanest framework for internet market structure. Signal perception comes from the third principle in Apple's 1977 Marketing Philosophy, Impute: people judge by appearance, so presentation shapes perception.

### Consequences: Looking Farther

| Dimension | Question |
|---|---|
| **Systems** | Six months later, what becomes easier and what becomes harder? |
| **Second-order effects** | Ask "and then what?" three times. |
| **Inversion** | Do not ask how it succeeds; ask how it dies. |
| **First principles** | What is true at the lowest level? Recalculate from raw materials. |
| **Superlinear thinking** | Is the return curve convex? Does it compound? |
| **Experience over time** | On day 1, 30, and 365, does the experience deepen or decay? |

These tools point in six directions: systems outward, second order forward, inversion backward from the end, first principles downward, superlinearity toward curve shape, and time experience across unfolding use. In [Farnam Street's collection of Munger models](https://fs.blog/inversion/), inversion is among the best ways to kill bad bets. [Gary Klein's HBR premortem](https://hbr.org/2007/09/performing-a-project-premortem)—assume failure and work backward—increased the number of failure reasons people generated by about 30% (the original study measured reason count, not judgment accuracy). Paul Graham's [Superlinear Returns](https://paulgraham.com/superlinear.html) notes that people think linearly although the most important results are superlinear.

### Superstructure: Taste About Taste

| Dimension | Question |
|---|---|
| **Restraint** | Will you remove a feature that looks reasonable? |
| **Culture** | What should feel familiar, and what must be distinctive? |
| **Creativity** | Beyond judging, what new solution can you invent? |
| **Coherence** | Do all parts tell one story? Would removing any part weaken it? |
| **Calibration** | Not "I think it works," but "35% chance; seeing X changes my view." |

Restraint asks whether you can choose not to build; culture whether you can avoid copying; creativity whether you can do more than judge; coherence whether the whole exceeds its parts; calibration whether you can face the quality of your own judgment. [Julie Zhuo's The Tax of New](https://medium.com/the-year-of-the-looking-glass/the-tax-of-new-f777ec49f24a) says every new feature carries a hidden tax, and removing a failed feature is harder than launching it. Coherence follows Christopher Alexander's Quality Without a Name: if removing a part does not weaken the whole, that part did not belong.

### The Founder's View: YC Heuristics

| Dimension | Question |
|---|---|
| **Schlep blindness** | What valuable but annoying problem are you unconsciously avoiding? |
| **Contrarian judgment** | Is this an idea that looks bad but is good, or a tarpit? |
| **Handwork** | Will you do ugly, unscalable work? |
| **Obsession** | Can you truly not stop, or are you merely interested? |
| **Independent thought** | Can your thinking produce a non-consensus conclusion? |

These come from Paul Graham's essays and YC partners' frameworks. [Schlep Blindness](https://paulgraham.com/schlep.html): Stripe succeeded because others avoided payments infrastructure. [Black Swan Farming](https://paulgraham.com/swan.html): the best startup ideas initially look bad. [Do Things That Don't Scale](https://paulgraham.com/ds.html): Airbnb knocked on doors. [Bus Ticket Theory](https://paulgraham.com/genius.html): great work comes from unstoppable obsession. [How to Think for Yourself](https://paulgraham.com/think.html): are you independent or conventional?

### Marketing and Perception: How It Gets Seen

| Dimension | Question |
|---|---|
| **Perceptual reframing** | Can you leave the thing unchanged and alter the frame of experience? |
| **Mental availability** | Will people remember you when the need arises? |
| **Positioning judgment** | Which arena should you enter? Which frame makes value clearest? |

Rory Sutherland's central argument in [Alchemy](https://www.harriman-house.com/alchemy) is that 10% of the cost of changing reality can sometimes achieve 100% of the perceptual effect. Uber's map does not shorten a wait; it shortens the anxiety of waiting. Byron Sharp's [How Brands Grow](https://www.marketingscience.info/how-brands-grow/) argues that growth comes from mental availability—the quality and quantity of memory structures—rather than differentiation. April Dunford's [Obviously Awesome](https://www.aprildunford.com/obviously-awesome) shows that the same product placed in a different category triggers different expectations. Positioning is the first marketing step, not the last.

### The AI Era: A New Blind Spot

| Dimension | Question |
|---|---|
| **Detecting cognitive surrender** | Are you thinking, or merely approving AI output? |

The model proposes, frames, recommends, and drafts; the human approves without contributing independent thought. If you cannot defend the decision without the model's language, you have not finished thinking.

## How This Series Works

Each essay selects one object—a product, design decision, technical choice, or market phenomenon—and examines it through two or three dimensions. The structure stays fixed:

1. **What it is:** the object and the problem it solves.
2. **My judgment:** thesis first; state the conclusion.
3. **Analysis:** support the judgment through two or three named dimensions and concrete scenes or decisions.
4. **Extract the principle:** one sentence to carry away.
5. **Self-calibration:** return after three months and ask whether the judgment was right.

The fifth step matters most. Taste grows not from making judgments but from verifying them later. [Annie Duke](https://annieduke.substack.com/p/dont-be-a-resulter) explains that a good outcome is not the same as a good decision. Separating result quality from decision quality requires honest calibration, not more confidence.

This is therefore not a review series. It is a public, falsifiable training log for judgment.

Every essay practices the same thing: see an object, form a clear judgment, state it, and wait for reality to calibrate it.

---

## Update Log

- 2026-12-20: Added the seven-layer diagram of the 31 dimensions.
- 2026-12-19: Corrected the premortem 30% wording—the original study measured the count of reasons generated, not identification accuracy.
- 2026-10-25: The taste framework now cites Vincent Cheng-Wen Yu's original Substack essay; the Manager Today version cited before was a repost.

## References

**Taste methodology**
- [Vincent Cheng-Wen Yu — 判斷的重量：AI 時代的「品味」是什麼？ (2026, in Chinese)](https://vincentcwyu.substack.com/p/ai-e06)
- [Paul Graham — Taste for Makers (2002)](https://paulgraham.com/taste.html)
- [Paul Graham — Is There Such a Thing as Good Taste? (2021)](https://paulgraham.com/goodtaste.html)
- [Dieter Rams — Ten Principles for Good Design](https://www.vitsoe.com/us/about/good-design)
- [Logan Lincoln — Product Taste Handbook](https://loganlincoln.com/handbook/taste)
- [Logan Lincoln — Taste Is the Last Skill AI Can't Commoditise](https://loganlincoln.com/blog/taste-last-skill-ai-cant-commoditise)
- [Frank Harris — The Ingredients of Taste](https://www.franktakeaways.com/p/the-ingredients-of-taste)
- [Kristen Berman — Product Teardowns](https://kristenberman.substack.com/)
- [PostHog — Good Taste Makes Great Products](https://posthog.com/newsletter/good-taste-great-products)

**Markets and consequences**
- [Ben Thompson — Aggregation Theory (2015)](https://stratechery.com/2015/aggregation-theory/)
- [Farnam Street — Inversion](https://fs.blog/inversion/)
- [Farnam Street — Second-Order Thinking](https://fs.blog/second-order-thinking/)
- [Gary Klein — Performing a Project Premortem (HBR, 2007)](https://hbr.org/2007/09/performing-a-project-premortem)
- [Julie Zhuo — The Tax of New](https://medium.com/the-year-of-the-looking-glass/the-tax-of-new-f777ec49f24a)
- [Annie Duke — Don't Be a Resulter](https://annieduke.substack.com/p/dont-be-a-resulter)
- [Paul Graham — Superlinear Returns](https://paulgraham.com/superlinear.html)

**YC startup judgment**
- [Paul Graham — Schlep Blindness](https://paulgraham.com/schlep.html)
- [Paul Graham — Black Swan Farming](https://paulgraham.com/swan.html)
- [Paul Graham — Do Things That Don't Scale](https://paulgraham.com/ds.html)
- [Paul Graham — The Bus Ticket Theory of Genius](https://paulgraham.com/genius.html)
- [Paul Graham — Earnestness](https://paulgraham.com/earnest.html)
- [Paul Graham — How to Think for Yourself](https://paulgraham.com/think.html)
- [Kevin Hale — How to Evaluate Startup Ideas (YC)](https://www.youtube.com/watch?v=DOtCl5PU8F0)
- [Michael Seibel — The Real Product Market Fit](https://www.michaelseibel.com/blog/the-real-product-market-fit)
- [Dalton Caldwell — Tarpit Ideas: The Sequel](https://www.ycombinator.com/library/LH-tarpit-ideas-the-sequel)
- [Garry Tan — YC in the Age of AI](https://www.vanta.com/resources/why-the-next-unicorns-are-built-by-ai)
- [Peter Thiel — CS183: Startup](https://blakemasters.tumblr.com/peter-thiels-cs183-startup)
- [Sam Altman — How to Start a Startup](https://startupclass.samaltman.com/)
- [Gustaf Alströmer — How to Get Users and Grow](https://www.youtube.com/watch?v=T9ikpoF2GH0)
- [Patrick Collison — Craft & The Future of Payments](https://www.dwarkesh.com/p/patrick-collison)

**Marketing and perception**
- [Rory Sutherland — Alchemy](https://www.harriman-house.com/alchemy)
- [Byron Sharp — How Brands Grow](https://www.marketingscience.info/how-brands-grow/)
- [April Dunford — Obviously Awesome](https://www.aprildunford.com/obviously-awesome)

**Design psychology**
- [Don Norman — The Design of Everyday Things](https://www.nngroup.com/books/design-everyday-things-revised/)
- [Christopher Alexander — A Pattern Language](https://en.wikipedia.org/wiki/A_Pattern_Language)
