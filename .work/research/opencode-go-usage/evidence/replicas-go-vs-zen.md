OpenCode sells model access in two ways. OpenCode Go is a monthly subscription, from $10, for a set list of mostly open-weight models. OpenCode Console, which OpenCode used to call Zen, is pay-as-you-go: you add credits and pay each model's token price, with Claude, GPT and Gemini included. Neither is needed to use OpenCode, which works with your own API keys too.

This guide compares the two using OpenCode's own docs and pricing, and Terminal-Bench scores published by Artificial Analysis.

## OpenCode Go vs Console (Zen): billing, models, limits and data

OpenCode Go

Console (formerly Zen)

Billing

[Monthly subscription](https://opencode.ai/docs/go/)

[Prepaid credits](https://opencode.ai/console/models), charged per request

Price

Go $10/month, Go Plus $40/month, Go Teams $20 per member per month

Token prices, plus a 4.6% + $0.31 fee on each credit purchase. GLM-5.3 and DeepSeek V4.1 Flash are currently 60% off

Models

About 30: GLM, Kimi, DeepSeek, Qwen, MiniMax, MiMo, plus GPT 6 Luna, Claude Haiku 5.5, Gemini 4 Argon and Grok 4.7

[About 75](https://opencode.ai/docs/console/models/), including Claude Opus 5.5 and Sonnet 5.5, GPT 6.2 Sol, Gemini 4 Argon and Kimi K3.1 Pro

Limits

One monthly allowance shared by all paid models. You can use 20% of it in any 5 hours and 50% in any week. Optional Extra Usage bills your Console credits past the limits

Your credits and any monthly budget you set

Free models

Four, for a limited time

About a dozen, for a limited time, and only inside OpenCode

Other agents

Validated with Claude Code, Codex, Pi, Hermes and more

Any agent, for paid models

Data

Endpoints that train on your data are blocked by default

Zero retention, except some free models

Teams

Go Teams gives each member their own allowance

Shared workspace with per-member budgets

Both sell the cheap open models. On Go, you pay a fixed amount each month, and requests stop when the allowance runs out, unless you turn on Extra Usage, which then charges your Console credits. On Console, each request is paid from your credits, and you can pick any model in the catalog, including Claude, GPT and Gemini.

Zen and Console are the same product under a new name. OpenCode's old Zen pages, [opencode.ai/zen](https://opencode.ai/zen) and its Zen docs, now redirect to the Console models pages, and OpenCode's docs and pricing use "Console" throughout.

## OpenCode Go usage limits: 5-hour, weekly and monthly

OpenCode Go has three usage limits, and all of them are shares of one monthly allowance. Go doesn't count requests or tokens. Every request is charged against the allowance at that model's token price, and every paid model draws from the same allowance.

The size of the allowance depends on the model. OpenCode publishes a monthly limit for each one, which is how much of that model the whole allowance covers if you use nothing else. On the $10 plan, Kimi K3.1 Pro has a $60 monthly limit, so you can use up to $12 of it in any 5 hours and $30 in any week. GLM-5.3 has a $200 limit, so the same windows hold $40 and $100.

Longer billing terms don't change this. Go and Go Plus also come in 3-, 6- and 12-month terms at up to 10% off, and OpenCode says the limits still reset every month.

## OpenCode Go monthly usage limits, by plan

The table lists every paid model on Go, with its monthly limit on each plan and the number of requests OpenCode estimates the 5-hour limit covers. The limits are the same on Go Teams as on Go plus $5, for each member.

Model

Go ($10)

Go Plus ($40)

Go Teams ($20 per member)

Est. requests per 5 hours, Go

Est. requests per 5 hours, Go Plus

GLM-5.3

$200

$400

$205

2,640

5,280

Hy4 flash

$100

$200

$105

60,700

121,000

DeepSeek V4.1 Flash

$100

$200

$105

43,300

86,700

Muse Spark 1.2 Contributor

$60

$120

$65

45,300

90,600

Muse Spark 1.3 Contributor

$60

$120

$65

45,300

90,600

MiMo-V2.6-Flash

$60

$120

$65

30,100

60,200

LongCat 2.5

$60

$240

$65

11,400

45,700

GLM-5.3-Flash

$60

$180

$65

6,320

18,900

Qwen3.7 Plus

$60

$180

$65

4,310

12,900

MiniMax M3

$60

$180

$65

3,210

9,620

Hy4

$60

$240

$65

2,710

10,800

Step 5

$60

$180

$65

1,700

5,110

Kimi K3.1 Pro

$60

$120

$65

588

1,180

Qwen3.8 Flash

$30

$90

$35

5,400

16,200

MiniMax M3.1 Flash

$20

$80

$25

3,880

15,500

GPT 6 Luna

$15

$60

$20

4,230

16,900

Claude Haiku 5.5

$15

$60

$20

3,850

15,400

MiMo-V2.6-Pro

$15

$60

$20

3,260

13,000

GPT 5.6 Luna

$15

$60

$20

2,050

8,200

DeepSeek V4 Pro

$15

$60

$20

1,040

4,180

MiniMax M4

$15

$60

$20

790

3,160

Qwen4 Max

$15

$60

$20

463

1,850

GLM-5.4

$15

$60

$20

198

792

Grok 4.7

$15

$60

$20

169

676

Qwen3.8 Max

$15

$60

$20

162

647

Gemini 4 Argon

$15

$60

$20

142

566

Kimi K3

$15

$60

$20

98

392

_Last verified on December 11, 2026: monthly limits from OpenCode's models endpoint, and estimated requests from the [Go page in the Console](https://opencode.ai/console/go). Since our check on December 6, OpenCode raised the Go limit on Step 5 from $15 to $60, which it says is for a limited time, and Go Teams no longer needs two members._

-   The limits don't add up. Every model draws from the same allowance: $1.50 on a model with a $15 limit uses 10% of the month, and so does $6 on a model with a $60 limit.
-   The request estimates are OpenCode's, based on typical Go usage. A request that sends a long conversation costs more of the allowance than a short one, so your own count will differ.
-   Go Plus costs four times as much as Go but raises the limits unevenly: four times on 15 models, three times on five, and only twice on seven, including GLM-5.3, DeepSeek V4.1 Flash and Kimi K3.1 Pro.

The monthly limits are public, so you can check them without an account. We ran this on December 11, 2026, and these are the first lines it returned:

## What happens when you reach an OpenCode Go limit

Requests to paid Go models stop until the limit that you reached resets. The 5-hour window ends five hours after the first request in it, the weekly limit resets on Monday at 00:00 UTC, and the monthly allowance resets each month of your billing cycle. Until then you have three options:

-   Use a free model. Go's free models don't draw from the allowance, so they keep working.
-   Turn on Extra Usage. With credits in your Console balance, requests past the limit are billed to that balance at pay-as-you-go prices instead of being blocked. You turn it on from the Go page in the Console, and Go Teams starts with it on.
-   Move to Go Plus. OpenCode credits the unused share of the current month when you upgrade.

To see how close you are, OpenCode's [usage endpoint](https://opencode.ai/docs/go/#usage) returns one meter for each limit (`rolling` for the 5-hour window, `weekly` and `monthly`), each with the percentage used, a status of `ok` or `rate-limited`, and the time it resets. It needs your Go key: we called it without one on December 11, 2026 and got HTTP 401.

Console has no limit of this kind. Paid requests draw from your credit balance, and you can cap spend with a monthly budget for the workspace and for each member. OpenCode's free models have a daily request limit instead, which OpenCode doesn't publish.

## Terminal-Bench 4.0 scores of models on OpenCode Go and Console

Terminal-Bench gives a model real tasks in a terminal, such as fixing a build or setting up a server, and checks whether it finished them. The chart below shows the scores Artificial Analysis published for the models on each plan. Artificial Analysis ran them with its own agent, not OpenCode, so treat them as a measure of the model rather than of OpenCode.

The highest-scoring model in the chart is an open model. Kimi K3.1 Pro solved 67.2% of tasks, ahead of Claude Sonnet 5.5 at 63.6% and Claude Opus 5.5 at 59.6%. It is now sold on both plans: on Go it draws from the allowance, and on Console it costs $2 per million input tokens and $10 per million output tokens.

On Go, the models with the largest monthly limits score lower. Kimi K3.1 Pro's limit on the $10 plan is $60, while GLM-5.3, which solved 41.9%, has $200, and DeepSeek V4.1 Flash, which solved 33.8%, has $100.

## OpenCode Go vs Console token prices for the same model

Most models sold on both plans cost the same per token on both, including Kimi K3.1 Pro, Qwen3.8 Max, Kimi K3, Claude Haiku 5.5, Grok 4.7, GPT 6 Luna and Gemini 4 Argon. Three models are the exception: Console has GLM-5.3 and DeepSeek V4.1 Flash at 60% off, and Go charges double for the DeepSeek models at peak hours.

Model

Go, off-peak

Go, peak

Console

GLM-5.3

$1.40 in, $4.40 out

$1.40 in, $4.40 out

$0.56 in, $1.76 out (60% off)

DeepSeek V4.1 Flash

$0.15 in, $0.60 out

$0.30 in, $1.20 out

$0.12 in, $0.48 out (60% off)

DeepSeek V4 Pro

$0.66 in, $1.98 out

$1.32 in, $3.96 out

$1.74 in, $3.48 out

_Price per million tokens, from OpenCode's [Go](https://opencode.ai/docs/go/) and [Console](https://opencode.ai/docs/console/models/) docs on December 11, 2026. Peak hours are 01:00 to 04:00 and 06:00 to 10:00 UTC on weekdays. OpenCode doesn't say when the 60% discount ends._

While the discount lasts, GLM-5.3 and DeepSeek V4.1 Flash cost less per token on Console than on Go, at any hour. On Go, the same tokens count against the allowance at the full price. DeepSeek V4 Pro is cheaper on Go off-peak, but at peak its output tokens cost more on Go than on Console.

## When to choose OpenCode Go, Console or both

-   Pick Go if you're happy working with open models and want a fixed bill. GLM-5.3, DeepSeek V4.1 Flash and Hy4 flash have the highest monthly limits, and Kimi K3.1 Pro has the highest Terminal-Bench score of the models on Go.
-   Pick Console if you want Claude Opus 5.5, Sonnet 5.5 or GPT 6.2 Sol in OpenCode, or you use OpenCode only now and then. While the 60% discount lasts, it is also the cheaper way to pay for light use of GLM-5.3 and DeepSeek V4.1 Flash.
-   Use both: OpenCode lets you connect several providers and switch per session, so you can use Go for routine work and Console credits for tasks that need a Claude or GPT model. Our [OpenCode API key guide](https://replicas.dev/resources/opencode-api-key) covers where each key is stored and which one OpenCode uses when several are set.
-   Try the free models first. OpenCode lists about a dozen free models, which work only inside OpenCode. They're free for a limited time, and OpenCode's docs say some of them may use your prompts to improve the model, so don't use them on private code.

## Running OpenCode on Go in the cloud

A Go key works wherever OpenCode does, including a cloud machine, so an agent can keep working when your laptop is closed. In [Replicas](https://replicas.dev/), you connect an OpenCode Go key once and every OpenCode and Pi workspace uses it. You can add keys from several Go subscriptions: when one reaches its limit, the next turn moves to the next key. Setup is in the [OpenCode docs](https://docs.replicas.dev/features/coding-agents/opencode).

For other ways to pay for models in OpenCode, see [OpenCode Go alternatives](https://replicas.dev/resources/opencode-go-alternatives). For other ways to run OpenCode, see [OpenCode alternatives](https://replicas.dev/resources/opencode-alternatives) and [OpenCode vs Claude Code](https://replicas.dev/resources/opencode-vs-claude-code). Go also works in Pi, which [Pi vs OpenCode](https://replicas.dev/resources/pi-vs-opencode) compares.