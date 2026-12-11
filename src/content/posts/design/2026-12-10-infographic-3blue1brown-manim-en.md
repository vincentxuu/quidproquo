---
title: "How 3Blue1Brown Animates with Code: manim, Re-runnable Scenes, CLAUDE.md, and the Layout Problem for Agents"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, open-source, coding-agent, reading-guide]
lang: en
series:
  name: "Infographic Design"
  order: 88
tldr: "Almost every 3Blue1Brown animation comes from manim, the Python library Grant Sanderson wrote himself: each scene is a piece of code you can re-run, the code for every video is public on GitHub, and editing and narration happen separately in a video editor. When researchers let an agent write manim code and retry by reading its own error messages, the share of videos it could fully render rose from single digits to over 90%, but layout problems such as overlapping or misaligned text still lagged behind human-made videos. When you ask an agent for an explainer animation, make each segment a scene that renders on its own, export the last frame to check layout, and have a person confirm that the picture and the narration say the same thing."
description: "An organization profile of 3Blue1Brown and manim: the production workflow Grant Sanderson showed in 2024 (scene classes, interactive mode, checkpoint_paste), his animation rules for newcomers, manim's open-source history and the 2020 community fork, the CLAUDE.md in 3b1b/videos, and two studies, TheoremExplainAgent and Code2Video, that have agents write manim."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-3blue1brown-manim)

[3Blue1Brown](https://www.3blue1brown.com/about/) is Grant Sanderson's YouTube channel of math explainers, with series on linear algebra, calculus, and neural networks. The vectors, coordinate planes, and morphing equations on screen are almost all written line by line in [manim](https://github.com/3b1b/manim), a Python library he wrote himself. His about page says both the channel and manim began as side projects as he was finishing at Stanford. After graduating he made multivariable calculus videos at [Khan Academy](https://www.khanacademy.org/), and since the end of 2016 3Blue1Brown has been his main focus.

AI engineers keep asking: what changes when an agent writes code to draw a picture, instead of generating the picture directly? (Where each route goes wrong in benchmarks is covered in "[Where AI-Made Infographics Go Wrong](/posts/design/2026-12-10-infographic-ai-infographic-errors-en)".) manim is a good place to look. For about ten years 3Blue1Brown has written nearly all of its explanatory visuals as code and published all of it. In 2025 Sanderson also added a guidance file for [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) to the repo that holds his video code. Over the past two years, research teams have also had agents write manim code to produce whole explainer videos, and measured where they fail.

By the end you will know how 3Blue1Brown turns an animation into code, the rules Sanderson sets for motion, and what open-sourcing the tool cost. You will also know which checks on an agent-made explainer animation can be automated, and which one still needs a person.

## One scene is one Python class

In October 2024 Sanderson published a demo he recorded with Ben Sparks (familiar from [Numberphile](https://www.youtube.com/@numberphile)), "[How I animate 3Blue1Brown](https://www.youtube.com/watch?v=rbu7Zu5X1zI)". The two go from hello world to the Lorenz attractor from chaos theory. He opens by saying the question he gets most is what he animates with, and the answer is a custom Python library: "all programmatic and it's also very bespoke."

The workflow:

- **One segment is one class.** Every scene that ends up in a video is a Python class, and what appears on screen is written in its `construct` method: add a circle and a square, call `self.play()` to animate them. Motion eases in and out by default, so you do not tune it every time.
- **Long scenes stay in one place.** He used to break code into small subroutines, but found it easier to keep a whole scene together with shared local variables, so a video's code is often "a big, big, big pile of Python."
- **Change a line, see that line.** Early on, every change meant re-rendering the whole scene to an MP4 from the command line. When he moved rendering to OpenGL, he also added an interactive mode. `manimgl file scene -se line_number` drops you into the scene at that line, like a debugger, with a terminal to manipulate it. Highlight a block of code in the editor (he uses Sublime Text) and press a shortcut, and the block is sent to the interactive session in the terminal: `checkpoint_paste()` first reverts the scene to the state saved at the start of that block, then runs it. He calls it "a fundamental change to the workflow."
- **manim only makes clips.** Rendered clips go into [Final Cut Pro](https://www.apple.com/final-cut-pro/); narration and music are handled in the editor. His [FAQ](https://www.3blue1brown.com/about/) says he worries when people ask how to sync narration inside manim, because "This is just a tool for making individual clips to be edited together later."

The details are in the README of [3b1b/videos](https://github.com/3b1b/videos), including his [Sublime Text](https://www.sublimetext.com/) key bindings. Any editor can reproduce it. Only two things matter: stopping at a given line in interactive mode, and re-running a small block from a saved checkpoint.

## The rules for motion: every movement needs a purpose

Sanderson launched the [Summer of Math Exposition](https://some.3b1b.co/) (SoME) in 2021 to encourage people to make math explainers, and his FAQ collects the advice he gave newcomers then. Three points concern visuals:

- **Concrete before abstract.** Examples first, general frameworks later. "Never start with definitions": a definition is where you end, not where you begin.
- **Ask whether there is a picture, every time.** It need not be fancy, and some topics do not lend themselves to visuals, but it is always worth asking.
- **Avoid pointless animations.** He has seen many people overuse animation software, with equations or text moving around for no reason. His standard: "Every movement on the screen should be deliberate, with an identifiable purpose." Each visual and each movement should also make the same point as the narration, so they reinforce each other instead of competing for attention.

The demo adds one more: about ninety-nine scenes out of a hundred are 2D, because pedagogically the screen should feel like a blackboard. "Only go up to 3D if you really need to."

He also says when manim is the wrong tool. For anyone curious about making visualizations with manim, the test is whether writing code to make visuals feels inhibiting or liberating. Enjoying Python, and visuals that benefit from precision, loops, and abstraction, are good signs. If you want a GUI or a quicker start, check whether [Desmos](https://www.desmos.com/) or [GeoGebra](https://www.geogebra.org/) already does the job. If much of the animation is not mathematical, [Blender](https://www.blender.org/) and [After Effects](https://www.adobe.com/products/aftereffects.html) can be scripted too.

## The cost of open source: two versions, old code that won't run

manim has been on GitHub since 2015 under the MIT license. The scene code for each video lives separately in 3b1b/videos, in folders from `_2015` to `_2026`. The two have different licenses: the library can be used commercially, while the video code is under [CC BY-NC-SA 4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/), which forbids commercial use.

Once it was public, nobody was tending it. In the demo Sanderson says, "I don't, as a personality type, really have the constitution to manage an open source project." While making videos he also had no capacity to keep up with issues and pull requests. In 2020 a group of developers forked the repo into the [Manim Community Edition](https://github.com/ManimCommunity/manim), aiming for something more stable, better tested, and friendlier to contributors. The two now coexist:

| | 3b1b/manim (ManimGL) | Manim Community Edition |
|---|---|---|
| Maintained by | Sanderson himself | The community |
| Package name | `manimgl` | `manim` |
| Role | His testing ground while making videos | For general use, with fuller docs and tests |
| Usual math object | `Tex()` | `MathTex()` |

In the FAQ Sanderson recommends newcomers start with the community edition, and calls his own version "a testing ground" for quickly trying new things while developing videos. The cost is spelled out in both READMEs: the installation instructions for one version break the other, and code for older videos depends on older manim and may not run as is. Public code guarantees you can see how something was written back then. It does not guarantee you can reproduce it with one click today.

The channel is no longer a one-person studio either. The about page now lists seven team members, five of them in animation or illustration, plus operations and music. It does not say which tools each of them uses.

## From no Copilot to a CLAUDE.md

Late in the demo, Ben Sparks asks whether he uses [GitHub Copilot](https://github.com/features/copilot) to fill in code. Sanderson says he does not like it with manim: "I know what I want to do and it doesn't quite know what I want to do." He adds that what he wants is often something he already thinks of in code, not in English.

About eight months later he added a [CLAUDE.md](https://github.com/3b1b/videos/blob/master/CLAUDE.md) to 3b1b/videos, with the commit message "Add CLAUDE.md file for claude code usage," and has revised it twice since. It reads much like a note for a new collaborator:

- Commands: how to render a scene, how to enter interactive mode with `-se`, the options for `checkpoint_paste`.
- Version: this repo uses the 3b1b version, so use `Tex()`, not the community edition's `MathTex()`.
- Layout: use built-in methods such as `.arrange()`, `.next_to()`, and `.move_to()` instead of computing coordinates; "A small amount of redundant movement is preferable to bespoke positioning arithmetic."
- Testing: "No formal testing framework - scenes are tested through visual preview and rendering." There are no automated tests; you render and look.

The file shows he set the repo up for Claude Code to work in. It does not show how much he uses it or which scenes an agent wrote. What is certain is that he wrote the layout rule he cares about as one sentence an agent can follow. And the line about having no tests and relying on a human look is exactly where agents drawing animations are weakest.

## Agents writing manim: once it runs, layout is the problem

manim is open source and has plenty of explainer videos to compare against, so researchers naturally use it to test agents. The two studies below point the same way.

[TheoremExplainAgent](https://arxiv.org/abs/2502.19400) (arXiv:2502.19400, University of Waterloo and others, 2025) has one agent write the storyboard and narration and another turn each storyboard section into Manim Community code. When the code fails, the error message goes back to the agent for a fix, up to five times. The test set is 240 theorems in math, physics, computer science, and chemistry:

- **Retries matter a lot.** For o3-mini, with no retries, the share of theorems where every scene rendered was in single digits. With up to five retries it rose above 90% at all three difficulty levels.
- **The most common failure is invented API.** Most failed runs came from manim code hallucinations: functions that do not exist, wrong arguments. LaTeX mistakes came second.
- **Layout is the weakest dimension.** Of the five scoring dimensions, every model scored lowest on element layout (overlap, alignment, consistent sizing). The researchers also scored 10 human-made manim explainer videos with the same scoring model for comparison. Those had the best layout, but lower logical flow than the agents. The model's logical-flow scores correlate only weakly with human ratings (see below), so "human videos have worse logical flow" should not be taken at face value.

[Code2Video](https://arxiv.org/abs/2510.01174) (arXiv:2510.01174, Show Lab at the National University of Singapore, 2025) uses 3Blue1Brown directly as the yardstick: it takes 117 long-form teaching videos from the channel and uses the author's timestamps to cut 339 segments, 456 units in all. A language model extracts a short topic for each unit (about six words on average), which becomes the prompt for the agent, and the original 3Blue1Brown video serves as the human-made upper bound that the agent's output is compared against. Its agent has three roles, planner, coder, and critic, and handles layout in two ways:

- **A 6×6 grid over the frame.** The agent does not compute coordinates. It says which cell a label goes in or which cells an image spans, and that is converted into manim coordinates.
- **An occupancy table.** Every object's cells and the lines of code that created it are recorded. When the critic sees an overlap in the rendered frame, it can go straight to those lines and move the object to a free cell.

Removing the grid clearly lowered the visual scores. The human evaluation also caught something automated scoring missed: participants were very sensitive to brief occlusions, which the vision-language model doing the scoring often overlooked. The paper's main text concludes that professional videos still lead in storytelling, sequencing, and depth of explanation.

One caveat applies to both: most scores come from another model. The TheoremExplainAgent authors checked this themselves. Layout scores agreed with human ratings only moderately, and scores for explanation content and logical flow correlated only weakly with human ratings. So "layout is weakest" is the more trustworthy finding, and there is still no reliable automatic measure of whether an explanation is good.

## What this means for agents making visuals: three checks

Put 3Blue1Brown's practice next to these two studies and both the advantage and the gap of having an agent write drawing code become clear.

The advantage is that code is the storyboard. Each segment is a program that can be re-run on its own. When it breaks there is an error message to read, when it changes there is a diff to compare, and changing one parameter means re-rendering. Generating an image directly offers none of this: when TheoremExplainAgent compared text-to-video models on the same theorems, their output was mostly noise or images unrelated to the content.

The gap is that "it runs" is only the first check. I split the checks into three, each harder to hand to a machine than the last:

1. **It runs.** Let the agent read error messages and fix its own code, with a cap on retries. This is the easiest to automate.
2. **It fits.** No overlapping text, nothing off the frame, consistent sizes. Render the last frame or every frame and look. Write the rule as Sanderson does ("use layout methods, don't compute coordinates") or as Code2Video's grid. This can be partly automated, but brief occlusions still need human eyes.
3. **It says the right thing.** Each movement makes the same point as the narration and is not motion for its own sake. For now only a person can check this, and it is the heart of Sanderson's rules.

My read is that Sanderson's "don't compute coordinates" and Code2Video's grid point the same way. Both replace layout as continuous numbers with a small set of named positional relationships, which is harder for people and agents alike to get wrong. That is my inference from reading them side by side; neither source says so. For where text and labels should go, see "[Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate](/posts/design/2026-12-10-infographic-annotation-legends-en)" in this series.

3Blue1Brown also models one boundary: manim only makes clips. Leave narration sync, cutting, and music to the video editor, and do not ask an agent to produce a whole video inside one program. Whether the content is correct is a separate process; [How Kurzgesagt Fact-Checks a Science Animation](/posts/design/2026-12-10-infographic-kurzgesagt-en) in this series covers how they check and correct their videos.

## Something to try tonight

Pick a concept you were planning to animate (say, "matrix multiplication is applying one transformation, then another") and go through this once:

1. Install the community edition with uv, following the [installation guide](https://docs.manim.community/en/stable/installation/uv.html): `uv init` a project, then `uv add manim`. On macOS and Linux, install system packages such as cairo first; add LaTeX if you want equations.
2. Write each segment as one `Scene` class, with one class per idea. A minimal example, saved as `hello.py`:

   ```python
   from manim import *

   class Hello(Scene):
       def construct(self):
           circle = Circle()
           label = Text("A").next_to(circle, DOWN)
           self.play(Create(circle))
           self.play(Write(label))
   ```

3. Run `uv run manim -s file.py SceneName` to export only the last frame as a PNG and check for overlap and anything off the frame. To see the whole sequence, add `--format png-sequence` to export every frame.
4. In the repo root, write a five-line rules file for the agent:
   - which manim version to use
   - lay out with `.arrange()` and `.next_to()`, no hand-computed coordinates
   - every movement matches a line of narration
   - every scene renders on its own
   - attach the last frame when handing in work
5. Finally, read the narration aloud while watching, and cut any movement that does not match a sentence.

## References

- Grant Sanderson, "[How I animate 3Blue1Brown | A Manim demo with Ben Sparks](https://www.youtube.com/watch?v=rbu7Zu5X1zI)," YouTube, 2024-10-12; [Substack post](https://3blue1brown.substack.com/p/how-i-animate-3blue1brown)
- 3Blue1Brown, [About and FAQ](https://www.3blue1brown.com/about/) (tools, SoME advice, team)
- [3b1b/manim](https://github.com/3b1b/manim) README (versions, CLI flags, MIT license)
- [3b1b/videos](https://github.com/3b1b/videos) README (workflow, CC BY-NC-SA 4.0) and [CLAUDE.md](https://github.com/3b1b/videos/blob/master/CLAUDE.md) (added 2025-06-30, last updated 2026-04-28)
- [Manim Community Edition](https://github.com/ManimCommunity/manim) and its [configuration docs](https://docs.manim.community/en/stable/guides/configuration.html) (`-s`, `--format png-sequence`)
- Ku, M., Chong, T., Leung, J., Shah, K., Yu, A., & Chen, W. (2025). [TheoremExplainAgent: Towards Video-based Multimodal Explanations for LLM Theorem Understanding](https://arxiv.org/abs/2502.19400). arXiv:2502.19400.
- Chen, Y., Lin, K. Q., & Shou, M. Z. (2025). [Code2Video: A Code-centric Paradigm for Educational Video Generation](https://arxiv.org/abs/2510.01174). arXiv:2510.01174.
- In this series: "[Infographic Design: Series Overview](/posts/design/2026-12-10-infographic-design-series-intro-en)"
- On this site: "[Pairing a Teaching Article with Video: Placement, Timestamp Links, Length, and Self-Checks](/posts/learning/2026-10-13-instructional-video-in-articles-en)"
