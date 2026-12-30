---
title: "Funding Alert | Formal Series A $35M"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, funding, daily, formal, agent-security]
lang: en
description: "San Francisco security startup Formal raised a $35M Series A led by a16z for a network-layer proxy that enforces least privilege on AI agents; Cursor runs about 600,000 sessions a week through it"
tldr: "Formal raised a $35M Series A led by a16z, valuation undisclosed, bringing total funding to about $40M. Investors are betting that agent permissions get solved at the network layer, request by request, rather than in each application's own permission settings."
series:
  name: "AI Agent Funding"
  order: 178
---

> :globe: [中文版](/posts/daily/2026-12-09-funding-formal)

## Funding Details

| Item | Value |
|---|---|
| Company | Formal (San Francisco, US) |
| Round | Series A |
| Amount | $35M |
| Lead | Andreessen Horowitz (a16z, led by general partner Zane Lackey) |
| Participants | Thrive Capital, Y Combinator, Definition Capital |
| Valuation | Not disclosed |
| Total raised | About $40M (founder to TechCrunch; the 2024 seed on exiting stealth was $6.8M, led by Thrive Capital) |
| Founded | 2023 (TechCrunch; the YC company page lists the Summer 2020 batch) |
| Headcount | 23 (founder to TechCrunch) |

## What the Company Does

Formal is a security company built around network-layer least privilege: a programmable proxy sits between people, AI agents and the systems they touch, and every request passes its policy check first.

The product has three parts. Formal Endpoint runs on employee laptops, cloud VMs and agent sandboxes as an egress proxy that watches outbound traffic. Formal Connector sits in front of databases and internal APIs in the customer's cloud as a reverse proxy. The Control Plane manages policy centrally. According to a16z's investment post, it understands the protocols of Postgres, Snowflake, SSH, Kubernetes, HTTP, MCP and LLM traffic, so it can enforce controls down to a single action: run the query but mask Social Security numbers, return a hundred rows instead of a million, let an agent open a pull request but not merge it. The proxy also supplies credentials itself, so agents never hold passwords or API keys.

The company says it handles billions of requests a day for customers including Cursor, Notion, Decagon, Lovable, Granola, EliseAI, Asana, Rillet and Mercury. The most concrete case is Cursor: its cloud coding agents had been kept away from internal systems because the risk was too high. With Formal, agent access is scoped to the employee who started the task, and Cursor now uses it to govern access to model weights, training data and infrastructure, at about 600,000 sessions a week. All of these figures are company claims.

```diagram
title: Formal puts the permission check on the network, not on the agent
desc: Every request from people and AI agents goes through the Formal proxy, is checked against policies pushed from the Control Plane, then reaches databases, internal APIs, or MCP and LLM services.
caption: Simplified from Formal's press release and a16z's investment post; the proxy actually ships as the egress Formal Endpoint and the reverse-proxy Formal Connector.
---
<svg viewBox="0 0 700 316">
  <path class="dg-line" d="M180 180H216" marker-end="url(#arrow)"/>
  <path class="dg-line dg-line--dashed" d="M304 84V136" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M388 160H412Q420 160 420 152V96Q420 88 428 88H444" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M388 180H444" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M388 200H412Q420 200 420 208V264Q420 272 428 272H444" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="20" y="148" width="160" height="64" rx="6"/>
  <text class="dg-label" x="100" y="170" text-anchor="middle" dominant-baseline="central">People, agents</text>
  <text class="dg-sub" x="100" y="192" text-anchor="middle" dominant-baseline="central">Laptop, cloud, sandbox</text>

  <rect class="dg-box" x="220" y="28" width="168" height="56" rx="6"/>
  <text class="dg-label" x="304" y="48" text-anchor="middle" dominant-baseline="central">Control Plane</text>
  <text class="dg-sub" x="304" y="68" text-anchor="middle" dominant-baseline="central">Central policies</text>

  <rect class="dg-box dg-box--accent" x="220" y="140" width="168" height="80" rx="6"/>
  <text class="dg-label" x="304" y="170" text-anchor="middle" dominant-baseline="central">Formal proxy</text>
  <text class="dg-sub" x="304" y="192" text-anchor="middle" dominant-baseline="central">Policy per request</text>

  <rect class="dg-box dg-box--store" x="448" y="60" width="232" height="56" rx="6"/>
  <text class="dg-label" x="564" y="80" text-anchor="middle" dominant-baseline="central">Databases</text>
  <text class="dg-sub" x="564" y="100" text-anchor="middle" dominant-baseline="central">Mask fields, cap rows</text>

  <rect class="dg-box" x="448" y="152" width="232" height="56" rx="6"/>
  <text class="dg-label" x="564" y="172" text-anchor="middle" dominant-baseline="central">Internal APIs, infra</text>
  <text class="dg-sub" x="564" y="192" text-anchor="middle" dominant-baseline="central">Limit allowed actions</text>

  <rect class="dg-box" x="448" y="244" width="232" height="56" rx="6"/>
  <text class="dg-label" x="564" y="264" text-anchor="middle" dominant-baseline="central">MCP and LLM services</text>
  <text class="dg-sub" x="564" y="284" text-anchor="middle" dominant-baseline="central">Limit tools and skills</text>

  <text class="dg-edge" x="314" y="110" text-anchor="start" dominant-baseline="central">Push policy</text>
  <text class="dg-small" x="304" y="244" text-anchor="middle" dominant-baseline="central">Proxy injects credentials</text>
  <text class="dg-small" x="304" y="264" text-anchor="middle" dominant-baseline="central">Agents hold no secrets</text>
</svg>
```

## The Signal in This Round

### What it means for the agent ecosystem

The money goes to engineering and go-to-market hiring, faster product development, and a first New York office. More interesting than the amount is where Formal sits. Most agent security products watch what an agent says or intends to do; Formal watches which data a request actually touches. Agents inherit the permissions of whoever launched them and can take thousands of actions quickly, so the old habit of granting slightly too much access is now a real risk. Formal's answer requires no changes to the application or the agent framework: it stops each request on the wire.

This lane is crowded. TNW lists comparable rounds: Mint Security's $35M last week (see [Funding Alert | Mint Security](/posts/daily/2026-12-02-funding-mint-security-en)), Bay's $50M in November, and Onyx Security's $113M Series B in July.

### What investors are betting on

Zane Lackey, the a16z general partner who led the round, was Etsy's CISO and co-founded Signal Sciences, which Fastly bought for $775M in 2020. a16z's investment post states the thesis plainly: privileged access tools answer who can connect, data posture tools find where sensitive data lives, and neither stops data from moving. Agents turn least privilege from a principle everyone agrees with into something that must actually be enforced.

Thrive Capital led the seed and returned for this round. Founder Mokhtar Bacha is 26; he joined Ethereum company ConsenSys at 17 and later went through YC. Lackey told TechCrunch that a path from crypto to the core of network security is rare, and that Formal's customers it cannot name publicly are even more impressive.

### Numbers worth watching

- Round size: $6.8M seed (Nov 2024) → $35M Series A, about 5.1x; valuation undisclosed both times
- A 23-person team whose named customers read like a roster of top AI-native companies (Cursor, Notion, Lovable, Decagon); these are picky security buyers, a signal harder to fake than revenue figures
- Cursor alone runs about 600,000 sessions a week across more than ten technologies, which means the proxy is in production coding-agent workloads, not a pilot
- Peer comparison: Mint Security $35M across seed and Series A, Bay $50M, Onyx $113M Series B; Formal's $35M sits at the low end of that range, but it is one of the few that can name large AI-native customers

## Watchlist Status

Formal is not yet on the watchlist. Suggested section: B7 (Agent security / governance). Tracking focus: network-layer least privilege, access control for MCP servers and skills, agent customer cases beyond Cursor, and whether the next round discloses a valuation.

## Takeaway

I used to think the main battleground for agent security was the model and prompt layer: blocking prompt injection, inspecting agent reasoning. Formal won a16z's money with a principle dating to at least 1975 and a proxy that understands protocols. What an agent can do is still decided by what it can reach.

## References

- [Formal Raises $35 Million Series A Led by a16z to Secure AI Agents' Access to Enterprise Data | PR Newswire (company press release)](https://www.prnewswire.com/news-releases/formal-raises-35-million-series-a-led-by-a16z-to-secure-ai-agents-access-to-enterprise-data-302960681.html)
- [A crypto wunderkind raised $35M from a16z, Thrive to solve AI's fundamental cybersecurity problem | TechCrunch](https://techcrunch.com/2026/12/08/a-crypto-wunderkind-raised-35m-from-a16z-thrive-to-solve-ais-fundamental-cybersecurity-problem/)
- [Investing in Formal | Andreessen Horowitz](https://a16z.com/announcement/investing-in-formal/)
- [Formal raises $35M from a16z to limit what AI agents can access | TNW](https://thenextweb.com/news/formal-35m-series-a-a16z-ai-agent-access-controls)
- [Formal Comes Out of Stealth with $6.8M in Funding to Secure the Modern Data Stack | Formal Blog](https://www.formal.ai/blog/formal-out-of-stealth/)
- [Least privilege for a world of agents | Formal Blog](https://www.formal.ai/blog/least-privilege-for-a-world-of-agents/)
