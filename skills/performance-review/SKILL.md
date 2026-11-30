---
name: performance-review
description: Runs a weekly health check and a monthly funnel review of website marketing using Search Console, Analytics and Google Ads data, traces each problem to the workflow step that caused it, decides what to keep, drop, add or change per slice, and generates a ready-to-paste fix prompt for each weak slice. Use weekly or monthly once tracking is live. Step 6 of the website marketing workflow.
license: MIT
metadata:
  author: Haple IO
  version: "0.1"
  workflow-step: "6"
---

# Performance Review

Check performance, trace problems to their source, and decide what to change, slice by slice.

## Inputs
- Live data from Search Console, Analytics and Google Ads.
- Outputs of usp-builder, keyword-planning, marketing-content, conversion-funnel and platform-setup.
- The slice register (marketing-slices) and the marketing-reviewer rubrics.
- The previous review's notes and decisions.

## Operating rules
- Small numbers are noise. Do not drop or change something on a few days of data; note it and watch it.
- Change one thing per page or ad group at a time.
- Every recommendation names the skill it goes back to and its evidence.
- Separate facts (what the data shows) from interpretation (why).
- Never invent numbers. Broken or missing tracking is fixed first.
- The founder decides; the skill recommends.

## Weekly health check (about 15 minutes)
1. Tracking: all events still firing? Any sudden drop to zero?
2. Ads spend: on budget, no runaway campaigns, cost per macro conversion in a sane range.
3. Search terms: add irrelevant searches as negatives; note promising phrases for keyword-planning.
4. Search Console: new errors, de-indexed pages, sudden falls in clicks.
5. Note anything unusual to watch. Act now only if something is broken or wasting money.

## Monthly funnel review
1. Read the funnel per stage and per slice: visitors, micro conversions, macro conversions. Find the biggest drop-off versus last month.
2. Trace problems to their source:

| Symptom | Likely source | Go back to |
| --- | --- | --- |
| Few impressions | Wrong or unwinnable keywords, indexing | keyword-planning, platform-setup |
| Shown but rarely clicked | Weak meta title or description | marketing-content |
| Clicked but visitors leave quickly | Message mismatch, weak first screen | marketing-content |
| Engaged but no macro conversion | Weak offer, unclear USP, friction | usp-builder, marketing-content |
| Conversions but no real sales | Wrong macro conversion, poor-fit leads | conversion-funnel, usp-builder |
| Ads spend, no conversions | Wrong keywords, match types or landing page | keyword-planning, platform-setup |

3. Re-score only the outputs linked to the biggest problems with marketing-reviewer. Compare with earlier scores.
4. Decide per item: keep, drop, add or change, with evidence and expected effect.
5. If conversions stay weak across several pages for two months while traffic is healthy, recommend rerunning usp-builder.

## Slices and fix prompts
Mark weak slices Needs fix in the register. If most slices are weak at once, the problem is likely shared foundation (USP, macro conversion or tracking): flag that instead of fixing slices one by one.

For each slice marked Needs fix, generate this prompt:

```
Slice fix session: [slice ID]

Context: page [URL], keyword cluster [primary keyword + secondary phrases], ad group [name]. Shared USP: [one sentence]. Macro conversion: [name].

Problem: [symptom from the trace table], evidence: [numbers for the last two months].

Start at: [skill name from the trace table]. Run it for this slice only, then each later skill through platform-setup for this slice only.

Do not change the shared foundation. If the fix needs a change to the USP, macro conversion or tracking, stop and flag it.

Finish: run marketing-reviewer on this slice, record scores and changes in the slice register, and set status to Live.
```

The session starts where the problem began, never always at usp-builder.

## Schedule the reviews
At the end of the first review, if marketing/README.md records no schedule yet, offer to schedule the weekly health check and the monthly review. Defaults: weekly on Monday morning, monthly on the first Monday; the founder can change both. Create nothing without the founder's yes.

1. Check data access first. A scheduled run has no open browser, so it can only read Search Console, Analytics and Ads through API or connector access available to the agent. Say plainly which kind of run the founder will get: a full review, or a prepared review that asks the founder to supply the numbers in a session.
2. Pick the best option available in this agent, in this order:
   - The agent's own scheduling tool, if it has one (for example, scheduled tasks or routines). Check your own tools and documentation rather than assuming.
   - The agent's command-line mode run on a timer: cron or launchd on macOS and Linux, Task Scheduler on Windows, or a scheduled GitHub Actions workflow. Use only what the agent documents for non-interactive runs.
   - A calendar reminder holding the exact prompt to paste into a new session.
3. Each scheduled run starts with a prompt like: "Run performance-review: the [weekly health check | monthly review] for this site. Read marketing/ first." A scheduled run only writes the review, the decision log and fix prompts. It never changes ads, budgets, bids, tracking or pages; those changes wait for the founder.
4. Record in marketing/README.md what was scheduled, where it runs, when, and how to turn it off.

## Output
Save each review to marketing/06-reviews/YYYY-MM-DD.md and append decisions to marketing/06-reviews/decision-log.md; read the previous review from there (folder layout: see marketing-slices).
- Weekly: fixes made and things to watch.
- Monthly: funnel numbers versus last month, biggest drop-off, decision table (item, decision, evidence, skill to rerun), top three actions, and fix prompts for weak slices.
- A running decision log.
