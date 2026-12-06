# Evidence map — human-bottleneck-ai (process record, not reader-facing)

Research note: .research/2026-12-06-human-bottleneck-ai.md (5 rounds, 42 sources)
Pool: ai/agents +42 sources / +30 searches, check ok (2026-12-06)

Key claims in post -> primary source read level:
- Bain +21% tasks / +91% review / +47% workstreams / 41% risk-tiered / 6% fully autonomous / 43% guardrails top enabler (n=293, Apr 2026, self-report): Bain page full.
- Jellyfish 655 firms / 720,542 workers / 445M events; submit->merge +56.1%, backlog +59.9%, active review +58.5%, comments +38.6%: Chen & Stratton working paper, main-text sections (unpeer-reviewed, proprietary data — post labels it working paper).
- Stripe minions spec claim: Bain secondhand report, post explicitly says 未獨立驗證.
- SpecBench gap +27pp per 10x LOC (90th pct, R2=0.21 in fig caption), SQL 100/35 feature isolation, lookup-table 97/0, composition-coverage experiment mixed: full text incl. Appendix A/C.
- CCC held-out gap 14.5pp (97.8 vs 83.3), error-detection driven, valid composition >97%: SpecBench Appendix C re-evaluation of Anthropic CCC.
- SpecGuard detect 72.8% / certify 51.1% / miss 8.1% vs judge 39.8% / inconclusive ~34.9% / audit 52/60 faithful: full text sections 5-6.
- AWS tiers + deterministic classifier; Atlassian in/on/out: official docs full.
- ICML RCT: acceptance 27.0 vs 26.5, scores 3.31 vs 3.32, confidence 3.57 vs 3.55, length +5.5-7.7%, quality +0.08, Pangram human-written 52.2% vs 37.0%, noncompliance 22.5%/36.5%: abstract + Figure 1 summary + methods (full html available; results cited from abstract/figure summary).
- Alibaba RCT: eligible duration -16.8%, rating -0.412; technical escalation preserved (+19.1% duration, rating ns), emotional -0.928 rating/+40.8% duration/+6pp retrial, human-initiated -0.524: PDF main results §5.1-5.2.
- EvilGenie judge GPT-5 1FP/0FN (n=12 TP, unambiguous): full text §4.3. AXIOM ranking vs absolute (mean 1.33-1.45 vs 2.45, MCC<10 refinement): full text RQ1/RQ2. Wang pairwise agreement <25, summarization <30: full text RQ3. Norman kappa deflation 33.8-41.2pp, rank shift up to 14, MVVP: full text.
- He CSJE matched baseline overturns pooled conclusions; constant-quality null reproduces apparent advantage: full text RQ1-RQ3.
- SE-Jury ensemble close to human agreement APR/generation, summarization kappa 1.9 vs H-H 15.5: full text RQ2.
- CodeRabbit accepted 36.4% / rejected 56.3% / invalid 58% of rejected / misalignment 42% / predictor F1<=76%: full text RQ1-RQ3 (labels GPT-5.1 kappa 0.74).
- Healthcare meta: time -27.2%, second reader qty -44.5%, pre-screening -61.7%, sensitivity rel 1.12; I2>99% + publication bias stated in post: PMC full.
- Calabrese moderators: structured -1.34s (-7.4%) p<.001, generic ns, gold explanations (production F1 52.96% noted in post as limit): full text.
- Schroeder: overlap 40%->81-87% (3/5), F1 +0.32 inflation, no speedup: full text §5.
- Autor NBER: quality +0.34/+0.38 SD with AI; post-AI senior +0.45 SD junior no avg gain bifurcated; speed -10min (junior -18, senior -5 at 10d): PDF abstract/results/speed (working paper, Google funding disclosed in note).
- Helff RLVR: extensional induces gap ~3.5/10, isomorphic ~0; shortcuts scale with compute (gpt-5-mini 0->32->84): full text.
- METR hacking: RE-Bench rates 25/42.9/100%, prompt interventions near-zero effect; >=10% dev effort on anti-hacking hardening (Q4 post): full texts.
- METR Q4 judge overgenerosity: Opus 5.5 judge scores Astra tasks ~+0.2/1 vs human: Q4 main text §3.B.2.
- Green 2022: 41 policies, rubber-stamp/legitimize: abstract+intro+institutional sections.
- Dell'Acqua: inside frontier +12.2% completion, >25% speed, >40% quality; outside -19pp: abstract/results/discussion (GPT-4 era noted in post).
- Insurance: no field productivity primary source found after 4 rounds of searching (incl. Geneva/Swiss Re/InsClaimBench); post cites none, states gap. ⚪ recorded in research note supplement 4D/5E.

Tool degradation: built-in websearch 402 -> Keenable keyless + webfetch + curl/pdftotext throughout. Recorded per round in pool searches.
