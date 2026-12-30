---
title: "AI Daily — 2026-12-28"
date: 2026-12-28
category: daily
tags: [ai-agent, daily]
lang: en
description: "AI-assisted attacks are now showing up as real outages at a hospital group and payment firms, while vendor safeguards so far cover a single capability such as cryptanalysis; teams should audit their own agent tool exposure first"
tldr: "Orlando Health says an ARTEX attack took systems offline; Caixin reports over 50 Chinese payment firms hit by AI tools; Google DeepMind adds cryptanalysis safeguards to Gemini; Gemini Gems become Skills for all users; both Arxiv Digest papers ask whether a correct agent is actually reliable"
draft: false
type: digest
series:
  name: "AI Daily"
  order: 135
---

> :globe: [中文版](/posts/daily/2026-12-28-ai-agent-daily)

## One-line take

**The cost of mounting AI-assisted attacks is falling, while vendor safeguards so far hold only one capability (cryptanalysis); teams should audit their own agent tool exposure and plan manual fallbacks instead of waiting for vendors.**

## Quick hits

- **[Orlando Health](https://thenextweb.com/news/orlando-health-cyberattack-artex-ai-hospitals)** (TNW): The hospital group blames ARTEX for the December 20 shutdown but has published no technical evidence; healthcare and finance teams should rehearse downtime procedures.
- **[Gemini cryptanalysis safeguards](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)** (Google DeepMind): Using Gemini to weaken widely used cryptography is now explicitly prohibited; defensive use stays allowed, so expect occasional false refusals.
- **[Blood Browser](/posts/daily/2026-12-28-tool-blood-browser-en)** (our tool pick): A headless browser without Chromium; performance figures are the vendor's own and the project says it is unaudited.

## Deep analysis: attack transaction costs fall, safeguards cover one capability

I think today's news reads as a transaction-cost story: the cost for an attacker to coordinate an intrusion is dropping, while the first institutional response on the defense side is narrow.

First, [Orlando Health](https://thenextweb.com/news/orlando-health-cyberattack-artex-ai-hospitals). TNW reports ARTEX is a free AI hacking tool that lets agents run every stage of an attack, and the FBI warned in November that at least ten sectors were affected. The hospital first said "cyber event," later named ARTEX, but gave no technical evidence or word on data theft. What I can confirm is only that it says so, and that systems went offline and staff moved to paper.

Second, two Asian incidents that remain unverified. [Caixin, via the Straits Times](https://straitstimes.com/asia/east-asia/ai-powered-hack-hits-over-50-chinese-payment-firms-caixin-reports), says attackers used AI tools on Christmas Eve against settlement accounts at over 50 Chinese payment firms; [Al Jazeera](https://aljazeera.com/news/2026/12/25/suspected-ai-hack-compromises-data-of-860000-travellers-to-south-korea) reports South Korean customs saying a "suspected" AI-assisted attack may have exposed data on 860,000 travellers. Neither has an official finding. I treat them as signs of how operators now describe incidents, not as confirmed methods.

Third, the defense side. [Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/) added dedicated safeguards on its latest Gemini models and updated its usage policy to prohibit weakening widely used cryptography; defensive work and education remain allowed, and Google admits it may refuse legitimate requests. The incidents above are about automating the attack workflow, not breaking ciphers, so a single-capability limit at the model doesn't reach that layer.

For practitioners: protection will not sit entirely with model vendors. I suggest two steps. List the tools and ports your agents can reach (for example [Blood Browser](/posts/daily/2026-12-28-tool-blood-browser-en)'s default CDP port, which without a token hands the browser to anyone who can connect), and rehearse manual operations after a system shutdown for healthcare, finance and supply-chain customers.

## Today's news

### Vendors

- **[Gemini Skills](https://www.wired.com/story/google-gemini-ai-gems-are-becoming-skills-and-theyre-free-for-everyone-to-use/)** (Wired): Google upgrades Gemini's custom agents, Gems, to Skills that can be combined in a conversation, available to all users. I could not read the full Wired article; this follows the signal summary.
  - **Why it matters**: Another large consumer platform adopts the skill packaging format; skill authors can consider supporting several platforms.
- **[Alibaba HappyShrimp 2.0](https://the-decoder.com/alibaba-says-its-new-ai-music-model-happyshrimp-2-0-can-copy-a-singers-voice-accent-and-all)** (The Decoder): Reported music model producing songs up to 10 minutes and copying a singer's voice; no official announcement seen, so treated as a product item.

### Tools and ecosystem

- **[Blood Browser](/posts/daily/2026-12-28-tool-blood-browser-en)** (on this site): A single 26 MB headless browser with a built-in MCP server; the project says it is unaudited.
- **[GitHub Digest](/posts/daily/2026-12-28-ai-agent-github-digest-en)** (on this site): Agent-Reach, MinerU and Lusor all give agents new senses, shipped as a CLI plus agent skill.
- **[Ling-Harness 1.0.0](https://github.com/inclusionAI/Ling-Harness/releases/tag/v1.0.0)** (GitHub): Ant Group inclusionAI's MIT-licensed terminal coding agent for long tasks. The release date could not be verified from the page; sources differ by a day.

### Technical progress

- **[Arxiv Digest](/posts/daily/2026-12-28-ai-agent-arxiv-digest-en)** (on this site): The papers point to two "correct is not the same as reliable" findings: one checks whether successful trajectories separate luck from judgment, the other reports that fixes to a production travel agent were mostly code, not prompts. Both are single-author preprints with preliminary evidence.

### Security

- **[Orlando Health](https://thenextweb.com/news/orlando-health-cyberattack-artex-ai-hospitals)** (TNW): The hospital says the incident is contained, some systems are still being restored, and it warns patients about scammers posing as staff.
  - **Why it matters**: There is no public evidence linking ARTEX to the Vortex extortion claim; do not conflate them.
- **[Chinese payment firms](https://straitstimes.com/asia/east-asia/ai-powered-hack-hits-over-50-chinese-payment-firms-caixin-reports)** (Caixin / Straits Times) and **[South Korean customs](https://aljazeera.com/news/2026/12/25/suspected-ai-hack-compromises-data-of-860000-travellers-to-south-korea)** (Al Jazeera): see analysis above; both are secondhand or "suspected," with no official conclusion.

### Regulation and governance

- **[Saudi SDAIA "AI First" policy](https://sabq.org/en/article/sdaia-issues-ai-first-policy-to-boost-government-adoption)** (Sabq): Reportedly requires public bodies to assess value and alternatives when adopting AI. No official English text seen; defer to the formal document.

### Regional

- **Middle East**: Saudi SDAIA policy, above.
- **East Asia**: China payment and South Korea customs incidents, above.
- Other regions (Southeast Asia, South Asia, Europe, Africa, Latin America, Oceania): Stage 2's regional queries found no qualifying primary-source event in 48 hours; this report did not run a separate sweep.

## Key numbers

| Item | Figure | Source |
|------|------|------|
| Chinese payment firms affected | Over 50 (Caixin report) | [Straits Times](https://straitstimes.com/asia/east-asia/ai-powered-hack-hits-over-50-chinese-payment-firms-caixin-reports) |
| South Korean traveller data possibly exposed | 860,000 (suspected, unconfirmed) | [Al Jazeera](https://aljazeera.com/news/2026/12/25/suspected-ai-hack-compromises-data-of-860000-travellers-to-south-korea) |
| Orlando Health scale | 28 hospitals, 15 emergency rooms | [TNW](https://thenextweb.com/news/orlando-health-cyberattack-artex-ai-hospitals) |
| Blood Browser size | 26 MB (vs 273 MB Chromium, vendor-measured) | [Tool pick](/posts/daily/2026-12-28-tool-blood-browser-en) |

## Today's digests

- [AI Agent Arxiv Digest — 2026-12-28](/posts/daily/2026-12-28-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-28](/posts/daily/2026-12-28-ai-agent-github-digest-en)
- [Tool pick: Blood Browser](/posts/daily/2026-12-28-tool-blood-browser-en)

## Watch tomorrow

- Whether Orlando Health or the FBI publishes technical evidence for ARTEX, and whether data was taken.
- Whether regulators or the firms formally address the Chinese payment incident.
- Whether Google documents Gemini Skills officially and how compatible the format is with other skill specs.

## Takeaway

I used to assume model vendors' safeguards follow the risk. Today they look added capability by capability: cryptography first, while the outages come from automated workflow. On the user side, the thing to audit is your own tool exposure, not the next safeguard announcement.

## References

- [Dedicated cryptanalysis safeguards for Gemini — Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)
- [Orlando Health confirms AI-powered ARTEX cyberattack — TNW](https://thenextweb.com/news/orlando-health-cyberattack-artex-ai-hospitals)
- [AI-powered hack hits over 50 Chinese payment firms — Straits Times](https://straitstimes.com/asia/east-asia/ai-powered-hack-hits-over-50-chinese-payment-firms-caixin-reports)
- [Suspected AI hack compromises data of 860,000 travellers to South Korea — Al Jazeera](https://aljazeera.com/news/2026/12/25/suspected-ai-hack-compromises-data-of-860000-travellers-to-south-korea)
- [Gemini Gems become Skills — Wired](https://www.wired.com/story/google-gemini-ai-gems-are-becoming-skills-and-theyre-free-for-everyone-to-use/)
- [HappyShrimp 2.0 — The Decoder](https://the-decoder.com/alibaba-says-its-new-ai-music-model-happyshrimp-2-0-can-copy-a-singers-voice-accent-and-all)
- [Ling-Harness 1.0.0 — GitHub](https://github.com/inclusionAI/Ling-Harness/releases/tag/v1.0.0)
- [SDAIA AI First policy — Sabq](https://sabq.org/en/article/sdaia-issues-ai-first-policy-to-boost-government-adoption)
- [AI Agent Arxiv Digest — 2026-12-28](/posts/daily/2026-12-28-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-28](/posts/daily/2026-12-28-ai-agent-github-digest-en)
