---
title: "How SWE-bench Was Built: From GitHub Issues to What to Measure Next | Stanford CS329Z Lecture 16"
date: 2026-09-10
updated: 2026-12-01
category: ai
type: deep-dive
tags: [cs329z, ai-course, stanford, ai-agent, benchmark, coding-agent]
lang: en
series:
  name: "Reading Stanford CS329Z"
  order: 17
tldr: "The SWE-bench authors look back on how the benchmark was built: GitHub issues and the pull requests that fixed them are natural problem-label pairs, the idea came together in a day, and three to four months went into building execution environments by hand. The best launch score was about 2%, which they saw as better than 0%. What followed was benchmark first, then a baseline like SWE-agent, then training; trusting an eval comes down to knowing where its signal comes from."
description: "A guide to CS329Z Lecture 16 (Nov 16, 2026), the SWE-bench guest lecture, based on the Stanford Online recording and its auto-generated captions: Carlos Jimenez, Alexander Wettig, and instructor John Yang on sourcing tasks from GitHub, memorization worries and the 2% start, building environments by hand, verification taken from real PRs, adoption after release, SWE-agent and thinning harnesses, what to measure next, and the audience Q&A, read alongside how the SWE-bench paper builds and grades its tasks."
draft: false
---

> :globe: [中文版](/posts/ai/2026-09-10-stanford-cs329z-lecture-16-swe-bench-guest)

**Video status: Videos included.** [Source details](#course-video-sources). Stanford Online published the recording; it runs 82 minutes 20 seconds. This post covers the whole conversation and the Q&A in order, plus one section on the assigned reading. Each section opens with a recording time link if you want to hear the original words. The video only has YouTube's auto-generated English captions, so quotations follow those captions.

Lecture 16 (Mon Nov 16) has no slides. It is a guest conversation: the guests are Carlos Jimenez and Alexander Wettig, two co-authors of [SWE-bench](https://arxiv.org/abs/2310.06770) (both now at Anthropic, Jimenez working on evaluations and Wettig on pre-training), and the host is course instructor John Yang, also a SWE-bench co-author. All three were at Princeton at the time (Jimenez and Wettig as PhD students). The first 54 minutes follow Yang's prepared questions; the remaining 28 minutes or so are open to questions from the room and online.

The session sits after [Lecture 15 on LLM judges](/posts/ai/2026-09-10-stanford-cs329z-lecture-15-llm-as-judge-en) and before [Lecture 17 on agent safety](/posts/ai/2026-09-10-stanford-cs329z-lecture-17-agent-safety-en), in what Yang himself calls the evaluation-and-data half of the course (the overview's reading-route table puts it at the start of "safety and applications"). Yang mentions that students are working on HW2, writing their own benchmark tasks, so the conversation is less about SWE-bench scores than about how an evaluation actually gets made. After reading this post you should be able to explain how a SWE-bench task is judged solved, tell when a low score means the evaluation is broken, say where the effort goes when you write tasks yourself, and use "where does the signal come from" to decide which steps of building an eval can go to agents.

Read the post as three kinds of content. Ordinary paragraphs report what the speakers said in the recording; the "Reading" section is based on the paper, not the recording; paragraphs marked "**Back to the course**" or "Editor's note" are this post's own commentary, not the speakers' words. The captions carry no speaker labels, so speakers are identified from introductions and how they address each other; where that is not possible, the post says "one guest."

```youtube
url: https://www.youtube.com/watch?v=heiGKFgvJvk
title: How SWE-bench Was Built | Stanford CS329Z Guest Lecture with Carlos Jimenez, Alex Wettig & John Yang
```

## Code evaluation in 2023: long context was hot, agents were not on anyone's mind

[Recording 02:33–05:38](https://www.youtube.com/watch?v=heiGKFgvJvk&t=153s)

Yang asks the two to go back to May and June 2023, before work on SWE-bench began: how were people thinking about evaluation, code, and long context?

Jimenez says several models with much longer context had just come out, and 100,000 tokens counted as long. He recalls that SWE-bench's first baselines used the 32,000-token GPT-4, which was long context at the time (he says he is not completely sure he remembers correctly). There were few long-context evals, such as needle in a haystack, and most were somewhat toy or contrived. He kept wondering what a long-context model could actually be used for, for example putting very large files or a whole codebase into the context and seeing whether the model could handle it. On the coding side, the best known evals were few-shot completion or correction sets like [HumanEval](https://arxiv.org/abs/2107.03374) and programming-competition-style problems.

One guest adds that nobody was really thinking about agents yet: most evaluation was single-step, tokens in, let the model generate, then score with some evaluation function.

**Back to the course**: seen through [Lecture 13](/posts/ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks-en)'s 4-tuple, HumanEval's request is a function signature plus docstring with a few-line answer, its environment is next to nothing (just a Python runtime for the tests), and its scorer is a handful of unit tests. SWE-bench changes the environment (a whole codebase) and the request (a real issue); the scorer is still tests.

**Check:** using Jimenez's account, what was missing from code evaluation in 2023 that gave SWE-bench an opening? **Answer criteria:** name two things: coding tasks were mostly short, self-contained, single-step generation with no large-codebase setting; and long-context models had just appeared without non-contrived long-context evals. "The problems were too easy" alone is not enough.

## Why GitHub issues and PRs: problems and labels that come in pairs

[Recording 05:38–07:48](https://www.youtube.com/watch?v=heiGKFgvJvk&t=338s)

Yang asks: people have since explored Terminal-Bench and many other kinds of coding problems, so what made GitHub issues and PRs feel like the right starting point?

Jimenez starts from the basic structure of machine learning data: any dataset, for training or evaluation, needs problems and labels for those problems. An issue on GitHub and the pull request that fixed it are naturally paired that way, and the data is public and information rich; nobody had put the two together before. He thinks the task format was bound to appear at some point:

> I think that SWE-bench would have been inevitable

(The captions hear SWE-bench as "Sweebench"; quotations here use the correct name.) He adds that it was more ambitious than the LeetCode-style problems common then, but models were improving, and these question-answer pairs were sitting in the open on the web.

**Check:** using the problem/label framing, what role do a GitHub issue and its PR each play? What does the framing still lack before it becomes an automatically graded evaluation? **Answer criteria:** the issue is the problem and the PR's change is a human expert's label (a reference solution). A reference solution alone only allows comparing text; to judge whether a model's change is correct you also need a runnable environment and tests, which is exactly the part the speakers later call the most labor-intensive.

## Reading: how the SWE-bench paper builds and grades its tasks

This section is based on the assigned reading, Jimenez, Yang, et al., [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770) (ICLR 2024; checked against arXiv version 3), not the recording. The speakers spend the following sections on how it was made, so this section first lays out the finished product. "Reading 5" in the [Lecture 18 guide](/posts/ai/2026-09-10-stanford-cs329z-lecture-18-coding-agents-en) also covers this paper; that guide focuses on using it to evaluate coding agents, this one on how it was built.

### Three stages from 90,000 PRs to 2,294 tasks

The paper collects about 90,000 PRs from 12 popular open-source Python repositories and filters them in three stages:

1. **Pick repositories and scrape**: popular repositories, because they tend to be better maintained, have contributor guidelines, and have better test coverage. Each PR comes with a base commit, the snapshot of the codebase before the change.
2. **Attribute filter**: keep merged PRs that (1) resolve a GitHub issue and (2) change test files. Touching test files suggests the author likely added tests that check whether the issue is resolved.
3. **Execution filter**: apply the PR's test changes and record test results before and after applying the rest of the PR. Drop the task unless at least one test goes from failing to passing; also drop tasks with installation or runtime errors.

That leaves 2,294 tasks, with django (850) and sympy (386) contributing the most.

### What a task looks like and how it is graded

The model gets the issue text and the whole codebase and must output a patch. Evaluation applies it with unix `patch` and runs the tests associated with the task. The tests come in two groups:

- `FAIL_TO_PASS`: tests that fail before the fix and should pass after it, checking that the issue is resolved.
- `PASS_TO_PASS`: tests that should pass both before and after, checking that existing behavior is not broken.

A task counts as resolved only if both groups pass in full; the benchmark score is the percentage of resolved tasks. If the patch fails to apply (even after one automatic repair attempt) or the test command fails to run, the task scores 0.

The averages in the paper's Table 1 show why this is harder than HumanEval: issues average 195 words, codebases average 3,010 non-test files and 438K lines, and reference solutions edit only 1.7 files, 3 functions, and 32.8 lines on average. The model has to find those few dozen lines in a sea of code.

**Teaching example for this post** (the numbers are made up, not a specific task from the paper): a task has 3 `FAIL_TO_PASS` and 50 `PASS_TO_PASS` tests. After the model's patch is applied, all 3 `FAIL_TO_PASS` tests pass, but 1 `PASS_TO_PASS` test goes from passing to failing.

- Reasoning: resolved requires both groups to pass in full; 49 of 50 `PASS_TO_PASS` is not enough.
- Result: the task is not solved, even though the problem described in the issue really was fixed.
- Meaning: SWE-bench measures not "fixed the bug" but "fixed the bug without breaking anything else," which is why `PASS_TO_PASS` exists. The scorer specification from Lecture 13 is written here as two groups of tests.

### Results at publication

The paper's baselines are not agents but retrieval: BM25 finds files likely related to the issue text, they go into the context, and the model generates a patch in one shot. The best model, Claude 2, solved only 1.96%. In task counts, 2,294 × 1.96% ≈ 45, so about 45 tasks out of more than two thousand.

The paper also runs several analyses that the speakers come back to:

- **Oracle retrieval**: give the model the files the reference solution edited, and Claude 2 rises to 4.8%. The authors' own fine-tuned SWE-Llama 13b reaches 3.97% in this setting, above GPT-4's 1.74% (GPT-4 was evaluated only on a random 25% subset because of budget).
- **SWE-Llama**: CodeLlama-Python 7b and 13b fine-tuned with supervision on 19,000 issue-PR pairs from 37 other repositories, disjoint from the evaluation repositories.
- **Memorization**: splitting tasks into before and after 2023, most models perform about the same on both, which the authors take as a sign that models are unlikely to cheat by regurgitating newer versions of the code.
- **Longer context hurts**: Claude 2's performance drops markedly as context grows, and models often fail to locate the code that needs changing; model patches are also much shorter than the reference solutions.

Later arXiv versions add the 300-task SWE-bench Lite subset and later results such as Claude 3 Opus. In August 2024, OpenAI and the SWE-bench authors released [SWE-bench Verified](https://openai.com/index/introducing-swe-bench-verified/): 93 professional developers annotated 1,699 tasks, screening out those with underspecified issues or tests that would reject correct solutions, leaving 500 tasks, together with a new evaluation harness built on Docker containers.

**Check:** (1) why does the paper require a PR to touch test files, and then also require at least one test to go from failing to passing? (2) someone says "1.96% on SWE-bench means models can barely write code." What is wrong with that claim? **Answer criteria:** (1) touching test files is a cheap attribute filter suggesting there may be issue-specific tests; only actually running them and seeing a fail-to-pass confirms that the tests can tell fixed from unfixed, without which the task cannot be graded. (2) 1.96% was measured with BM25 retrieval, single-shot generation, and no agent loop; given the right files (oracle) it rises to 4.8%, so much of the difficulty is localization, not just writing code.

## The worry that models had memorized the answers, and a 2% launch

[Recording 07:48–15:36](https://www.youtube.com/watch?v=heiGKFgvJvk&t=468s)

Yang asks Wettig whether he had concerns about the data at the time.

Wettig recalls that the data pipeline was huge: grab every issue, store every repository, all on academic infrastructure. When they finally had the tasks in shape and gave them to models, they had no idea how well the models would do. The biggest fear was that models had seen these problems during training, since all the data was on the web, and could simply output the perfect diff without reasoning. That did not happen: models were actually very bad at it.

His view on memorization: if you treat it internally as a benchmark you really want to climb, you should be careful not to train on this data; but for any public benchmark, training on it can technically get you 100% or a believably high number. He also offers an interesting guess: to link issues to PRs you had to pull every issue and every PR through the GitHub API and match them. Had GitHub's API simply said "this issue links to this pull request," models might have memorized it all in pre-training. In practice models were bad, and the ways they later improved were not regurgitation.

Yang puts the number on the table: the best model scored 1.96%, while even the far simpler MMLU started out at only 40 to 50%. With only 2%, how would a model ever climb? What gave them the confidence to keep pushing?

The guest's answer is that 2% is much more exciting than 0%.

> getting 2% on a benchmark is much more exciting than getting 0%

(A stutter in the middle of the original is omitted.) The reasoning: 0%, in his experience, usually means you have a bug, or need more work to figure out what is going on; 2% means there is some structure the model can grab onto. He says it is hard these days to build benchmarks where models are just barely on the bottom rung of the ladder. His impression then was that the task formulation was natural, the data would always be there, and relatively deterministic environments like terminals existed, so he was very confident coding agents would become a real capability models could grasp.

The other guest adds the paper-writing side: benchmarks are among the most impactful kinds of papers, but it is hard to convince reviewers in an eight-page document that this is a good benchmark and not data thrown together. What helped were extra analyses: giving the model only the files the reference solution edited (the ground truth files) raised the solve rate, showing the task is hard but more doable when simplified; SWE-Llama, which they trained as part of the project, also gained a lot in this oracle setting and beat some of the API models.

**Back to the course**: these answers match the paper's numbers one for one: "2%" is the 1.96% under BM25, "the right files lift the score" is the oracle 4.8%, and "beat some API models" is SWE-Llama 13b's 3.97% against GPT-4's 1.74%. When people discuss the properties of a good benchmark, "the score should discriminate" is often reduced to "not too hard and not too easy"; this gives a sharper test: a low score is fine, as long as you can show it comes from task difficulty rather than a broken evaluation, and the oracle analysis is that evidence.

**Check:** on its first run, every model scores 0% on your new benchmark. By the guest's experience, what should you suspect first? How would an oracle-style analysis separate "too hard" from "broken"? **Answer criteria:** suspect a bug in the evaluation pipeline first (environment, grading, input format). To separate the cases, give the model more help (the right files, a partial solution) and rerun: if the score rises clearly, the evaluation can tell right from wrong and the tasks are just hard; if it stays at 0%, go back to the pipeline. "The tasks are too hard, make them easier" does not count.

## The task format took a day; the environments took three to four months

[Recording 15:36–24:48](https://www.youtube.com/watch?v=heiGKFgvJvk&t=936s)

Yang turns to execution, since the class is working on HW2 and writing its own tasks. He recalls the summer when the three were at Princeton, with campus construction and drilling all day. He shows a screenshot of Jimenez's early Notion notes, which already held the seed of SWE-bench; later he found a scikit-learn issue on GitHub and sent it to the other two saying this seemed to be what they were looking for. On day one the three wrote everything down on a whiteboard. Honestly, he says, the idea took a day, but it took three to four months to put out.

Jimenez says the fast part was very fast: once he and Yang started talking, the whole structure was clear within maybe fifteen minutes. The reason again was the structure of the data: a huge trove of timestamped problems with expert solutions provided through PRs, a canonical kind of valuable data in machine learning. He admits he was very worried about getting scooped because the idea was so clear, so they got to work right away. The real labor was building the environments, the execution environments where model outputs can be compared with human labels.

Wettig says Yang was the biggest contributor to the environments. The repositories were hand-picked; NumPy and Hugging Face Transformers were among the candidates considered. NumPy has complicated C dependencies, some historical dependencies are no longer supported, and Yang had to dig through logs of trying to install three-year-old NumPy versions; a pipeline would work for recent issues but not for old PRs. Parsing the various testing frameworks was another job. He says the main idea of SWE-bench seems really simple, but there are many edge cases: they had the notion of fail-to-pass and pass-to-pass, but what if certain tests just error because of an environment issue or a missing dependency, so the result is undefined? Talking through those edge cases took time.

He adds that strong coding agents make this work much easier now. Yang's later SWE-smith is inspired by SWE-bench's task format and puts an agent into the environment to install dependencies and parse tests on its own; that was not available to them then, so they did it by hand.

Yang closes with a phrase of Jimenez's that the three used to keep each other going: "trudge through mud." His advice to the class: use coding agents, but nothing beats getting your hands dirty; do not be afraid to go manual. Once you have figured out what the first task looks like, you have coding agents they did not have to automate the rest. One guest adds that environments, issues, and PRs have many long-tail problems you will not discover if you do not look at the data; he also admits they were on a tight deadline, did some quality assurance, and Verified later helped a great deal.

**Back to the course**: Wettig's "tests error because of the environment, so the result is undefined" is the workload behind the paper's third stage, "drop tasks with installation or runtime errors." SWE-smith hands that job to an agent; see [the SWE-smith section of the Lecture 12 guide](/posts/ai/2026-09-10-stanford-cs329z-lecture-12-data-selection-en).

**Check:** based on this section, you have three weeks for HW2. What should week one go to? **Answer criteria:** the task format can be settled quickly, but time should go to environments: get one or two tasks working end to end by hand (install the environment, run the tests, confirm the fail-to-pass holds), look at the data yourself to find long-tail problems, and only after you know what the first task looks like use coding agents to scale up. "Write lots of tasks first" does not count.

## Verification taken from real PRs, not written by hand

[Recording 24:48–30:20](https://www.youtube.com/watch?v=heiGKFgvJvk&t=1488s)

Yang notes that the previous lecture covered verification, and that a task can be seen as three parts: problem statement, environment, and verification. The later [Terminal-Bench](/posts/ai/2026-09-10-stanford-cs329z-lecture-10-terminal-bench-en) hand-wrote its verification, while SWE-bench chose to pick verification out of PRs. Why that choice?

Wettig first says MMLU was similar, collected from the web with some human quality assurance. Which approach to take depends on what the evaluation targets. A big strength of SWE-bench is that its distribution of problems is one they could never have written themselves: they knew some Python, machine learning, and distributed training, but nothing about the back end of Matplotlib. The set is representative, draws on the expertise of thousands of programmers, and was easy to extend, for example with the later multilingual version.

On the other hand, the science-focused Terminal-Bench task set has very high contributor standards, with people from different backgrounds, and its curators know the people writing the tasks, so they can demand even higher annotation standards; SWE-bench could never go back and ask every open-source contributor what they thought of different solutions. That is a trade-off. He says AI evaluation gets far more attention now than it did then, and software engineering has since seen a great deal of paid annotation and follow-up work:

> we didn't build the perfect benchmark, but we were able to kind of kick off […] a huge process.

### The long tail of environments: conda's name limit and the size of the benchmark

[Recording 28:25–30:20](https://www.youtube.com/watch?v=heiGKFgvJvk&t=1705s)

Yang shares his favorite bug: early on they built environments with conda, not yet Docker, and kept hitting failures, until they found that conda environment names longer than about 128 characters produced random, non-deterministic errors. His takeaway: do not let environment wrangling put you off; it is natural, and if anything a sign you are doing something interesting and tricky. One guest adds that they also tried to run everything on a Slurm cluster without root permissions.

One guest asks Yang whether the original SWE-bench was too big: the initial plan was 10,000 questions. Yang says he was on board, but after running the benchmark for the first time the three felt the issue was not time but price; that amount is dwarfed by what people spend on evaluations now, and prices have also come down a lot.

**Editor's note**: the budget shows up in the paper too: GPT-4 was evaluated only on a random 25% subset because of budget constraints.

**Back to the course**: through [Lecture 13](/posts/ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks-en)'s 4-tuple, SWE-bench outsources the scorer to the real world: the tests were written by PR authors, not benchmark authors. The upside is a broad task distribution you could not write yourself; the cost is that you do not control test quality, and some tests demand details the issue never mentions, which is exactly what Verified later screened out.

**Check:** you are building a benchmark for "an agent handling internal reporting requests." Following Wettig's trade-off, when should you pick verification out of historical tickets and change records, and when should you write it yourself? **Answer criteria:** historical records give a realistic distribution that covers requests you would never think of, suited to measuring what the work actually looks like; their verification quality varies and needs extra screening (Verified-style). Writing it yourself or with experts gives higher, controllable standards, but the distribution is limited to the authors' expertise. A good answer names the trade-off of distributional representativeness versus verification quality.

## After release: a quiet few months, then Devin

[Recording 30:20–37:46](https://www.youtube.com/watch?v=heiGKFgvJvk&t=1820s)

Yang says SWE-bench reached escape velocity; it was not just an ICLR paper. But after Jimenez released it with a tweet in September, almost nobody used it for the first couple of months; what really drove heavy use was Cognition's Devin release in March 2024.

Jimenez says the lack of immediate attention was possibly to be expected, partly because they had not done much prior work on exactly this. But in his conversation with people from Cognition, his impression was that they had read the paper and it clicked for them that an AI-driven coding product or service could be valuable; the authors had reached the same conclusion from the academic side. He again calls the idea somewhat inevitable; in hindsight, language models like verifiable problems, and with verifiable problems and large sources of data you can train or improve models on them. One guest interjects that there was no RLVR (reinforcement learning with verifiable rewards) at the time; people mostly just did supervised fine-tuning.

Yang asks how they fostered the community that followed. Jimenez says SWE-bench stood out in his PhD for the enormous amount of community labor it required: for at least a year after release they spent a lot of time on open-source maintenance, maintaining leaderboards, fixing bugs, maintaining a harness, and working with others to make the agentic setting easier to run. Piping language model output straight into a terminal and getting that loop to work was hardly done before Yang's earlier InterCode, and they refined the process a lot in SWE-agent. He compares it to building a product: good user experience matters, and marketing helps.

Wettig adds that they put an enormous amount of work afterwards into making it easy to run, converting everything into portable standards like Docker and working with people across the industry to make it runnable. There is a strong instinct to finish a thing and jump to the next one, he says, but the work afterwards really paid off here. They also kept following up: SWE-agent is in some ways just a baseline for SWE-bench, readable as an addendum to the SWE-bench paper; rather than rushing to train for SWE-bench and climb it as fast as possible, they first built the agentic baseline and only about two years later did SWE-smith, focused on training data.

**Back to the course**: Wettig's Docker conversion corresponds to the containerized harness OpenAI and the SWE-bench authors released alongside the Verified announcement; Yang's SWE-smith appears in both [Lecture 12](/posts/ai/2026-09-10-stanford-cs329z-lecture-12-data-selection-en) and [Lecture 11](/posts/ai/2026-09-10-stanford-cs329z-lecture-11-data-for-agents-en). For anyone writing a benchmark, the practical point of this section is that "other people can run it" is part of the benchmark, not a chore after publication.

**Check:** according to this section, what do a benchmark's authors need to do between publication and wide adoption? Wettig says they built the agentic baseline first and the training data two years later; what did that order buy them? **Answer criteria:** the authors' work includes maintaining a leaderboard, fixing bugs, maintaining the harness, converting to portable formats like Docker, and making the agentic setting easy to run. The benefit the speakers give is that the agentic baseline turned out to be interesting research in itself (SWE-agent reads as an addendum to SWE-bench) and that they did not jump ahead to climbing the benchmark. This post's own extension (not the speakers' words): a reasonable baseline tells people what the score means and where there is room to improve, while training on the benchmark too early turns it into a training target. Giving the speakers' reasons is enough; the extension is a bonus.

## From benchmark to harness: SWE-agent and the thinning shell

[Recording 37:46–44:30](https://www.youtube.com/watch?v=heiGKFgvJvk&t=2266s)

Yang ties back to agent design from the first half of the course (ReAct, memory, multi-agent): after you build a new evaluation, how does it feed back into improving the agent system, and how should the harness co-evolve with the evaluation? One guest first sums up the order: make the benchmark, then a better baseline with a more flexible harness, and only then train for the benchmark.

Jimenez says SWE-bench's first baselines were RAG-style retrieval, meant to test whether the model's raw intelligence could solve problems without adding the extra difficulty of finding files. SWE-agent that followed was a heavy harness: to make the model behave in a terminal environment they added lots of prompting and safeguards, for example injecting extra prompting when the model issued an illegal command. Someone interjects that these were chat models, so you had to talk to them a bit like chat models. Jimenez says they essentially had to coerce a model trained to chat with humans into talking to a computer through the command line. Later models were trained to do this, and the harness could get much lighter.

His advice: for new, harder problems you may still need to hold the model's hand a bit, building a harness to elicit its raw ability and see whether there is signal; once the model is smart enough to figure out the environment itself,

> minimal harness is frequently the best

He says that as models got better, they saw the harness become increasingly lightweight.

Yang adds two examples. One is a funny safeguard from early trajectories: `rm -r` prints nothing on success, so the model, seeing no success message, concluded the files had not been removed and ran `rm -r` again. The other is what persisted: they built a file editor and a file viewer; the later mini-SWE-agent, which the class is using now, goes all bash; yet coding agent harnesses like Codex and Claude Code still contain custom tools. Which parts get swallowed into the model through data and which stay, he says, has no right answer; it keeps evolving.

One guest closes with a reminder: put yourself in the model's shoes. At the start of each episode, a problem appears out of nowhere for it to solve. We bring a lot of assumed context to problems that models may not have. So look at what the model does in the evals, and check whether it keeps spending many tool calls down some rabbit hole that may be quite understandable from its point of view.

**Back to the course**: SWE-agent's interface design (ACI) is covered in full in the [Lecture 18 guide](/posts/ai/2026-09-10-stanford-cs329z-lecture-18-coding-agents-en); for what a harness is, see [Lecture 5 on frameworks](/posts/ai/2026-09-10-stanford-cs329z-lecture-05-frameworks-en). Jimenez's "hold its hand first, then let go" works as a practical order: on a new task, start with a heavier harness to confirm there is signal, then strip pieces away and watch whether the score drops.

**Check:** on a new task, a heavy harness (lots of prompting, tools, and guards) gets 30% and a bash-only minimal harness gets 5%. By Jimenez's account, what does that mean, and what do you expect to see six months later with a stronger model? **Answer criteria:** the model's raw ability exists but it cannot yet figure out this environment on its own, and the heavy harness draws the ability out; the evaluation still has signal. With a stronger model, expect the minimal harness to catch up with or overtake the heavy one, because parts of the heavy harness get absorbed by the model or may even get in the way. The answer should say that a harness elicits ability rather than being the ability.

## Research habits: do not take the eval for granted

[Recording 44:30–48:00](https://www.youtube.com/watch?v=heiGKFgvJvk&t=2670s)

Yang asks both about research habits and collaboration.

Jimenez picks up Yang's theme of hard work: a very common failure, especially among people who want to train models, is taking the data or the eval for granted. You should spend time stepping through exactly what the model sees, and then you realize, oh, it is missing a dependency, so it simply cannot solve the problem. If you have the data and the structure is reasonable, he says, machine learning very often works; you just have to fiddle with things.

Wettig echoes "Do not take the eval for granted." and then names what he finds most fun about SWE-bench: Jimenez's original notes started from long-context models, at a time when models had just gone from 1K tokens to 16K and some to 100K (a guest interjects that, as he remembers it, Claude 2 was the first 100K model). The question in those notes was what becomes feasible with super-long-context models. A lot of interesting research, he says, starts with very open-ended questions like that, which sometimes lead somewhere quite different; nobody thinks of SWE-bench as a long-context eval now.

**Check:** concretely, what does Jimenez's "step through what the model sees" mean when evaluating a coding agent? Give one problem you would only find that way. **Answer criteria:** look at the actual inputs and environment state sent to the model (prompt, file contents, tool output, error messages) and at the trajectory. Examples: a missing dependency that makes the tests fail no matter what, truncated tool output, or a task description missing a detail the tests require. "Look at the score" or "read a log summary" does not count.

## What is worth measuring next

[Recording 48:00–53:46](https://www.youtube.com/watch?v=heiGKFgvJvk&t=2880s)

Yang says SWE-bench's Verified and multilingual versions are pretty saturated, and the multimodal version is on its way. He sums up the trajectory so far: from GitHub repositories and issues to Terminal-Bench, which found that a terminal can do many kinds of tasks (manipulating AWS, biology experiments done purely in code), then [τ-bench](https://arxiv.org/abs/2406.12045) putting users in the loop. The terminal environment seems to stay; what shifts is the verification, the problem statement, and the assets given to the model. Should this paradigm continue, or is there something else?

Wettig says it is a good question and they may not have great answers. One whimsical eval he really liked was Claude playing Pokémon. It tested very different abilities, centered on exploring a brand-new environment and interacting with a digital world in a very different way than a codebase and a terminal. His other observation: models keep improving on verifiable tasks, but progress looks much more unsteady on the subtler aspects of human interaction, where nobody has built great evals; an eval there might not take the "problem, answer, verify" form.

Jimenez agrees and reframes SWE-bench as getting human signal out of unstructured data on the web: a PR is the product of people encoding their expertise into data, and you have to build the environment and run the model's diffs against that human signal, which is where the supervision for evaluation comes from. He thinks there may be other places, on the web or elsewhere, with human signal structured like this, where you have to put in the work to connect a problem to the human signal.

**Check:** using Jimenez's "human signal" framing, explain what a SWE-bench score is actually compared against. Then name another data source you think has this structure. **Answer criteria:** the score compares whether the model's change passes tests written by PR authors, that is, verification left by human experts, not a match against a reference string. The example must have both a problem and a human-left, runnable or comparable criterion, such as database migration records paired with post-migration check queries, or spreadsheet formula fixes paired with the corrected report figures; data with problems but no criterion does not count.

## Audience Q&A

[Recording 53:46–82:14](https://www.youtube.com/watch?v=heiGKFgvJvk&t=3226s)

Five questions follow. Questions from the room are mostly hard to hear on the recording, so the questions below follow Yang's restatements.

### Building evals with coding agents: where does the signal come from?

[Recording 53:46–60:13](https://www.youtube.com/watch?v=heiGKFgvJvk&t=3226s)

Question: people increasingly use coding agents and models to build environments and tasks; what does that workflow look like?

Jimenez answers in two parts. First, engineering is much cheaper: as long as a problem is well thought out, models can probably implement it end to end without much human input, and he sees that as still the most powerful use. But real high-quality expert human signal remains the gold standard; humans are, in a way, still the measure of all things. Second, synthetic data, having models generate tasks or solutions themselves, can work too, but the problems and the verification process have to be generated so that the model really has to solve problems and cannot rely on its own knowledge without external verification:

> Basically signal has to come from somewhere

Pure model-to-model setups are usually weaker, he says; getting signal out of a synthetic eval takes major computation, some human input, or additional work on top.

Yang follows up: how do they actually build evals these days? Wettig says everyone has to find their own workflow, but some things are general: what really matters is building great interfaces that let you supervise the models and see what they are doing. Where Yang once went through scikit-learn PRs one by one to find one with tests in the reference solution, now you can just ask a model whether such a thing exists and then double-check what it finds. Once you start building environments and scraping, you want good dashboards showing what is being worked on; when you send agents into many environments, have them all report back to one place so you can look at logs and spot-check, and maybe have an outer agent you can query for summaries. He also suggests thinking through scenarios that could go wrong and simply asking the model: what errors occurred, and how did the individual agents fix them? You do not want them fixing things in ways that compromise data quality.

**Back to the course**: "signal has to come from somewhere" is the same core issue as in [Lecture 15 on LLM judges](/posts/ai/2026-09-10-stanford-cs329z-lecture-15-llm-as-judge-en): when a model grades a model, the judge's credibility has to be calibrated against human labels.

### What other roles contribute, and how SWE-bench Verified was made

[Recording 60:13–66:25](https://www.youtube.com/watch?v=heiGKFgvJvk&t=3613s)

Question: beyond research scientists, what can roles like TPMs and PMs own when putting tasks together?

One guest says an important part of a traditional PM's job is studying how the product does in the wild, the user experience, which statistics to track, and user interviews. A model is a product too and draws an enormous amount of feedback; deciding which feedback is actionable and distilling the mountain down to a few most important things takes a lot of judgment and a close look at real scenarios. Better still is turning that into some repeatable, deterministic measure of progress, which is an eval; SWE-bench, he says, set a direction for model development across the industry.

Yang gives SWE-bench Verified as a concrete case: it was mostly done with OpenAI's Preparedness team. Researchers like the SWE-bench authors played a part, but something the team did very well was orchestrate the human annotation: finding labelers, annotating, and developing the rubrics. Text is cheap now and generating a rubric is easy, he says; the hard part is whether you agree with it and whether it is what you actually want to operationalize. Beyond being the 500-task split everyone reports on, he sees Verified as a kind of alignment project: do I care about this test? Is it testing what I actually care about?

### How do you know an evaluation metric is meaningful?

[Recording 66:25–72:14](https://www.youtube.com/watch?v=heiGKFgvJvk&t=3985s)

Question: LLM evaluators bring bias and non-determinism; in a big world like Pokémon, how do you verify the verifier and confirm the task is meaningful and worth caring about?

Jimenez says the answer is that it can be very hard. Ultimately you have to convince people that the metric you present is meaningful. When SWE-bench was picking up steam, people interpreted scores in somewhat arbitrary ways; 90% on SWE-bench means something rooted in SWE-bench, and to someone unfamiliar with it, the number means little. The most important thing, he says, is whether humans who look at the outputs agree the metric is valid. In practice that means looking at a lot of your data, positive outcomes and negative ones. Non-determinism can be reduced empirically, for example by constructing several alternative environments and measuring which has lower variance.

Wettig says this is also why he answered the workflow question as he did: LLMs are non-deterministic, so you have to know where the signal comes from, whether from very careful human validation at the end or from using agents only for the less critical parts. The dashboard he described is for setting up environments; whether an environment works is easy to verify, you can build good checks for it and gain confidence, while SWE-bench's true signal still comes from the human-written tests, or from Verified-style quality assurance on top. The point is knowing where the signal comes from, being aware of your sources of noise, and having a clear high-level idea in advance,

> basically not vibing it out

If you just interact with a model along the lines of "let's design an eval task," whatever you end up with was probably not very intentional. He also suggests thinking of an eval as an exam: there is no objective way to decide what a good exam question or homework exercise is, but you see it and know it, and you know what bad questions look like.

**Back to the course**: Jimenez's test, "humans who look at positive and negative outputs agree," is what Lecture 15 does when calibrating an LLM judge: sample, label by hand, compare agreement rates.

### What is the 2026 version of the long-context question?

[Recording 72:14–77:24](https://www.youtube.com/watch?v=heiGKFgvJvk&t=4334s)

A student says the line in Jimenez's 2023 planning doc, "what becomes feasible with super-long-context models," was inspiring; if they wrote notes today, what would the 2026 version be?

Yang answers first. Many people feel coding is solved and the books are closing, he says; he would argue that is more a limit of imagination and creativity. He cares about high levels of personalization and customization. A key motivation when the three chose SWE-smith was not knowing whether the future is one model to rule them all, or whether, if you maintain SymPy and only care about maintaining SymPy well, you should take a smaller model and fine-tune it heavily on SymPy. Personalization does not have to mean small custom models, he adds; that is just one flavor. He also mentions companies building personal agents that connect to your email, bank account, and other services, which he finds a bit scary, and hopes regulation co-evolves so people stay in the driver's seat; personalization goes hand in hand with loss of control and autonomy, which is why he cares about the empowerment side.

One guest says models are very capable now and it can be hard to think of things they cannot do, but there are many. His approach is to start from what models can do now and where that naturally leads; for example, models are very good at computer use now, but he has not seen really compelling evals around it (he adds that he is not keeping up with the literature closely), and there may be problems that are not just about using a computer, where the computer is instrumental to something larger. The other guest adds: if you can now build SWE-bench at reasonable quality in a day, or two or three, it is probably too easy and will be done very soon; the thing to think about is what is possible in a few weeks using models to the fullest.

### How should verification work for subjective, personalized tasks?

[Recording 77:24–82:14](https://www.youtube.com/watch?v=heiGKFgvJvk&t=4644s)

Question: as tasks become more open-ended, subjective, or tailored to particular groups or individuals, how should verification evolve compared with a deterministic paradigm?

One guest says he is not sure he has particular insight. The ideal evaluation the questioner imagines, a person interacting with a model again and again, is a much more ambitious paradigm than SWE-bench, because it is interactive and multi-step. He also mentions that open-source training approaches like SWE-smith mostly find a path to a solution and train on it, or use GRPO-style reinforcement learning.

The other guest says the question combines several things: personalization is close to continual learning in the machine learning literature, while subjectivity is its own problem, and both are open problems many people in academia are working on, with plenty of headroom for new capabilities and new evals. For a single project, focusing on one particular capability may help; at the same time, whatever well-structured data comes your way that encodes some signal is probably the most expedient thing to use.

**Check** (questions four and five): you want a benchmark for "an agent that plans trips for users." Following the guests' answers to the last two questions, how do you tell whether it is too easy? If the task is subjective and differs from person to person, how should a first project narrow its scope, and where does the signal come from? **Answer criteria:** it is too easy if current models can build and solve it within a few days; worth doing is what takes weeks even with models used to the fullest. Split personalization from subjectivity (personalization is close to continual learning; subjectivity is its own problem), focus the first project on one capability (for example only the checkable part, "is the itinerary feasible within the budget"), and look for well-structured data carrying human signal (for example itineraries users actually adopted or edited). "Get people to rate it" alone does not count.

**Check** (across the Q&A): both guests treat "where the signal comes from" as the core of judging an eval. When building an eval with coding agents, which parts can you safely hand to agents, and which parts' signal has to come from humans? **Answer criteria:** agents can take easily verified engineering, such as building environments and installing dependencies, because "does the environment run" can be checked automatically; the source of signal (in SWE-bench, tests written by PR authors), whether the verification tests what you care about (Verified's human annotation), and whether the metric is valid (do humans looking at positive and negative outputs agree) have to come from humans. The answer must give the reason, automatically checkable versus not; a bare list does not count.

## Where it sits in the course

This is a post-midterm guest session in what Yang calls the evaluation-and-data half of the course. [Lecture 13](/posts/ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks-en) writes evaluations as a 4-tuple, and SWE-bench is the textbook instance: the request is the issue, the environment is the codebase pinned at the base commit, the stopping criterion is submitting a patch, and the scorer is `FAIL_TO_PASS` plus `PASS_TO_PASS`. The [Lecture 14 fireside chat with Andrew Ng](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-andrew-ng-fireside-en) says AI advances fast on verifiable tasks; this session shows, from the task author's side, how "verifiable" gets built. [Lecture 15 on LLM judges](/posts/ai/2026-09-10-stanford-cs329z-lecture-15-llm-as-judge-en) handles the case with no tests to run, and the Q&A's "do humans who look at the outputs agree" is the same test. For SWE-smith and data at scale see [Lecture 12](/posts/ai/2026-09-10-stanford-cs329z-lecture-12-data-selection-en); for SWE-agent and coding agent interface design see [Lecture 18](/posts/ai/2026-09-10-stanford-cs329z-lecture-18-coding-agents-en). The full reading route is in the [Stanford CS329Z course overview](/posts/ai/2026-08-21-stanford-cs329z-engineering-ai-agents-en).

## Self-check (cross-section)

**Question:** you want a SWE-bench-style internal evaluation for an open-source Python library your team maintains, to compare several coding agents. Explain: (1) where tasks come from and how you filter them; (2) how a task is graded; (3) which steps go to coding agents and which need people; (4) what you do when every model scores 0% on the first run.

**Criteria:** (1) take tasks from merged PRs that link an issue and touch test files, pin the base commit, actually run them to confirm at least one test goes from failing to passing, and drop tasks that will not install. (2) after applying the patch, the task is solved only if `FAIL_TO_PASS` and `PASS_TO_PASS` all pass. (3) building environments, installing dependencies, and parsing tests can go to agents, supervised with dashboards and spot checks, because whether an environment runs can be checked automatically; confirming that the tests really correspond to the issue and that the issue description is sufficient (Verified-style screening) needs people, because that is the source of signal. (4) suspect a pipeline bug first, and use an oracle-style analysis (give the right files) to see whether the score rises, separating hard tasks from a broken evaluation.

## Course video sources

- Recording: [How SWE-bench Was Built | Stanford CS329Z Guest Lecture with Carlos Jimenez, Alex Wettig & John Yang](https://www.youtube.com/watch?v=heiGKFgvJvk) (Stanford Online channel, published 2026-11-30; the description says it was recorded on 2026-11-16; 82 minutes 20 seconds)
- Course playlist: [Stanford CS329Z Engineering AI Agents | Autumn 2026](https://www.youtube.com/playlist?list=PLPRcF5HR02_U); official schedule: [cs329z.stanford.edu](https://cs329z.stanford.edu/) (the Nov 16 row; this session has no slides, and the assigned reading is the SWE-bench paper)
- Checked: 2026-12-01.
- Content check: verified against the video transcript (2026-12-01): the video has no uploaded subtitle track, so section time links, paraphrases, and quotations were checked against YouTube's auto-generated English captions (en-orig, full range 00:05–82:14). Proper nouns were corrected from context and stutters removed from quotations; the captions carry no speaker labels, so speakers were identified from introductions and how they address each other, with "one guest" where that was not possible; most audience questions are inaudible, so the host's restatements were used; the audio was not re-listened sentence by sentence, and on-screen slides and screenshots were not checked.

## References

- Recording: [How SWE-bench Was Built | Stanford CS329Z Guest Lecture](https://www.youtube.com/watch?v=heiGKFgvJvk)
- Course: [CS329Z official schedule](https://cs329z.stanford.edu/)
- Reading: Jimenez, Yang, Wettig, Yao, Pei, Press, Narasimhan, [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770) (ICLR 2024)
- OpenAI: [Introducing SWE-bench Verified](https://openai.com/index/introducing-swe-bench-verified/) (2024-08-13)
- Related benchmarks: Chen et al., [Evaluating Large Language Models Trained on Code (HumanEval)](https://arxiv.org/abs/2107.03374); Yao et al., [τ-bench](https://arxiv.org/abs/2406.12045)
- On this site: [Lecture 5: Agent Frameworks](/posts/ai/2026-09-10-stanford-cs329z-lecture-05-frameworks-en), [Lecture 10: Terminal-Bench guest lecture](/posts/ai/2026-09-10-stanford-cs329z-lecture-10-terminal-bench-en), [Lecture 11: Data for Agentic Systems](/posts/ai/2026-09-10-stanford-cs329z-lecture-11-data-for-agents-en), [Lecture 12: Data Selection & Quality](/posts/ai/2026-09-10-stanford-cs329z-lecture-12-data-selection-en), [Lecture 13: Evaluation Fundamentals & Benchmark Design](/posts/ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks-en), [Lecture 14: Andrew Ng fireside chat](/posts/ai/2026-09-10-stanford-cs329z-lecture-14-andrew-ng-fireside-en), [Lecture 15: LLM-as-Judge](/posts/ai/2026-09-10-stanford-cs329z-lecture-15-llm-as-judge-en), [Lecture 17: Agent Safety & Guardrails](/posts/ai/2026-09-10-stanford-cs329z-lecture-17-agent-safety-en), [Lecture 18: Coding & Software Agents](/posts/ai/2026-09-10-stanford-cs329z-lecture-18-coding-agents-en), [Stanford CS329Z course overview](/posts/ai/2026-08-21-stanford-cs329z-engineering-ai-agents-en)
