---
title: "Fireside Chat with Andrew Ng: Error Analysis, Judgment Tasks, and Code Review | Stanford CS329Z Lecture 14"
date: 2026-09-10
updated: 2026-12-01
category: ai
type: deep-dive
tags: [cs329z, ai-course, stanford, ai-agent]
lang: en
series:
  name: "Reading Stanford CS329Z"
  order: 15
tldr: "Andrew Ng says what separates strong agent teams is disciplined error analysis and evals-driven development; AI is advancing fast on verifiable tasks and lagging on judgment tasks, and chatbots are bad for learning. He no longer reviews code line by line and relies on testing, guardrails, and sandboxing for trust, while host Diyi Yang argues code still needs human review for now."
description: "A guide to CS329Z Lecture 14 (Nov 9, 2026), the fireside chat between Andrew Ng and Diyi Yang, based on the Stanford Online recording and its captions: error analysis and eval process, where agents fail, verifiable versus judgment tasks, AI and learning, whether humans should still review code, and the audience Q&A."
draft: false
---

> :globe: [中文版](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-andrew-ng-fireside)

**Video status: Videos included.** [Source details](#course-video-sources). Stanford Online published the recording; it runs 70 minutes 50 seconds, and this post covers the whole conversation and the Q&A in order. Each section opens with a recording time link if you want to hear the original words; quotations follow the recording's captions.

Lecture 14 (Mon Nov 9) has no slides and no assigned reading. It is a fireside chat: course instructor Diyi Yang asks the questions, and the guest is [Andrew Ng](https://learnvector.ai/) (co-founder of Coursera and Google Brain, founder of DeepLearning.AI). The first 47 minutes are Yang's seven questions; the last 23 minutes or so are open to questions from the room and online. The session sits between [Lecture 13 on benchmark design](/posts/ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks-en) and [Lecture 15 on LLM judges](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-llm-as-judge-en): Ng opens on eval discipline, and the "judgment tasks" he discusses mid-session are exactly the problem Lecture 15 takes on.

Read the post as two kinds of content. Ordinary paragraphs report what Ng and Yang said in the recording; paragraphs marked "**Back to the course**" are this post's links from the conversation to earlier lectures in the series, not the speakers' words. The two disagree outright in a few places (whether code still needs review, whether AI lets a motivated person self-teach to expert level); the post lays both sides out without picking a winner.

```youtube
url: https://www.youtube.com/watch?v=aDHf1r6ZZRA
title: Andrew Ng on Building AI Agents | Stanford CS329Z Fireside Chat with Andrew Ng & Diyi Yang
```

## What separates teams is discipline in error analysis and evals

[Recording 00:31–04:54](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=31s)

Yang's first question: AI changes so fast, what in the past few months changed your view of agents? Ng starts with "This is a bad answer": his view has not changed much. Looking at the many teams of his building agentic workflows, the difference between the ones that do it well and the ones that don't is still the same:

> the one biggest difference between high-performing, less high-performing teams is, beyond a certain point, the team's ability to drive a very disciplined error analysis and evals-driven development process.

His supporting observation: when he and his experienced AI friends get together on the same project, their advice on what to try next is remarkably correlated. Not perfectly, but highly. That gives him confidence that engineering AI systems is not random; there is a process to it.

Yang notes that several lectures in the course cover evals, and a homework asks students to design data points for testing agents. Ng then "ups the ante" with the next hardest thing to learn: **your approach depends on the stage of the project.**

- Early: quick and dirty prototypes. Change the prompt, look at the result, fix something, look again.
- Late: rigorous evals and CI regression testing; slower, but it lets you eke out 1% at a time.
- Best practice evolves continuously between the two; it is not a switch you flip.

He describes two failure modes. Some teams only know quick and dirty: fire up Codex, Claude Code, or OpenCode and keep prompting, often getting from 0% to 80% accuracy quickly. Then they keep adding a tool, removing a tool, changing the prompt, bouncing between improvements and regressions until they hit a ceiling and cannot get to production. Getting to the 90%, 95%, or 98% a deployment needs takes the more rigorous process.

The other group (usually people who have only worked at large companies, he says) only knows the overly rigorous process and cannot run a fast one. His weekend example: one of his teams was doing design exploration, he built four versions, shared all four with the team, and they discussed and picked one, which is very fast. The hard part is mastering both ends and knowing how to move gradually from one to the other.

**Back to the course**: Lecture 13's [4-tuple](/posts/ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks-en) (request, environment, stopping criteria, scorer) belongs to the rigorous end of the spectrum, as does the [Terminal-Bench guest lecture](/posts/ai/2026-09-10-stanford-cs329z-lecture-10-terminal-bench-en) in Lecture 10 on verifying that an agent really finished. Ng's point is that these tools have a time: if you write a full benchmark in week one, you may not yet know what to measure, while still tweaking prompts by feel once you are stuck at 80% means it is time to shift gears.

**Check:** your agent prototype reached 80% success in two days; over the next week you changed the prompt a dozen times and success bounced between 75% and 83%. By Ng's account, what does this signal and what do you do next? **Answer criteria:** this is the classic sign of quick-and-dirty hitting its ceiling (bouncing between improvements and regressions). The answer should include stopping prompt changes by feel, doing error analysis (read failures one by one and categorize them), building a fixed eval set and regression tests, and comparing every later change on that same eval.

## Where agents fail: you find out by building

[Recording 04:54–08:57](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=294s)

Yang asks: agents are getting very capable, so where do they still struggle? What should the course teach so students know where to invest engineering effort?

Ng first mentions the agent harness design pattern that became popular around the beginning of this year. He then describes what he sees as the big difference between traditional software engineering and engineering AI systems: traditional software is relatively predictable. You write code to a spec and can predict fairly well what it will do. Networks fail and databases go down, so it is not fully deterministic either.

AI systems, including agents but also supervised and deep learning systems, are built by training on data, and we often do not know what happened in the data or in the learning process. That adds a source of uncertainty: you do not know in advance what the assembled system will actually do. This is why building AI systems is much more iterative than traditional software, and why it is easy to overthink it.

His advice is that sometimes the right move is to sit down, prompt an LLM, throw together a quick and dirty agent harness, see where it fails, and use that to focus a more systematic effort. His example is building your own coding agent, where the bottleneck could be any of:

- Memory compaction?
- Poor instruction following?
- A tool set that is not good enough?
- Failing to infer user intent?
- Too resource-intensive, burning too many tokens?

Unless you have built coding agents before, it is very hard to know, so it is easy to pick the wrong thing, such as spending three months building better tools when maybe you should first give it a simple tool set, say a bash shell plus sandboxing and guardrails, and try to see what works. He stresses doing even the quick version responsibly: appropriate sandboxing and monitoring, so you do not build an agent that erases your production data.

His second example: over the weekend he used a public API and got rate limited far below the published thresholds, so the tool was effectively broken and he had to find another tool for his agents. He would have had no way of knowing without trying. His conclusion is that many of these things you "discover empirically rather than by theorizing about it."

**Back to the course**: Ng's list of bottlenecks maps almost one to one onto this series: memory compaction is [Lecture 7 on memory](/posts/ai/2026-09-10-stanford-cs329z-lecture-07-memory-en), the tool set is [Lecture 4 on tool use](/posts/ai/2026-09-10-stanford-cs329z-lecture-04-tool-use-en), the harness gap is [Lecture 5 on frameworks](/posts/ai/2026-09-10-stanford-cs329z-lecture-05-frameworks-en), and sandboxing and guardrails are [Lecture 17 on agent safety](/posts/ai/2026-09-10-stanford-cs329z-lecture-15-agent-safety-en). Each topic matters, but which one is the bottleneck in your own system you only learn by running it.

**Check:** a teammate proposes spending a month writing a complete set of file-operation tools for your agent before testing anything. Respond with Ng's argument. **Answer criteria:** point out that you cannot know the bottleneck in advance; it may be instruction following, intent inference, or token cost rather than tools. Propose running a version with a minimal tool set (such as bash) inside a sandbox, looking at where it fails, and then deciding where to invest. "Build an MVP first" without mentioning the sandbox or using failures to choose the direction is incomplete.

## Is agent engineering inelegant? Automate what people can already do

[Recording 08:57–14:23](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=537s)

Yang offers an observation: machine learning used to be elegant, with a clear problem, an objective you could write down, and a body of methods to approximate it. Building agents today feels like a black box, with many components to configure, new things coming out constantly, and no clear recipe. She also brings up recursive self-improvement: with a clear enough signal, perhaps models could improve themselves instead of humans playing with agents. How should we navigate such a large design space?

Ng pushes back first: what surprises him is that she thinks machine learning was elegant. The theory may be, but building working ML systems was a lot of running it, doing error analysis, tweaking features, getting more data, discovering a data source was bad and rewriting the cleaning scripts, then worrying about the cost of buying more data. It was a lot of engineering. He recalls that roughly 15 to 20 years ago, deep learning was criticized as inelegant; senior faculty told the then much younger professor not to work on it, that he was just fiddling with neural network layers and connections, "all like just an empirical mess." "And they were right," Ng says. Only after people built intuitions for dealing with that mess did it get dressed up as more elegant.

Yang clarifies that by elegant she means predictable direction: change the objective and you can anticipate where it goes, sometimes with proofs or guarantees, whereas agent behavior is hard to anticipate. Ng agrees the uncertainty is much larger than in supervised learning and offers one way to corral it: **it is much easier to automate something people can do than to build workflows for things even people cannot do, because error analysis is more systematic.**

His example is typical business process automation: download a financial invoice, convert the PDF, have an LLM process it, tag it, and route it to the right place. Humans know step by step what a good answer looks like, so when an agent takes a wrong step you are not just debugging at the agent level; you can find exactly where its steps deviated from what a human would have done and use that to steer it. By contrast, if you want an agent to prove brand-new math theorems no human has proven, there is no reference of human steps, so it is harder to debug, unless you debug on theorems humans have already proven.

He adds a clarification: replacing workers is not the main motivation he sees in businesses. Cost savings happen, but the more interesting use is automating something people do so that it can be done a thousand times faster, or a thousand times more of it.

**Back to the course**: using human steps as a reference is the value of demonstration trajectories and step-level feedback covered in [Lecture 11](/posts/ai/2026-09-10-stanford-cs329z-lecture-11-data-for-agents-en). Yang's self-improvement question has a concrete version in [Lecture 9 on optimization](/posts/ai/2026-09-10-stanford-cs329z-lecture-09-optimization-en): changing prompts or weights both need a reliable feedback signal. Ng's argument amounts to saying the feedback signal is easiest to get on tasks people already know how to do.

**Check:** two candidate projects: (A) an agent that classifies and routes insurance claim documents; (B) an agent that tries to prove a mathematical conjecture no one has proven yet. By Ng's account, which is easier to make deployable, and why? **Answer criteria:** A, because each step of claims processing has a known human way of doing it, so when the agent errs you can locate the step where it deviated; B has no human solution steps to compare against, so error analysis is hard to make systematic (unless you first debug on theorems people have already proven). The answer must name the mechanism of comparing step by step with what a human would do; "A is simpler" is not enough.

## The human advantage: AI excels at verifiable tasks and lags on judgment tasks

[Recording 14:23–20:29](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=863s)

Yang asks: many people worry their jobs will be automated, even mathematicians are anxious. For CS students about to graduate, what advantage do humans still have?

Ng acknowledges the anxiety is real and that many fresh graduates, not only in CS, are struggling in the job market. But he argues there is a very large set of tasks people do much better than LLMs and agents, and will for a long time. His framing: "intelligence is jagged." AI is very good at some things and very bad at others, and the biggest gap is this:

| | Verifiable tasks | Judgment (unverifiable) tasks |
|---|---|---|
| Examples | Writing code, proving theorems; objective right answers, often gradable automatically | Which system architecture to build, which feature on the list to build first, what marketing slogan to use, which country or age group to target first, whether to hire a VP of sales now or in six months |
| Why AI learns them fast | You can build an RL gym or simulation, let the AI try millions of times with automatic grading, then train with RL or other methods; supervised fine-tuning labels are also easier to get | No single right answer; multiple good answers and multiple bad ones |
| How frontier labs do it | Relatively direct | Hire many experts and pay them to label data, plus pre-training on related data, mid-training, post-training; RL gyms are possible but the reward functions are not quite right, so models reward hack or end up misaligned and the reward needs constant tuning |

He says there has been progress on judgment tasks, but the process is much slower and more painful than on verifiable ones. There is another effect: benchmarking is also easier on verifiable tasks, so we tend to benchmark mostly those.

He then looks back: whenever AI has a breakthrough, human nature is to overgeneralize. IBM Watson winning Jeopardy!, AlphaGo winning at Go, Deep Blue beating world chess champion Kasparov were all exciting, and none generalized as much as people thought. He sees AI making real, valuable progress on verifiable tasks and some progress on judgment tasks, but a huge gap between them; many people are overoptimistic about judgment tasks, and there is still a very large role for people there.

**Back to the course**: this table explains why [Lecture 15 on LLM judges](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-llm-as-judge-en) exists. Verifiable tasks can be graded with tests (Lecture 13's scorer); judgment tasks have no reference answer, so a model is asked to judge, and the judge itself must be checked. Ng's "the reward function is not quite right, so models reward hack" is the same kind of problem as the scorer loopholes Lecture 13 raises.

**Check:** classify each task as verifiable or judgment and explain what it means for agent development: (1) rewriting SQL queries from the MySQL dialect into PostgreSQL; (2) deciding whether a support agent should hand a refund dispute to a human. **Answer criteria:** (1) is verifiable: run both databases and compare results, so it can be evaluated automatically at scale. (2) is a judgment task with no single right answer; evaluation needs human labels or a calibrated LLM judge, and iteration will be much slower. The answer should identify whether automatic grading is possible as what drives eval cost.

## AI and learning: chatbots were not designed to help you learn

[Recording 20:29–28:35](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=1229s)

Yang continues: judgment comes from learning; you know good code after writing a lot of code, yet coding agents now finish homework in a few hours. She mentions a study from this year showing students' homework scores rising while average exam scores dropped significantly, a kind of skill atrophy. How do we keep the "productive friction" people need to learn the key skills for working with agents?

Ng says what follows may sound controversial but is solidly backed by a large, growing body of rigorous research:

> AI chatbots are terrible for learning.

His explanation is cognitive offloading, the technical term for getting a chatbot to think for you: you learn and retain much less. Students who use chatbots have higher homework scores and lower closed-book final exam scores, and he cites a UPenn study showing 17% lower closed-book math scores among students who used a chatbot. What worries him is that these studies are mostly in K-12 and universities, while he believes the same chatbot-mediated learning loss is happening strongly among adult professionals, compounding over years of formal education and then years of informal learning as an adult.

(Ng did not name the paper. The study that fits his description is Bastani et al. at UPenn's Wharton School, [published in PNAS in 2025](https://www.pnas.org/doi/10.1073/pnas.2422633122): in high school math with nearly 1,000 students, the group with unguarded GPT-4 access scored 17% lower than students who never had access once that access was taken away. The subjects were high school students, not university students.)

He ties this back to judgment. STEM education spends much of its time teaching the right answer, and getting it right feels good, like solving a LeetCode problem. But verifiable tasks with right answers are exactly what AI is getting remarkably good at, so people have to shift toward judgment tasks. That is a challenge for a STEM education system historically oriented toward the right answer, and both K-12 and higher education will need rework to teach more judgment tasks.

He gives a specific reason chatbots are bad for learning: they were designed to help you get work done, and they are amazing at that, so use them for that. They were never designed to help you learn. To people who say you can still learn from chatbots, he answers that in theory you can also learn math by doomscrolling social media, since there are good math videos there, but he has never pointed anyone to social media to learn math; the vast majority of ways people use social media or chatbots are not good for learning.

He then mentions LearnVector, which he has been spending a lot of time on: a team using AI to invent a new generation of learning experiences designed to help you learn rather than only to get things done, with personalized one-on-one learning instead of the one-to-many experiences that Coursera and others deliver. He says more will come in weeks or months. (LearnVector is a company Ng founded in 2026; Coursera announced a $100 million [strategic investment](https://investor.coursera.com/news/news-details/2026/Coursera-Makes-100-Million-Strategic-Investment-in-LearnVector-a-New-AI-Native-Learning-Company-Founded-by-Andrew-Ng/default.aspx) in it.)

Yang sums up the thread: we used to want AI to get things done, and now we need new objectives too, such as helping us learn, helping us understand what AI produced (its output already exceeds what humans can digest), and helping humans oversee and collaborate. These dimensions were not well defined before.

**Check:** you finished a homework assignment with a coding agent and every test passes. By Ng's argument, what might be wrong for your learning, and how would you change how you use the tool? **Answer criteria:** the problem is cognitive offloading; the grade reflects the tool's ability, and you may not be able to do it closed-book; Ng's point is that chatbots are designed to get work done, not to teach. The change must be concrete, such as writing your own solution or design first and then asking the agent to check it, asking only for hints instead of answers, or closing the screen afterward and rewriting the key part. "Use AI less" is not enough.

## Should we still write and review code ourselves?

[Recording 28:35–43:38](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=1715s)

Yang flags this as controversial and asks in two parts: should we still write code? Should we review code? If so, for how long; if not, what should CS people do? This is the segment where the two disagree most clearly.

### Ng: no more hand-written code or line-by-line review; trust comes from testing, guardrails, and sandboxing

[Recording 28:35–32:55](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=1715s)

Ng says: "I pretty much stopped writing code by hand and I don't miss it." He feels bits of Python syntax fading from his brain, including the arcane incantations for manipulating Pandas DataFrames, and he is kind of glad. As for review, he gave up reviewing code by eye long ago, because his AI systems generate so much code that reviewing even a small fraction would make him a massive bottleneck.

Yang presses: without review, how do you know it is correct, that it did not add a backdoor or destroy your codebase? Ng says that after so long in AI he is emotionally comfortable not fully understanding what the things he builds do, and he gains trust through other mechanisms: rigorous testing, sometimes statistical guarantees, and guardrails and sandboxing enforced in code.

His example is a coding agent experiment he built prototypes for on a Friday night: he gave the agent only tools that operate within one working directory, and the tools themselves could not reach files outside it. He had low confidence that the LLM would not do weird things, but he knew it could not do anything bad in that instance, thanks to "deterministic, code-based sandboxing."

He adds a management observation: he has led many wonderful engineering teams, but you never know for sure that an engineer's code is correct either. Despite best efforts his teams have shipped bugs and taken production down, and what made it work was fixing things, CI/CD remediation, and layers of protection around the fact that humans do not write correct code all the time. Maybe because of how much buggy software he has shipped, he says, he is more comfortable than average using coding agents.

### Yang's objection: human errors are predictable, agent errors are not

[Recording 32:55–37:16](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=1975s)

Yang says her stance is the opposite. She describes what many companies do now: one person writes code with a coding agent, another reviews it with a coding agent, and it all goes into the production codebase. She worries that past some threshold, even if function still works, other aspects become uncontrollable and the codebase could collapse.

With humans, she argues, there is a mental contract: you know they are trying their best, you know roughly how good they are, and you can anticipate how high the risk is. Coding agents are very powerful, but it is hard to anticipate what may go wrong. She recalls an example shared earlier in the course: someone had a coding agent build user registration for a website, and when a user named John signed up, the system told him his password was the same as user Rick's, which then spread on social media. Her view is that such errors often only show their severity at deployment, so for now a rigorous review process is still needed; if formal methods or other guarantees could tell her that code from a certain kind of AI is trustworthy 99.8% of the time, she would feel more comfortable skipping review.

Ng acknowledges coding agents have messed up many of his production projects: data deleted permanently, and an agent that added a backdoor for testing and left it in, opening a security hole on an important production website. But his human engineers and he himself have also made many mistakes. He adds that when he reviews someone else's code he does his best, but he is not convinced he is much better at it at this point than a coding agent.

### The problem with vibe coding is the missing understanding, not the AI

[Recording 37:16–41:32](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=2236s)

Before Yang moves on, Ng adds a point: people who vibe code without understanding run into more loopholes, crazy architectures, and security issues than a real software engineer who understands the trade-offs and architects the system. As he puts it:

> on my team the phrase "vibe coding" is almost always followed by the phrase "without understanding."

For a quick and dirty prototype that is fine; the architecture does not matter much and a secure sandbox is enough. But much of software engineering is making trade-offs among security, latency, maintainability, and cost. People without the fundamentals do not even know which trade-offs exist, so their prompts lack the context and the LLM picks an arbitrary design point that often does not fit the application. His example is databases: if you do not know there are SQL, NoSQL, document stores, and vector databases, you cannot give the LLM the context to choose. Someone who understands software fundamentals knows the trade-offs in architecture, decomposition, and abstractions, and will prompt, check, and verify those decisions, which leads to more reliable software.

He also says he has been burned by coding agents many times (fortunately mostly in safe environments), and most problems were caught before production. Those repetitions calibrated him on the common failure modes; for example, telling an agent to spawn a sub-agent for an in-depth security review, he now has a gut sense of how far to trust it: not completely, but it is very hopeful. He would not want to ride a space rocket coded by AI without anyone reviewing the code, but for many things it is acceptable relative to the risk.

Yang asks whether she has convinced him that code still needs human review. "For some things," Ng says: if you are writing code for the space shuttle and it is only 500 lines, send a human to review it; there is no need to be religious about people not looking at code. But for many production systems where AI writes 10,000 lines, and humans review 10 or 100 times slower than AI writes, review by eye becomes the massive bottleneck.

### Getting agents to write code humans can review

[Recording 41:32–43:38](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=2492s)

Yang turns this into a research question: when human experts write a patch for a certain kind of issue, it is very short, while coding agents doing the same task produce code many times longer. Could "write code that is easy for humans to oversee and review" become a new optimization objective?

Ng replies: "I 2/3 agree with you." He agrees coding agents for some reason write very voluminous code; ask one for an empty web page and you get massive amounts of CSS. He also thinks shorter, easier-to-explain code makes review easier for AI agents too, not only for people. He then mentions what he calls an unfortunate fact: a number of AI companies have an incentive to get us to use more tokens, and with certain coding harnesses the token burn feels higher than it needs to be. (Which two-thirds he agrees with and which third he does not is not stated in the recording.)

**Back to the course**: Ng's working-directory sandbox is the sandboxing and permissions idea from [Lecture 17](/posts/ai/2026-09-10-stanford-cs329z-lecture-15-agent-safety-en): code limits what the agent can touch instead of relying on the model to behave; Yang's password-leak example and the patch-length question lead into [Lecture 18 on coding agents](/posts/ai/2026-09-10-stanford-cs329z-lecture-17-coding-agents-en) (the Nov 16 [SWE-bench guest lecture](/posts/ai/2026-09-10-stanford-cs329z-lecture-16-swe-bench-guest-en) covered the same kind of task). The disagreement splits into two questions: can trust mechanisms replace human review (Ng: mostly yes; Yang: not yet), and can review be made cheaper (both agree code should be shorter).

**Check:** you will let a coding agent modify an internal reporting tool (about 3,000 lines, used only inside the company) and a payment authorization module (about 200 lines). Using both speakers' arguments, how would you arrange human review for each? **Answer criteria:** the reporting tool fits Ng's "acceptable relative to the risk": rely on tests, CI, sandboxing, and permission limits rather than line-by-line review. The payment module is small and high-stakes, matching the exception Ng himself grants ("send a human"), and Yang's stance would require review even more. A good answer weighs code volume against risk and mentions sandboxing or permissions as protections enforced in code.

## Academia's resource squeeze

[Recording 43:38–47:11](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=2618s)

Yang's last question: agent research is resource-hungry, especially long-horizon tasks or teams of agents that must be observed for a long time to see certain consequential risks; with frontier labs so much better resourced, where does academia's unique position lie?

Ng says Stanford is relatively well resourced but still not on par with frontier labs, and he has seen professors at other universities ask PhD students whether they could spend their own money on GPUs because the department had none, putting students in impossible positions. He has two reasons for optimism: he cannot remember any moment when academia felt it had enough resources, nor has he met a machine learning engineer who felt they had enough compute; and the leading AI conferences still show a ton of amazing work done in academia with far fewer resources. But he calls the cuts to research funding in the US and many other countries quite dire, and worries the institution of academic research could take damage that is hard to recover from.

**Back to the course**: the long-horizon, multi-agent risks Yang mentions extend [Lecture 8 on multi-agent systems](/posts/ai/2026-09-10-stanford-cs329z-lecture-08-multi-agent-en). For self-learners the practical takeaway is to avoid topics that need heavy compute just to observe the phenomenon, and to prefer evals and failure analysis you can reproduce at small scale.

**Check:** how does Ng view academia's lack of resources, and what are his reason for optimism and his real worry? **Answer criteria:** he notes the squeeze is not new: academia has never felt it had enough resources, and no ML engineer has ever felt they had enough compute; the reason for optimism he states explicitly is that leading conferences still show a lot of excellent low-resource academic work. His worry is research funding cuts in the US and other countries damaging the institution of academic research beyond easy recovery. "Not enough GPUs" alone is not enough.

## Audience Q&A

[Recording 47:11–70:38](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=2831s)

After 47 minutes a course TA takes questions from the room and online (the course forum, Ed); there are five.

### Will open-source and open-weight models survive?

[Recording 47:29–49:44](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=2849s)

Ng is confident open-weight models will survive. The biggest risk he sees is stifling regulation; so far the community has fended it off. AI safety matters, he says, but it has been used as a weapon against open-weight models in ways that have little to do with actual safety and everything to do with regulatory capture and companies shutting out competition. He also sees room for both closed and open-weight models, because intelligence is used for tasks from hard math problems to grammar-checking an essay, and we will use different models across that range.

### How will AI-native ways of working reach the wider workforce?

[Recording 49:44–57:47](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=2984s)

An online question: will AI-native work spread through formal education, employer training, or organic adoption? Will the gap between early adopters and everyone else last?

Ng says the knowledge gap is real, but with almost every wave of technology it shrinks over time, and it is often hyped beyond reality: frontier labs release models quickly, so their employees do not hold secret technology for long; every small advantage gets hyped, yet once everyone has access to what was hyped six months ago, the gap turns out not to be that big. His example is the prompt engineer job three years ago, supposedly paid hundreds of thousands of dollars a year for prompting better, which he calls a dumb idea: the skill diffused quickly, and LLMs were trained not to need the arcane incantations of three years ago.

He thinks the bigger gap will be practical implementation know-how rather than technical knowledge: how to use AI to improve how a bank, a health system, or a manufacturing plant operates, which will take a decade. AI-native teams work very differently from non-AI-native ones; he has personally helped several teams reorganize and it is really tough. Training and education are a big piece but not the only one: "a collection of AI-native individuals does not make a team AI-native," so how the team works together has to change too.

Ng asks Yang to share her view. Her hot take: any motivated student or worker can now use AI to reach a very high level of expertise. Becoming a good ML engineer used to require courses in statistics, probability, machine learning, and deep learning; now you can sit with an AI and have it explain terms in your favorite language, with visualizations, animations, and stories. Since the barrier to AI expertise has dropped, the judgment built from years of solving problems in a domain matters more, and companies helping workers learn to use AI on their own tasks and coordinate with their teams would be a more organic way to upskill than sending everyone to a bootcamp.

Ng says she is more optimistic than he is: since the internet, and even since book publishing, motivated people could teach themselves a lot; AI makes it one step easier, but he feels it is still very hard even for a motivated person. Yang points to high schoolers this year using AI to create new algorithms used in LLMs; Ng agrees that high school applicants to Stanford have projects unimaginable two or three years ago, and narrows the question to whether motivation alone is enough, something he expects we will figure out in the next few years.

**Check:** what does Ng use the prompt-engineer job of three years ago to show, and where does he think the lasting gap lies? **Answer criteria:** technical knowledge diffuses fast (prompting skill spread quickly and LLMs stopped needing arcane incantations), so most hyped gaps disappear; the lasting gap is practical implementation know-how in each industry, such as using AI to improve how a bank, a health system, or a factory operates, plus reorganizing whole teams to be AI-native, which takes a decade and is not solved by training individuals alone.

### If people focus on judgment, will AI replace them faster? Advice for early-career scientists

[Recording 57:47–61:13](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=3467s)

The questioner asks two things: if humans focus on judgment work, doesn't that supply more right answers for AI to improve on, so AI replaces humans even faster? And one piece of advice for early-career scientists in fields like physics and chemistry.

On the first, Ng goes back to the fear of replacement itself (post's note: he does not directly address the question's mechanism of judgment data accelerating AI). He thinks the biggest risk for many people is giving up and opting out because they fear AI can replace them, when in reality it cannot.

He says AI just does not work that well; there is a lot he wishes it could do and does not know how to make it do. He describes a high school student learning to write who was depressed because ChatGPT wrote so much better than she did, so why try. That saddened him: he does not like AI's writing much, finding that it does not think clearly, misses context, and says a lot of wrong things very confidently. He wants young people to use AI, of course, but to recognize the many judgment tasks AI is bad at and work hard to get good at them.

On the second, he notes that many courses teach AI in a generic way, which is valuable; everyone should learn to prompt and to write code with AI. But every discipline and profession (he names marketing, recruiting, and legal) has deep, discipline-specific best practices for using AI that are well worth figuring out, and combining those with judgment skills is what makes an AI-native individual.

### Will zero-human-in-the-loop coding become the norm?

[Recording 61:13–67:44](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=3673s)

The questioner notes two things happening at once: when you hit a bug you read the search engine's AI summary and nobody clicks through to Stack Overflow anymore, so AI both controls the knowledge of what is right and mass-produces the things that need review. Will zero-human-in-the-loop coding become the main paradigm?

Ng says that in the future almost no one will write code by hand (maybe a few people should), the share of human-reviewed code will dip over time, and he thinks that is good. His analogy is the compiler: nobody worries today about how the compiler turns C++ into assembly; overall it far outperforms him, even though real experts could beat it on specific pieces. Similarly, a human expert can probably write better code than an LLM today, but a lot of code written by humans in big companies frankly is not that good, so AI-written code will become more and more acceptable. Another reason for his optimism is that code has correctness, bug, and product-decision signals, and data flows back to improve the systems (he hopes to open-weight models too), so it is not just training on its own output.

He repeats that CS fundamentals make you much better at steering coding agents, and adds the human context advantage: when building a product, a customer's funny expression a year ago when you described a feature might decide whether you write some piece of code. People can somehow pull the right piece of context from six months ago to make the right decision now, and that kind of context and judgment advantage will last a long time.

Yang adds the broader social side: communities like Wikipedia and Stack Overflow are not only places to solve problems but production communities where people verify and update content together; the flood of AI-generated content will, over time, shrink shared human online communities.

Ng follows with a practical tip: team members often turn in AI-generated work that looks great to them, and he reads it and sees immediately that it is AI-generated and the thinking is unclear; sometimes he pastes it into a detector like Pangram and it reports 100% AI-generated. People differ in how sensitive they are to AI-generated output, so before turning something in, ask whether someone more sensitive or more experienced will see right away that you did not do the work; it looking good to you is not enough. He says we have all had this experience: ask AI about a subject you are expert in and it seems terrible; ask about something you know nothing about and it sounds great. To him that shows how much worse AI is at judgment tasks across many sectors than people think.

### A parent asks: what works and what doesn't in education

[Recording 67:44–70:38](https://www.youtube.com/watch?v=aDHf1r6ZZRA&t=4064s)

The last questioner, a father of two, asks what Ng has seen work and not work in education, and what non-consensus views he holds in building LearnVector.

Ng says his children are 5 and 7 and use AI very little, but he has been teaching his daughter to type, because speech recognition is great but not that precise. Free typing apps bored her, but she loves cats, so he built a typing game where practice unlocks new cat costumes; last weekend she beat level 25. He did it because friends' slightly older kids already vibe code websites with AI, and he hopes typing will make it easier to start teaching her responsible use of AI.

He believes young people will never grow up without access to AI, so efforts to keep them from using it seem misguided. Some states have passed moratorium bans on AI, which he calls a very crude hammer, though aimed at a real problem: AI chatbots are terrible for learning, and we need something better. He returns to LearnVector's goal of one-to-one learning where AI meets you where you are and stays patiently with you until you master the concept, with more to share in weeks or months.

**Check:** in the Q&A, Ng twice uses judgment and context to explain the human advantage. Give one of his concrete examples and relate it to the earlier verifiable-versus-judgment framework. **Answer criteria:** either the customer's expression a year ago shaping a coding decision now (context advantage), or AI seeming terrible on topics you know well and great on ones you do not (AI is worse at judgment tasks than it looks). The answer must note that these situations have no automatically gradable right answer, so they sit on the judgment side, where AI cannot simply learn from an RL gym.

## Where it sits in the course

This is a guest conversation after the midterm, with evaluation on both sides: [Lecture 13](/posts/ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks-en) writes an eval specification as a 4-tuple, and [Lecture 15](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-llm-as-judge-en) handles asking a model to judge when there is no reference answer. Ng's opening (eval discipline and a spectrum of process) adds "when to use it" to Lecture 13, and his verifiable-versus-judgment framework explains "why it is needed" for Lecture 15. The code review debate previews [Lecture 17 on agent safety](/posts/ai/2026-09-10-stanford-cs329z-lecture-15-agent-safety-en) and [Lecture 18 on coding agents](/posts/ai/2026-09-10-stanford-cs329z-lecture-17-coding-agents-en). For the full reading route, see the [CS329Z course overview](/posts/ai/2026-08-21-stanford-cs329z-engineering-ai-agents-en).

## Self-check (cross-section)

**Question:** you are handing first-pass review of supplier contracts to an agent: it reads a contract, flags risky clauses, and recommends accepting or returning it. Use three ideas from this conversation to plan the first month: (1) which end of the process spectrum to start from; (2) which parts are verifiable and which are judgment tasks, and how to evaluate each; (3) whether scripts the agent generates need human review.

**Criteria:** (1) Start with a quick and dirty prototype on a batch of real contracts and look at where it fails; when it hits a ceiling, build a fixed eval set and regression tests. (2) Extracting clauses and matching them against a list of prohibited clauses is verifiable and can be graded automatically; "accept or return" is a judgment task that needs legal team labels or a calibrated judge, and since it is a process people already do, error analysis can compare step by step with how the legal team does it. (3) Decide by code volume and risk: a script that only reads contracts, with permissions limited by a sandbox, can rely on tests and guardrails; a script that sends rejections or changes the contract system is high-stakes and should be reviewed by a human, which is also where Yang's stance applies.

## Course video sources

- Recording: [Andrew Ng on Building AI Agents | Stanford CS329Z Fireside Chat with Andrew Ng & Diyi Yang](https://www.youtube.com/watch?v=aDHf1r6ZZRA) (Stanford Online channel, published 2026-11-27; the description says it was recorded on 2026-11-09; 70 minutes 50 seconds)
- Course playlist: [Stanford CS329Z Engineering AI Agents | Autumn 2026](https://www.youtube.com/playlist?list=PLPRcF5HR02_U); official schedule: [cs329z.stanford.edu](https://cs329z.stanford.edu/) (the Nov 9 row; this session has no slides or assigned reading)
- Checked: 2026-12-01.
- Content check: verified against the video transcript (2026-12-01): section time links, paraphrases, and quotations were checked against the uploaded English subtitle track on YouTube (not auto-generated captions; full range 00:05–70:46). The captions carry no speaker labels, so speakers were identified from the flow of questions and answers; passages marked inaudible were not used, and the audio was not re-listened sentence by sentence.

## References

- Recording: [Andrew Ng on Building AI Agents | Stanford CS329Z Fireside Chat with Andrew Ng & Diyi Yang](https://www.youtube.com/watch?v=aDHf1r6ZZRA)
- Course: [CS329Z official schedule](https://cs329z.stanford.edu/)
- Study: Bastani et al., [Generative AI without guardrails can harm learning: Evidence from high school mathematics](https://www.pnas.org/doi/10.1073/pnas.2422633122) (PNAS, 2025)
- LearnVector: [official site](https://learnvector.ai/), [Coursera's press release on its strategic investment in LearnVector](https://investor.coursera.com/news/news-details/2026/Coursera-Makes-100-Million-Strategic-Investment-in-LearnVector-a-New-AI-Native-Learning-Company-Founded-by-Andrew-Ng/default.aspx)
- On this site: [Lecture 13: Evaluation Fundamentals & Benchmark Design](/posts/ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks-en), [Lecture 15: LLM-as-Judge](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-llm-as-judge-en), [Lecture 17: Agent Safety & Guardrails](/posts/ai/2026-09-10-stanford-cs329z-lecture-15-agent-safety-en), [Lecture 18: Coding & Software Agents](/posts/ai/2026-09-10-stanford-cs329z-lecture-17-coding-agents-en), [Stanford CS329Z course overview](/posts/ai/2026-08-21-stanford-cs329z-engineering-ai-agents-en)
