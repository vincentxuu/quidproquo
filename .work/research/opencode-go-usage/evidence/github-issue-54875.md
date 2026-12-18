## Official confirmation from OpenCode support

This issue has been confirmed by the OpenCode support team. Here is their response (shared with permission from the original reporter):

> **All paid models in OpenCode Go draw from one shared allowance, with model-specific weighting. The allowances aren't separate for each model.**
> 
> **How it works:**
> 
> -   Your plan has one usage allowance, with three limits: 5-hour (20% of the monthly limit), weekly (50%) and monthly (100%).
> -   Each request costs the model's published token prices. That cost is then weighted by the model's listed monthly limit. On Go, a model listed at $60 counts at face value, a $30 model counts twice as much, and a $15 model counts four times as much. For example, $1 of GLM-5.3-Flash usage uses the same share of your allowance as $0.25 of Kimi K3 usage.
> -   The "Monthly limit" for each model is how much of that model alone you could use with the full allowance. **It is not a separate budget for that model.**
> 
> So yes: if you use the full $60 listed for GLM-5.3-Flash, you will have used your whole monthly allowance, and the other paid models will also be unavailable until it resets at your next renewal. The 5-hour and weekly limits work the same way, so you'll reach those earlier if you use a lot in a short time. Once a limit is reached, you can still use the free models. If you have Zen credits, you can also turn on "Use balance" in the console so requests use your Zen balance instead of being blocked.

## What this confirms

1.  **The per-model "monthly limits" in the Go docs are not separate budgets.** They are illustrations of how much of that model you would consume if you spent the entire shared allowance on it. The docs at [https://opencode.ai/v2/docs/console/go](https://opencode.ai/v2/docs/console/go) present them in a way that implies separate per-model limits, which is misleading.
    
2.  **Switching to a different paid model after exhausting the shared allowance does not work.** This is by design, not a bug. All paid models draw from the same pool.
    
3.  **Free models remain available** even when the shared paid allowance is exhausted.
    
4.  **Zen credits can be used as a bypass** via the "Use balance" toggle in the console.
    

## Impact

The Go docs should be updated to clearly state that all paid models share a single allowance, and that the per-model "monthly limit" figures are not separate budgets. The current presentation leads users to believe they can use multiple models independently within their plan, which is not the case.

Reacted by 57382, Evgenyi Yakimchuk, DeputyFifeofMayberry, hi1243a56, wisehai, MLGSW4G and Surdagon