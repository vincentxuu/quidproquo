---
title: "Product Builder Interview Daily — 2026-12-14: Product Sense"
date: 2026-12-14
category: daily
type: digest
tags: [product-builder-interview, daily, product-sense]
lang: en
description: "Product Sense drill: for an open prompt like \"build a travel product for Google\", narrow the scope with clarifying questions, pick one user group, then one pain point. The case is Google Trips, launched in 2016 and shut down in 2019."
tldr: "For an open \"build a product for company X\" prompt, first ask whether it is new or an extension and what the company's goal is, then pick one user group and one pain point. If the company already built and shut down something similar, explain up front why yours would not follow the same path."
series:
  name: "Product Builder 面試日練"
  order: 117
---

> :globe: [中文版](/posts/daily/2026-12-14-product-builder-interview-daily)

## Today's Topic

Product Sense tests whether you can think in order when handed a vague product problem: pin down the goal, choose a user, choose a problem, and only then talk about solutions. The most common failure interviewers see is listing features the moment the prompt ends. Today's drill is a typical open prompt: "Build a travel product for Google." It gives no user, no problem and no constraints, so your first job is to shrink the scope.

## Framework Cheat Sheet

### Framework 1: CIRCLES

| Letter | Step | What to do in the interview |
|---|---|---|
| C | Comprehend the situation | Clarify product, goal and constraints before any solution |
| I | Identify the customer | List a few user groups, pick one and say why |
| R | Report customer needs | Walk through that group's flow to find pain points |
| C | Cut through prioritization | Choose one pain point and say why it beats the others |
| L | List solutions | Offer three or four, from a small fix to a bold bet |
| E | Evaluate trade-offs | Go deep on your top three only |
| S | Summarize recommendation | Tie it back to the product goal |

### Framework 2: Two kinds of opening

| Opening | Example | Problem |
|---|---|---|
| Jump to features | "I would add recommendations and discounts to increase engagement." | Names features before choosing a user, problem or goal |
| Set the scope first | "I'll assume the goal is repeat orders among first-time shoppers, and check where their experience breaks down." | Assumptions and scope are visible, so there is evidence to follow |

One more note: CIRCLES is an order, not a script. Adapt it to the prompt. For prompts like OpenAI's, where there is no existing product or user base, Nancy Chu suggests zooming out first to how a new capability could change people's lives, then coming back to users.

## Today's Practice Question

### Question

"Build a travel product for Google." Follow-up: Google has built a travel app before. Why won't yours follow the same path?

(Source: a recent Google PM interview question collected by CrackPMInterview)

### How to break it down

1. **Clarify**: Ask whether this is a new product or an extension of Search, Maps or Flights, and whether Google's goal is engagement, revenue or defense. Then ask about geography and platform, leisure or business, and constraints such as booking directly or antitrust scrutiny.
2. **Define the user**: Travel is huge. Pick one group, for example people planning a leisure trip with friends, and say why.
3. **Analyze structurally**: Map what Google already has. According to the source, Google is strong at discovery and comparison and weak at planning with other people and helping during the trip.
4. **Propose**: Give three solutions from small to large, go deep on one, and say what you gave up.
5. **Define success**: Pick one primary metric that moves only if the goal is met, plus two or three guardrails.

### Sample answer (what you could say in the room)

> **Narrow the scope first.** I'd confirm two things: is this a new product or an extension of Search and Maps, and does Google care most about long-term use or revenue? Assuming a new product focused on long-term value, I'd pick leisure travel, because in business travel the buyer is the company, not the traveler, and that is not Google's strength.
>
> **One group, one pain point.** I'd choose people planning a trip with friends. Google is strong at discovery and comparison, but a group deciding where to go, where to stay and what to do usually ends up scattered across chat threads, spreadsheets and links. That gap isn't covered today. I'd pick "deciding together" as the pain point, because every group trip hits it, and one organizer pulls everyone else in.
>
> **Solutions and trade-offs.** Three options: shared editing in Maps saved lists, voting inside a shared itinerary, or a standalone group-planning app. I like the first, because it borrows existing users instead of asking people to download something. You'll ask why it won't be shut down like Google Trips, so I'll say it up front: mine lives inside Maps rather than being a separate app that has to earn its own users. My primary metric is completed group-planned trips, with edit conflicts and drop-off after sharing as guardrails.

### Self-check

| Item | Mentioned? |
|---------|---------|
| Asked about goal and scope before talking features | |
| Chose one user group and explained why | |
| Found the pain point from the user's flow, not a generic list | |
| Offered several solutions and said what was given up | |
| Answered the "company built something similar before" follow-up | |
| Bonus: used the company's existing assets and outside constraints such as regulation | |

## Today's Case

**Google Trips: why a dedicated travel app was folded back into Search and Maps**

Google Trips launched in 2016, pulled flight and hotel confirmations out of Gmail to assemble itineraries, and was shut down in 2019, with its features folded into Search and Maps (as summarized by CrackPMInterview). For interview prep the point is not the details but the fact: if the company built and shut down something similar, an interviewer may well ask about it.

**Interview connection**: For any "build a product for company X" prompt, check whether the company has tried something similar and prepare one sentence on why this time differs. The answer might be living inside an existing product instead of a new app, targeting a different user, or covering a step the earlier product missed.

## Further Reading

- [Product Sense Interview Questions: The 5 Types and How to Answer Each](https://aakashg.com/product-sense-interview-questions) — five question types and a seven-step answer structure
- [How to Approach OpenAI Product Sense Interview Questions](https://www.nancychu.co/post/openai-product-sense-interview-question) — zooming out when a prompt is extremely ambiguous and has no existing users
- [Product Manager Case Study Framework: 7 Steps, 1 Example](https://soreno.ai/articles/product-manager-case-study-framework) — the full order from goal to primary metric plus guardrails

## References

- [Build a Travel Product for Google: A Complete Product Design Walkthrough](https://crackpminterview.com/p/product-design-questions-build-travel-product-for-google) — the practice question, clarifying questions, Google's strengths and gaps in travel, and the Google Trips timeline
- [Product Sense Interview Questions: The 5 Types and How to Answer Each](https://aakashg.com/product-sense-interview-questions) — the seven CIRCLES steps in Framework 1
- [How to Approach OpenAI Product Sense Interview Questions](https://www.nancychu.co/post/openai-product-sense-interview-question) — the "zoom out to the new capability" note
- [Product Manager Case Study Framework: 7 Steps, 1 Example](https://soreno.ai/articles/product-manager-case-study-framework) — primary metric plus guardrails
- [PM Interview Prep Guide: Questions & Examples](https://pmmockr.com/pm-interview-preparation-guide) — the two-opening comparison in Framework 2
