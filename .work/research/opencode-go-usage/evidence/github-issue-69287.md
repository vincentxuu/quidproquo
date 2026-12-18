### Description

## Summary

The Go **5-hour limit was not enforced** for `opencode-go/gemini-4-argon`. All 73 responses happened inside **one rolling window** (started 05:56:25 UTC, ends ~10:56 UTC), lasting **9m54s**, and cost **$8.4879 = 56.6% of the model's $15 monthly limit = 2.83x the $3.00 5-hour cap**.

According to [https://opencode.ai/docs/console/go/#usage-limits](https://opencode.ai/docs/console/go/#usage-limits):

> The **5-hour limit** is 20% of your monthly allowance. The window starts when you first use your allowance and lasts five hours.  
> The **weekly limit** is 50% of your monthly allowance. It resets on Monday at 00:00 UTC.

For a $15 model the 5-hour cap is $3.00 and the weekly cap is $7.50. Both were exceeded before the server started rejecting requests.

## Expected

-   Requests are rejected once the rolling 5-hour cost reaches 20% ($3.00).
-   Requests are rejected once the weekly cost reaches 50% ($7.50).

## Actual

UTC time

Event

Cumulative cost

% of $15 monthly limit

05:56:25

First Go request of the day (DeepSeek Flash); rolling window starts

$0

0%

08:18:54

First `gemini-4-argon` request

$0.0545

0.36%

08:24:01

**Crosses the 5-hour cap ($3.00 / 20%)**

$3.1003

20.7%

08:25:34

First server error: `OpenCode Go usage limit reached (5-hour, resets in 2h 31m)`

$6.3925

42.6%

08:26:02

**Crosses the weekly cap ($7.50 / 50%)**

$7.7989

52.0%

08:27:39

First server error: `(weekly, resets in 5d 15h)`

$8.2777

55.2%

08:28:47

**Last successful charged request**

$8.4879

56.6%

The server's own error message confirms the window boundary: `resets in 2h 31m` at 08:25:34 means the window ends at ~10:56 UTC, i.e. it started at ~05:56 UTC. All 73 Argon responses are therefore in a single rolling window.

Overshoot details:

-   After crossing the $3.00 5-hour cap: **37 more charged requests, $5.3876**.
-   After the first 5-hour 429 at 08:25:34: **12 more charged requests, $2.0953**.
-   After crossing the $7.50 weekly cap: 2 more charged requests, including a success at 08:28:47.
-   The 429s were intermittent, not a hard stop: 08:25:37, 08:26:01, 08:27:24, 08:27:38 (5-hour), 08:27:49 (weekly, two sessions), then one more success at 08:28:47.

## Not a client-side accounting mismatch

-   `$8.4879 / $15 = 56.59%`, and Console showed **57%** monthly usage for the same period.
-   All 73 rows are `opencode-go/gemini-4-argon`; no free or other paid models are mixed in.
-   Tokens: input 1,280,668; cache read 4,996,758; output 31,140; reasoning 87,153.
-   The requests were produced by several subagents running concurrently, which may matter if admission control is not atomic across gateway replicas. A boundary race could explain a few requests, but not a sustained 2.83x overshoot over 4.5 minutes.

## Evidence

Attached to this issue:

-   `argon-timeline.csv` - 73 rows, one per response: UTC + Beijing time, tokens, cost, cumulative cost, cumulative % of the $15 limit, finish reason, error type.
-   `summary.txt` - aggregates and per-minute cost.
-   `log-limit-errors.txt` - every limit error line from `~/.local/share/opencode/log/opencode.log` with timestamp, limit type and session ID.

Reproducible with the attached `extract.py` (read-only, reads `session_message` from the local `opencode.db`).

## Requests

1.  What is the accounting unit for the rolling meter, and is the counter decremented atomically at admission?
2.  Why were 37 charged requests admitted after the 5-hour cap was crossed, and why were the 429s intermittent?
3.  Is the rolling counter eventually consistent across gateway replicas? If so, what is the expected maximum overshoot?
4.  Please document the actual enforcement semantics (window start, concurrency behavior, whether `provider.go-limit` should be retried).

I will contact help@anoma.ly separately about the account/allowance side, per the guidance in previous Go limit issues.

### Plugins

browse MCP (local), yunxiao MCP; no local plugins

### OpenCode version

2.4.6 (desktop app, bundled CLI 2.4.6)

### Steps to reproduce

Not deterministic; observed on 2026-12-08.

1.  Use OpenCode Go with opencode-go/gemini-4-argon.
2.  Run several subagents concurrently (multiple sessions) with large tool outputs.
3.  Watch the rolling cost: it crossed $3.00 (20%) at 08:24:01 UTC and kept succeeding; first 5-hour 429 arrived at 08:25:34 when cost was $6.39; weekly $7.50 was crossed at 08:26:02; first weekly 429 at 08:27:39; the last request still succeeded at 08:28:47 with total $8.4879.

### Screenshot

Attached: argon-timeline.csv, summary.txt, log-limit-errors.txt, extract.py. Console screenshots can be provided to maintainers on request (omitted here to keep account details out of this public issue).

[argon-timeline.csv](https://github.com/user-attachments/files/36072469/argon-timeline.csv)  
[summary.txt](https://github.com/user-attachments/files/36072468/summary.txt)  
[log-limit-errors.txt](https://github.com/user-attachments/files/36072467/log-limit-errors.txt)  
[extract.py](https://github.com/user-attachments/files/36072466/extract.py)

### Operating System

macOS (Apple silicon), OpenCode desktop 2.4.6

### Terminal

N/A (desktop app)