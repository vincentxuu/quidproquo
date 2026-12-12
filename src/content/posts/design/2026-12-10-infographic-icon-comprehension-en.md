---
title: "Will Readers Understand Your Icons? Recognition, Text Labels, and Comprehension Testing"
date: 2026-12-10
category: design
type: guide
tags: [infographic, icons, ux, user-research, visualization]
lang: en
series:
  name: "Infographic Design"
  order: 62
tldr: "An icon is understood on first sight when the picture sits close to its meaning, not when it looks realistic; once readers are used to it, familiarity takes over. So label every icon the first time it appears. To test the icon itself, follow ISO 9186-1: give context, ask an open question, have two people sort the answers and log opposite readings separately. A general icon passes at about two-thirds correct; safety symbols need 85%."
description: "For anyone using icons in explainers, slides, or articles: how semantic distance and familiarity drive icon recognition, why icons need a text label the first time they appear, how the ISO 9186-1 comprehension test works (open answers, five scoring categories), the 66–67% and 85% thresholds, and a simplified 10-to-20-person version of the test. Examples include redesigned medicine pictograms, hospital symbols in Guangzhou, and IKEA manuals."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-icon-comprehension)

A team of pharmacy researchers in South Africa drew a set of pictograms for medicine labels showing what each drug treats. When the 2012 version of the "fever" pictogram was shown to local patients with limited schooling, [only 17.5% could say it meant fever](https://pmc.ncbi.nlm.nih.gov/articles/PMC10623492/). The team redrew it and retested with 90 patients in 2019; 85.6% got it right. Even after the redesign some people misread it, with answers such as "a doctor holding the man's hot head" and "being prayed for because of a headache".

The people who drew it knew it meant fever. That is the problem: whoever draws an icon always understands it, so looking at it yourself is not a test. Three questions follow. What makes an icon easy to understand? Should it carry a text label? How do you test it in an afternoon?

"Icon" here means a small picture used as a label, button, or concept marker: the little picture at the top of each section of an explainer, the symbol on a slide standing for "cost" or "risk", the feature icons in product documentation. Icons used as units of data are a different question; see "[Decoration Is Not the Sin](/posts/design/2026-12-10-infographic-icons-pictographs-en)", and for icon arrays that show probability, "[Drawing Probability as Something You Can Count: Icon Arrays, Quantile Dotplots, HOPs, and the Chance of Rain](/posts/design/2026-12-10-infographic-countable-probability-en)".

## Distance between picture and meaning

The usual intuition is that the more realistic the drawing, the easier it is to understand. The research says something different.

The British psychologists Siné McDougall and Sarah Isherwood ran a series of experiments in which participants identified the same set of computer icons over many rounds, to see which icon properties predicted performance. Their [2009 paper](https://link.springer.com/article/10.3758/BRM.41.2.325) found that early on, the best predictor was **semantic distance**: how close the relationship is between the picture and the function it stands for. The task was to read a function name and pick the right icon from a set; participants did better or worse, and up to 55% of those differences could be predicted from semantic distance, a little over half. After many rounds of practice, familiarity with the function itself mattered more. Their [2007 paper](https://pubmed.ncbi.nlm.nih.gov/17552310/) put it more bluntly: concreteness "may not be of primary importance".

Semantic distance is not the same as realism. A [2025 study of hospital symbols in Guangzhou](https://www.nature.com/articles/s41598-025-20128-0) asked 100 people to interpret 42 symbols. Internal medicine was shown with a stethoscope, surgery with scissors. Participants recognized the stethoscope and the scissors but did not connect them to the departments. The pictures were concrete and still far from their meaning. The authors concluded that familiarity and "accuracy of semantic depiction" were most closely tied to correct answers, with concreteness behind them. A Taiwanese study points the same way: [Liu and Ho tested 39 wayfinding symbols in major rail hubs in Taiwan in 2012](https://doi.org/10.1016/j.apergo.2012.02.004) and found familiarity was the feature most closely tied to comprehension.

So when designing, ask "how many steps separate this picture from this meaning", not "does this look realistic":

- **One step**: a magnifying glass for search, a trash can for delete. Seeing the object brings the action to mind.
- **Two or more steps**: a stethoscope for "internal medicine" means thinking first of a doctor, then of "the department that doesn't operate". Scissors for "surgery" is the same.
- **No path**: abstract words such as "cost optimization", "governance", or "resilience". Whatever you draw, readers will be guessing.

### Familiarity takes over later

Semantic distance governs the first encounter. Once readers are used to an icon they recognize it on sight, and how close the picture sits to the meaning matters less. That is why a floppy disk can still mean "save": many people have never used a floppy disk, but they have used the button.

Whether your readers are familiar with an icon depends on what they have seen elsewhere. [Aurora Harley of the Nielsen Norman Group (NN/g)](https://www.nngroup.com/articles/icon-usability/) lists only a few icons nearly everyone recognizes: home, print, and the magnifying glass for search. The three-line "hamburger" means the main menu in some interfaces and a list in others. Readers recognize an icon because they have seen it somewhere else; make sure the meaning they learned there is the one you intend.

## Label it the first time

If most icons leave readers guessing, the cheapest fix is to write the word next to them.

[Wiedenbeck's 1999 experiment](https://doi.org/10.1080/014492999119129) compared three versions of the same program's buttons: text only, icon only, and icon plus text. In the first session, the text-only and icon-plus-text groups did best. The icon-only group was much worse on time and on how often they opened help, and only approached the other two in the second session. Ease-of-use ratings were consistently highest for icon plus text.

The standards body says the same. The abstract of [ISO 9186-1](https://www.iso.org/standard/59226.html) states the aim as symbols that are correctly understood "when no supplementary (i.e. explanatory) text is presented"; when that cannot be achieved, the symbol may need to be shown with explanatory text in the reader's language. NN/g is more specific: labels should be visible at all times, not revealed on hover, which also fails on touch screens.

What to do:

- **Put a word next to every icon the first time it appears.** If page one of an explainer uses a money bag for cost, write "Cost" under the money bag. Later repeats in the same piece can drop the label, but if a page is likely to be screenshotted and shared on its own, label the icons on that page too.
- **Label the meaning, not the picture.** Write "Search", not "Magnifying glass".
- **If you can't think of an icon within 5 seconds, use the word.** This is NN/g's rule of thumb: if the designer struggles, readers will struggle more.

### IKEA uses few words for translation and cost reasons

IKEA's assembly manuals are often cited as proof that good pictures don't need words. In a [written reply to Asahi Shimbun GLOBE+ in 2022](https://globe.asahi.com/article/14783925) (in Japanese), IKEA said the manuals keep text to a minimum and rely on universal symbols and gestures. The reason given: it produces about 1,000 manuals a year that must be translated into many languages, and minimizing text helps "keep prices low". The reply mentions no comprehension testing.

A manual is also different from a single icon. It is a sequence of steps, each panel showing what the board in your hands does next, so readers can check their understanding against the real object. A small icon in an explainer offers no such feedback; readers who guess wrong never find out. Using IKEA to argue that icons don't need labels borrows the wrong example.

## How ISO 9186-1 tests icons

To find out whether an icon works on its own, the standard method is the comprehension test in [ISO 9186-1:2014](https://www.iso.org/standard/59226.html). The standard is mainly used for [public information](/posts/design/2026-12-10-infographic-public-symbols-en) and safety signs (airports, stations, worksites), and its procedure can be borrowed to test icons in explainers. ISO lists the 2014 edition as "to be revised", and a new draft, ISO/DIS 9186-1, is under review; what follows is the 2014 procedure.

1. **Each person sees one variant.** If you have three drawings for the same meaning, split people into three groups, one drawing each, so nobody sees version A and then already knows the answer for version B.
2. **Give context, not the answer.** Tell people where the symbol would appear, such as "at an airport" or "on the wall of a public building". The standard prefers a photo of the setting, provided the photo does not give away the meaning.
3. **Open answers.** Ask "What do you think this symbol means?" and, where relevant, "What action should you take in response to this symbol?" No multiple choice.
4. **At least two people sort the answers independently,** comparing each with the intended meaning, into five categories (table below).
5. **Compute the percentage correct and compare it with a threshold.** Each variant needs at least 50 respondents, and the order of symbols is randomized.

| Category | Meaning |
|---|---|
| 1 | Correct |
| 2a | Wrong |
| 2b | Wrong, and the answer is the opposite of the intended meaning |
| 3 | "Don't know" |
| 4 | No answer |

Of the five categories, 2b is the one to copy. The standard asks for opposite readings to be listed separately, because a safety sign read backwards is worse than one not understood: a reader who takes "prohibited" as "allowed" acts on the wrong meaning. Explainers are no different. "Recommended" read as "prohibited", or "rising" read as "falling", is worse than a reader saying "I don't know".

### Two thresholds

[A methods summary by Xie and Galea at the University of Greenwich](https://gala.gre.ac.uk/id/eprint/34049/1/34049%20GALEA_Signage_Comprehension_Survey_%28Sup-Info%29_2021.pdf) puts the two common thresholds side by side:

- **General symbols without supplementary text: about two-thirds correct.** Papers write it as 66%, 66.7%, or 67%; it is the same line.
- **Safety symbols (US standard ANSI Z535.3): at least 85% correct, and no more than 5% opposite readings.**

These thresholds are hard to meet in practice. Of the 42 hospital symbols in the Guangzhou study, 32 passed two-thirds in the younger group, but only 17 did among participants aged 65 and over. The same symbols, seen by a different group, gave very different results.

Redesigning and retesting can push icons over the line, but not every icon. Here are the results from the South African study at the top:

```diagram
title: Medicine pictograms before and after redesign
desc: Fever rose from 18% to 86% and constipation from 25% to 80%, both clearing the 67% line; dizziness rose from 20% to 54% and general body pain fell from 53% to 51%, still below the line after redesign.
caption: Data from Table 2 of Dowse et al. (2023). Hollow dots are the 2012 versions (inclusion criteria differed slightly, and the authors note no statistical comparison is possible); filled dots are the 2019 test of the redesigned versions with 90 people. Sorted by post-redesign score.
---
<svg viewBox="0 0 440 352">
  <text class="dg-sub" x="292" y="28" text-anchor="end" dominant-baseline="central">ISO 67%</text>
  <text class="dg-sub" x="350" y="28" dominant-baseline="central">ANSI 85%</text>
  <text class="dg-sub" x="241" y="56" text-anchor="middle" dominant-baseline="central">Old version</text>
  <text class="dg-sub dg-text--accent" x="363" y="56" text-anchor="middle" dominant-baseline="central">Redesign</text>
  <path class="dg-grid" d="M296 68V248M296 272V320"/>
  <path class="dg-grid" d="M346 68V160M346 184V320"/>
  <line class="dg-axis" x1="108" y1="320" x2="388" y2="320"/>
  <text class="dg-sub" x="108" y="336" text-anchor="middle" dominant-baseline="central">0%</text>
  <text class="dg-sub" x="248" y="336" text-anchor="middle" dominant-baseline="central">50%</text>
  <text class="dg-sub" x="388" y="336" text-anchor="middle" dominant-baseline="central">100%</text>

  <line class="dg-axis" x1="241" y1="84" x2="363" y2="84"/>
  <line class="dg-axis" x1="157" y1="128" x2="348" y2="128"/>
  <line class="dg-axis" x1="178" y1="172" x2="332" y2="172"/>
  <line class="dg-axis" x1="234" y1="216" x2="307" y2="216"/>
  <line class="dg-axis" x1="164" y1="260" x2="260" y2="260"/>
  <line class="dg-axis" x1="251" y1="304" x2="255" y2="304"/>

  <circle class="dg-point dg-point--hollow dg-c-muted" cx="241" cy="84" r="5"/>
  <circle class="dg-point dg-c-accent" cx="363" cy="84" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="157" cy="128" r="5"/>
  <circle class="dg-point dg-c-accent" cx="348" cy="128" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="178" cy="172" r="5"/>
  <circle class="dg-point dg-c-accent" cx="332" cy="172" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="234" cy="216" r="5"/>
  <circle class="dg-point dg-c-accent" cx="307" cy="216" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="164" cy="260" r="5"/>
  <circle class="dg-point dg-c-accent" cx="260" cy="260" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="255" cy="304" r="5"/>
  <circle class="dg-point dg-c-accent" cx="251" cy="304" r="5"/>

  <text class="dg-sub" x="96" y="84" text-anchor="end" dominant-baseline="central">Cough</text>
  <text class="dg-sub" x="96" y="128" text-anchor="end" dominant-baseline="central">Fever</text>
  <text class="dg-sub" x="96" y="172" text-anchor="end" dominant-baseline="central">Constipation</text>
  <text class="dg-sub" x="96" y="216" text-anchor="end" dominant-baseline="central">Heartburn</text>
  <text class="dg-sub" x="96" y="260" text-anchor="end" dominant-baseline="central">Dizziness</text>
  <text class="dg-sub" x="96" y="304" text-anchor="end" dominant-baseline="central">Body pain</text>

  <text class="dg-sub" x="229" y="84" text-anchor="end" dominant-baseline="central">48%</text>
  <text class="dg-sub dg-text--accent" x="375" y="84" dominant-baseline="central">91%</text>
  <text class="dg-sub" x="145" y="128" text-anchor="end" dominant-baseline="central">18%</text>
  <text class="dg-sub dg-text--accent" x="360" y="128" dominant-baseline="central">86%</text>
  <text class="dg-sub" x="166" y="172" text-anchor="end" dominant-baseline="central">25%</text>
  <text class="dg-sub dg-text--accent" x="344" y="172" dominant-baseline="central">80%</text>
  <text class="dg-sub" x="222" y="216" text-anchor="end" dominant-baseline="central">45%</text>
  <text class="dg-sub dg-text--accent" x="319" y="216" dominant-baseline="central">71%</text>
  <text class="dg-sub" x="152" y="260" text-anchor="end" dominant-baseline="central">20%</text>
  <text class="dg-sub dg-text--accent" x="272" y="260" dominant-baseline="central">54%</text>
  <text class="dg-sub dg-text--accent" x="239" y="304" text-anchor="end" dominant-baseline="central">51%</text>
  <text class="dg-sub" x="267" y="304" dominant-baseline="central">53%</text>
</svg>
```

Neither of the two failures is a line-quality problem. The dizziness pictogram puts a ring of stars above the head, a comics convention that has to be learned; people answered earache, itchy head, stress. General body pain is hard to show with one person's posture: wherever you draw the pain, readers read it as pain in that spot, and the authors recommend rethinking it from scratch. The fever pictogram carries a different lesson. The redesign includes the English words "hot" and "fever", but most participants had limited English, and the authors suspect they had to guess from posture alone. Words your readers can't read are no label at all.

## Same icons, different readers

Medicine pictograms have been studied a lot because the cost of misreading is concrete: taking a drug wrongly.

The US Pharmacopeia (USP) published a set of medication pictograms. [Dowse and Ehlers took some of them to South Africa in 2001](https://doi.org/10.1016/s0738-3991(00)00197-x) and compared them with locally redrawn versions of the same messages. At the end of the first interview participants were told the correct meanings; three weeks later they were tested again. Of 23 messages, 20 local pictograms passed 85%, against 11 of the USP ones. Even after being taught once, the gap remained. The same meaning, drawn for people from another culture, is a different icon.

Within one group there are differences too. The 2023 study from the opening found more wrong answers among people with lower health literacy, older people, those with less schooling, and those with no English. In the Guangzhou study, older participants leaned more on familiarity for difficult symbols. "Everyone in our office understands it" does not mean your readers will.

Medicine pictograms also make another point: icons support text, they don't replace it. [A 2024 systematic review](https://doi.org/10.1016/j.sapharm.2023.11.007) found only 8 randomized controlled trials. Most showed pictograms made instructions easier to understand, but the study designs differed too much for the authors to draw a firm conclusion. The literature review in Dowse's 2023 paper likewise notes that pictograms are most open to misinterpretation when used alone, without written or spoken explanation.

## A simplified test you can run in an afternoon

ISO asks for 50 people per variant, which explainers and slide decks rarely have. Here is a version scaled down to 10 to 20 people. It is a screen, not a sign-off: it catches icons that are clearly not understood or that get read backwards.

**Prepare (30 minutes)**

1. Cut out each icon on its own and **remove the text next to it**. You are testing the icon; with the word present you can't.
2. Give each icon one line of context, such as "This is a small picture in an explainer about workers' insurance". Say where it appears, not what it means.
3. If you have two drawings for one meaning, make two questionnaires and give each person only one; the head counts below apply to each questionnaire.
4. Use Google Forms or similar: one icon per question, one open text box, randomized question order.

**Recruit (within a day)**

5. Find 10 to 20 people **who resemble your readers**. If the piece is for older people, ask older people, not just colleagues. NN/g says the same: participants should come from the target audience and know the domain.
6. Ask one question only: "What do you think this icon means?" Don't ask "Does this icon mean X?", which hands over the answer. And don't reverse it by showing the word and asking people to pick an icon from several; [NN/g advises against that method](https://www.nngroup.com/articles/icon-testing/), because real readers see the icon first, not the word.

**Sort (1 hour)**

7. You and one other person each sort every answer into categories 1, 2a, 2b, 3, and 4, then compare and discuss any disagreements until you agree.
8. Keep a separate list of opposite readings (2b), with the participants' own words.

**Decide**

9. Two-thirds correct or more (exactly two-thirds counts) and nobody read it backwards: keep the icon, and still label it the first time it appears.
10. Less than two-thirds correct: look at where the wrong answers cluster. If many people gave the same other meaning, the icon points the wrong way; redraw it. If the answers are scattered, there is no good picture for this meaning; use the word.
11. If anyone read it backwards, redraw or label it, whatever the percentage correct.

The cost of a small sample is imprecision. Ten out of 15 correct is exactly two-thirds, which passes under step 9, but the 95% confidence interval runs from about 42% to 85%. In plain terms: if you tested a very large number of people like your readers, the true rate could be as low as 40% or as high as 85%, and 15 people can't tell you which; the 95% means this method misses the true rate only about one time in twenty. So use a small test only to sort icons into "clearly passes", "clearly fails", and "can't tell". For the "can't tell" pile, just add the label; it isn't worth recruiting more people.

## Limits of this research

- **Mostly lab studies.** Participants sat at a screen and looked at one icon with full attention. Real readers scroll past on a phone, under worse conditions than the lab.
- **ISO is mainly for public signs.** Airport signs and the small icons in an explainer differ in context, size, and reader attention. Applying the procedure and thresholds to infographics borrows a method; the standard itself does not cover that use.
- **Five studies are cited from their abstracts only.** Isherwood 2007, Liu and Ho 2012, Wiedenbeck 1999, Dowse and Ehlers 2001, and the 2024 review of medicine pictograms are paywalled; only the conclusions stated in their abstracts are used here. Before basing an important decision on them, read the original sample and conditions.
- **Icon style is unsettled.** Whether outline or filled, flat or skeuomorphic icons are easier to recognize: most of the studies available are readable only as abstracts, and their conclusions disagree. No direct experiment was found on whether an icon set should keep stroke width and viewpoint consistent.

## Self-check

An explainer about national health insurance uses the four icons below, all without labels. You have one afternoon. Which would you test first? Which would you label without testing?

1. A magnifying glass, meaning "look up your own medical records"
2. A shield, meaning "what the insurance covers"
3. A person with a ring of stars above their head, meaning "side effects"
4. A downward arrow, meaning "co-payment reduced"

<details>
<summary>Suggested answer</summary>

- **Test 4 first.** A downward arrow risks being read backwards: readers might take it as "less coverage" or "lower benefits". This is exactly the case for logging 2b separately.
- **Label 2 and 3 without testing.** A shield for "coverage" is several steps away (shield → protection → insurance → what's covered). A ring of stars above the head is a comics convention; in the South African study people read it as earache or stress. Both would likely fail a test, so save the time and add words, or replace them with words.
- **1 can skip testing but still needs a label.** The magnifying glass for search is one of the few icons almost everyone knows, but "look up medical records" is narrower than "search", so write "Medical records" the first time it appears.

</details>

Then take a recent explainer or slide deck of your own:

1. List every icon, write down the meaning it stands for, and mark it "one step", "two or more steps", or "no path".
2. Replace the "no path" ones with words, and label the rest the first time they appear.
3. Pick the most important icon that is most likely to be read backwards, find 10 people who resemble your readers, and run the test above once.

## References

- Dowse, R., Okeyo, S., Sikhondze, S., & Khumalo, N. (2023). [Pharmaceutical indication pictograms for low literacy viewers: Health literacy and comprehension](https://pmc.ncbi.nlm.nih.gov/articles/PMC10623492/). *Health SA Gesondheid*, 28.
- Dowse, R., & Ehlers, M. S. (2001). [The evaluation of pharmaceutical pictograms in a low-literate South African population](https://doi.org/10.1016/s0738-3991(00)00197-x). *Patient Education and Counseling*, 45(2). (abstract)
- Ferreira-Alfaya, F. J., Zarzuelo-Romero, M. J., & Cura, Y. (2024). [Pharmaceutical pictograms to improve textual comprehension: A systematic review](https://doi.org/10.1016/j.sapharm.2023.11.007). *Research in Social and Administrative Pharmacy*, 20(2). (abstract)
- McDougall, S., & Isherwood, S. (2009). [What's in a name? The role of graphics, functions, and their interrelationships in icon identification](https://link.springer.com/article/10.3758/BRM.41.2.325). *Behavior Research Methods*, 41(2).
- Isherwood, S. J., McDougall, S. J. P., & Curry, M. B. (2007). [Icon identification in context: The changing role of icon characteristics with user experience](https://pubmed.ncbi.nlm.nih.gov/17552310/). *Human Factors*, 49(3). (abstract)
- Deng, L., Wang, W., & Li, P. (2025). [Effects of age and cognitive features on comprehension of healthcare symbols in hospitals in Guangzhou](https://www.nature.com/articles/s41598-025-20128-0). *Scientific Reports*, 15.
- Liu, Y.-C., & Ho, C.-H. (2012). [The effects of age on symbol comprehension in central rail hubs in Taiwan](https://doi.org/10.1016/j.apergo.2012.02.004). *Applied Ergonomics*, 43(6). (abstract)
- Wiedenbeck, S. (1999). [The use of icons and labels in an end user application program: An empirical study of learning and retention](https://doi.org/10.1080/014492999119129). *Behaviour & Information Technology*, 18(2). (abstract)
- Harley, A. (2014). [Icon Usability](https://www.nngroup.com/articles/icon-usability/). Nielsen Norman Group.
- Harley, A. (2016). [Usability Testing of Icons](https://www.nngroup.com/articles/icon-testing/). Nielsen Norman Group.
- ISO. [ISO 9186-1:2014 Graphical symbols — Test methods — Part 1: Method for testing comprehensibility](https://www.iso.org/standard/59226.html); [preview (first 11 pages)](https://cdn.standards.iteh.ai/samples/59226/10ccdf51569a4aeb87e0b42671a6c0e9/ISO-9186-1-2014.pdf)
- Xie, H., & Galea, E. R. (2021). [A survey based study concerning public comprehension of two component EXIT/NO-EXIT signage concepts: Supporting Information (includes a summary of the ISO and ANSI comprehension test methods)](https://gala.gre.ac.uk/id/eprint/34049/1/34049%20GALEA_Signage_Comprehension_Survey_%28Sup-Info%29_2021.pdf). University of Greenwich.
- Meguro, T. (2022). [IKEAの組み立て説明書なぜわかりやすい？ イラスト多用、文字少なめ…狙い聞いた](https://globe.asahi.com/article/14783925). Asahi Shimbun GLOBE+. (in Japanese)
