---
title: "Funding Alert | Tacit Labs Series A $48M: A Life-Sciences Data Lab That Writes and Grades the Exams for AI Agents"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, funding, daily, tacit-labs, agent-evaluation]
lang: en
description: "Tacit Labs, which builds evaluations and training environments for AI in the life sciences, closed a $48M Series A co-led by Sequoia and a16z; its first public work is LifeSciBench, built with OpenAI"
tldr: "Tacit Labs raised a $48M Series A co-led by Sequoia and a16z; valuation was not disclosed. It builds no models. It hires scientists to design drug-development evaluations and training environments for frontier models, betting that autonomous agents in drug R&D first need trustworthy long-horizon tests."
series:
  name: "AI Agent Funding"
  order: 186
---

> :globe: [中文版](/posts/daily/2026-12-12-funding-tacit-labs)

## Funding Details

| Item | Value |
|---|---|
| Company | Tacit Labs (US, San Francisco) |
| Round | Series A |
| Amount | $48M |
| Lead | Sequoia Capital and Andreessen Horowitz (co-leads) |
| Other investors | Zetta Venture Partners, Base Case Capital, Otherwise, Entrepreneurs First (all existing investors) |
| Valuation | Not disclosed |
| Total raised | Not disclosed |
| Founded | About 2025 (the company says "a year ago"; publicly launched November 25) |
| Headcount | Not disclosed in sources (the company says it works with hundreds of scientific experts) |

## What the Company Does

Tacit Labs is a research lab for life-sciences AI evaluation and training data. Cofounder Anne Marie Droste is a former biotech founder; Nicole Fitzgerald is a former Microsoft and MosaicML researcher.

It does not build models; that is the job of frontier labs such as OpenAI and Anthropic. Instead, Tacit works with practicing scientists to capture how research decisions are made and turn them into tasks a model can practice on and be tested against. It combines that with experimental data from real historical drug programs (assay data, lab notebooks, research discussions) to reconstruct expert judgment. The company says it now works with multiple leading AI labs.

Its first public work is LifeSciBench, co-published with OpenAI in June 2026, covering drug development from indication selection to post-market surveillance. According to a16z, the benchmark has 750 tasks drawn from 173 scientists, with 453 more scientists independently reviewing them.

## What the Round Signals

### What it means for the agent ecosystem

The money is meant to spread scientific capability across the AI ecosystem, not to build an in-house drug pipeline. Tacit's long-term goal is the "zero-person biotech": can a frontier AI system given a therapeutic goal and a credit card design, run and reason through the work needed to deliver a human-ready molecule? Fitzgerald herself says that is many years away.

For the agent ecosystem, the interesting part is the framing: the bottleneck for agent capability is described as the lack of realistic, long-horizon tests. The company expects frontier problems to shift from self-contained workflows to long, path-dependent work, and plans to connect its environments to physical infrastructure to validate agent predictions with new experiments. That is the same direction as long-horizon evaluation for software agents, in a different domain.

### What investors are betting on

a16z calls Tacit a "frontier data lab": every frontier lab is climbing the science-reasoning mountain, and that climb needs working scientists' judgment in a form a model can learn from. Their argument is that judgment in a scientist's head cannot be parallelized, but judgment in a model can, so agents that have learned it can run by the thousand. Sequoia's Andrew Reed will join the board.

Investors are paying for a customer relationship, filling capability gaps for frontier labs, not for product sales. This is my reading of the company's and investors' public posts; revenue and contract sizes were not disclosed.

### Numbers worth watching

- From founding to a $48M Series A in about a year, announced roughly two weeks after the public launch.
- LifeSciBench: 750 tasks, 173 authoring scientists and 453 reviewers, one of the few biomedical agent benchmarks whose authoring scale is public.
- No valuation, revenue or customer count was given. Whether the round can be validated depends on more public benchmarks and partnerships.

## Watchlist Status

Tacit Labs is not in the watchlist. It is an evaluation and training-data supplier, not an agent framework or platform company, so the suggestion is to observe for now. If it publishes new public benchmarks, consider an evaluation / data section; whether an existing section fits needs a human decision.

## Takeaway

I used to think of autonomous scientific agents as a model-capability problem. This round recasts it as an exam problem: whoever can write long, realistic, expert-graded tasks holds the entry point to training and measuring the next generation of agents.

## References

- [Fortune: Exclusive: Tacit Labs lands $48 million Series A, led by a16z and Sequoia](https://fortune.com/2026/12/10/exclusive-tacit-labs-lands-48-million-series-a-led-by-a16z-and-sequoia/)
- [Tacit Labs: Announcing Tacit Labs' Series A](https://tacitlabs.co/blog/announcing-tacit-labs-series-a)
- [Andreessen Horowitz: Investing in Tacit Labs](https://a16z.com/announcement/investing-in-tacit-labs/)
- [Dealroom News: Tacit Labs raises $48M Series A from Sequoia and a16z](https://dealroom.co/news/180780-tacit-labs-raises-48m-series-a-from-sequoia-and-a16z/)
